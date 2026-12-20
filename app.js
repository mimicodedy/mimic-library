import { t, sourceName, sourceDescription, languagePicker } from "./i18n.js?v=1";

const featured = document.querySelector("#featured");
const field = document.querySelector("#query");
const results = document.querySelector("#results");
const count = document.querySelector("#count");
const status = document.querySelector("#load-status");

function normalize(value) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase();
}

const installDialog = document.querySelector("#install-dialog");
const installUrl = document.querySelector("#install-url");
const notice = document.querySelector("#notice");
const installGuide = document.querySelector("#install-guide");
const installDownload = document.querySelector("#install-download");
let noticeTimer;
let rerender = () => {};
let loadFailed = false;

function showNotice(text) {
  clearTimeout(noticeTimer);
  notice.textContent = text;
  noticeTimer = setTimeout(() => { notice.textContent = ""; }, 2500);
}

function showInstall(source) {
  const lua = source.type === "luatools";
  installUrl.value = source.url;
  document.querySelector("#install-title").textContent = source.guide ? t("dialog.title.guide") : t("install.source");
  installGuide.textContent = source.guide
    ? t("dialog.guide.guide")
    : lua
    ? t("dialog.guide.lua")
    : source.featured
    ? t("dialog.guide.featured")
    : t("dialog.guide.default");
  installDownload.hidden = !source.featured || lua;
  installDownload.href = source.url;
  installDialog.showModal();
  installUrl.select();
}

function requirements() {
  const box = document.createElement("div");
  box.className = "requisitos";
  const head = document.createElement("h3");
  head.textContent = t("req.title");
  const list = document.createElement("ul");
  for (const key of ["req.discord", "req.steam", "req.steamlogin", "req.windows"]) {
    const item = document.createElement("li");
    item.textContent = t(key);
    list.append(item);
  }
  box.append(head, list);
  return box;
}

function card(source, description) {
  const article = document.createElement("article");
  const title = document.createElement("h2");
  title.textContent = sourceName(source);
  const summary = document.createElement("p");
  summary.textContent = description;
  const actions = document.createElement("div");
  actions.className = "actions";

  const install = document.createElement("button");
  install.type = "button";
  install.className = "primary";
  install.textContent = source.type === "luatools" ? t("install.source") : t("install");
  install.addEventListener("click", () => {
    window.location.href = "mimic-library://install/source?url=" + encodeURIComponent(source.url);
  });

  const copy = document.createElement("button");
  copy.type = "button";
  copy.textContent = t("copy");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(source.url);
      showNotice(t("copied"));
    } catch {
      showInstall(source);
    }
  });
  actions.append(install, copy);
  const parts = [title, summary];
  if (source.type === "luatools") {
    article.id = "luatools";
    parts.push(requirements());
    for (const [label, href] of [
      [t("lua.license"), "./extensoes/luatools/1.3.4/LICENSE.txt"],
      [t("lua.original"), "https://github.com/madoiscool/LuaTools/releases/tag/v1.3.4"]
    ]) {
      const link = document.createElement("a");
      link.href = href;
      link.textContent = label;
      actions.append(link);
    }
  }
  article.append(...parts, actions);
  return article;
}

async function loadCatalog() {
  const response = await fetch(new URL("./catalog.json?v=10", import.meta.url));
  if (!response.ok) throw new Error("catalog");
  const catalog = await response.json();
  const sources = catalog.map((source) => {
    const url = new URL(source.url, import.meta.url);
    if (!["https:", "http:"].includes(url.protocol)) throw new Error("URL");
    return { ...source, url: url.href };
  });

  function render() {
    const query = normalize(field.value.trim());
    const cards = [];
    const highlights = [];
    for (const source of sources) {
      // a busca acha pelo texto do idioma escolhido e também pelo original do catálogo
      const text = [source.name, source.description, sourceName(source), sourceDescription(source)].join(" ");
      const match = normalize(text).includes(query);
      const games = match ? source.games : source.games.filter((title) => normalize(title).includes(query));
      if (match || games.length) {
        const list = source.featured ? highlights : cards;
        list.push(card(source, match ? sourceDescription(source) : games.join(" · ")));
      }
    }
    featured.replaceChildren(...highlights);
    featured.hidden = highlights.length === 0;
    results.replaceChildren(...cards);
    const visible = cards.length + highlights.length;
    count.textContent = visible === 1 ? t("count.one") : t("count.many", { n: visible });
    status.hidden = visible > 0;
    status.textContent = query ? t("none.found") : t("none.published");
  }

  const installAll = document.querySelector("#install-all");
  installAll.disabled = sources.length === 0;
  installAll.addEventListener("click", () => {
    window.location.href = "mimic-library://install/all";
  });
  field.disabled = false;
  field.addEventListener("input", render);
  rerender = render;
  render();
}

languagePicker(document.querySelector(".rail"), () => {
  if (loadFailed) status.textContent = t("load.failed");
  rerender();
});

loadCatalog().catch(() => {
  loadFailed = true;
  status.textContent = t("load.failed");
});

const guideCopy = document.querySelector("#copy-switch-guide");
guideCopy.addEventListener("click", async () => {
  const guide = document.querySelector(".switch-guide");
  try {
    await navigator.clipboard.writeText(guide.href);
    showNotice(t("guide.copied"));
  } catch {
    showInstall({ url: guide.href, guide: true });
  }
});
