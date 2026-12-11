"use client";

import { useEffect, useRef } from "react";
import { PapelJacaranda } from "./PapelJacaranda";
import s from "./Percurso.module.css";

const limitar = (n:number) => Math.max(0, Math.min(1,n));
const misturar = (a:number,b:number,p:number) => a+(b-a)*p;

export function Percurso() {
  const moldura=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const main=moldura.current!.closest("main")!;
    const parede=main.querySelector<HTMLElement>("#projetos")!;
    const trilho=parede.querySelector<HTMLElement>("[data-trilho]")!;
    const quadros=Array.from(trilho.children) as HTMLElement[];
    const folhas=moldura.current!.children as HTMLCollectionOf<HTMLElement>;
    const media=matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 580px)");
    function desenharLigacao(folha:HTMLElement, origem:DOMRect,destino:DOMRect,p:number,arco:boolean) {
      folha.hidden=false;
      const t=p*p*(3-2*p);
      // O vão ocupa o enquadramento por um instante antes de virar a primeira moldura.
      const pulso=arco?Math.sin(Math.PI*t)**2:0;
      const w=misturar(origem.width,destino.width,t)+pulso*innerWidth*.64;
      const h=misturar(origem.height,destino.height,t)+pulso*innerHeight*.38;
      const cx=misturar(origem.x+origem.width/2,destino.x+destino.width/2,t);
      const cy=misturar(origem.y+origem.height/2,destino.y+destino.height/2,t);
      // O contorno acompanha as dimensões reais das duas imagens.
      folha.style.width=w+"px";folha.style.height=h+"px";
      folha.style.transform=`translate3d(${cx-w/2}px,${cy-h/2}px,0) perspective(950px) rotateX(${arco?0:Math.sin(Math.PI*t)*24}deg) rotateZ(${arco?0:-3*t}deg)`;
      folha.style.borderRadius=arco?`${48*(1-t)}% ${48*(1-t)}% 0 0`:"1px";
      folha.style.opacity=String(Math.min(1,p*12,(1-p)*14));
    }
    let frame=0;
    function pintar(){
      frame=0;
      for(const folha of Array.from(folhas))folha.hidden=true;
      if(!media.matches)return;
      const paredeRect=parede.getBoundingClientRect();
      const palco=trilho.parentElement!;
      const alturaTopo=parseFloat(getComputedStyle(palco).top)||0;
      const percurso=paredeRect.height-palco.offsetHeight;
      const linear=limitar((alturaTopo-paredeRect.top)/Math.max(1,percurso))*(quadros.length-1);
      const trecho=Math.floor(linear);
      const passoLocal=limitar((linear-trecho-.09)/.82);
      const pos=trecho+passoLocal*passoLocal*(3-2*passoLocal);
      parede.querySelectorAll("[data-parada]").forEach((btn,i)=>{
        const atual=String(i===Math.round(pos));
        if(btn.getAttribute("aria-current")!==atual)btn.setAttribute("aria-current",atual);
      });
      const largura=quadros[0].offsetWidth, passo=quadros[1].offsetLeft-quadros[0].offsetLeft;
      const offset=(palco.clientWidth-largura)/2-passo*pos;
      trilho.style.transform=`translate3d(${offset}px,0,0)`;
      quadros.forEach((q,i)=>q.style.setProperty("--angulo",Math.max(-1,Math.min(1,i-pos))*-14+"deg"));
      const mesa=main.querySelector<HTMLElement>("[data-prancha]");
      const pares=[
        [main.querySelector<HTMLElement>("[data-vao]"),quadros[0].querySelector<HTMLElement>("[data-moldura]")],
        [quadros.at(-1)!.querySelector<HTMLElement>("[data-moldura]"),mesa],
      ];
      pares.forEach(([a,b],i)=>{
        if(!a||!b)return;
        // A última fotografia só transita depois da última parada, já fora da parede fixa.
        if(i===1 && (pos<1.999 || mesa?.dataset.prancha!=="aroeira"))return;
        const from=a.getBoundingClientRect(),to=b.getBoundingClientRect();
        const inicio=i===0 ? main.getBoundingClientRect().top+scrollY : scrollY+paredeRect.bottom-palco.offsetHeight-alturaTopo;
        const fim=scrollY+to.top+to.height/2-innerHeight*.5;
        const p=(scrollY-inicio)/Math.max(1,fim-inicio);
        if(p>0 && p<1 && fim>inicio){
          // Reaproveita exatamente a variante de imagem que a galeria já carregou.
          const imagem=(i===0?b:a).querySelector("img");
          if(!imagem?.complete || !imagem.naturalWidth)return;
          const folha=folhas[i];
          if(folha.dataset.foto!==imagem.currentSrc){
            folha.style.backgroundImage=`url("${imagem.currentSrc}")`;
            folha.dataset.foto=imagem.currentSrc;
          }
          desenharLigacao(folha,from,to,p,i===0);
        }
      });
      // O vegetal parte da mesa, registra o desenho sobre a fotografia e sai pela margem.
      const caso=main.querySelector<HTMLElement>("[data-jacaranda] figure");
      const estudo=main.querySelector<HTMLElement>("#estudio");
      if (mesa && caso && estudo) {
        const de=mesa.getBoundingClientRect(), para=caso.getBoundingClientRect();
        // Alinha com a foto ainda abaixo do centro, segura um instante e sai por
        // completo antes de a foto chegar ao centro da tela: o comparador centralizado fica limpo.
        const centro=para.top+para.height*.5;
        const inicio=de.bottom-innerHeight*.48, fim=centro-innerHeight*.74;
        const p=limitar(-inicio/Math.max(1,fim-inicio));
        const soltar=limitar((innerHeight*.69-centro)/(innerHeight*.15));
        // Volta a valer só quando o visitante retorna à mesa.
        if (p<=0) delete folhas[2].dataset.dispensada;
        if (p>0 && soltar<1 && !folhas[2].dataset.dispensada) {
          const t=p*p*(3-2*p), folha=folhas[2];
          folha.hidden=false;
          folha.style.width=misturar(de.width,para.width,t)+"px";
          folha.style.height=misturar(de.height,para.height,t)+"px";
          folha.style.transform=`translate3d(${misturar(de.x,para.x,t)-soltar*innerWidth*.78}px,${misturar(de.y,para.y,t)+soltar*innerHeight*.15}px,0) rotate(${(-5*(1-t))-soltar*12}deg)`;
          folha.style.opacity=String(Math.min(1,p*7)*(1-soltar)**2);
        }
      }
    }
    function agendar(){if(!frame)frame=requestAnimationFrame(pintar);}
    function configurar(){main.toggleAttribute("data-visita-guiada",media.matches);trilho.style.removeProperty("transform");agendar();}
    function ir(i:number){
      if(!media.matches)return;
      const palco=trilho.parentElement!;
      const y=scrollY+parede.getBoundingClientRect().top-parseFloat(getComputedStyle(palco).top)+(parede.offsetHeight-palco.offsetHeight)*i/(quadros.length-1);
      window.scrollTo({top:y,behavior:"instant"});
    }
    function focar(e:FocusEvent){const i=quadros.findIndex(q=>q.contains(e.target as Node));if(i!==-1&&media.matches){const r=quadros[i].getBoundingClientRect();if(r.left<0||r.right>innerWidth)ir(i);}}
    function navegar(e:MouseEvent){const btn=(e.target as Element).closest<HTMLElement>("[data-parada]");if(btn)ir(Number(btn.dataset.parada));}
    // Gesto no comparador do Jacarandá: a folha sai na hora e fica fora durante a interação.
    function dispensar(e:Event){const folha=folhas[2];if(!(e.target as Element).closest("[data-jacaranda]")||!folha)return;folha.dataset.dispensada="1";folha.hidden=true;}
    main.addEventListener("comparador:interacao",dispensar);
    const ro=new ResizeObserver(agendar);ro.observe(main);ro.observe(trilho);
    configurar();window.addEventListener("scroll",agendar,{passive:true});window.addEventListener("resize",agendar);media.addEventListener("change",configurar);
    parede.addEventListener("focusin",focar);parede.addEventListener("click",navegar);
    return ()=>{delete main.dataset.visitaGuiada;cancelAnimationFrame(frame);ro.disconnect();window.removeEventListener("scroll",agendar);window.removeEventListener("resize",agendar);media.removeEventListener("change",configurar);parede.removeEventListener("focusin",focar);parede.removeEventListener("click",navegar);main.removeEventListener("comparador:interacao",dispensar);};
  },[]);
  return <div ref={moldura} className={s.passagem} aria-hidden="true">
    <div hidden className={s.prova}/><div hidden className={s.prova}/>
    <div className={s.vegetal} hidden><PapelJacaranda/></div>
  </div>;
}
