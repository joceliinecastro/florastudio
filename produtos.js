/* =========================================================
   FLORA STUDIO — ARQUIVO DE PRODUTOS
   É só este arquivo que você edita para publicar coisas novas.
   Veja o passo a passo no README.md.
   ========================================================= */

const LOJA = {
  nome: "Flora Studio",
  slogan: "Estampas, overlays e designs feitos com carinho para você criar, vestir e transmitir.",

  // Links das redes. Deixe "" (vazio) para esconder um botão.
  redes: {
    tiktok: "",
    youtube: "",
    instagram: "https://www.instagram.com/joceliinecastro/",
    whatsapp: "",   // ex.: "https://wa.me/5568999999999"
    email: ""       // ex.: "contato@florastudio.com"
  }
};

/* ---------------------------------------------------------
   PRODUTOS
   categoria: "estampas" | "overlays" | "aleatorios"
   nome:      nome do produto
   descricao: texto curto (aparece no card e na janela do produto)
   preco:     ex.: "R$ 19,90"  (deixe "" para mostrar "Ver preço")
   imagem:    caminho da imagem, ex.: "imagens/meu-produto.png"
   link:      link de compra (Kiwify, Hotmart, Mercado Livre, WhatsApp...)
   destaque:  true para aparecer também em "Destaques" no topo
   novo:      true para mostrar a etiqueta "Novo"
   --------------------------------------------------------- */

const PRODUTOS = [
  // ---------- ESTAMPAS ----------
  {
    categoria: "estampas",
    nome: "Pack Minimalista — 50 estampas",
    descricao: "50 estampas minimalistas em preto e branco, prontas para camisetas, ecobags e canecas.",
    preco: "",
    imagem: "imagens/pack-minimalista.svg",
    link: "",
    destaque: true,
    novo: false
  },
  {
    categoria: "estampas",
    nome: "Coleção Streetwear — 10 estampas",
    descricao: "10 estampas no estilo streetwear em preto, branco e vermelho.",
    preco: "",
    imagem: "imagens/colecao-streetwear.svg",
    link: "",
    destaque: false,
    novo: false
  },
  {
    categoria: "estampas",
    nome: "Gatinhos Pretos de Natal",
    descricao: "Pack de estampas de gatos pretos com itens natalinos.",
    preco: "",
    imagem: "imagens/gatinhos-pretos-natal.svg",
    link: "",
    destaque: true,
    novo: true
  },
  {
    categoria: "estampas",
    nome: "Gatinhos Laranjas de Natal",
    descricao: "Pack de estampas de gatos laranjas em poses natalinas.",
    preco: "",
    imagem: "imagens/gatinhos-laranjas-natal.svg",
    link: "",
    destaque: false,
    novo: true
  },
  {
    categoria: "estampas",
    nome: "Natal Minimalista — 6 estampas",
    descricao: "Árvore, bengala de doce, boneco de neve, rena, meia e estrela em preto e vermelho.",
    preco: "",
    imagem: "imagens/natal-minimalista.svg",
    link: "",
    destaque: false,
    novo: true
  },

  // ---------- OVERLAYS ----------
  {
    categoria: "overlays",
    nome: "Overlay para Live",
    descricao: "Moldura de câmera e telas de início, pausa e fim em rosa e verde.",
    preco: "",
    imagem: "imagens/overlay-live.svg",
    link: "",
    destaque: true,
    novo: false
  },
  {
    categoria: "overlays",
    nome: "Pack de Alertas",
    descricao: "Alertas de novo seguidor, novo inscrito e presentes recebidos.",
    preco: "",
    imagem: "imagens/pack-alertas.svg",
    link: "",
    destaque: false,
    novo: false
  },

  // ---------- DESIGNS ALEATÓRIOS ----------
  {
    categoria: "aleatorios",
    nome: "Designs Avulsos",
    descricao: "Wallpapers, adesivos e artes para posts.",
    preco: "",
    imagem: "imagens/design-avulso.svg",
    link: "",
    destaque: false,
    novo: false
  }
];
