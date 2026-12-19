const featured = document.querySelector("#featured");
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
const installGuide = document.querySelector("#install-guide");
const installDownload = document.querySelector("#install-download");
let noticeTimer;

function showInstall(source) {
  installUrl.value = source.url;
  document.querySelector("#install-title").textContent = source.guide ? "Copiar link do guia" : "Instalar fonte";
  installGuide.textContent = source.guide
    ? "Copie o endereço do guia de chaves do Nintendo Switch."
    : source.featured
    ? "Baixe o JSON e importe o arquivo de catálogo nas configurações do MIMIC Launcher."
    : "Adicione o endereço abaixo como fonte no MIMIC Launcher.";
  installDownload.hidden = !source.featured;
  installDownload.href = source.url;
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
  install.addEventListener("click", () => {
    window.location.href = "mimic-library://install/source?url=" + encodeURIComponent(source.url);
  });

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
      showInstall(source);
    }
  });
  actions.append(install, copy);
  if (source.file === "./sources/depot-luatools.html") {
    const file = document.createElement("a");
    file.href = source.file;
    file.download = "Depot-LuaTools.html";
    file.textContent = "Baixar HTML";
    actions.append(file);
  }
  article.append(title, summary, actions);
  return article;
}

async function loadCatalog() {
  const response = await fetch(new URL("./catalog.json?v=5", import.meta.url));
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
    const highlights = [];
    for (const source of sources) {
      const match = normalize(source.name + " " + source.description).includes(query);
      const games = match ? source.games : source.games.filter((title) => normalize(title).includes(query));
      if (match || games.length) {
        const list = source.featured ? highlights : cards;
        list.push(card(source, match ? source.description : games.join(" · ")));
      }
    }
    featured.replaceChildren(...highlights);
    featured.hidden = highlights.length === 0;
    results.replaceChildren(...cards);
    const visible = cards.length + highlights.length;
    count.textContent = visible === 1 ? "1 fonte" : visible + " fontes";
    status.hidden = visible > 0;
    status.textContent = query ? "Nenhuma fonte ou jogo encontrado." : "Nenhuma fonte publicada.";
  }

  const installAll = document.querySelector("#install-all");
  installAll.disabled = sources.length === 0;
  installAll.addEventListener("click", () => {
    window.location.href = "mimic-library://install/all";
  });
  field.disabled = false;
  field.addEventListener("input", render);
  render();
}

loadCatalog().catch(() => {
  status.textContent = "Não foi possível carregar o catálogo. Recarregue a página para tentar novamente.";
});

const guideCopy = document.querySelector("#copy-switch-guide");
guideCopy.addEventListener("click", async () => {
  const guide = document.querySelector(".switch-guide");
  try {
    await navigator.clipboard.writeText(guide.href);
    clearTimeout(noticeTimer);
    notice.textContent = "Link do guia copiado.";
    noticeTimer = setTimeout(() => { notice.textContent = ""; }, 2500);
  } catch {
    showInstall({ url: guide.href, guide: true });
  }
});
