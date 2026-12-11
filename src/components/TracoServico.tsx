import s from "./TracoServico.module.css";

// Cada croqui apresenta o serviço com a linguagem gráfica de um desenho técnico.
const desenhos = [
  ["M5 38V8h36v30H26m-9 0H5 M23 8v13h18 M23 27v11","M17 38v-9a9 9 0 0 1 9 9"],
  ["M6 26V16q0-3 3-3h29q3 0 3 3v10 M7 23h32v10H7z M9 33v4m28-4v4","M23 14v9 M4 24v7m38-7v7"],
  ["M5 8h36v31H5z M17 8v31m12-31v31 M5 23h36","M8 19h6m6-7v8m3-8v8m9 12h6m-6 3h6"],
  ["M23 4v9 M9 24q3-12 14-12t14 12z M18 25a5 5 0 0 0 10 0","M23 34v7m-9-10-5 7m23-7 5 7"],
  ["M4 37h39 M7 36V15l13-7 13 7v21 M7 15l13 7 13-7 M20 22v14","M35 6h7m-3-3v26m-4-4 4 4 4-4"],
];

export function TracoServico({indice}:{indice:number}) {
  return <svg className={s.croqui} viewBox="0 0 48 46" aria-hidden="true" focusable="false">
    {desenhos[indice]?.map(d=><path key={d} pathLength="1" d={d}/>)}
  </svg>;
}
