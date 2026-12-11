import { Caderno } from "./Caderno";

export const metadata = {
  title: "Mesa de referências · Vão Estúdio",
  description: "Escolha um ambiente e monte uma prancha de cores para seu projeto de interiores.",
};

export default function Materiais() {
  return <main id="conteudo"><Caderno pagina /></main>;
}
