// mimic Library — vitrine das fontes livres (vitrine.json).
// O mimic continua lendo catalog.json e sources/ direto deste site; esta página só mostra a vitrine.
const grid = document.querySelector("#grid");
const field = document.querySelector("#query");
const chips = document.querySelector("#chips");
const count = document.querySelector("#count");
const empty = document.querySelector("#empty");
const toast = document.querySelector("#toast");
let genre = "";
let toastTimer;

const norm = (s) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR");

function say(text) {
  toast.textContent = text;
  toast.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("on"), 2600);
}

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function card(s) {
  const a = el("article", "card");
  a.id = s.id;
  a.style.setProperty("--c1", s.colors[0]);
  a.style.setProperty("--c2", s.colors[1]);

  const art = el("div", "art");
  art.append(el("span", "icon", s.icon), el("span", "lic", s.license));
  const body = el("div", "body");
  const tags = el("div", "tags");
  for (const g of s.genres) tags.append(el("span", "", g));
  body.append(el("h3", "", s.name), el("p", "tagline", s.tagline), el("p", "desc", s.description), tags);

  const actions = el("div", "actions");
  const install = el("a", "red-btn", "Instalar no mimic");
  install.href = "mimic-library://install/source?url=" + encodeURIComponent(s.url);
  install.addEventListener("click", () => say("Abrindo o mimic… Se nada acontecer, use Copiar link."));
  const copy = el("button", "ghost-btn", "Copiar link");
  copy.type = "button";
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(s.url); say("Link da fonte copiado."); }
    catch { window.prompt("Copie o link da fonte:", s.url); }
  });
  const site = el("a", "text-link", "Site oficial ↗");
  site.href = s.site; site.target = "_blank"; site.rel = "noopener";
  actions.append(install, copy, site);

  a.append(art, body, actions);
  return a;
}

async function start() {
  const res = await fetch(new URL("./vitrine.json?v=20261220", import.meta.url));
  if (!res.ok) throw new Error("vitrine");
  const list = (await res.json()).map((s) => ({ ...s, url: new URL(s.url, import.meta.url).href }));

  const genres = [...new Set(list.flatMap((s) => s.genres))].sort((x, y) => x.localeCompare(y, "pt-BR"));
  for (const g of ["", ...genres]) {
    const b = el("button", g ? "" : "on", g || "Todos");
    b.type = "button";
    b.addEventListener("click", () => {
      genre = g;
      chips.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
      render();
    });
    chips.append(b);
  }

  function render() {
    const q = norm(field.value.trim());
    const shown = list.filter((s) =>
      (!genre || s.genres.includes(genre)) &&
      (!q || norm([s.name, s.tagline, s.description, ...s.genres].join(" ")).includes(q)));
    grid.replaceChildren(...shown.map(card));
    count.textContent = shown.length === 1 ? "1 fonte" : shown.length + " fontes";
    empty.hidden = shown.length > 0;
  }
  field.addEventListener("input", render);
  render();
}

start().catch(() => {
  empty.hidden = false;
  empty.textContent = "Não foi possível carregar as fontes. Recarregue a página.";
});
