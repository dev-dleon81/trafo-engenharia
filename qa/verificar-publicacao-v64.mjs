import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pages = fs.readdirSync(root).filter(name => name.endsWith(".html")).sort();
const base = path.basename(root);
const variant = ["opcao-1-grafite","opcao-2-azul-horizonte","opcao-3-areia-solar"].find(v => base.includes(v));
const cacheTags = {
  "opcao-1-grafite": "20260831-v64-grafite-hero",
  "opcao-2-azul-horizonte": "20260831-v64-azul-horizonte-hero",
  "opcao-3-areia-solar": "20260831-v64-areia-solar-hero",
};
const expectedCacheTag = cacheTags[variant];
const failures = [];
let checks = 0;

function check(condition, message) {
  checks += 1;
  if (!condition) failures.push(message);
}

function localTarget(raw) {
  const value = raw.trim().split(/\s+/)[0];
  if (!value || /^(?:#|https?:|mailto:|tel:|data:|javascript:|\/\/)/i.test(value)) return null;
  return decodeURIComponent(value.split(/[?#]/)[0]);
}

function balancedCss(source) {
  let depth = 0;
  let quote = "";
  let comment = false;
  for (let i = 0; i < source.length; i += 1) {
    const current = source[i];
    const next = source[i + 1];
    if (comment) {
      if (current === "*" && next === "/") { comment = false; i += 1; }
      continue;
    }
    if (!quote && current === "/" && next === "*") { comment = true; i += 1; continue; }
    if (quote) {
      if (current === "\\") { i += 1; continue; }
      if (current === quote) quote = "";
      continue;
    }
    if (current === '"' || current === "'") { quote = current; continue; }
    if (current === "{") depth += 1;
    if (current === "}") depth -= 1;
    if (depth < 0) return false;
  }
  return depth === 0 && !quote && !comment;
}

const references = new Set();
const htmlKeys = new Set();
for (const page of pages) {
  const source = fs.readFileSync(path.join(root, page), "utf8");
  check(/^<!doctype html>/i.test(source.trimStart()), `${page}: DOCTYPE ausente`);
  check(/<meta[^>]+name=["']viewport["']/i.test(source), `${page}: viewport ausente`);
  check((source.match(/<main(?:\s|>)/gi) || []).length === 1, `${page}: deve conter um único main`);
  check((source.match(/<h1(?:\s|>)/gi) || []).length === 1, `${page}: deve conter um único h1`);
  check(Boolean(expectedCacheTag) && source.includes(`styles.css?v=${expectedCacheTag}`), `${page}: cache-busting v64 incorreto`);

  const ids = [...source.matchAll(/\sid=["']([^"']+)["']/gi)].map(match => match[1]);
  check(ids.length === new Set(ids).size, `${page}: IDs duplicados`);

  for (const match of source.matchAll(/\s(?:src|href)=["']([^"']+)["']/gi)) {
    const target = localTarget(match[1]);
    if (target) references.add(target);
  }
  for (const match of source.matchAll(/\ssrcset=["']([^"']+)["']/gi)) {
    for (const candidate of match[1].split(",")) {
      const target = localTarget(candidate);
      if (target) references.add(target);
    }
  }
  for (const match of source.matchAll(/data-i18n(?:-alt)?=["']([^"']+)["']/gi)) htmlKeys.add(match[1]);

  for (const match of source.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(match[1]); } catch { failures.push(`${page}: JSON-LD inválido`); }
    checks += 1;
  }
}

const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
check(balancedCss(css), "styles.css: blocos, comentários ou aspas não balanceados");
check(/\.whatsapp-contacts\s*\{[^}]*display:\s*flex;[^}]*align-items:\s*center;[^}]*gap:\s*8px 12px;/s.test(css), "WhatsApp: rótulo e número não estão alinhados com espaçamento controlado");
check(/\.breadcrumb \[aria-current="page"\]\s*\{[^}]*color:\s*var\(--red\);[^}]*font-weight:\s*800;/s.test(css), "breadcrumb atual não usa vermelho e negrito");
check(/\.hero::before\s*\{[^}]*z-index:\s*0;[^}]*pointer-events:\s*none;/s.test(css), "hero: camada decorativa pode cobrir o conteúdo");
for (const breakpoint of [1120, 1020, 760, 560]) {
  check(css.includes(`@media (max-width: ${breakpoint}px)`), `styles.css: breakpoint ${breakpoint}px ausente`);
}
for (const match of css.matchAll(/url\(([^)]+)\)/gi)) {
  const target = localTarget(match[1].replace(/["']/g, ""));
  if (target) references.add(target);
}

for (const target of references) {
  check(fs.existsSync(path.join(root, target)), `referência local ausente: ${target}`);
}

const scriptPath = path.join(root, "script.js");
const script = fs.readFileSync(scriptPath, "utf8");
const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
check(syntax.status === 0, `script.js: erro de sintaxe ${syntax.stderr.trim()}`);
const translatedKeys = new Set([...script.matchAll(/["']([a-zA-Z][\w.-]+)["']\s*:/g)].map(match => match[1]));
for (const key of htmlKeys) check(translatedKeys.has(key), `chave de tradução ausente: ${key}`);
check(/querySelector\('\[data-breadcrumb-current\]'\)/.test(script), "script: breadcrumb dinâmico do artigo ausente");

const articleBreadcrumbs = {
  "artigo-reforma-engenharia.html": "content.c1t",
  "analise-repotenciacao.html": "content.c2t",
  "tecnologia-integracao-digital.html": "content.c3t",
  "oleo-vegetal-isolante.html": "content.c4t",
};
for (const [page, key] of Object.entries(articleBreadcrumbs)) {
  const source = fs.readFileSync(path.join(root, page), "utf8");
  const pattern = new RegExp(`<strong[^>]+aria-current=["']page["'][^>]+data-breadcrumb-current[^>]+data-i18n=["']${key}["']`);
  check(pattern.test(source), `${page}: breadcrumb não identifica o título atual`);
}

for (const logo of ["itaipu", "enertrafo", "trael", "medral", "potencial", "rhede", "tamura", "tj"]) {
  check(!fs.existsSync(path.join(root, "assets", `logo-${logo}.png`)), `ativo órfão ainda presente: logo-${logo}.png`);
}

const publicImages = [];
function collectImages(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) collectImages(full);
    else if (/\.(?:png|jpe?g|webp|svg|ico)$/i.test(entry.name)) publicImages.push(full);
  }
}
collectImages(path.join(root, "assets"));
for (const image of publicImages) {
  const buffer = fs.readFileSync(image);
  check(buffer.length > 32, `imagem vazia ou inválida: ${path.relative(root, image)}`);
  check((fs.statSync(image).mode & 0o044) !== 0, `imagem sem permissão pública de leitura: ${path.relative(root, image)}`);
}

for (const required of [
  "composer.json",
  "composer.lock",
  "vendor/autoload.php",
  ".ebextensions/01-trafo-platform.config",
  ".platform/hooks/postdeploy/01-runtime-directories.sh",
]) check(fs.existsSync(path.join(root, required)), `arquivo de publicação ausente: ${required}`);

const forbidden = fs.readdirSync(root).filter(name => name === ".env" || /\.(?:sqlite|db|mmdb|log)$/i.test(name));
check(forbidden.length === 0, `arquivo sensível na raiz: ${forbidden.join(", ")}`);

console.log(`Páginas: ${pages.length}`);
console.log(`Referências locais: ${references.size}`);
console.log(`Chaves de tradução usadas: ${htmlKeys.size}`);
console.log(`Imagens verificadas: ${publicImages.length}`);
console.log(`Verificações: ${checks}`);
if (failures.length) {
  for (const failure of failures) console.error(`FALHA — ${failure}`);
  process.exit(1);
}
console.log(`Publicação v64 aprovada sem falhas estáticas — ${variant}.`);
