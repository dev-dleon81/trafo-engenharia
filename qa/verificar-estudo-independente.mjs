import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const studyPath = path.join(root, 'estudo-transformadores-reformados-brasil.html');
const homePath = path.join(root, 'index.html');
const libraryPath = path.join(root, 'conteudo-tecnico.html');

const study = fs.readFileSync(studyPath, 'utf8');
const home = fs.readFileSync(homePath, 'utf8');
const library = fs.readFileSync(libraryPath, 'utf8');

const checks = [
  ['página marcada como estudo independente', /<body class="technical-content-page study-page">/.test(study)],
  ['layout independente presente', /study-standalone-section/.test(study) && /study-standalone-layout/.test(study)],
  ['sem índice lateral de artigos', !/technical-article-nav/.test(study)],
  ['breadcrumb identifica estudo e título', /data-i18n="content\.tag5"/.test(study) && /data-i18n="content\.c5t"/.test(study)],
  ['breadcrumb não classifica como conteúdo técnico', !/data-i18n="library\.pageName"/.test(study)],
  ['autoria preservada', /data-i18n="content\.c5author">Autor: Eng\. Ivan Leon</.test(study)],
  ['retorno discreto à biblioteca no final', /class="study-library-link"[\s\S]*href="conteudo-tecnico\.html"/.test(study)],
  ['destaque da página inicial aponta para o estudo', /class="home-featured-study[^"]*" href="estudo-transformadores-reformados-brasil\.html"/.test(home)],
  ['estudo ausente da grade da biblioteca', !/href="estudo-transformadores-reformados-brasil\.html"/.test(library)]
];

let failures = 0;
for (const [label, ok] of checks) {
  console.log(`${ok ? 'OK' : 'FALHA'} — ${label}`);
  if (!ok) failures += 1;
}

if (failures) {
  console.error(`\n${failures} verificação(ões) falharam.`);
  process.exit(1);
}

console.log(`\n${checks.length}/${checks.length} verificações do estudo independente aprovadas.`);
