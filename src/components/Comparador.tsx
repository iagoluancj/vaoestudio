"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { ConfigComparador } from "@/content/site";
import styles from "./Comparador.module.css";

type Geometria = { w: number; h: number; fx: number; fy: number };

const limitar = (v: number, min = 0, max = 100) => Math.min(max, Math.max(min, v));
const SIZES = "(min-width: 900px) 90vw, 140vw";

export function Comparador({ config: comparador, prioridade = false, acompanharRolagem = false }: { config: ConfigComparador; prioridade?: boolean; acompanharRolagem?: boolean }) {
  const { imagem, imagemProposta, posicaoInicial, pontos } = comparador;
  // Com uma foto real do "depois", os rótulos viram Antes/Depois e os desenhos
  // sobre a foto (feitos para a versão ilustrada) saem de cena.
  const depoisReal = imagemProposta.src !== imagem.src;
  const rotuloAntes = depoisReal ? "Antes" : comparador.rotuloAntes;
  const rotuloDepois = depoisReal ? "Depois" : comparador.rotuloDepois;
  const zonas = comparador.zonas;
  const razao = imagem.width / imagem.height;

  const areaRef = useRef<HTMLDivElement>(null);
  const arrasto = useRef<{ id: number; x0: number; y0: number; ativo: boolean } | null>(null);
  const [pos, setPos] = useState(posicaoInicial);
  const [arrastando, setArrastando] = useState(false);
  const [suave, setSuave] = useState(false);
  const [interagiu, setInteragiu] = useState(false);
  const [abertoEscolhido, setAberto] = useState<string | null>(null);
  const [sobMouse, setSobMouse] = useState<string | null>(null);
  const [geo, setGeo] = useState<Geometria | null>(null);
  const idBase = useId();

  /* Mede a área para saber onde cada ponto cai depois do recorte (cover). */
  useEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    const medir = () => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      setGeo({
        w: r.width,
        h: r.height,
        fx: parseFloat(cs.getPropertyValue("--fx")) || 0.5,
        fy: parseFloat(cs.getPropertyValue("--fy")) || 0.5,
      });
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // O primeiro gesto manual assume o divisor até a saída da página.
  useEffect(() => {
    const el = areaRef.current;
    if (!acompanharRolagem || interagiu || !el) return;
    const movimento = window.matchMedia("(prefers-reduced-motion: reduce)");
    let quadro = 0;
    let visivel = false;
    function medir() {
      quadro = 0;
      if (movimento.matches) { setPos(posicaoInicial); return; }
      const janela = window.innerHeight;
      const topo = el!.getBoundingClientRect().top;
      const progresso = limitar((janela * .91 - topo) / (janela * .65), 0, 1);
      const suave = progresso * progresso * (3 - 2 * progresso);
      setPos(Math.round(94 + (posicaoInicial - 94) * suave));
    }
    function agendar() {
      if (visivel && !quadro) quadro = requestAnimationFrame(medir);
    }
    const observador = new IntersectionObserver(([entrada]) => {
      visivel = entrada.isIntersecting;
      agendar();
    });
    observador.observe(el);
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    movimento.addEventListener("change", agendar);
    return () => {
      observador.disconnect();
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
      movimento.removeEventListener("change", agendar);
    };
  }, [acompanharRolagem, interagiu, posicaoInicial]);

  /* Um aceno discreto do divisor para revelar a interação ao entrar. */
  useEffect(() => {
    if (acompanharRolagem || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t: number[] = [];
    t.push(window.setTimeout(() => { setSuave(true); setPos(limitar(posicaoInicial + 14)); }, 900));
    t.push(window.setTimeout(() => setPos(posicaoInicial), 1700));
    t.push(window.setTimeout(() => setSuave(false), 2500));
    const cancelar = () => t.forEach(clearTimeout);
    const el = areaRef.current;
    el?.addEventListener("pointerdown", cancelar, { once: true });
    el?.addEventListener("keydown", cancelar, { once: true });
    return cancelar;
  }, [acompanharRolagem, posicaoInicial]);

  const pontoNaTela = useCallback(
    (x: number, y: number) => {
      if (!geo) return null;
      const sw = Math.max(geo.w, geo.h * razao);
      const sh = sw / razao;
      const left = (geo.w - sw) * geo.fx;
      const top = (geo.h - sh) * geo.fy;
      return { x: ((left + x * sw) / geo.w) * 100, y: ((top + y * sh) / geo.h) * 100 };
    },
    [geo, razao],
  );

  const moverPara = (clientX: number) => {
    const r = areaRef.current!.getBoundingClientRect();
    setPos(limitar(((clientX - r.left) / r.width) * 100));
  };

  const capturar = (id: number) => {
    try {
      areaRef.current?.setPointerCapture(id);
    } catch {
      /* ponteiro já liberado */
    }
  };

  // Avisa a página (ex.: a folha vegetal do Percurso) que o visitante começou a comparar.
  const avisarInteracao = () => {
    areaRef.current?.dispatchEvent(new CustomEvent("comparador:interacao", { bubbles: true }));
  };

  const comecarInteracao = () => {
    avisarInteracao();
    setInteragiu(true);
    setSuave(false);
  };

  /* Arrasto: mouse move na hora; toque só depois de um gesto claramente
     horizontal, para que a rolagem vertical continue livre (touch-action: pan-y). */
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const alvo = e.target as Element;
    if (alvo.closest("[data-ponto]")) return;
    const ativo = e.pointerType !== "touch";
    arrasto.current = { id: e.pointerId, x0: e.clientX, y0: e.clientY, ativo };
    if (ativo) {
      comecarInteracao();
      if (e.pointerType === "mouse") e.preventDefault();
      capturar(e.pointerId);
      setArrastando(true);
      moverPara(e.clientX);
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const a = arrasto.current;
    if (!a || a.id !== e.pointerId) return;
    if (!a.ativo) {
      const dx = Math.abs(e.clientX - a.x0);
      const dy = Math.abs(e.clientY - a.y0);
      if (dx > 6 && dx > dy * 1.2) {
        a.ativo = true;
        comecarInteracao();
        capturar(e.pointerId);
        setArrastando(true);
      } else if (dy > 8) {
        arrasto.current = null; // é rolagem; o navegador cuida
        return;
      } else return;
    }
    moverPara(e.clientX);
  };

  const terminar = (e: React.PointerEvent<HTMLDivElement>) => {
    if (arrasto.current?.id !== e.pointerId) return;
    arrasto.current = null;
    setArrastando(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const passo = e.shiftKey ? 10 : 2;
    const mapa: Record<string, (p: number) => number> = {
      ArrowLeft: (p) => p - passo,
      ArrowDown: (p) => p - passo,
      ArrowRight: (p) => p + passo,
      ArrowUp: (p) => p + passo,
      PageDown: (p) => p - 10,
      PageUp: (p) => p + 10,
      Home: () => 0,
      End: () => 100,
    };
    const f = mapa[e.key];
    if (!f) return;
    e.preventDefault();
    comecarInteracao();
    setSuave(true);
    setPos((p) => limitar(f(p)));
  };

  /* Fecha a explicação com Esc ou com um toque fora dela. */
  useEffect(() => {
    if (!abertoEscolhido) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(null);
    const fora = (e: PointerEvent) => {
      if (!(e.target as Element).closest("[data-ponto]")) setAberto(null);
    };
    document.addEventListener("keydown", esc);
    document.addEventListener("pointerdown", fora);
    return () => {
      document.removeEventListener("keydown", esc);
      document.removeEventListener("pointerdown", fora);
    };
  }, [abertoEscolhido]);

  /* Pontos sobre objetos da foto e etiquetas das zonas desenhadas. */
  const marcacoes = [
    ...pontos.map((p) => ({ id: p.id, tipo: "ponto" as const, titulo: p.rotulo, texto: p.texto, etiqueta: "", x: p.x, y: p.y })),
    ...zonas.map((z) => ({ id: z.id, tipo: "zona" as const, titulo: z.titulo, texto: z.texto, etiqueta: z.etiqueta, x: z.x, y: z.y })),
  ].map((m) => {
    const t = pontoNaTela(m.x, m.y);
    const folga = m.tipo === "zona" ? 9 : 4;
    const visivel = !t || (t.x > pos + folga && t.x > 2 && t.x < 98 && t.y > 2 && t.y < 98);
    return { ...m, tela: t, visivel };
  });

  // Clique fixa a explicação; passar o mouse mostra enquanto estiver em cima.
  // Se o divisor cobrir a marcação, a explicação some junto.
  const escolhido = abertoEscolhido ?? sobMouse;
  const aberto = marcacoes.find((m) => m.id === escolhido)?.visivel ? escolhido : null;

  const posicaoNota = (tela: { x: number; y: number } | null): React.CSSProperties => {
    if (!tela || !geo) return { left: 12, bottom: 12 };
    const largura = Math.min(270, geo.w - 24);
    const px = (tela.x / 100) * geo.w;
    const py = (tela.y / 100) * geo.h;
    const left = limitar(px - largura / 2, 12, geo.w - largura - 12);
    return py > geo.h * 0.5
      ? { width: largura, left, bottom: geo.h - py + 28 }
      : { width: largura, left, top: py + 28 };
  };

  const pct = Math.round(pos);

  return (
    <figure className={styles.figura}>
      <div
        ref={areaRef}
        className={`${styles.area} ${suave ? styles.suave : ""} ${arrastando ? styles.arrastando : ""}`}
        style={{ "--pos": `${pos}%` } as React.CSSProperties}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={terminar}
        onPointerCancel={terminar}
        onLostPointerCapture={(e) => { if (e.target === e.currentTarget) terminar(e); }}
      >
        {/* Camada 1: o ambiente como está */}
        <div className={styles.camada}>
          <div className={styles.palco}>
            <Image
              src={imagem.src}
              alt={imagem.alt}
              fill
              sizes={SIZES}
              quality={80}
              preload={prioridade}
              loading={prioridade ? "eager" : "lazy"}
              fetchPriority={prioridade ? "high" : "auto"}
              draggable={false}
            />
          </div>
        </div>

        {/* Camada 2: a proposta, recortada a partir do divisor */}
        <div className={`${styles.camada} ${styles.proposta}`} aria-hidden="true">
          <div className={styles.palco}>
            <Image
              src={imagemProposta.src}
              alt=""
              fill
              sizes={SIZES}
              quality={80}
              loading={prioridade ? "eager" : "lazy"}
              draggable={false}
              className={depoisReal ? undefined : styles.papel}
            />
            {!depoisReal && (
            <svg className={styles.desenho} viewBox="0 0 1200 800" preserveAspectRatio="none">
              <defs>
                <pattern id={`${idBase}-h`} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
                  <line x1="0" y1="0" x2="0" y2="14" className={styles.hachura} />
                </pattern>
                <marker id={`${idBase}-s`} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0 0 L10 5 L0 10 z" className={styles.seta} />
                </marker>
              </defs>
              <rect width="1200" height="800" className={styles.veu} />
              {zonas.map((z) =>
                z.estilo === "seta" ? (
                  <path
                    key={z.id}
                    d={z.desenho}
                    className={`${styles.passagem} ${aberto === z.id ? styles.ativa : ""}`}
                    markerStart={`url(#${idBase}-s)`}
                    markerEnd={`url(#${idBase}-s)`}
                  />
                ) : (
                  <path
                    key={z.id}
                    d={z.desenho}
                    fill={z.estilo === "hachura" ? `url(#${idBase}-h)` : undefined}
                    className={`${styles.zona} ${z.estilo === "cheia" ? styles.zonaCheia : ""} ${aberto === z.id ? styles.ativa : ""}`}
                  />
                ),
              )}
            </svg>
            )}
          </div>
        </div>

        {/* Pontos explicativos (fora do recorte, para a explicação não ser cortada) */}
        <div className={styles.camadaPontos}>
          <div className={styles.palco}>
            {marcacoes.map((p) => {
              const aberta = aberto === p.id;
              const fixada = abertoEscolhido === p.id;
              const idTexto = `${idBase}-${p.id}`;
              const alinhamento =
                p.tipo === "zona" && p.tela ? (p.tela.x > 72 ? styles.alinhaDireita : p.tela.x < 40 ? styles.alinhaEsquerda : "") : "";
              return (
                <div
                  key={p.id}
                  data-ponto
                  className={`${styles.ponto} ${p.visivel ? "" : styles.oculto}`}
                  style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%` }}
                >
                  <button
                    type="button"
                    className={p.tipo === "zona" ? `${styles.etiqueta} ${alinhamento}` : styles.botaoPonto}
                    aria-expanded={aberta}
                    aria-controls={idTexto}
                    aria-label={`${p.titulo}: ver explicação`}
                    tabIndex={p.visivel ? 0 : -1}
                    aria-hidden={!p.visivel}
                    onClick={() => { avisarInteracao(); setAberto(fixada ? null : p.id); }}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setSobMouse(p.id)}
                    onPointerLeave={(e) => e.pointerType === "mouse" && setSobMouse(null)}
                  >
                    {p.tipo === "zona" ? p.etiqueta : <span aria-hidden="true" />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Explicações: posicionadas na área visível, sem sair das bordas */}
        {marcacoes.map((p) => (
          <div
            key={p.id}
            id={`${idBase}-${p.id}`}
            data-ponto
            role="note"
            className={styles.nota}
            hidden={aberto !== p.id}
            style={aberto === p.id ? posicaoNota(p.tela) : undefined}
          >
            <strong>{p.titulo}</strong>
            <p>{p.texto}</p>
          </div>
        ))}

        <span className={`${styles.rotulo} ${styles.rotuloAntes}`} aria-hidden="true">{rotuloAntes}</span>
        <span className={`${styles.rotulo} ${styles.rotuloDepois}`} aria-hidden="true">{rotuloDepois}</span>

        <div className={styles.divisor} aria-hidden="true" />
        <div
          data-alca
          className={styles.alca}
          role="slider"
          tabIndex={0}
          aria-label={`Comparar ${rotuloAntes.toLowerCase()} e ${rotuloDepois.toLowerCase()}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          aria-valuetext={`${100 - pct}% da ${rotuloDepois.toLowerCase()} visível`}
          aria-orientation="horizontal"
          onKeyDown={onKeyDown}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 6 L3 12 L9 18 M15 6 L21 12 L15 18" />
          </svg>
        </div>
        {!interagiu && (
          <span className={styles.dica} aria-hidden="true">
            Arraste
          </span>
        )}
      </div>
      <figcaption className="sr-only">
        {depoisReal
          ? "Comparação da mesma sala, do mesmo ponto: à esquerda, antes do projeto; à direita, depois."
          : "Comparação da mesma sala, fotografada do mesmo ponto: à esquerda, o ambiente como está; à direita, a proposta desenhada sobre a foto."}{" "}
        Use as setas do teclado no controle deslizante para mover o divisor.
      </figcaption>
    </figure>
  );
}
