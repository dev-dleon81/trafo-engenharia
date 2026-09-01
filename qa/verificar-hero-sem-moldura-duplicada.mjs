import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const home = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");

const card = css.match(/\.transformer-card\s*\{([^}]*)\}/s)?.[1] || "";
const heroBlock = css.match(/\.transformer-card\s*\{[\s\S]*?\/\* Destaques e introdução \*\//)?.[0] || "";

const checks = [
  ["card externo sem borda", /border:\s*0/.test(card)],
  ["card externo sem sombra", /box-shadow:\s*none/.test(card)],
  ["card externo sem transformação", /transform:\s*none/.test(card)],
  ["card externo com cantos simétricos", /border-radius:\s*16px/.test(card)],
  ["nenhuma tarja azul é desenhada", !/(?:border|box-shadow|background)[^;]*(?:#4b8|#4f9|#5aa|#62b|cyan|blue)/i.test(heroBlock)],
  ["PNG pequeno com cantos azuis não aparece", !home.includes("transformador-real-hero-v3.png")],
  ["dois recursos são HTML visível", /class="hero-feature-list"/.test(home) && !/\.transformer-card\s*>\s*\.hero-feature-list,[\s\S]*?clip-path:\s*inset/.test(css)],
  ["três métricas são HTML visível", /class="metric-grid"/.test(home) && !/\.transformer-card\s*>\s*\.metric-grid\s*\{[^}]*position:\s*absolute/s.test(css)],
  ["recursos permanecem em duas colunas", /\.hero-feature-list\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s.test(css)],
  ["métricas permanecem em três colunas", /\.metric-grid\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/s.test(css)],
];

let failures = 0;
for (const [label, passed] of checks) {
  console.log(`${passed ? "OK" : "FALHA"} — ${label}`);
  if (!passed) failures += 1;
}

if (failures) process.exit(1);
console.log("Hero reconstruído sem moldura duplicada ou tarjas azuis.");
