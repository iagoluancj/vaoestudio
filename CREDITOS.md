# Origem das imagens

Todas as fotografias vêm da Unsplash, com a [Licença Unsplash](https://unsplash.com/license)
(uso comercial e não comercial gratuito, sem exigência de atribuição). Os arquivos não foram
baixados: são servidos por `images.unsplash.com`
e otimizados pelo `next/image`.

| Uso na página | Arquivo | Autor | Página original |
| --- | --- | --- | --- |
| Abertura (comparador) e Apartamento Jacarandá | `photo-1773098587088-f0a3aaab48a8` | Franco Debartolo | https://unsplash.com/photos/tTAS_B7mxI8 |
| Casa Ipê (cozinha) | `photo-1628797285815-453c1d0d21e3` | Sosey Interiors | https://unsplash.com/photos/YABErdnJPGc |
| Apartamento Pitanga (quarto), antes | `photo-1792630861961-b32f5ff4e701` | Josh Lemmon | https://unsplash.com/photos/12OhyKSsIHI |

## Sobre o comparador

- **Antes**: a fotografia original de Franco Debartolo (Unsplash), sem alteração.
- **Depois**: `public/fotos/sala-depois.jpg`, gerada por IA (edição da foto original, mesmo ponto
  de câmera) com o prompt de `docs/prompt-depois.md`. Também é a foto do Apartamento Jacarandá na galeria.

As posições dos pontos e etiquetas estão em `src/content/site.ts` (`comparador.pontos` e
`comparador.zonas`). Se a imagem do depois mudar, confira-as de novo.

Os projetos da galeria são conceituais: as fotografias são de banco de imagens e não mostram obras do estúdio. Os créditos não aparecem na página (a licença não exige atribuição); ficam registrados aqui.

## Abertura: Casa Aroeira

- **Antes**: "Sala de estar espaçosa e vazia com janela em saca", de Josh Lemmon (Unsplash),
  https://unsplash.com/photos/ESFqmq3V4_o, sem alteração.
- **Depois**: `public/fotos/destaque-depois.jpg`, gerada por IA a partir dessa foto, com o prompt de
  `docs/prompt-destaque.md`. Também é a foto da Casa Aroeira na galeria.
- O Apartamento Jacarandá saiu da galeria e ficou só na seção "Outro caso".

## Apartamento Pitanga

- **Antes**: quarto vazio de Josh Lemmon (Unsplash), https://unsplash.com/photos/12OhyKSsIHI, sem alteração.
- **Depois**: `public/fotos/pitanga-depois.jpg`, gerada por IA a partir dessa foto, com o prompt de `docs/prompt-pitanga.md`.
