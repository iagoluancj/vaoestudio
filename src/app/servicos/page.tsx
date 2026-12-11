import { TracoServico } from "@/components/TracoServico";
import Image from "next/image";
import Link from "next/link";
import { estudio, fotos } from "@/content/site";
import s from "./servicos.module.css";

export const metadata = {title:"Serviços de interiores · Vão Estúdio"};
const guias = [
  ["interiores","Vou reformar um ambiente inteiro.","Layout, iluminação e materiais são pensados em conjunto. A posição da mesa, por exemplo, orienta tanto o tamanho da passagem quanto o ponto de luz.","Separe uma planta ou um croqui e liste o que precisa continuar no ambiente."],
  ["layout","Quero aproveitar os móveis que já tenho.","O estudo começa pelos percursos e pelos horários de uso. Comparamos posições de sofá, mesa e armários para equilibrar convivência e circulação.","Fotografe o cômodo de dois ângulos e anote as medidas dos móveis que pretende manter."],
  ["marcenaria","Preciso guardar mais sem ocupar a passagem.","O desenho parte do que será guardado. Profundidades, vãos e aberturas são definidos considerando o alcance das mãos e o espaço para abrir cada porta.","Liste os itens de maior volume e mostre onde ficam tomadas, janelas e rodapés."],
  ["iluminacao","O ambiente funciona de dia, mas à noite incomoda.","Leitura, preparo de alimentos e descanso pedem luz em posições diferentes. O estudo organiza essas cenas e identifica onde sombras ou reflexos atrapalham o uso.","Faça uma foto com as luzes acesas e conte onde você sente falta de luz."],
  ["obra","Já tenho o projeto e preciso acompanhar a execução.","Nas visitas combinadas, confrontamos o desenho com o que está sendo executado. As decisões sobre materiais e encontros entre peças podem ser tratadas antes da próxima etapa.","Tenha em mãos o projeto, o estágio atual da obra e o cronograma disponível."],
];

export default function Servicos() {
  return <main id="conteudo" className={s.guia}><header><div><p>Serviços de interiores</p><h1>Por onde sua casa pede <em>uma mudança?</em></h1></div><div className={s.foto}><Image src={fotos.pitangaDepois.src} alt={fotos.pitangaDepois.alt} fill sizes="(min-width:800px) 55vw, 100vw" preload/></div></header>
    <div className={s.lista}>{guias.map(([id,pergunta,como,preparar],i)=><article key={id} id={id}>
      <div><TracoServico indice={i}/><p>{estudio.servicos[i].nome}</p><h2>{pergunta}</h2></div><div><p>{como}</p><p><strong>Para a primeira conversa</strong><br/>{preparar}</p><Link href="/#orcamento">Conversar com o estúdio ↗</Link></div>
    </article>)}</div>
  </main>;
}
