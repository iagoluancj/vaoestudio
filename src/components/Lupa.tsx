"use client";

import { useEffect, useRef, useState } from "react";
import s from "./Lupa.module.css";

export function Lupa({ nome, antes }: { nome: string; antes: boolean }) {
  const [ativa, ativar] = useState(false);
  const area = useRef<HTMLDivElement>(null);
  const gatilho = useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    if (!ativa || !area.current) return;
    const el=area.current;
    const foto=el.parentElement!;
    const imagem=foto.querySelectorAll<HTMLImageElement>(":scope > img")[antes ? 1 : 0];
    if (!imagem) return;
    let x=.54, y=.48;
    function desenhar(){
      const w=el.clientWidth, h=el.clientHeight, raio=Math.min(w*.2,83);
      if(!w||!h) return;
      const cx=Math.max(raio,Math.min(w-raio,x*w)),cy=Math.max(raio,Math.min(h-raio,y*h));
      el.style.setProperty("--diametro",2*raio+"px");
      el.style.setProperty("--x",cx-raio+"px");el.style.setProperty("--y",cy-raio+"px");
      el.style.setProperty("--bx",raio-x*w*2+"px");el.style.setProperty("--by",raio-y*h*2+"px");
      el.style.setProperty("--largura",w*2+"px");el.style.setProperty("--altura",h*2+"px");
      el.style.setProperty("--fonte",`url("${imagem.currentSrc||imagem.src}")`);
    }
    function apontar(e:PointerEvent){const r=el.getBoundingClientRect();x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));desenhar();}
    function tecla(e:KeyboardEvent){
      if(e.key==="Escape"){ativar(false);gatilho.current?.focus();return;}
      if(!["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(e.key))return;
      e.preventDefault();x=Math.max(0,Math.min(1,x+(e.key==="ArrowRight"?.06:e.key==="ArrowLeft"?-.06:0)));
      y=Math.max(0,Math.min(1,y+(e.key==="ArrowDown"?.06:e.key==="ArrowUp"?-.06:0)));desenhar();
    }
    const ro=new ResizeObserver(desenhar);ro.observe(el);desenhar();el.focus({preventScroll:true});
    el.addEventListener("pointermove",apontar);el.addEventListener("pointerdown",apontar);el.addEventListener("keydown",tecla);imagem.addEventListener("load",desenhar);
    return ()=>{ro.disconnect();el.removeEventListener("pointermove",apontar);el.removeEventListener("pointerdown",apontar);el.removeEventListener("keydown",tecla);imagem.removeEventListener("load",desenhar);};
  },[ativa,antes]);
  return <>
    <button ref={gatilho} className={s.botao} type="button" aria-label={`${ativa?"Fechar":"Abrir"} lupa de detalhes de ${nome}`} aria-pressed={ativa} onClick={()=>ativar(!ativa)}>
      <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6 M7 10h6"/></svg>{ativa?"Fechar lupa":"Ver textura"}
    </button>
    {ativa&&<div ref={area} tabIndex={0} className={s.campo} role="group" aria-label="Lupa de duas vezes. Toque na imagem, mova o ponteiro ou use as setas. Escape fecha."><div className={s.lente}><i/></div></div>}
  </>;
}
