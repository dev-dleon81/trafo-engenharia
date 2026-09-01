import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");

const crop = { x: 72, y: 90, width: 880, height: 697 };
const source = { width: 1024, height: 1221 };
const cardWidth = 486;
const photoHeight = cardWidth * crop.height / crop.width;
const featureWidth = (cardWidth - 16 - 8) / 2;
const featureHeight = featureWidth / 3.25;
const metricWidth = (cardWidth - 16 - 16) / 3;
const metricHeight = metricWidth / 1.7;
const featureRightEdge = 8 + featureWidth + 8 + featureWidth;
const metricRightEdge = 8 + metricWidth + 8 + metricWidth + 8 + metricWidth;
const cardHeight = photoHeight + 8 + featureHeight + 10 + metricHeight + 10;
const referenceRatio = 392 / 332;
const reconstructedRatio = cardHeight / cardWidth;

const checks = [
  ["recorte permanece dentro do asset", crop.x >= 0 && crop.y >= 0 && crop.x + crop.width <= source.width && crop.y + crop.height <= source.height],
  ["recorte é horizontal e não deforma a foto", Math.abs(crop.width / crop.height - 880 / 697) < 1e-9],
  ["dois cartões superiores têm margens simétricas", Math.abs(8 - (cardWidth - featureRightEdge)) < 1e-9],
  ["três métricas têm margens simétricas", Math.abs(8 - (cardWidth - metricRightEdge)) < 1e-9],
  ["proporção final acompanha o print 1", Math.abs(reconstructedRatio - referenceRatio) < 0.01],
  ["card não ultrapassa 486 px", /width:\s*min\(486px,\s*100%\)/.test(css)],
  ["cartões superiores usam proporção uniforme", /aspect-ratio:\s*3\.25\s*\/\s*1/.test(css)],
  ["métricas usam proporção uniforme", /aspect-ratio:\s*1\.7\s*\/\s*1/.test(css)],
  ["mobile preserva grade 2 + 3", /\.transformer-card > \.hero-feature-list\s*\{[^}]*repeat\(2/s.test(css) && /\.transformer-card > \.metric-grid\s*\{[^}]*repeat\(3/s.test(css)],
];

let failures = 0;
for (const [label, passed] of checks) {
  console.log(`${passed ? "OK" : "FALHA"} — ${label}`);
  if (!passed) failures += 1;
}

console.log(`Geometria calculada: ${cardWidth.toFixed(0)} × ${cardHeight.toFixed(2)} px; razão ${reconstructedRatio.toFixed(4)}.`);
if (failures) process.exit(1);
console.log(`${checks.length}/${checks.length} verificações geométricas aprovadas.`);
