# ✿ Flora Studio

Site da loja de design Flora Studio: **Estampas**, **Overlays** e **Designs Aleatórios**.

Site no ar: https://joceliinecastro.github.io/florastudio/

---

## Como publicar um produto novo (direto pelo GitHub, sem programar)

### 1. Envie a imagem
1. No repositório, abra a pasta **`imagens`**.
2. Clique em **Add file → Upload files** e arraste a imagem (PNG, JPG ou WEBP).
3. Use um nome simples, sem espaços nem acentos. Exemplo: `gatinhos-natal.png`.
4. Clique em **Commit changes**.

> Dica: imagens **quadradas** (ex.: 1080×1080) ficam mais bonitas nos cards.

### 2. Cadastre o produto
1. Abra o arquivo **`produtos.js`** e clique no lápis ✏️ (Edit).
2. Copie um bloco de produto existente, de `{` até `},`, e cole logo abaixo.
3. Troque as informações:

```js
  {
    categoria: "estampas",            // "estampas", "overlays" ou "aleatorios"
    nome: "Nome do produto",
    descricao: "Uma frase sobre o produto.",
    preco: "R$ 19,90",                // ou "" para mostrar "Ver preço"
    imagem: "imagens/gatinhos-natal.png",
    link: "https://link-de-compra",   // Kiwify, Hotmart, WhatsApp... ("" = botão "Em breve")
    destaque: true,                   // true = aparece também em ⭐ Destaques
    novo: true                        // true = etiqueta "Novo"
  },
```

4. Clique em **Commit changes**. Em 1 ou 2 minutos o site atualiza sozinho.

⚠️ Cuidado para não apagar as aspas `" "`, as vírgulas `,` nem as chaves `{ }`.
Se o site ficar sem produtos depois de uma edição, é quase sempre uma vírgula ou aspa faltando.

### Remover um produto
Apague o bloco dele inteiro (de `{` até `},`) no `produtos.js`.

### Mudar redes sociais, nome ou frase da loja
No começo do `produtos.js`, na parte `LOJA`. Deixe um link vazio (`""`) para esconder o botão.

---

## Arquivos
- `index.html`: estrutura da página
- `estilo.css`: cores e visual (branco, rosa e verde)
- `script.js`: monta os cards, a busca e a janela do produto
- `produtos.js`: **seus produtos (o único arquivo que você precisa editar)**
- `imagens/`: fotos dos produtos
