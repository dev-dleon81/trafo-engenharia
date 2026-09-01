import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

const checks = [
  ['texto institucional removido', !/experience\.relationships/.test(home)],
  ['painel de relacionamentos removido', !/relationship-panel/.test(home)],
  ['grade de empresas removida', !/company-list/.test(home)],
  ['logotipos removidos da página inicial', !/company-item-logo/.test(home)]
];

let failures = 0;
for (const [label, ok] of checks) {
  console.log((ok ? 'OK' : 'FALHA') + ' — ' + label);
  if (!ok) failures += 1;
}
if (failures) process.exit(1);
console.log('\n' + checks.length + '/' + checks.length + ' verificações de remoção aprovadas.');

