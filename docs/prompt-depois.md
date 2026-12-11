# Gerar o "depois" da sala com IA

## 1. Baixe a foto atual (o "antes")

Abra https://unsplash.com/photos/tTAS_B7mxI8 e clique em **Baixar gratuitamente**.

## 2. Gere o "depois"

Use uma IA que **edita** a foto enviada, não uma que cria do zero:
- **Gemini** (gemini.google.com, modelo de imagem "Nano Banana"), que costuma manter melhor a perspectiva; ou
- **ChatGPT** (pedindo para editar a imagem).

Envie a foto e cole o prompt abaixo. Ele está em inglês porque esses modelos seguem
instruções de edição com mais precisão assim.

```
Edit this exact photo. This is a renovation "after" photo of the same room, taken from the exact same camera position.

KEEP EXACTLY THE SAME (do not move, resize or redraw):
- camera position, lens, framing, perspective and aspect ratio (3:2)
- the small high window on the right wall, its size and position
- walls, ceiling tiles, the wood wainscoting, floor, room proportions
- the large painting on the back wall, same place
- natural daylight coming from the window

CHANGE ONLY THE FURNITURE AND LIGHTING, as an interior designer's finished project:
- Right side, under the window: a reading corner. Replace the current armchair with a light oak
  reading armchair with linen cushion, a small side table and a slim brass floor reading lamp
  turned on, warm light, right next to the armchair.
- Left side: a lighter, clean linen sofa in warm off-white, in the same place as the current sofa.
- Center: a round light-wood coffee table, in the same place as the current table, nothing under it.
- Add one round upholstered pouf in terracotta and one extra small armchair facing the sofa,
  so the seating area clearly fits six people.
- A natural jute rug, larger, under the seating area.
- Keep a clear free path on the floor between the coffee table and the reading armchair.
- Tidy, styled, editorial interior magazine look, Brazilian contemporary residential style,
  warm ivory, graphite and terracotta palette, soft natural light, photorealistic.

Do not add people, text, logos or watermarks. Do not change the camera angle.
```

Dicas:
- Se a IA mudar o ângulo ou a janela, peça de novo: "keep the exact same camera angle and window, only change the furniture".
- Gere 2 ou 3 versões e escolha a que mais coincide com a original ao sobrepor.

## 3. Coloque no projeto

Salve as duas imagens em `public/fotos/`:
- `sala-antes.jpg` — a foto baixada da Unsplash
- `sala-depois.jpg` — a imagem gerada

Depois é só avisar: eu ajusto os pontos (luminária, mesa) e as etiquetas para o que aparecer
no "depois" e confiro o alinhamento no celular e no computador.
