import { comparador, comparadorDestaque, estudio, outroCaso } from "@/content/site";
import { TracoServico } from "@/components/TracoServico";
import { Percurso } from "@/components/Percurso";
import { Visita } from "@/components/Visita";
import Link from "next/link";
import { Comparador } from "@/components/Comparador";
import { Orcamento } from "@/components/Orcamento";
import { Caderno } from "./materiais/Caderno";
import { Portfolio } from "@/components/Portfolio";
import styles from "./page.module.css";

export default function Home() {
  return (
      <main id="conteudo">
        <Percurso />
        <Visita />

        <Portfolio />

        <Caderno />

        {comparadorDestaque && (
          <section data-jacaranda="" className={styles.outroCaso} aria-labelledby="outro-caso-titulo">
            <div className={styles.outroCasoTexto}>
              <p className={styles.sobretitulo}>{outroCaso.sobretitulo}</p>
              <h2 id="outro-caso-titulo">{outroCaso.titulo}</h2>
              <p>{outroCaso.texto}</p>
            </div>
            <Comparador config={comparador} acompanharRolagem />
          </section>
        )}

        <section className={styles.estudio} id="estudio" aria-labelledby="estudio-titulo">
          <p className={styles.sobretitulo}>O estúdio</p>
          <h2 id="estudio-titulo">{estudio.titulo}</h2>
          <div className={styles.estudioTexto}>
            {estudio.texto.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <div className={styles.servicos}>
            <h3>Serviços</h3>
            <dl>
              {estudio.servicos.map((s, i) => (
                <div key={s.nome}>
                  <dt><TracoServico indice={i}/>{s.nome}</dt>
                  <dd>{s.descricao}</dd>
                </div>
              ))}
            </dl>
            <Link className={styles.guia} href="/servicos">Qual serviço faz sentido para minha casa? ↗</Link>
          </div>
        </section>

        <Orcamento />
      </main>
  );
}
