(function () {
  const NOMES_CATEGORIA = {
    estampas: "Estampas",
    overlays: "Overlays",
    aleatorios: "Designs Aleatórios"
  };

  // Escreve texto com segurança (sem interpretar HTML)
  function el(tag, attrs, filhos) {
    const e = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (k === "texto") e.textContent = v;
      else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v);
    });
    (filhos || []).forEach((f) => f && e.appendChild(f));
    return e;
  }

  function botaoComprar(p, classe) {
    if (p.link) {
      return el("a", { class: "botao " + classe, href: p.link, target: "_blank", rel: "noopener", texto: "Comprar" });
    }
    return el("span", { class: "botao botao-off", texto: "Em breve" });
  }

  function criarCard(p) {
    const imgBtn = el("button", { class: "card-img", type: "button", "aria-label": "Ver detalhes de " + p.nome }, [
      el("img", { src: p.imagem || "imagens/exemplo-aleatorio.svg", alt: p.nome, loading: "lazy" }),
      p.novo ? el("span", { class: "etiqueta-novo", texto: "Novo" }) : null
    ]);
    imgBtn.addEventListener("click", () => abrirJanela(p));

    const titulo = el("h3", { texto: p.nome });
    const card = el("article", { class: "card" }, [
      imgBtn,
      el("div", { class: "card-corpo" }, [
        titulo,
        el("p", { texto: p.descricao || "" }),
        el("div", { class: "card-rodape" }, [
          el("p", { class: "preco", texto: p.preco || "Ver preço" }),
          botaoComprar(p, p.categoria === "overlays" ? "botao-verde" : "botao-rosa")
        ])
      ])
    ]);
    card.dataset.busca = [p.nome, p.descricao, NOMES_CATEGORIA[p.categoria]].join(" ").toLowerCase();
    return card;
  }

  // ---------- Janela do produto ----------
  const janela = document.getElementById("janela");
  function abrirJanela(p) {
    document.getElementById("janela-img").src = p.imagem || "";
    document.getElementById("janela-img").alt = p.nome;
    document.getElementById("janela-cat").textContent = NOMES_CATEGORIA[p.categoria] || "";
    document.getElementById("janela-nome").textContent = p.nome;
    document.getElementById("janela-desc").textContent = p.descricao || "";
    document.getElementById("janela-preco").textContent = p.preco || "Ver preço";
    const comprar = document.getElementById("janela-comprar");
    if (p.link) {
      comprar.href = p.link;
      comprar.textContent = "Comprar";
      comprar.className = "botao botao-rosa";
    } else {
      comprar.removeAttribute("href");
      comprar.textContent = "Em breve";
      comprar.className = "botao botao-off";
    }
    if (typeof janela.showModal === "function") janela.showModal();
  }
  janela.querySelector(".janela-fechar").addEventListener("click", () => janela.close());
  janela.addEventListener("click", (e) => { if (e.target === janela) janela.close(); });

  // ---------- Montar listas ----------
  const listas = document.querySelectorAll("[data-lista]");
  listas.forEach((lista) => {
    const tipo = lista.dataset.lista;
    const itens = tipo === "destaques"
      ? PRODUTOS.filter((p) => p.destaque)
      : PRODUTOS.filter((p) => p.categoria === tipo);

    if (tipo === "destaques" && itens.length === 0) {
      document.getElementById("destaques").hidden = true;
      return;
    }
    if (itens.length === 0) {
      lista.appendChild(el("p", { class: "vazio", texto: "Novidades chegando em breve ✿" }));
      return;
    }
    itens.forEach((p) => lista.appendChild(criarCard(p)));
  });

  // ---------- Busca ----------
  const busca = document.getElementById("busca");
  const buscaVazia = document.getElementById("busca-vazia");
  busca.addEventListener("input", () => {
    const termo = busca.value.trim().toLowerCase();
    let achados = 0;
    document.querySelectorAll(".card").forEach((c) => {
      const mostra = !termo || c.dataset.busca.includes(termo);
      c.hidden = !mostra;
      if (mostra && !c.closest("#destaques")) achados++;
    });
    document.querySelectorAll(".secao [data-lista]").forEach((lista) => {
      const secao = lista.closest(".secao");
      const temCards = lista.querySelector(".card");
      if (!temCards) { secao.hidden = !!termo; return; }
      secao.hidden = termo && !lista.querySelector(".card:not([hidden])");
    });
    buscaVazia.hidden = !(termo && achados === 0);
  });

  // ---------- Textos da loja e redes ----------
  document.getElementById("nome-loja").textContent = LOJA.nome;
  document.getElementById("rodape-nome").textContent = LOJA.nome;
  document.getElementById("slogan").textContent = LOJA.slogan;
  document.getElementById("ano").textContent = new Date().getFullYear();

  const REDES = {
    tiktok: "🎵 TikTok",
    youtube: "▶️ YouTube",
    instagram: "📸 Instagram",
    whatsapp: "💬 WhatsApp",
    email: "✉️ E-mail"
  };
  const redesBox = document.getElementById("redes");
  Object.entries(REDES).forEach(([chave, rotulo]) => {
    let url = (LOJA.redes || {})[chave];
    if (!url) return;
    if (chave === "email" && !url.startsWith("mailto:")) url = "mailto:" + url;
    redesBox.appendChild(el("a", { class: "rede", href: url, target: "_blank", rel: "noopener", texto: rotulo }));
  });

  // ---------- Menu no celular ----------
  const menuBotao = document.querySelector(".menu-botao");
  const menu = document.querySelector(".menu");
  menuBotao.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    menuBotao.setAttribute("aria-expanded", aberto);
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("aberto")));
})();
