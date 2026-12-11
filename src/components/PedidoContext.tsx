"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

export type CamposPedido = {
  nome: string;
  contato: string;
  cidade: string;
  descricao: string;
};

type Ctx = {
  material: string | null;
  setMaterial: (valor: string | null) => void;
  referenciaId: string | null;
  setReferenciaId: (id: string | null) => void;
  campos: CamposPedido;
  setCampo: (campo: keyof CamposPedido, valor: string) => void;
  /** Escolhe um projeto e leva o visitante ao formulário. */
  pedirComReferencia: (id: string | null) => void;
  /** Volta à galeria mantendo o que já foi preenchido. */
  voltarParaGaleria: () => void;
};

const PedidoContext = createContext<Ctx | null>(null);

function irPara(id: string) {
  const alvo = document.getElementById(id);
  if (!alvo) return;
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  alvo.scrollIntoView({ behavior: reduzir ? "auto" : "smooth", block: "start" });
  // O foco vai para o título da seção, sem novo salto de rolagem.
  alvo.focus({ preventScroll: true });
}

export function PedidoProvider({ children }: { children: React.ReactNode }) {
  const [material, setMaterial] = useState<string | null>(null);
  const [referenciaId, mudarReferencia] = useState<string | null>(null);
  const [campos, setCampos] = useState<CamposPedido>({ nome: "", contato: "", cidade: "", descricao: "" });

  const setReferenciaId = useCallback((id: string | null) => {
    mudarReferencia(id);
    setMaterial(null);
  }, []);

  const setCampo = useCallback((campo: keyof CamposPedido, valor: string) => {
    setCampos((c) => ({ ...c, [campo]: valor }));
  }, []);

  const pedirComReferencia = useCallback((id: string | null) => {
    setReferenciaId(id);
    requestAnimationFrame(() => irPara("orcamento-titulo"));
  }, [setReferenciaId]);

  const voltarParaGaleria = useCallback(() => irPara("projetos-titulo"), []);

  const value = useMemo(
    () => ({ material, setMaterial, referenciaId, setReferenciaId, campos, setCampo, pedirComReferencia, voltarParaGaleria }),
    [material, referenciaId, setReferenciaId, campos, setCampo, pedirComReferencia, voltarParaGaleria],
  );

  return <PedidoContext.Provider value={value}>{children}</PedidoContext.Provider>;
}

export function usePedido() {
  const ctx = useContext(PedidoContext);
  if (!ctx) throw new Error("usePedido precisa de <PedidoProvider>");
  return ctx;
}
