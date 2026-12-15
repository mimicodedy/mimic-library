const field = document.querySelector("#query");
const results = document.querySelector("#results");
const count = document.querySelector("#count");
const status = document.querySelector("#load-status");

function normalize(value) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR");
}

function card(source, games) {
  const article = document.createElement("article");
  const title = document.createElement("h3");
  title.textContent = source.name;
  const description = document.createElement("p");
  description.textContent = source.description;
  const entries = document.createElement("p");
  entries.textContent = games.length ? games.join(" · ") : "Nenhum jogo listado";
  const actions = document.createElement("div");
  actions.className = "actions";
  const copy = document.createElement("button");
  copy.type = "button";
  copy.textContent = "Copiar URL";
  const link = document.createElement("a");
  link.href = source.url;
  link.textContent = "Abrir JSON";
  const feedback = document.createElement("span");
  feedback.setAttribute("role", "status");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(source.url);
      feedback.textContent = "URL copiada.";
    } catch {
      feedback.textContent = "Use o menu do link Abrir JSON para copiar o endereço.";
    }
  });
  actions.append(copy, link, feedback);
  article.append(title, description, entries, actions);
  return article;
}

async function loadCatalog() {
  const response = await fetch(new URL("./catalog.json", import.meta.url));
  if (!response.ok) throw new Error("Falha ao carregar o catálogo");
  const catalog = await response.json();
  const sources = catalog.map((source) => {
    const url = new URL(source.url, import.meta.url);
    if (!["https:", "http:"].includes(url.protocol)) throw new Error("URL inválida");
    return { ...source, url: url.href };
  });

  function render() {
    const query = normalize(field.value.trim());
    const cards = [];
    for (const source of sources) {
      const match = normalize(source.name + " " + source.description).includes(query);
      const games = match ? source.games : source.games.filter((title) => normalize(title).includes(query));
      if (match || games.length) cards.push(card(source, games));
    }
    results.replaceChildren(...cards);
    count.textContent = cards.length === 1 ? "1 fonte" : cards.length + " fontes";
    status.hidden = cards.length > 0;
    status.textContent = query ? "Nenhuma fonte ou jogo encontrado." : "Nenhuma fonte publicada.";
  }

  field.disabled = false;
  field.addEventListener("input", render);
  render();
}

loadCatalog().catch(() => {
  status.textContent = "Não foi possível carregar o catálogo. Recarregue a página para tentar novamente.";
});
