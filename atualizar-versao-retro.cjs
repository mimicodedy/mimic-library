const { createHash } = require("node:crypto");
const { readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const folder = join(__dirname, "sources");
const raw = readFileSync(join(folder, "catalogo-retro.json"));
const catalog = JSON.parse(raw);
if (!catalog.platforms || !Object.values(catalog.platforms).every(Array.isArray)) {
  throw new Error("O Cat?logo Retr? precisa conter listas de jogos por plataforma.");
}
const revision = createHash("sha256").update(raw).digest("hex");
writeFileSync(join(folder, "catalogo-retro-version.json"), JSON.stringify({ revision }, null, 2) + "\n");
