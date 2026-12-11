"use client";

import Image from "next/image";
import { useState } from "react";
import { fotos } from "@/content/site";
import s from "./Revelacao.module.css";

// Traçados no enquadramento original da Casa Aroeira (760 × 507).
const linhas = [
  "M0 18 76 155 313 181 760 58 M0 63 67 172 M68 172 64 408",
  "M208 302 208 228 Q208 193 250 196 Q307 196 311 225 L311 299 M244 279 244 214 283 214 283 279 Z",
  "M436 334 438 184 756 119 M439 324 757 380 757 409 436 345 Z M499 326 502 180 M659 351 662 148 M691 357 693 138",
  "M9 90 61 155 61 408 0 467 M5 153 60 185 M3 214 59 227 M3 275 58 268 M2 344 58 311 M1 415 58 354",
  "M327 98 327 151 M278 177 Q280 156 327 151 Q367 156 375 176 Q371 196 329 200 Q283 195 278 177 Z",
  "M107 405 Q92 351 122 341 Q162 317 208 314 Q270 303 308 306 Q341 308 344 343 L340 354 Q314 342 276 351 Q197 368 142 415 Q119 428 107 405 Z",
  "M257 390 C259 366 371 355 391 380 C409 404 285 429 258 399 Z M296 411 297 434 Q325 451 349 425 L350 408",
  "M425 393 Q427 372 451 375 Q452 348 495 345 Q531 338 532 368 L520 416 Q512 446 468 437 Q427 430 425 393 Z",
  "M93 414 193 393 201 402 111 430 143 501 M111 420 213 448 278 405 286 411 227 469 122 442",
];

export function Revelacao() {
  const [antes, prontoAntes] = useState(false);
  const [depois, prontoDepois] = useState(false);
  const [sessao, repetir] = useState(0);
  return <>
    <div className={s.quadro} aria-hidden="true" key={sessao} data-pronto={antes && depois}>
      <Image src={fotos.aroeiraDepois.src} alt="" fill sizes="100vw" preload onLoad={()=>prontoDepois(true)} />
      <div className={s.passado}><Image src={fotos.aroeiraAntes.src} alt="" fill sizes="100vw" loading="eager" onLoad={()=>prontoAntes(true)} /></div>
      <div className={s.calque}><div className={s.papel}/>
        <svg viewBox="0 0 760 507" className={s.traco} fill="none">{linhas.map((d,i)=>
          <path key={d} d={d} pathLength="1" style={{animationDelay:(.45+i*.065)+"s"}}/>)}</svg>
      </div>
      <i className={s.regua}/><span data-vao="" className={s.vao}/>
    </div>
    <button className={s.rever} type="button" onClick={()=>repetir(n=>n+1)} aria-label="Rever a transformação da sala"><span aria-hidden="true">⟲</span> Rever transformação</button>
  </>;
}
