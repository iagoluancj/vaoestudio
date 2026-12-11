import type { Prancha } from "./pranchas";

/** Cartão vertical em resolução própria para guardar junto às referências da obra. */
export async function baixarPrancha(item: Prancha, indice: number) {
  const foto = new Image();
  foto.src = item.foto.src;
  await Promise.all([foto.decode(), document.fonts.ready]);
  const folha = document.createElement("canvas");
  folha.width = 1080;
  folha.height = 1350;
  const ctx = folha.getContext("2d");
  if (!ctx) throw new Error("Canvas indisponível");
  ctx.fillStyle = "#f8f5ec";
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.fillStyle = "#32362f";
  ctx.font = "28px sans-serif";
  ctx.fillText("Vão Estúdio", 56, 76);
  ctx.textAlign = "right";
  ctx.fillText(item.ambiente, 1024, 76);
  ctx.textAlign = "left";
  ctx.font = "italic 76px Georgia";
  ctx.fillText(item.nome, 56, 188, 968);
  ctx.drawImage(foto, 56, 240, 968, 646);
  ctx.font = "36px Georgia";
  ctx.fillText(item.titulo, 56, 962);
  item.paleta.forEach(([nome, cor], i) => {
    const x = 56 + i * 326;
    ctx.fillStyle = cor;
    ctx.fillRect(x, 1020, 314, 150);
    ctx.fillStyle = "#32362f";
    ctx.font = i === indice ? "bold 27px sans-serif" : "27px sans-serif";
    ctx.fillText(nome, x, 1214);
  });
  ctx.font = "25px sans-serif";
  ctx.fillText("Acabamento escolhido  /  " + item.paleta[indice][0], 56, 1290);
  const blob = await new Promise<Blob | null>(resolve => folha.toBlob(resolve, "image/jpeg", 0.93));
  if (!blob) throw new Error("Imagem indisponível");
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "vao-" + item.id + "-" + indice + ".jpg";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}
