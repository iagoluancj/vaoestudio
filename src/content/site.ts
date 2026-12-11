/**
 * Conteúdo editável da landing page da Vão Estúdio.
 *
 * Tudo o que aparece na página sai daqui: textos, projetos, fotografias,
 * pontos explicativos do comparador e desenhos da proposta ilustrada.
 *
 * TROCAR UMA FOTO
 *   1. Coloque o arquivo em /public/fotos (ex.: /fotos/sala-antes.jpg) ou use
 *      uma URL de images.unsplash.com.
 *   2. Atualize `src`, `width`, `height` e `credito` da imagem abaixo.
 *   3. No comparador, as coordenadas (x, y) dos pontos e dos desenhos são
 *      frações da foto original (0 = borda esquerda/superior, 1 = direita/inferior).
 *      Se a foto mudar, confira os pontos de novo.
 */

export type Imagem = {
  src: string;
  width: number;
  height: number;
  alt: string;
  credito: { autor: string; url: string; licenca: string };
};

export type PontoExplicativo = {
  id: string;
  /** Nome curto do elemento, lido por leitores de tela no botão. */
  rotulo: string;
  /** Uma frase sobre o que o elemento resolve. */
  texto: string;
  /** Posição sobre a foto, em fração da imagem original (0 a 1). */
  x: number;
  y: number;
};

export type ZonaProposta = {
  id: string;
  etiqueta: string;
  titulo: string;
  texto: string;
  desenho: string;
  estilo: "cheia" | "hachura" | "seta";
  x: number;
  y: number;
};

export type Projeto = {
  id: string;
  nome: string;
  ambiente: string;
  necessidade: string;
  imagem: Imagem;
  /** Recorte da foto na galeria (largura / altura). Sem valor, usa a proporção original. */
  recorte?: string;
  /** Foto do antes, mostrada em miniatura no canto da foto principal. */
  antes?: Imagem;
};

const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

/* ------------------------------------------------------------------ */
/* Fotografias                                                         */
/* ------------------------------------------------------------------ */

export const fotos = {
  sala: {
    src: unsplash("photo-1773098587088-f0a3aaab48a8"),
    width: 1200,
    height: 800,
    alt: "Sala comprida com sofá bege à esquerda, mesa de centro redonda sobre tapete, luminária de piso e poltrona de madeira sob uma janela alta à direita.",
    credito: {
      autor: "Franco Debartolo",
      url: "https://unsplash.com/photos/tTAS_B7mxI8",
      licenca: "Licença Unsplash",
    },
  },
  cozinha: {
    src: unsplash("photo-1628797285815-453c1d0d21e3"),
    width: 1000,
    height: 1500,
    alt: "Cozinha clara com ilha de madeira maciça, bancos altos e pendente de palha sobre a bancada.",
    credito: {
      autor: "Sosey Interiors",
      url: "https://unsplash.com/photos/YABErdnJPGc",
      licenca: "Licença Unsplash",
    },
  },
  quarto: {
    src: unsplash("photo-1784318519037-7ee0b1668e95"),
    width: 1200,
    height: 800,
    alt: "Quarto com parede inteira revestida em tom terroso, cama baixa de madeira com roupa de linho, almofada listrada em terracota e piso de tábuas claras.",
    credito: {
      autor: "Clay Banks",
      url: "https://unsplash.com/photos/9MbWyxGzvD0",
      licenca: "Licença Unsplash",
    },
  },
  salaDepois: {
    src: "/fotos/sala-depois.jpg",
    width: 2496,
    height: 1664,
    alt: "A mesma sala depois do projeto: sofá em L claro, poltrona de madeira, pufe terracota e mesa redonda sobre tapete de juta; sob a janela, poltrona de leitura com luminária dourada acesa.",
    credito: {
      autor: "Vão Estúdio (imagem gerada por IA a partir da foto original)",
      url: "",
      licenca: "Própria",
    },
  },
  aroeiraAntes: {
    src: "/fotos/aroeira-antes.jpg",
    width: 1200,
    height: 800,
    alt: "Sala comprida e vazia antes do projeto: paredes cinza, piso escuro, janela em bay window à direita, arco e porta ao fundo.",
    credito: {
      autor: "Josh Lemmon",
      url: "https://unsplash.com/photos/ESFqmq3V4_o",
      licenca: "Unsplash License",
    },
  },
  aroeiraDepois: {
    src: "/fotos/destaque-depois.jpg",
    width: 2496,
    height: 1664,
    alt: "A mesma sala depois do projeto: paredes marfim, piso de carvalho claro, estante de madeira do piso ao teto, sofá curvo bouclé, mesa de travertino, banco terracota na janela e arco pintado de terracota ao fundo.",
    credito: {
      autor: "Vão Estúdio (imagem gerada por IA a partir da foto original)",
      url: "",
      licenca: "Própria",
    },
  },
  pitangaAntes: {
    src: "https://images.unsplash.com/photo-1792630861961-b32f5ff4e701",
    width: 1200,
    height: 800,
    alt: "O quarto antes do projeto: vazio, paredes cinza, janela pequena e alta e ventilador de teto.",
    credito: {
      autor: "Josh Lemmon",
      url: "https://unsplash.com/photos/12OhyKSsIHI",
      licenca: "Unsplash License",
    },
  },
  pitangaDepois: {
    src: "/fotos/pitanga-depois.jpg",
    width: 2496,
    height: 1664,
    alt: "O mesmo quarto depois do projeto: parede ripada de carvalho do piso ao teto emoldurando a janela, nichos iluminados como criados-mudos, cama de linho, parede lateral cor de argila com escrivaninha suspensa e sanca de luz.",
    credito: {
      autor: "Vão Estúdio (imagem gerada por IA a partir da foto original)",
      url: "",
      licenca: "Própria",
    },
  },
} satisfies Record<string, Imagem>;

/* ------------------------------------------------------------------ */
/* Abertura e comparador                                               */
/* ------------------------------------------------------------------ */

export const abertura = {
  titulo: "Uma sala, duas formas de viver.",
  problema:
    "Uma sala comprida precisava acomodar a leitura junto à janela e, à noite, abrir espaço para receber amigos.",
  dica: "Arraste a linha sobre a foto para ver o antes e o depois.",
  dicaToque: "Arraste a linha para os lados para comparar.",
};

export const comparador = {
  sobretitulo: "Projeto Jacarandá · Sala de estar",
  /**
   * Antes: a foto original. Depois: a mesma sala gerada por IA a partir dela,
   * do mesmo ponto de câmera (ver docs/prompt-depois.md).
   * Quando as duas imagens são diferentes, os rótulos viram "Antes" e "Depois"
   * e os desenhos sobre a foto saem. Se trocar a imagem do depois, confira
   * as posições de `pontos` e das etiquetas em `zonas`.
   * Se usar a mesma foto nos dois lados, volta o modo "proposta ilustrada".
   */
  imagem: fotos.sala,
  imagemProposta: fotos.salaDepois as Imagem,
  rotuloAntes: "Ambiente",
  rotuloDepois: "Proposta ilustrada",
  /** Posição inicial do divisor, em % da largura visível. */
  posicaoInicial: 22,
  pontos: [
    {
      id: "luminaria",
      rotulo: "Luminária de piso junto à poltrona",
      texto:
        "Com a luz de leitura ao lado da poltrona, o canto da janela continua útil depois que o sol vai embora.",
      x: 0.651,
      y: 0.26,
    },
    {
      id: "mesa",
      rotulo: "Mesa de centro redonda",
      texto:
        "Redonda e sem quinas, a mesa fica ao alcance do sofá, da poltrona e do pufe sem travar a passagem.",
      x: 0.475,
      y: 0.622,
    },
  ] satisfies PontoExplicativo[],
  /**
   * Zonas desenhadas na proposta. Ao passar o mouse (ou tocar) na etiqueta,
   * a zona se destaca e a explicação aparece.
   *  - `desenho`: caminho SVG em pixels de uma tela de 1200 × 800 (mesma proporção da foto).
   *  - `x`, `y`: posição da etiqueta, em fração da foto (0 a 1).
   *  - `estilo`: "cheia" (área preenchida), "hachura" (área listrada) ou "seta" (linha com setas).
   */
  zonas: [
    {
      id: "estar",
      etiqueta: "estar · 6 lugares",
      titulo: "Estar para seis",
      texto: "Sofá em L, poltrona e pufe terracota em volta da mesa redonda: seis lugares, todos de frente para a conversa.",
      desenho: "M 0 612 L 688 592 L 700 726 L 0 772 Z",
      estilo: "hachura",
      x: 0.42,
      y: 0.88,
    },
    {
      id: "passagem",
      etiqueta: "passagem 90 cm",
      titulo: "Passagem livre de 90 cm",
      texto: "Entre a mesa e a poltrona fica uma faixa livre larga o bastante para atravessar a sala com uma bandeja.",
      desenho: "M 708 786 C 712 720, 722 650, 736 598",
      estilo: "seta",
      x: 0.62,
      y: 0.78,
    },
    {
      id: "leitura",
      etiqueta: "canto de leitura",
      titulo: "Canto de leitura",
      texto: "Poltrona, luminária e janela ficam juntas num canto próprio, fora do caminho de quem chega.",
      desenho: "M 738 552 L 1200 548 L 1200 692 L 722 662 Z",
      estilo: "cheia",
      x: 0.83,
      y: 0.89,
    },
  ] satisfies ZonaProposta[],
};

export type ConfigComparador = typeof comparador;

/**
 * Antes e depois da ABERTURA (transformação grande): Casa Aroeira.
 * Antes: foto da Unsplash. Depois: gerada por IA a partir dela (docs/prompt-destaque.md).
 * Se for `null`, a abertura volta a usar o Jacarandá (`comparador`) e a seção
 * "Outro caso" some.
 */
export const comparadorDestaque: ConfigComparador | null = {
  sobretitulo: "Projeto Aroeira · Sala de estar",
  imagem: fotos.aroeiraAntes,
  imagemProposta: fotos.aroeiraDepois,
  rotuloAntes: "Antes",
  rotuloDepois: "Depois",
  posicaoInicial: 22,
  pontos: [
    {
      id: "banco",
      rotulo: "Banco de leitura na janela",
      texto:
        "A janela virou um banco estofado de ponta a ponta: lugar de ler com luz natural e assento extra quando a casa enche.",
      x: 0.7,
      y: 0.68,
    },
    {
      id: "luminaria",
      rotulo: "Luminária de leitura em latão",
      texto: "Fixada no canto do banco, a luz de leitura segura o canto da janela depois que o sol vai embora.",
      x: 0.83,
      y: 0.555,
    },
    {
      id: "pendente",
      rotulo: "Pendente de papel",
      texto: "Uma luz grande e difusa no centro marca o estar e deixa a sala acolhedora à noite, sem ofuscar.",
      x: 0.43,
      y: 0.35,
    },
  ] satisfies PontoExplicativo[],
  zonas: [
    {
      id: "estar",
      etiqueta: "estar · 6 lugares",
      titulo: "Estar para seis",
      texto:
        "Sofá curvo, poltrona de palhinha, poltrona bouclé e o banco da janela: seis lugares em volta da mesa de travertino.",
      desenho: "",
      estilo: "hachura",
      x: 0.5,
      y: 0.9,
    },
    {
      id: "arco",
      etiqueta: "arco em terracota",
      titulo: "Cor só no arco",
      texto: "Pintar apenas o interior do arco dá profundidade ao corredor e conversa com o banco da janela.",
      desenho: "",
      estilo: "cheia",
      x: 0.345,
      y: 0.56,
    },
    {
      id: "estante",
      etiqueta: "estante do piso ao teto",
      titulo: "Estante do piso ao teto",
      texto: "A parede cega virou biblioteca: livros, cerâmicas e plantas organizados em marcenaria de carvalho.",
      desenho: "",
      estilo: "cheia",
      x: 0.1,
      y: 0.62,
    },
  ] satisfies ZonaProposta[],
};

/** Seção mais abaixo com o antes e depois do Jacarandá. */
export const outroCaso = {
  sobretitulo: "Outro caso · Apartamento Jacarandá",
  titulo: "Às vezes, reorganizar basta.",
  texto:
    "Mesmas paredes, mesma janela. Trocamos móveis e luz para criar um canto de leitura e lugar para seis pessoas.",
};

/* ------------------------------------------------------------------ */
/* Estúdio e serviços                                                  */
/* ------------------------------------------------------------------ */

export const estudio = {
  titulo: "Desenhamos a casa a partir de como ela é usada.",
  texto: [
    "A Vão Estúdio projeta interiores residenciais. Antes de escolher um móvel, observamos a luz, os caminhos e os hábitos de quem mora.",
    "Decidimos o que fica, o que sai e o que muda de lugar. Só então desenhamos o resto.",
  ],
  servicos: [
    { nome: "Projeto de interiores", descricao: "Do levantamento ao detalhamento, para um cômodo ou a casa inteira." },
    { nome: "Consultoria de layout", descricao: "Uma visita e um desenho para reorganizar o que você já tem." },
    { nome: "Marcenaria sob medida", descricao: "Armários, estantes e bancadas detalhados para fabricação." },
    { nome: "Iluminação residencial", descricao: "Luz de tarefa, de leitura e de ambiente, pensada por cena." },
    { nome: "Acompanhamento de obra", descricao: "Visitas e decisões em obra para o desenho chegar inteiro." },
  ],
};

/* ------------------------------------------------------------------ */
/* Portfólio                                                           */
/* ------------------------------------------------------------------ */

export const portfolio = {
  titulo: "Estudos de interiores",
  introducao: "Três casas, três perguntas diferentes. Cada desenho começou por uma necessidade concreta.",
  acao: "Quero algo assim no meu espaço",
  projetos: [
    {
      id: "aroeira",
      nome: "Casa Aroeira",
      ambiente: "Sala de estar",
      necessidade: "Ler junto à janela durante o dia e receber seis amigos à noite, numa sala comprida e sem graça.",
      imagem: fotos.aroeiraDepois,
      antes: fotos.aroeiraAntes,
    },
    {
      id: "ipe",
      nome: "Casa Ipê",
      ambiente: "Cozinha",
      necessidade: "Uma ilha de madeira que serve ao preparo pela manhã e vira mesa quando a família chega.",
      imagem: fotos.cozinha,
    },
    {
      id: "pitanga",
      nome: "Apartamento Pitanga",
      ambiente: "Quarto",
      necessidade: "Uma janela pequena e alta, nenhum armário. A parede inteira virou marcenaria: cabeceira, nichos e luz.",
      imagem: fotos.pitangaDepois,
      antes: fotos.pitangaAntes,
    },
  ] as Projeto[],
};

/* ------------------------------------------------------------------ */
/* Pedido de orçamento                                                 */
/* ------------------------------------------------------------------ */

export const orcamento = {
  titulo: "Conte o que você quer transformar",
  introducao: "Quatro informações bastam para começarmos a conversa.",
  semReferencia: "Sem referência",
  botao: "Enviar pelo WhatsApp",
  avisoEnvio: "O WhatsApp abre com sua mensagem pronta. É só conferir e enviar.",
  confirmacao: {
    tituloWhatsapp: "Sua mensagem está pronta no WhatsApp",
    textoWhatsapp: "Confira o texto na conversa com o estúdio e toque em enviar. Respondemos por lá.",
    tituloEnviado: "Pedido enviado",
    abrirDeNovo: "Abrir o WhatsApp de novo",
  },
};
