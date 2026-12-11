"use client";
import { useEffect, useRef, useState } from "react";
import * as T from "three";
import { fotos } from "@/content/site";
import { salaAroeira } from "./salaAroeira";
import s from "./Maquete.module.css";

const etapas=["Ambiente vazio","Marcenaria","Sala mobiliada"];
export function Maquete() {
  const [etapa, escolher] = useState(2);
  const tempos = useRef<number[]>([]);
  function interromper() {
    tempos.current.forEach(clearTimeout);
    tempos.current = [];
  }
  const [indisponivel, informar]=useState(false);
  const palco=useRef<HTMLDivElement>(null);
  const atualizar=useRef<((etapa:number)=>void)|null>(null);
  useEffect(()=>{
    const host=palco.current!;
    let renderer:T.WebGLRenderer;
    try{renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:"low-power"});}
    catch{const aviso=requestAnimationFrame(()=>informar(true));return ()=>cancelAnimationFrame(aviso);}
    const cena=new T.Scene(), camera=new T.OrthographicCamera();
    const telaCompacta = window.matchMedia("(max-width: 760px) and (pointer: coarse)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, telaCompacta ? 1.25 : 1.6));
    renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    host.appendChild(renderer.domElement);
    const partes=salaAroeira();cena.add(...Object.values(partes));
    cena.add(new T.HemisphereLight("#fff5de","#c3b4a1",2.0));
    const sol=new T.DirectionalLight("#fff1d7",2.6);sol.position.set(4,8,5);sol.castShadow=true;
    Object.assign(sol.shadow.camera,{left:-6,right:6,top:6,bottom:-6});sol.shadow.camera.updateProjectionMatrix();
    sol.shadow.mapSize.set(1024,1024);sol.shadow.normalBias=.022;cena.add(sol);
    const chao=new T.Mesh(new T.PlaneGeometry(200,200),new T.ShadowMaterial({opacity:.16}));chao.rotation.x=-Math.PI/2;chao.position.y=-.27;chao.receiveShadow=true;cena.add(chao);
    let ang=-.16,alvo=ang,elev=.51,frames=0,montagem=1;
    const reduzir=window.matchMedia("(prefers-reduced-motion: reduce)");
    function quadro(){
      frames=0;ang=reduzir.matches?alvo:ang+(alvo-ang)*.19;
      if (montagem < 1) renderer.shadowMap.needsUpdate = true;
      montagem=Math.min(1,montagem+.065);
      partes.moveis.position.y=(1-montagem)**2*.6;
      camera.position.set(10*Math.cos(elev)*Math.sin(ang),1.1+10*Math.sin(elev),10*Math.cos(elev)*Math.cos(ang));
      camera.lookAt(0,1.12,0);renderer.render(cena,camera);
      if(Math.abs(ang-alvo)>.001||montagem<1)agendar();
    }
    function agendar(){if(!frames)frames=requestAnimationFrame(quadro);}
    atualizar.current=n=>{const entrou=n===2&&!partes.moveis.visible;
      renderer.shadowMap.needsUpdate = true;
      partes.marcenaria.visible=n>=1;partes.moveis.visible=n===2;montagem=entrou&&!reduzir.matches?0:1;agendar();};
    const ajustar=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
      const razao=w/h,altura=Math.max(6.9,9.0/razao);
      Object.assign(camera,{left:-altura*razao/2,right:altura*razao/2,top:altura/2,bottom:-altura/2,near:.1,far:100});
      camera.updateProjectionMatrix();renderer.setSize(w,h,false);agendar();};
    if (!reduzir.matches) {
      tempos.current = [
        window.setTimeout(() => escolher(0), 0),
        window.setTimeout(() => escolher(1), 540),
        window.setTimeout(() => escolher(2), 1250),
      ];
    }
    function concluir() { interromper(); escolher(2); }
    reduzir.addEventListener("change", concluir);
    const ro=new ResizeObserver(ajustar);ro.observe(host);ajustar();
    let gesto:{id:number;x:number;y:number;inicioX:number;inicioY:number;arrastou:boolean}|null=null;
    function iniciar(e:PointerEvent){if(!e.isPrimary||e.button!==0)return;gesto={id:e.pointerId,x:e.clientX,y:e.clientY,inicioX:e.clientX,inicioY:e.clientY,arrastou:false};host.setPointerCapture(e.pointerId);}
    function mover(e:PointerEvent){if(!gesto||gesto.id!==e.pointerId)return;
      const dx = Math.abs(e.clientX - gesto.inicioX), dy = Math.abs(e.clientY - gesto.inicioY);
      if (!gesto.arrastou && e.pointerType === "touch" && dy > 6 && dy > dx) {
        gesto = null;
        return;
      }
      if (Math.hypot(dx, dy) > 6) gesto.arrastou = true;
      if(gesto.arrastou){alvo-=(e.clientX-gesto.x)*.009;elev=T.MathUtils.clamp(elev+(e.clientY-gesto.y)*.005,.16,1.18);agendar();}
      gesto.x=e.clientX;gesto.y=e.clientY;}
    function soltar(e:PointerEvent){if(gesto?.id!==e.pointerId)return;if(!gesto.arrastou&&e.type==="pointerup"){alvo+=Math.PI/8;agendar();}gesto=null;}
    function tecla(e:KeyboardEvent){if(!["ArrowLeft","ArrowRight","Enter"," "].includes(e.key))return;e.preventDefault();alvo+=(e.key==="ArrowLeft"?-1:1)*Math.PI/8;agendar();}
    host.addEventListener("pointerdown",iniciar);host.addEventListener("pointermove",mover);host.addEventListener("pointerup",soltar);host.addEventListener("pointercancel",soltar);host.addEventListener("keydown",tecla);
    return ()=>{interromper();reduzir.removeEventListener("change", concluir);atualizar.current=null;ro.disconnect();cancelAnimationFrame(frames);
      host.removeEventListener("pointerdown",iniciar);host.removeEventListener("pointermove",mover);host.removeEventListener("pointerup",soltar);host.removeEventListener("pointercancel",soltar);host.removeEventListener("keydown",tecla);
      const materiais=new Set<T.Material>();cena.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();for(const m of [o.material].flat())materiais.add(m);}});
      materiais.forEach(m=>{if(m instanceof T.MeshStandardMaterial)m.map?.dispose();m.dispose();});sol.shadow.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();};
  },[]);
  useEffect(()=>{atualizar.current?.(etapa);},[etapa]);
  return <div className={s.maquete} onPointerDownCapture={interromper} onKeyDownCapture={interromper}><header><p>Casa Aroeira / Modelo de interiores</p><h2>A sala em <em>camadas.</em></h2></header>
    <div ref={palco} className={s.palco} tabIndex={indisponivel?-1:0} role={indisponivel?"img":"button"} aria-label={indisponivel?"Fotografia da sala mobiliada":"Maquete da Casa Aroeira. Clique, arraste ou use as setas para girar."}
      style={indisponivel?{backgroundImage:"url("+fotos.aroeiraDepois.src+")"}:undefined}/>
    {indisponivel?<p className={s.aviso}>A visualização 3D requer WebGL. Esta é a fotografia de referência.</p>:
    <div className={s.etapas} role="group" aria-label="Etapa da montagem">{etapas.map((nome,i)=><button key={nome} aria-pressed={etapa===i} onClick={()=>{interromper();escolher(i);}}>{nome}</button>)}</div>}
  </div>;
}
