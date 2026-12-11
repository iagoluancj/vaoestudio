# Vão Estúdio — landing page conceitual

Landing page da Vão Estúdio, marca de arquitetura e interiores residenciais. Next.js 16 (App Router) + TypeScript,
CSS Modules, sem bibliotecas de interface.

Favicon: `src/app/icon.svg` (monograma VE). Projeto conceitual desenvolvido pela IR Softwares.

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção
```

## Onde mexer

| O que trocar | Onde |
| --- | --- |
| Textos, projetos, serviços, rodapé | `src/content/site.ts` |
| Fotografias (URL, dimensões, `alt`, crédito) | `src/content/site.ts` → `fotos` |
| Pontos explicativos sobre a foto da abertura | `src/content/site.ts` → `comparador.pontos` (x e y em fração da foto, de 0 a 1) |
| Zonas da proposta (desenho, etiqueta e explicação ao passar o mouse) | `src/content/site.ts` → `comparador.zonas` (desenho numa tela de 1200 × 800; etiqueta em fração da foto) |
| Recorte da foto no celular/computador | `src/components/Comparador.module.css` → `--fx` / `--fy` |
| Destino dos pedidos (WhatsApp do estúdio) | `src/lib/pedidos.ts` → `DESTINO_PEDIDOS` e `encaminharPedido` |
| Cores e fontes | `src/app/globals.css` (variáveis) e `src/app/layout.tsx` (Newsreader + Instrument Sans) |

### Trocar fotos

- Arquivos próprios: coloque em `public/fotos/` e use `src: "/fotos/nome.jpg"`.
- Outra URL remota: libere o domínio em `next.config.ts` (`images.remotePatterns`).
- Se trocar a foto da abertura, confira de novo `comparador.pontos` e `comparador.zonas`.
- Com uma foto real do "depois", feita do mesmo ponto, preencha `comparador.imagemProposta` e mude
  os rótulos para "Antes" e "Depois". O filtro de papel-manteiga só é aplicado quando as duas
  camadas usam a mesma imagem.

### Destino dos pedidos

O formulário chama apenas `encaminharPedido()` em `src/lib/pedidos.ts`. Hoje
`DESTINO_PEDIDOS = { modo: "whatsapp", numero: "5531998829951" }`: ao tocar em
"Enviar pelo WhatsApp", abre a conversa com o estúdio e a mensagem já escrita; o visitante só envia.

- Trocar o número: altere `numero` (só dígitos, com 55 e DDD).
- E-mail: `{ modo: "email", endpoint: "/api/pedidos" }` e crie essa rota repassando a um serviço de e-mail.
- Textos do botão e da confirmação: `src/content/site.ts` → `orcamento`.

## Comportamento

- Comparador: arrasto por mouse, toque (só gesto horizontal; a rolagem vertical continua livre) e
  teclado (setas, Shift+setas, Page Up/Down, Home/End).
- Os pontos explicativos só ficam visíveis e focáveis no lado da proposta.
- A foto da abertura é pré-carregada com prioridade alta; as da galeria carregam sob demanda.
- Animações respeitam `prefers-reduced-motion`.

Origem das imagens: ver `CREDITOS.md`.
