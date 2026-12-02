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
    tiktok: "https://www.tiktok.com/@floriinhaas",
    youtube: "https://www.youtube.com/@Floriinhaas",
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
    imagem: "imagens/exemplo-estampa.svg",
    link: "",
    destaque: true,
    novo: false
  },
  {
    categoria: "estampas",
    nome: "Coleção Streetwear — 10 estampas",
    descricao: "10 estampas no estilo streetwear em preto, branco e vermelho.",
    preco: "",
    imagem: "imagens/exemplo-estampa.svg",
    link: "",
    destaque: false,
    novo: false
  },
  {
    categoria: "estampas",
    nome: "Gatinhos Pretos de Natal",
    descricao: "Pack de estampas de gatos pretos com itens natalinos.",
    preco: "",
    imagem: "imagens/exemplo-estampa.svg",
    link: "",
    destaque: true,
    novo: true
  },
  {
    categoria: "estampas",
    nome: "Gatinhos Laranjas de Natal",
    descricao: "Pack de estampas de gatos laranjas em poses natalinas.",
    preco: "",
    imagem: "imagens/exemplo-estampa.svg",
    link: "",
    destaque: false,
    novo: true
  },
  {
    categoria: "estampas",
    nome: "Natal Minimalista — 6 estampas",
    descricao: "Árvore, bengala de doce, boneco de neve, rena, meia e estrela em preto e vermelho.",
    preco: "",
    imagem: "imagens/exemplo-estampa.svg",
    link: "",
    destaque: false,
    novo: true
  },

  // ---------- OVERLAYS ----------
  {
    categoria: "overlays",
    nome: "Overlay para live (exemplo)",
    descricao: "Troque por um overlay seu: moldura de câmera, telas de início, pausa e fim.",
    preco: "",
    imagem: "imagens/exemplo-overlay.svg",
    link: "",
    destaque: true,
    novo: false
  },
  {
    categoria: "overlays",
    nome: "Pack de alertas (exemplo)",
    descricao: "Troque por um pack seu: alertas de seguidor, inscrito e presentes.",
    preco: "",
    imagem: "imagens/exemplo-overlay.svg",
    link: "",
    destaque: false,
    novo: false
  },

  // ---------- DESIGNS ALEATÓRIOS ----------
  {
    categoria: "aleatorios",
    nome: "Design avulso (exemplo)",
    descricao: "Wallpapers, adesivos, ícones, artes para posts… tudo o que não for estampa nem overlay.",
    preco: "",
    imagem: "imagens/exemplo-aleatorio.svg",
    link: "",
    destaque: false,
    novo: false
  }
];
