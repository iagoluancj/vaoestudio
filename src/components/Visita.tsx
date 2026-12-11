"use client";

import { Revelacao } from "./Revelacao";
import { useState } from "react";
import { comparador, comparadorDestaque } from "@/content/site";
import { Comparador } from "./Comparador";
import { BotaoReferencia } from "./BotaoReferencia";
import dynamic from "next/dynamic";
const Maquete = dynamic(() => import("./Maquete").then(m => m.Maquete), { loading: () => <div className={s.carregando}>Carregando maquete…</div> });
import s from "./Visita.module.css";

const modos = ["Fotografia", "Antes e depois", "Maquete 3D"] as const;

export function Visita() {
  const [modo, escolher] = useState<typeof modos[number]>("Fotografia");
  return <section className={s.visita} aria-label="Visita à Casa Aroeira">
    {modo !== "Fotografia" && <h1 className="sr-only">Visita à Casa Aroeira</h1>}
    {modo === "Fotografia" && <div className={s.capa}>
      <Revelacao/>
      <div className={s.sombra}/>
      <p className={s.ficha}>Casa Aroeira <span>/</span> Interiores residenciais</p>
      <div className={s.chamada}><h1>Uma sala,<br/><em>duas formas de viver.</em></h1><p>Um banco para ler à janela. Seis lugares quando a casa enche.</p>
      <BotaoReferencia projetoId="aroeira" className={s.pedir}>Quero um projeto assim ↗</BotaoReferencia></div>
    </div>}
    {modo === "Antes e depois" && <div className={s.comparacao}><div><p>Casa Aroeira</p><h2>Antes e depois.</h2><p>Arraste a linha e toque nos detalhes para descobrir como a sala mudou.</p></div><Comparador config={comparadorDestaque ?? comparador}/></div>}
    {modo === "Maquete 3D" && <Maquete/>}
    <div className={s.barra}><span>Explore o ambiente</span><div role="group" aria-label="Modo de visualização">{modos.map((m,i)=><button key={m} aria-pressed={modo===m} onClick={()=>escolher(m)}><b aria-hidden="true">{["◉","◐","◇"][i]}</b>{m}</button>)}</div></div>
  </section>;
}

