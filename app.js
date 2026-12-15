const field = document.querySelector("#query");
const results = document.querySelector("#results");
const count = document.querySelector("#count");
const status = document.querySelector("#load-status");

function normalize(value) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR");
}

const installDialog = document.querySelector("#install-dialog");
const installUrl = document.querySelector("#install-url");
const notice = document.querySelector("#notice");
let noticeTimer;

function showInstall(url) {
  installUrl.value = url;
  installDialog.showModal();
  installUrl.select();
}

function card(source, description) {
  const article = document.createElement("article");
  const title = document.createElement("h2");
  title.textContent = source.name;
  const summary = document.createElement("p");
  summary.textContent = description;
  const actions = document.createElement("div");
  actions.className = "actions";

  const install = document.createElement("button");
  install.type = "button";
  install.className = "primary";
  install.textContent = "Instalar";
  install.addEventListener("click", () => showInstall(source.url));

  const copy = document.createElement("button");
  copy.type = "button";
  copy.textContent = "Copiar";
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(source.url);
      clearTimeout(noticeTimer);
      notice.textContent = "URL copiada.";
      noticeTimer = setTimeout(() => { notice.textContent = ""; }, 2500);
    } catch {
      showInstall(source.url);
    }
  });
  actions.append(install, copy);
  article.append(title, summary, actions);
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
      if (match || games.length) cards.push(card(source, match ? source.description : games.join(" · ")));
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
