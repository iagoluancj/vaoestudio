"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./Virada.module.css";

export function Virada() {
  const rota = usePathname();
  const anterior = useRef(rota);
  const papel = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (rota === anterior.current) return;
    anterior.current = rota;
    const reduzir = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduzir.matches || location.hash || !papel.current) return;
    const animacao = papel.current.animate([
      { transform: "translateX(-4%) skewX(-8deg)", opacity: .94 },
      { transform: "translateX(25%) skewX(-8deg)", opacity: .91, offset: .3 },
      { transform: "translateX(115%) skewX(-3deg)", opacity: 0 },
    ], { duration: 660, easing: "cubic-bezier(.45,.05,.17,1)" });
    const parar = () => animacao.cancel();
    reduzir.addEventListener("change", parar);
    return () => { parar(); reduzir.removeEventListener("change", parar); };
  }, [rota]);

  return <div aria-hidden="true" className={styles.moldura}><div ref={papel} className={styles.papel}/></div>;
}
