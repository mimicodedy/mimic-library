# MIMIC Library

Catálogo estático de fontes JSON. A busca roda no navegador. O GitHub Pages publica os arquivos da branch main.

Edite `catalog.json` para cadastrar uma fonte. Cada entrada contém `name`, `description`, `url` e `games` (títulos usados na busca). Atualize a lista de títulos quando o conteúdo da fonte mudar. Use um endereço público HTTPS ou um caminho relativo para um arquivo em `sources/`.

As fontes de exemplo contêm links para páginas oficiais de projetos de código aberto. A importação e os formatos de download aceitos dependem do launcher.

Para visualizar localmente, sirva a raiz do projeto por HTTP.

## Atualizar o Catálogo Retrô

Edite `sources/catalogo-retro.json` mantendo os jogos nas listas de `platforms`. Cada link é uma entrada em `links` com quatro campos na ordem edição, descrição, provedor e URL.

Rode `node atualizar-versao-retro.cjs` e publique o catálogo e `sources/catalogo-retro-version.json` no mesmo commit. O MIMIC consulta só o arquivo de versão para oferecer a atualização. Quem já instalou continua com a cópia local até clicar em Atualizar.

## LuaTools

[Repositorio oficial do LuaTools](https://github.com/madoiscool/LuaTools)
