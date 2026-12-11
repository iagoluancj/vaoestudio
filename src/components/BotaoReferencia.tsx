"use client";

import { usePedido } from "./PedidoContext";

export function BotaoReferencia({
  projetoId,
  className,
  children,
}: {
  projetoId: string | null;
  className?: string;
  children: React.ReactNode;
}) {
  const { pedirComReferencia } = usePedido();
  return (
    <button type="button" className={className} onClick={() => pedirComReferencia(projetoId)}>
      {children}
    </button>
  );
}
