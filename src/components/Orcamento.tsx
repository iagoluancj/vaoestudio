"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { orcamento, portfolio } from "@/content/site";
import { encaminharPedido, type Pedido, type ResultadoEncaminhamento } from "@/lib/pedidos";
import { usePedido, type CamposPedido } from "./PedidoContext";
import styles from "./Orcamento.module.css";

type Erros = Partial<Record<keyof CamposPedido, string>>;

const MAX_DESCRICAO = 600;

function validar(c: CamposPedido): Erros {
  const e: Erros = {};
  if (c.nome.trim().length < 2) e.nome = "Escreva seu nome.";
  const contato = c.contato.trim();
  const ehEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contato);
  const digitos = contato.replace(/\D/g, "").length;
  if (!contato) e.contato = "Informe um e-mail ou um WhatsApp.";
  else if (!ehEmail && (digitos < 10 || digitos > 13 || /[a-z]/i.test(contato)))
    e.contato = "Use um e-mail válido ou um telefone com DDD.";
  if (c.cidade.trim().length < 2) e.cidade = "Informe a cidade do imóvel.";
  if (c.descricao.trim().length < 15) e.descricao = "Conte em pelo menos uma frase o que você quer transformar.";
  else if (c.descricao.length > MAX_DESCRICAO) e.descricao = `Use até ${MAX_DESCRICAO} caracteres.`;
  return e;
}

const ordem: (keyof CamposPedido)[] = ["nome", "contato", "cidade", "descricao"];

export function Orcamento() {
  const { material, referenciaId, setReferenciaId, campos, setCampo, voltarParaGaleria } = usePedido();
  const [erros, setErros] = useState<Erros>({});
  const [tentou, setTentou] = useState(false);
  const [resumoGerado, setResumo] = useState<{ pedido: Pedido; resultado: ResultadoEncaminhamento; refId: string | null } | null>(null);
  // Trocar a referência a partir da galeria reabre o formulário com os dados preservados.
  const resumo = resumoGerado && resumoGerado.refId === referenciaId ? resumoGerado : null;
  const resumoRef = useRef<HTMLHeadingElement>(null);
  const [iniciouPedido, iniciarPedido] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const referencia = portfolio.projetos.find((p) => p.id === referenciaId) ?? null;


  useEffect(() => {
    if (resumo) resumoRef.current?.focus();
  }, [resumo]);

  const alterar = (campo: keyof CamposPedido, valor: string) => {
    setCampo(campo, valor);
    if (tentou) setErros(validar({ ...campos, [campo]: valor }));
  };

  const aoSair = (campo: keyof CamposPedido) => {
    if (!campos[campo]) return;
    const e = validar(campos);
    setErros((atual) => ({ ...atual, [campo]: e[campo] }));
  };

  const [falha, setFalha] = useState<string | null>(null);

  const enviar = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setTentou(true);
    const e = validar(campos);
    setErros(e);
    const primeiro = ordem.find((k) => e[k]);
    if (primeiro) {
      formRef.current?.querySelector<HTMLElement>(`[name="${primeiro}"]`)?.focus();
      return;
    }
    const pedido: Pedido = {
      material,
      nome: campos.nome.trim(),
      contato: campos.contato.trim(),
      cidade: campos.cidade.trim(),
      descricao: campos.descricao.trim(),
      referencia: referencia ? { id: referencia.id, nome: referencia.nome, ambiente: referencia.ambiente } : null,
    };
    setFalha(null);
    try {
      const saida = encaminharPedido(pedido);
      // WhatsApp: abre na hora, ainda dentro do clique, para não ser bloqueado.
      const r = saida instanceof Promise ? await saida : saida;
      if (r.status === "redirecionar") window.open(r.url, "_blank", "noopener");
      setResumo({ pedido, resultado: r, refId: referenciaId });
    } catch {
      setFalha("Não conseguimos enviar agora. Tente de novo em instantes.");
    }
  };

  const descricaoDe = (campo: keyof CamposPedido, dica?: boolean) =>
    [dica ? `${campo}-dica` : null, erros[campo] ? `${campo}-erro` : null].filter(Boolean).join(" ") || undefined;

  return (
    <section className={styles.secao} id="orcamento" aria-labelledby="orcamento-titulo">
      <div className={styles.intro} data-aberto={iniciouPedido || !!resumo}>
        <div className={styles.janela} aria-hidden="true">
          <Image src={(referencia ?? portfolio.projetos[0]).imagem.src} alt="" fill sizes="(min-width:900px) 32vw, 100vw" />
          <span className={styles.portada}/><span className={styles.portada}/>
        </div>
        <h2 id="orcamento-titulo" tabIndex={-1}>
          {orcamento.titulo}
        </h2>
        <p>{orcamento.introducao}</p>
        {!resumo && <button type="button" className={styles.comecar} onClick={() => formRef.current?.querySelector<HTMLInputElement>('[name="nome"]')?.focus()}>
          Começar meu orçamento <span aria-hidden="true">↗</span>
        </button>}
      </div>

      {resumo ? (
        <div className={styles.resumo}>
          <h3 ref={resumoRef} tabIndex={-1}>
            {resumo.resultado.status === "redirecionar"
              ? orcamento.confirmacao.tituloWhatsapp
              : orcamento.confirmacao.tituloEnviado}
          </h3>
          {resumo.resultado.status === "redirecionar" && (
            <p className={styles.nota}>{orcamento.confirmacao.textoWhatsapp}</p>
          )}
          {referencia && (
            <div className={styles.refResumo}>
              <div className={styles.miniatura}>
                <Image src={referencia.imagem.src} alt="" fill sizes="96px" quality={70} />
              </div>
              <p>
                <span>Referência</span>
                {referencia.nome} · {referencia.ambiente}
              </p>
            </div>
          )}
          <dl>
            {resumo.pedido.material && <><dt>Acabamento</dt><dd>{resumo.pedido.material}</dd></>}
            <dt>Nome</dt>
            <dd>{resumo.pedido.nome}</dd>
            <dt>Contato</dt>
            <dd>{resumo.pedido.contato}</dd>
            <dt>Cidade</dt>
            <dd>{resumo.pedido.cidade}</dd>
            <dt>O que transformar</dt>
            <dd>{resumo.pedido.descricao}</dd>
            {!referencia && (
              <>
                <dt>Referência</dt>
                <dd>Nenhuma</dd>
              </>
            )}
          </dl>
          <div className={styles.acoesResumo}>
            {resumo.resultado.status === "redirecionar" && (
              <a className={styles.primario} href={resumo.resultado.url} target="_blank" rel="noopener noreferrer">
                {orcamento.confirmacao.abrirDeNovo}
              </a>
            )}
            <button type="button" className={styles.secundario} onClick={() => setResumo(null)}>
              Editar pedido
            </button>
          </div>
        </div>
      ) : (
        <form onFocusCapture={() => iniciarPedido(true)} ref={formRef} className={styles.form} noValidate onSubmit={enviar}>
          <fieldset className={styles.referencia}>
            <legend>Projeto de referência</legend>
            <div className={styles.escolhida} aria-live="polite">
              {referencia ? (
                <>
                  <div className={styles.miniatura}>
                    <Image src={referencia.imagem.src} alt="" fill sizes="96px" quality={70} />
                  </div>
                  <p>
                    <span>{referencia.ambiente}</span>
                    {referencia.nome}
                  </p>
                </>
              ) : (
                <p className={styles.semRef}>Nenhum projeto escolhido. Você pode seguir sem referência.</p>
              )}
            </div>
            {material && <p>Acabamento de referência: <strong>{material}</strong></p>}
            <div className={styles.opcoes}>
              {portfolio.projetos.map((p) => (
                <label key={p.id} className={styles.opcao}>
                  <input
                    type="radio"
                    name="referencia"
                    value={p.id}
                    checked={referenciaId === p.id}
                    onChange={() => setReferenciaId(p.id)}
                  />
                  <span>{p.nome}</span>
                </label>
              ))}
              <label className={styles.opcao}>
                <input
                  type="radio"
                  name="referencia"
                  value=""
                  checked={referenciaId === null}
                  onChange={() => setReferenciaId(null)}
                />
                <span>{orcamento.semReferencia}</span>
              </label>
            </div>
            <button type="button" className={styles.link} onClick={voltarParaGaleria}>
              Rever os projetos na galeria
            </button>
          </fieldset>

          <div className={styles.campos}>
            <div className={styles.campo}>
              <label htmlFor="nome">Nome</label>
              <input
                id="nome"
                name="nome"
                autoComplete="name"
                value={campos.nome}
                onChange={(e) => alterar("nome", e.target.value)}
                onBlur={() => aoSair("nome")}
                aria-invalid={!!erros.nome}
                aria-describedby={descricaoDe("nome")}
              />
              {erros.nome && <p id="nome-erro" className={styles.erro}>{erros.nome}</p>}
            </div>

            <div className={styles.campo}>
              <label htmlFor="contato">Contato</label>
              <input
                id="contato"
                name="contato"
                autoComplete="email"
                inputMode="email"
                value={campos.contato}
                onChange={(e) => alterar("contato", e.target.value)}
                onBlur={() => aoSair("contato")}
                aria-invalid={!!erros.contato}
                aria-describedby={descricaoDe("contato", true)}
              />
              <p id="contato-dica" className={styles.dica}>E-mail ou WhatsApp com DDD.</p>
              {erros.contato && <p id="contato-erro" className={styles.erro}>{erros.contato}</p>}
            </div>

            <div className={styles.campo}>
              <label htmlFor="cidade">Cidade</label>
              <input
                id="cidade"
                name="cidade"
                autoComplete="address-level2"
                value={campos.cidade}
                onChange={(e) => alterar("cidade", e.target.value)}
                onBlur={() => aoSair("cidade")}
                aria-invalid={!!erros.cidade}
                aria-describedby={descricaoDe("cidade")}
              />
              {erros.cidade && <p id="cidade-erro" className={styles.erro}>{erros.cidade}</p>}
            </div>

            <div className={`${styles.campo} ${styles.largo}`}>
              <label htmlFor="descricao">O que você gostaria de transformar</label>
              <p id="descricao-dica" className={styles.dica}>
                O cômodo, o que incomoda hoje e como você quer usá-lo.
              </p>
              <textarea
                id="descricao"
                name="descricao"
                rows={5}
                maxLength={MAX_DESCRICAO + 50}
                value={campos.descricao}
                onChange={(e) => alterar("descricao", e.target.value)}
                onBlur={() => aoSair("descricao")}
                aria-invalid={!!erros.descricao}
                aria-describedby={descricaoDe("descricao", true)}
              />
              <p className={styles.contador} aria-hidden="true">
                {campos.descricao.length}/{MAX_DESCRICAO}
              </p>
              {erros.descricao && <p id="descricao-erro" className={styles.erro}>{erros.descricao}</p>}
            </div>
          </div>

          <div className={styles.envio}>
            <button type="submit" className={styles.primario}>
              {orcamento.botao}
            </button>
            <p className={styles.dica}>{orcamento.avisoEnvio}</p>
            {falha && (
              <p className={styles.erro} role="alert">
                {falha}
              </p>
            )}
          </div>
        </form>
      )}
    </section>
  );
}
