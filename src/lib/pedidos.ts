/**
 * PONTO ÚNICO DE INTEGRAÇÃO DOS PEDIDOS DE ORÇAMENTO
 *
 * O formulário chama apenas `encaminharPedido`. Para mudar o destino dos
 * pedidos, altere `DESTINO_PEDIDOS` abaixo. Nenhum outro arquivo precisa mudar.
 *
 *  - "whatsapp":     abre uma conversa com o número do estúdio e a mensagem
 *                    pronta (wa.me). O visitante confere e toca em enviar.
 *  - "email":        envia para uma rota de API própria (ex.: /api/pedidos)
 *                    que repassa a um serviço de e-mail. A rota ainda não existe.
 *  - "demonstracao": não envia nada; útil para testes.
 */

export type Pedido = {
  material?: string | null;
  nome: string;
  contato: string;
  cidade: string;
  descricao: string;
  referencia: { id: string; nome: string; ambiente: string } | null;
};

export type ResultadoEncaminhamento =
  | { status: "demonstracao"; mensagem: string }
  | { status: "redirecionar"; url: string; mensagem: string }
  | { status: "enviado"; mensagem: string };

type Destino =
  | { modo: "demonstracao" }
  | { modo: "whatsapp"; numero: string /* só dígitos, com DDI 55 e DDD */ }
  | { modo: "email"; endpoint: string };

/** WhatsApp da Vão Estúdio: (31) 99882-9951 */
export const DESTINO_PEDIDOS: Destino = { modo: "whatsapp", numero: "5531998829951" };

export function montarMensagem(p: Pedido): string {
  return [
    `Olá, Vão Estúdio! Meu nome é ${p.nome} e gostaria de um orçamento.`,
    "",
    `Cidade: ${p.cidade}`,
    `Contato: ${p.contato}`,
    p.referencia
      ? `Referência: ${p.referencia.nome} (${p.referencia.ambiente})`
      : "Referência: nenhuma",
    "",
    ...(p.material ? [`Acabamento de referência: ${p.material}`] : []),
    `O que quero transformar: ${p.descricao}`,
  ].join("\n");
}

/**
 * Devolve o resultado na hora para WhatsApp e demonstração (assim a janela do
 * WhatsApp abre dentro do clique e não é bloqueada) e uma Promise para e-mail.
 */
export function encaminharPedido(
  p: Pedido,
): ResultadoEncaminhamento | Promise<ResultadoEncaminhamento> {
  const mensagem = montarMensagem(p);

  switch (DESTINO_PEDIDOS.modo) {
    case "demonstracao":
      return { status: "demonstracao", mensagem };

    case "whatsapp":
      return {
        status: "redirecionar",
        url: `https://wa.me/${DESTINO_PEDIDOS.numero}?text=${encodeURIComponent(mensagem)}`,
        mensagem,
      };

    case "email": {
      const { endpoint } = DESTINO_PEDIDOS;
      return fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(p),
      }).then((resposta) => {
        if (!resposta.ok) throw new Error("Não foi possível enviar o pedido.");
        return { status: "enviado" as const, mensagem };
      });
    }
  }
}
