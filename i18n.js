// Idiomas do site. Inglês por padrão; a escolha fica guardada no navegador (ou vem de ?lang=pt|en|es).
export const LANGS = { en: "English", pt: "Português", es: "Español" };
const HTML_LANG = { en: "en", pt: "pt-BR", es: "es" };
const KEY = "mimic-library-lang";

function initialLang() {
  const asked = new URLSearchParams(location.search).get("lang");
  if (asked && LANGS[asked]) {
    try { localStorage.setItem(KEY, asked); } catch {}
    return asked;
  }
  try {
    const saved = localStorage.getItem(KEY);
    if (saved && LANGS[saved]) return saved;
  } catch {}
  return "en";
}

export let lang = initialLang();

const T = {
  en: {
    "page.title": "MIMIC Library",
    "page.description": "Catalog of game sources for MIMIC Library.",
    "lang.label": "Language",
    "head.title": "Source library",
    "head.text": "Find and add sources to MIMIC Launcher.",
    "search.label": "Search source or game",
    "search.placeholder": "E.g. OpenTTD",
    "switch.title": "Nintendo Switch · Keys for ports",
    "switch.text": "Set up the local files the port asks for in MIMIC.",
    "switch.how": "How to install",
    "copy": "Copy",
    "sources.title": "Sources",
    "sources.featured": "Featured sources",
    "install.all": "Install all",
    "install": "Install",
    "install.source": "Install source",
    "loading": "Loading sources…",
    "count.one": "1 source",
    "count.many": "{n} sources",
    "none.found": "No source or game found.",
    "none.published": "No sources published.",
    "load.failed": "Couldn't load the catalog. Reload the page to try again.",
    "copied": "URL copied.",
    "guide.copied": "Guide link copied.",
    "dialog.title.guide": "Copy guide link",
    "dialog.guide.guide": "Copy the address of the Nintendo Switch keys guide.",
    "dialog.guide.lua": "Paste this link in MIMIC under Settings → Download sources → Add source.",
    "dialog.guide.featured": "Download the JSON and import the catalog file in MIMIC Launcher settings.",
    "dialog.guide.default": "Add the address below as a source in MIMIC Launcher.",
    "dialog.url": "Source URL",
    "dialog.download": "Download JSON",
    "dialog.close": "Close",
    "lua.license": "MIT License",
    "lua.original": "Original release",
    "req.title": "Requirements",
    "req.discord": "Discord account: LuaTools asks you to sign in with it the first time.",
    "req.steam": "Steam installed on this computer: without it you can't search or download games.",
    "req.steamlogin": "Steam signed in to your account to play: MIMIC opens Steam and waits for it to sign in.",
    "req.windows": "Windows 64-bit. The .NET 8 that LuaTools uses is downloaded automatically if it's missing.",
    "switch.back": "Back to MIMIC Library",
    "switch.h1": "Keys for Nintendo Switch ports",
    "switch.prod": "When MIMIC asks for the keys, select the file dumped from your Nintendo Switch. The launcher also looks for the file next to the game and in emulator folders.",
    "switch.titlekeys": "Use only if the port's tool asks for title keys. The file must contain the key that matches the content's Rights ID.",
    "src.LuaTools": "PC games through Steam. MIMIC installs the signed extension, sets up LuaTools Portable 1.3.4 and asks for confirmation through Discord.",
    "name.Catálogo Retrô": "Retro Catalog",
    "src.Catálogo Retrô": "PlayStation, Xbox, Nintendo and other systems in one static JSON source.",
    "src.Fonte externa": "External source",
    "src.OpenTTD": "Open-source transport simulation.",
    "src.Battle for Wesnoth": "Turn-based strategy in a fantasy world.",
    "src.Luanti": "Block-building game platform."
  },
  pt: {
    "page.title": "MIMIC Library",
    "page.description": "Catálogo de fontes de jogos do MIMIC Library.",
    "lang.label": "Idioma",
    "head.title": "Biblioteca de fontes",
    "head.text": "Encontre e adicione fontes ao MIMIC Launcher.",
    "search.label": "Buscar fonte ou jogo",
    "search.placeholder": "Ex.: OpenTTD",
    "switch.title": "Nintendo Switch · Chaves para ports",
    "switch.text": "Configure os arquivos locais solicitados pelo port no MIMIC.",
    "switch.how": "Como instalar",
    "copy": "Copiar",
    "sources.title": "Fontes",
    "sources.featured": "Fonte em destaque",
    "install.all": "Instalar todas",
    "install": "Instalar",
    "install.source": "Instalar fonte",
    "loading": "Carregando fontes…",
    "count.one": "1 fonte",
    "count.many": "{n} fontes",
    "none.found": "Nenhuma fonte ou jogo encontrado.",
    "none.published": "Nenhuma fonte publicada.",
    "load.failed": "Não foi possível carregar o catálogo. Recarregue a página para tentar novamente.",
    "copied": "URL copiada.",
    "guide.copied": "Link do guia copiado.",
    "dialog.title.guide": "Copiar link do guia",
    "dialog.guide.guide": "Copie o endereço do guia de chaves do Nintendo Switch.",
    "dialog.guide.lua": "Cole este link em Configurações → Fonte de downloads → Adicionar fonte no MIMIC.",
    "dialog.guide.featured": "Baixe o JSON e importe o arquivo de catálogo nas configurações do MIMIC Launcher.",
    "dialog.guide.default": "Adicione o endereço abaixo como fonte no MIMIC Launcher.",
    "dialog.url": "URL da fonte",
    "dialog.download": "Baixar JSON",
    "dialog.close": "Fechar",
    "lua.license": "Licença MIT",
    "lua.original": "Versão original",
    "req.title": "Requisitos",
    "req.discord": "Conta do Discord: o LuaTools pede para entrar com ela na primeira vez.",
    "req.steam": "Steam instalada neste computador: sem ela, não dá para procurar nem baixar os jogos.",
    "req.steamlogin": "Steam conectada na sua conta para jogar: o MIMIC abre a Steam e espera ela entrar.",
    "req.windows": "Windows 64 bits. O .NET 8 que o LuaTools usa é baixado sozinho se faltar.",
    "switch.back": "Voltar ao MIMIC Library",
    "switch.h1": "Chaves para ports de Nintendo Switch",
    "switch.prod": "Quando o MIMIC pedir as chaves, selecione o arquivo extraído do seu Nintendo Switch. O launcher também procura o arquivo ao lado do jogo e em pastas de emuladores.",
    "switch.titlekeys": "Use apenas se a ferramenta do port pedir chaves de título. O arquivo deve conter a chave correspondente ao Rights ID do conteúdo."
  },
  es: {
    "page.title": "MIMIC Library",
    "page.description": "Catálogo de fuentes de juegos de MIMIC Library.",
    "lang.label": "Idioma",
    "head.title": "Biblioteca de fuentes",
    "head.text": "Encuentra y agrega fuentes a MIMIC Launcher.",
    "search.label": "Buscar fuente o juego",
    "search.placeholder": "Ej.: OpenTTD",
    "switch.title": "Nintendo Switch · Claves para ports",
    "switch.text": "Configura los archivos locales que pide el port en MIMIC.",
    "switch.how": "Cómo instalar",
    "copy": "Copiar",
    "sources.title": "Fuentes",
    "sources.featured": "Fuentes destacadas",
    "install.all": "Instalar todas",
    "install": "Instalar",
    "install.source": "Instalar fuente",
    "loading": "Cargando fuentes…",
    "count.one": "1 fuente",
    "count.many": "{n} fuentes",
    "none.found": "No se encontró ninguna fuente ni juego.",
    "none.published": "No hay fuentes publicadas.",
    "load.failed": "No se pudo cargar el catálogo. Recarga la página para intentarlo de nuevo.",
    "copied": "URL copiada.",
    "guide.copied": "Enlace de la guía copiado.",
    "dialog.title.guide": "Copiar enlace de la guía",
    "dialog.guide.guide": "Copia la dirección de la guía de claves de Nintendo Switch.",
    "dialog.guide.lua": "Pega este enlace en MIMIC, en Configuración → Fuentes de descarga → Agregar fuente.",
    "dialog.guide.featured": "Descarga el JSON e importa el archivo de catálogo en la configuración de MIMIC Launcher.",
    "dialog.guide.default": "Agrega la dirección de abajo como fuente en MIMIC Launcher.",
    "dialog.url": "URL de la fuente",
    "dialog.download": "Descargar JSON",
    "dialog.close": "Cerrar",
    "lua.license": "Licencia MIT",
    "lua.original": "Versión original",
    "req.title": "Requisitos",
    "req.discord": "Cuenta de Discord: LuaTools pide iniciar sesión con ella la primera vez.",
    "req.steam": "Steam instalado en esta computadora: sin él no se pueden buscar ni descargar juegos.",
    "req.steamlogin": "Steam con tu cuenta iniciada para jugar: MIMIC abre Steam y espera a que inicie sesión.",
    "req.windows": "Windows de 64 bits. El .NET 8 que usa LuaTools se descarga solo si falta.",
    "switch.back": "Volver a MIMIC Library",
    "switch.h1": "Claves para ports de Nintendo Switch",
    "switch.prod": "Cuando MIMIC pida las claves, selecciona el archivo extraído de tu Nintendo Switch. El launcher también busca el archivo junto al juego y en carpetas de emuladores.",
    "switch.titlekeys": "Úsalo solo si la herramienta del port pide claves de título. El archivo debe contener la clave que corresponde al Rights ID del contenido.",
    "src.LuaTools": "Juegos de PC a través de Steam. MIMIC instala la extensión firmada, prepara LuaTools Portable 1.3.4 y pide la confirmación por Discord.",
    "name.Catálogo Retrô": "Catálogo Retro",
    "src.Catálogo Retrô": "PlayStation, Xbox, Nintendo y otros sistemas en una fuente JSON estática.",
    "src.Fonte externa": "Fuente externa",
    "src.OpenTTD": "Simulación de transporte de código abierto.",
    "src.Battle for Wesnoth": "Estrategia por turnos en un mundo de fantasía.",
    "src.Luanti": "Plataforma de juegos de construcción con bloques."
  }
};

export function t(key, vars) {
  let text = T[lang][key] ?? T.en[key] ?? key;
  if (vars) for (const [name, value] of Object.entries(vars)) text = text.replaceAll("{" + name + "}", value);
  return text;
}

// O catálogo (catalog.json) é lido também pelo MIMIC e fica em português: aqui só muda o que a página mostra.
export function sourceName(source) {
  return lang === "pt" ? source.name : T[lang]["name." + source.name] ?? source.name;
}

export function sourceDescription(source) {
  if (lang === "pt") return source.description;
  return T[lang]["src." + source.name] ?? T[lang]["src." + source.description] ?? source.description;
}

export function applyStatic() {
  document.documentElement.lang = HTML_LANG[lang];
  const title = document.documentElement.dataset.i18nTitle;
  if (title) document.title = t(title);
  for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = t(el.dataset.i18n);
  for (const el of document.querySelectorAll("[data-i18n-placeholder]")) el.placeholder = t(el.dataset.i18nPlaceholder);
  for (const el of document.querySelectorAll("[data-i18n-aria]")) el.setAttribute("aria-label", t(el.dataset.i18nAria));
  for (const el of document.querySelectorAll("[data-i18n-content]")) el.setAttribute("content", t(el.dataset.i18nContent));
}

// Seletor de idioma: muda na hora, sem recarregar a página.
export function languagePicker(container, onChange) {
  const wrap = document.createElement("div");
  wrap.className = "lang";
  const label = document.createElement("label");
  label.htmlFor = "lang-select";
  label.dataset.i18n = "lang.label";
  const select = document.createElement("select");
  select.id = "lang-select";
  for (const [code, name] of Object.entries(LANGS)) select.append(new Option(name, code, false, code === lang));
  select.addEventListener("change", () => {
    lang = select.value;
    try { localStorage.setItem(KEY, lang); } catch {}
    applyStatic();
    if (onChange) onChange();
  });
  wrap.append(label, select);
  container.append(wrap);
  applyStatic();
}
