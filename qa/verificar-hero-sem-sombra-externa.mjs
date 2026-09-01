import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');

function rule(selector) {
  const escaped = selector.replace(/[.*+?^$\{\}()|[\]\\]/g, '\\$&');
  const match = css.match(new RegExp(escaped + '\\s*\\{([\\s\\S]*?)\\}'));
  return match ? match[1] : '';
}

const card = rule('.transformer-card');
const image = rule('.hero-transformer-photo img');
const checks = [
  ['contêiner externo sem sombra', /box-shadow:\s*none\s*;/.test(card)],
  ['imagem do transformador sem sombra', /box-shadow:\s*none\s*;/.test(image)],
  ['imagem sem filtro de sombra', !/(?:filter|drop-shadow)\s*:/.test(image)],
  ['imagem sem borda externa', !/border\s*:/.test(image)]
];

let failures = 0;
for (const [label, ok] of checks) {
  console.log((ok ? 'OK' : 'FALHA') + ' — ' + label);
  if (!ok) failures += 1;
}
if (failures) process.exit(1);
console.log('\n' + checks.length + '/' + checks.length + ' verificações de sombra externa aprovadas.');

