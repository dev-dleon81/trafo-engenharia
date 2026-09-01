import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");

const checks = [
  ["superfície contínua definida", /--panel-surface:\s*[^;]+;/s.test(css)],
  ["cards usam uma superfície contínua", /\.solution-card,\s*\.content-card\s*\{[^}]*background:\s*var\(--panel-surface\);[^}]*background-clip:\s*border-box;/s.test(css)],
  ["cards não usam borda superior que interrompe o preenchimento", /\.solution-card,\s*\.content-card\s*\{(?![^}]*border-top:)[^}]*\}/s.test(css)],
  ["cards não possuem tarja interna", /\.solution-card,\s*\.content-card\s*\{(?![^}]*box-shadow:\s*inset)[^}]*\}/s.test(css)],
  ["painel de processo não possui tarja interna", /\.process-panel\s*\{(?![^}]*box-shadow:\s*inset)[^}]*box-shadow:\s*var\(--shadow\);[^}]*\}/s.test(css)],
  ["controle Ampliar não possui faixa lateral", /\.integration-zoom-hint\s*\{(?![^}]*border-left)[^}]*\}/s.test(css)],
  ["superfícies não possuem tarjas vermelhas", !css.includes("box-shadow: inset") && !/border-(?:top|left|right|bottom):[^;]*var\(--(?:red-on-blue|on-blue-accent)\)/s.test(css)],
  ["CTAs usam a mesma superfície", /\.proposal-cta-card,\s*\.technical-content-cta\s*\{[^}]*background:\s*var\(--panel-surface\)/s.test(css)],
  ["modelos CAD mantêm proporção vertical", /\.integration-model-viewer img\s*\{[^}]*aspect-ratio:\s*3\s*\/\s*4;[^}]*object-fit:\s*contain;[^}]*object-position:\s*center;/s.test(css)],
  ["imagens da proposta não são recortadas", /\.proposal-image-card img\s*\{[^}]*flex:\s*0 0 auto;[^}]*object-fit:\s*contain;[^}]*object-position:\s*center;/s.test(css)],
  ["hero preserva proporção natural", /\.hero-transformer-photo img\s*\{[^}]*height:\s*auto;/s.test(css)],
  ["hero usa recorte interno sem clip-path ou sombra", /\.hero-transformer-photo\s*\{[^}]*overflow:\s*hidden;[^}]*border-radius:\s*14px 14px 10px 10px;/s.test(css) && /\.hero-transformer-photo img\s*\{[^}]*clip-path:\s*none;[^}]*box-shadow:\s*none;/s.test(css)],
  ["galeria 4:3 mantém a proporção dos arquivos", /\.technical-image-gallery img\s*\{[^}]*aspect-ratio:\s*4\s*\/\s*3;[^}]*object-fit:\s*cover;/s.test(css)],
];

let failures = 0;
for (const [label, passed] of checks) {
  console.log(`${passed ? "OK" : "FALHA"} — ${label}`);
  if (!passed) failures += 1;
}

if (failures) process.exit(1);
console.log(`\n${checks.length}/${checks.length} verificações de superfícies e imagens aprovadas.`);
