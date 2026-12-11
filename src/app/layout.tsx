import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { PedidoProvider } from "@/components/PedidoContext";
import { Virada } from "@/components/Virada";
import { Redes } from "@/components/Redes";
import styles from "./page.module.css";

const titulo = Newsreader({
  variable: "--fonte-titulo",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const texto = Instrument_Sans({
  variable: "--fonte-texto",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vão Estúdio · Arquitetura de interiores",
  description:
    "Interiores residenciais desenhados a partir de como a casa é usada. Veja a sala que lê de dia e recebe à noite.",
};

export const viewport: Viewport = {
  themeColor: "#f5f0e6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`}>
      <body><PedidoProvider>
        <a className="pular" href="#conteudo">Pular para o conteúdo</a>
        <header className={styles.cabecalho}>
          <Link href="/" className={styles.marca} aria-label="Vão Estúdio, início">Vão <em>Estúdio</em></Link>
          <nav aria-label="Principal"><ul>
            <li><Link href="/#projetos">Projetos</Link></li>
            <li><Link href="/servicos">Serviços</Link></li>
            <li><Link href="/#orcamento" className={styles.navDestaque}>Orçamento</Link></li>
          </ul></nav>
        </header>
        <Virada />
        {children}
        <footer className="site-footer">
          <div className="marca-footer"><Link href="/" className={styles.marca}>Vão <em>Estúdio</em></Link><p>Arquitetura de interiores residenciais</p></div>
          <nav aria-label="Rodapé" className="mapa-footer"><Link href="/#projetos">Projetos</Link><Link href="/materiais">Mesa de referências</Link><Link href="/#estudio">Estúdio</Link><Link href="/servicos">Serviços</Link><Link href="/#orcamento">Orçamento</Link></nav>
          <Redes />
          <small>© 2026 Vão Estúdio</small>
        </footer>
      </PedidoProvider></body>
    </html>
  );
}
