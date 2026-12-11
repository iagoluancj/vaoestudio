import { fotos } from "@/content/site";

export const pranchas = [
  { id: "aroeira", nome: "Casa Aroeira", ambiente: "Sala de estar", foto: fotos.aroeiraDepois,
    titulo: "Ler à janela", texto: "Um banco atravessa a janela. O carvalho leva o olhar até a biblioteca, enquanto o arco concentra a cor.",
    paleta: [["Marfim", "#e0d6bd"], ["Carvalho", "#ad8056"], ["Terracota", "#a2553c"]] },
  { id: "pitanga", nome: "Apartamento Pitanga", ambiente: "Quarto", foto: fotos.pitangaDepois,
    titulo: "Recolher ao fim do dia", texto: "Uma só parede reúne cabeceira, nichos e luz. A argila aquece a lateral e o linho suaviza o encontro com a madeira.",
    paleta: [["Linho", "#d4cabc"], ["Argila", "#ad735d"], ["Madeira", "#865b41"]] },
];

export type Prancha = typeof pranchas[number];
