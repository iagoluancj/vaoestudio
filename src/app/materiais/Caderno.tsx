"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePedido } from "@/components/PedidoContext";
import { pranchas } from "./pranchas";
import { baixarPrancha } from "./baixarPrancha";
import s from "./mesa.module.css";

export function Caderno({ pagina = false }: { pagina?: boolean }) {
  const [projeto, trocar] = useState(0);
  const [anterior, guardarAnterior] = useState<number | null>(null);
  const [fotoPronta, confirmarFoto] = useState(false);
  const [tom, selecionar] = useState(2);
  const [erro, avisar] = useState("");
  const item = pranchas[projeto];
  const { setReferenciaId, setMaterial } = usePedido();
  const Titulo = pagina ? "h1" : "h2";

  function escolherAmbiente(i: number) {
    if (i === projeto) return;
    guardarAnterior(matchMedia("(prefers-reduced-motion: reduce)").matches ? null : projeto);
    confirmarFoto(false);
    trocar(i);
    selecionar(2);
    avisar("");
  }
  return <section className={s.mesa} aria-labelledby="mesa-titulo">
    <div className={s.controle}>
      <p className={s.kicker}>Ateliê de interiores</p>
      <Titulo id="mesa-titulo">Mesa de<br/><em>referências.</em></Titulo>
      <p className={s.intro}>Escolha um ambiente e a cor que você levaria para casa. Guarde a composição ou use-a para conversar com o estúdio.</p>
      <fieldset><legend>Ambiente</legend><div className={s.opcoes}>{pranchas.map((p,i)=>
        <button key={p.id} aria-pressed={i===projeto} onClick={()=>escolherAmbiente(i)}>{p.ambiente}</button>)}</div></fieldset>
      <fieldset><legend>Acabamento de referência</legend><div className={s.tons}>{item.paleta.map(([nome,cor],i)=>
        <button key={nome} aria-pressed={i===tom} onClick={()=>selecionar(i)}><i style={{background:cor}}/>{nome}</button>)}</div></fieldset>
    </div>
    <figure className={s.composicao}>
      <div className={s.folha} key={item.id}>
        <div className={s.imagem} data-prancha={item.id}><Image onLoad={()=>confirmarFoto(true)} onError={()=>guardarAnterior(null)} src={item.foto.src} alt={item.foto.alt} loading={pagina ? "eager" : "lazy"} fill sizes="(min-width: 850px) 44vw, 85vw"/>
          {anterior !== null && <div aria-hidden="true" className={s.provaAnterior} data-pronta={fotoPronta} onAnimationEnd={()=>guardarAnterior(null)}>
            <Image src={pranchas[anterior].foto.src} alt="" fill sizes="(min-width: 850px) 44vw, 85vw"/>
          </div>}
        </div>
        <figcaption><strong>{item.nome}</strong><span>{item.ambiente}</span></figcaption>
      </div>
      <div className={s.leque} aria-hidden="true">{item.paleta.map(([nome,cor],i)=><span key={nome} data-escolhido={i===tom} style={{background:cor}}/>)}</div>
      <span className={s.amostra}>{item.paleta[tom][0]}</span>
    </figure>
    <div className={s.acoes}><div aria-live="polite"><h3>{item.titulo}</h3><p>{item.texto}</p></div>
      <div><Link href="/#orcamento" onClick={()=>{setReferenciaId(item.id);setMaterial(item.paleta[tom][0]);}}>Levar ao meu orçamento ↗</Link>
      <button onClick={async()=>{try{await baixarPrancha(item,tom);avisar("");}catch{avisar("Não foi possível gerar a imagem. Tente novamente.");}}}>Baixar prancha JPG ↓</button>{erro && <p role="alert">{erro}</p>}</div>
    </div>
  </section>;
}
