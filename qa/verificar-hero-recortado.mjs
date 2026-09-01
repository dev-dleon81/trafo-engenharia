import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const home = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const asset = fs.readFileSync(path.join(root, "assets", "transformador-real-hero-v4.png"));
const hash = crypto.createHash("sha256").update(asset).digest("hex");
const expectedHash = "098eaad01033c665e914a3f71cb3b922a1c057c7918738e25c53dce798249b8d";
const width = asset.readUInt32BE(16);
const height = asset.readUInt32BE(20);
const checks = [
  ["asset limpo v4 referenciado", /src="assets\/transformador-real-hero-v4\.png"/.test(home)],
  ["dimensões v4 declaradas", /height="697"[^>]*width="880"/.test(home)],
  ["asset v4 preservado byte a byte", hash === expectedHash],
  ["asset v4 possui 880 × 697 pixels", width === 880 && height === 697],
  ["hero usa proporção direta", /aspect-ratio:\s*880\s*\/\s*697/.test(css)],
  ["foto não é deslocada nem deformada", /\.hero-transformer-photo img\s*\{[^}]*position:\s*static;[^}]*width:\s*100%;[^}]*height:\s*auto;[^}]*object-fit:\s*contain;/s.test(css)],
  ["recursos inferiores em duas colunas", /\.hero-feature-list\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s.test(css)],
  ["métricas inferiores em três colunas", /\.metric-grid\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/s.test(css)],
  ["grids inferiores compartilham gutter lateral", /\.hero-feature-list\s*\{[^}]*margin:\s*10px 8px 0;/s.test(css) && /\.metric-grid\s*\{[^}]*margin:\s*10px 8px 10px;/s.test(css)],
  ["assets antigos defeituosos não são usados", !/transformador-real-hero(?:-v2|-v3)?\.png/.test(home)]
];
let failures=0;
for (const [label, ok] of checks) { console.log(`${ok ? "OK" : "FALHA"} — ${label}`); if (!ok) failures++; }
if (failures) process.exit(1);
console.log(`\n${checks.length}/${checks.length} verificações do hero v64 aprovadas.`);
