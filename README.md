# MIMIC Library

[Abrir o site do MIMIC Library](https://mimicodedy.github.io/mimic-library/)

Catálogo estático de fontes JSON. A busca roda no navegador. O GitHub Pages publica os arquivos da branch main.

Edite `catalog.json` para cadastrar uma fonte. Cada entrada contém `name`, `description`, `url` e `games` (títulos usados na busca). Atualize a lista de títulos quando o conteúdo da fonte mudar. Use um endereço público HTTPS ou um caminho relativo para um arquivo em `sources/`.

As fontes de exemplo contêm links para páginas oficiais de projetos de código aberto. A importação e os formatos de download aceitos dependem do launcher.

Para visualizar localmente, sirva a raiz do projeto por HTTP.

O site abre em inglês e tem seletor de idioma (inglês, português e espanhol). Os textos ficam em `i18n.js`. O `catalog.json` continua em português porque o MIMIC também o lê: as traduções dos nomes e descrições das fontes ficam em `i18n.js` (chaves `name.<nome>` e `src.<nome>`).

## LuaTools

O cartão do LuaTools aponta para a extensão assinada `extensoes/luatools/luatools.json`, usada tanto em **Instalar fonte** quanto em **Copiar**. O MIMIC confere a assinatura, instala o pacote (`luatools-<versão>.zip`) e a extensão baixa o LuaTools Portable de `extensoes/luatools/1.3.4/`. Versões novas da extensão são geradas e assinadas por `codigo-fonte\extensoes\Publicar-extensao.ps1` no código do mimic.

Requisitos mostrados no cartão: conta do Discord (login do LuaTools), Steam instalada para procurar e baixar, Steam conectada numa conta para jogar e Windows 64 bits (o .NET 8 é baixado pela extensão se faltar).

## Atualizar o Catálogo Retrô

Edite `sources/catalogo-retro.json` mantendo os jogos nas listas de `platforms`. Cada link é uma entrada em `links` com quatro campos na ordem edição, descrição, provedor e URL.

Rode `node atualizar-versao-retro.cjs` e publique o catálogo e `sources/catalogo-retro-version.json` no mesmo commit. O MIMIC consulta só o arquivo de versão para oferecer a atualização. Quem já instalou continua com a cópia local até clicar em Atualizar.
