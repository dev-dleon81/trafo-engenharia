import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const home = fs.readFileSync(path.join(root, "index.html"), "utf8");
const proposal = fs.readFileSync(path.join(root, "proposta-internacional.html"), "utf8");

const checks = [
  ["viewport presente", /<meta[^>]+name=["']viewport["']/i.test(home)],
  ["imagens globais não ultrapassam o contêiner", /img\s*\{[^}]*max-width:\s*100%;[^}]*height:\s*auto;/s.test(css)],
  ["menu móvel ativado em 1020 px", /@media \(max-width:\s*1020px\)[\s\S]*?\.menu-toggle\s*\{[^}]*display:\s*block;/s.test(css)],
  ["hero vira uma coluna em tablet", /@media \(max-width:\s*1020px\)[\s\S]*?\.hero-layout,[\s\S]*?grid-template-columns:\s*1fr;/s.test(css)],
  ["grades principais viram uma coluna no celular", /@media \(max-width:\s*760px\)[\s\S]*?\.content-home-grid,[\s\S]*?grid-template-columns:\s*1fr;/s.test(css)],
  ["botões do hero ocupam a largura no celular estreito", /@media \(max-width:\s*560px\)[\s\S]*?\.hero-actions \.btn\s*\{[^}]*width:\s*100%;/s.test(css)],
  ["card do hero mantém largura fluida", /\.transformer-card\s*\{[^}]*width:\s*min\(486px,\s*100%\);/s.test(css)],
  ["palco do hero mantém proporção responsiva", /\.hero-transformer-photo\s*\{[^}]*width:\s*100%;[^}]*aspect-ratio:\s*880\s*\/\s*697;/s.test(css)],
  ["foto HQ mantém altura automática", /\.hero-transformer-photo img\s*\{[^}]*width:\s*100%;[^}]*height:\s*auto;/s.test(css)],
  ["grades do card não colapsam no celular", /@media \(max-width:\s*760px\)[\s\S]*?\.transformer-card > \.hero-feature-list\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\);[^}]*\}[\s\S]*?\.transformer-card > \.metric-grid\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\);/s.test(css)],
  ["modelos CAD mantêm proporção 3 por 4", /\.integration-model-viewer img\s*\{[^}]*aspect-ratio:\s*3\s*\/\s*4;[^}]*object-fit:\s*contain;/s.test(css)],
  ["dimensões intrínsecas dos modelos CAD declaradas", (home.match(/modelo-cad-transformador-[^"']+\.png[^>]+height="1600"[^>]+width="1200"/g) || []).length === 2],
  ["dimensões intrínsecas das imagens da proposta declaradas", /componentes-transformadores\.png[^>]+height="411"[^>]+width="380"/.test(proposal) && /logistica-internacional\.png[^>]+height="565"[^>]+width="505"/.test(proposal)],
];

let failures = 0;
for (const [label, passed] of checks) {
  console.log(`${passed ? "OK" : "FALHA"} — ${label}`);
  if (!passed) failures += 1;
}

if (failures) process.exit(1);
console.log(`\n${checks.length}/${checks.length} verificações responsivas aprovadas.`);
