"use client";

import Image from "next/image";
import { Lupa } from "./Lupa";
import { useState } from "react";
import { portfolio } from "@/content/site";
import { usePedido } from "./PedidoContext";
import styles from "./Portfolio.module.css";

const tamanhos: Record<string, string> = {
  aroeira: "(min-width: 900px) 62vw, 100vw",
  ipe: "(min-width: 900px) 32vw, 100vw",
  pitanga: "(min-width: 900px) 40vw, 100vw",
};

const exposicao = [...portfolio.projetos].reverse();

export function Portfolio() {
  const { pedirComReferencia, referenciaId } = usePedido();
  /** Projetos em que o visitante está vendo o "antes" na foto grande. */
  const [vendoAntes, setVendoAntes] = useState<Record<string, boolean>>({});

  return (
    <section className={styles.secao} aria-labelledby="projetos-titulo" id="projetos">
      <div className={styles.parede}>
      <header className={styles.cabecalho}>
        <h2 id="projetos-titulo" tabIndex={-1}>
          {portfolio.titulo}
        </h2>
        <p>{portfolio.introducao}</p>
        <nav className={styles.paradas} aria-label="Quadros da exposição">{exposicao.map((p,i)=><button type="button" key={p.id} data-parada={i}>{p.nome}</button>)}</nav>
      </header>

      <div className={styles.grade} data-trilho="">
        {exposicao.map((p, i) => (
          <article key={p.id} className={`${styles.projeto} ${styles[p.id]}`} aria-labelledby={`projeto-${p.id}`}>
            <div className={styles.foto} data-moldura="" style={{ aspectRatio: p.recorte ?? `${p.imagem.width} / ${p.imagem.height}` }}>
              <Image
                src={p.imagem.src}
                alt={p.imagem.alt}
                fill
                sizes={tamanhos[p.id]}
                quality={70}
                className={p.antes && vendoAntes[p.id] ? styles.oculta : undefined}
              />
              <Lupa nome={p.nome} antes={!!vendoAntes[p.id]}/>
              {p.antes && (
                <>
                  <Image
                    src={p.antes.src}
                    alt={p.antes.alt}
                    fill
                    sizes={tamanhos[p.id]}
                    quality={70}
                    className={vendoAntes[p.id] ? undefined : styles.oculta}
                    aria-hidden={!vendoAntes[p.id]}
                  />
                  <p className={styles.rotuloAtual} aria-hidden="true">
                    {vendoAntes[p.id] ? "Antes" : "Depois"}
                  </p>
                  <button
                    type="button"
                    className={styles.antes}
                    aria-pressed={!!vendoAntes[p.id]}
                    aria-label={`${p.nome}: ver a foto ${vendoAntes[p.id] ? "do depois" : "do antes"} em tamanho grande`}
                    onClick={() => setVendoAntes((v) => ({ ...v, [p.id]: !v[p.id] }))}
                  >
                    <span className={styles.antesFoto}>
                      <Image
                        src={p.antes.src}
                        alt=""
                        fill
                        sizes="200px"
                        quality={70}
                        className={vendoAntes[p.id] ? styles.oculta : undefined}
                      />
                      <Image
                        src={p.imagem.src}
                        alt=""
                        fill
                        sizes="200px"
                        quality={70}
                        className={vendoAntes[p.id] ? undefined : styles.oculta}
                      />
                    </span>
                    <span className={styles.antesRotulo}>
                      {vendoAntes[p.id] ? "Ver depois" : "Ver antes"}
                      <span aria-hidden="true"> ⇄</span>
                    </span>
                  </button>
                </>
              )}
            </div>
            <div className={styles.texto}>
              <p className={styles.ambiente}>
                <span>{String(i + 1).padStart(2, "0")}</span> {p.ambiente}
              </p>
              <h3 id={`projeto-${p.id}`}>{p.nome}</h3>
              <p className={styles.necessidade}>{p.necessidade}</p>
              <button
                type="button"
                className={styles.acao}
                onClick={() => pedirComReferencia(p.id)}
                aria-describedby={`projeto-${p.id}`}
              >
                {portfolio.acao}
                <span aria-hidden="true">→</span>
              </button>
              {referenciaId === p.id && <p className={styles.escolhido}>Referência escolhida para o seu pedido</p>}
            </div>
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}
