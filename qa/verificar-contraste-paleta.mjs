import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");

function variable(name) {
  const match = css.match(new RegExp(`${name}\\s*:\\s*([^;]+);`));
  if (!match) throw new Error(`Variável não encontrada: ${name}`);
  return match[1].trim();
}

function normalizeHex(value) {
  const hex = value.trim().toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(hex)) {
    return `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`;
  }
  if (/^#[0-9a-f]{6}$/.test(hex)) return hex;
  throw new Error(`Cor hexadecimal inválida: ${value}`);
}

function luminance(value) {
  const hex = normalizeHex(value);
  const channels = hex.slice(1).match(/.{2}/g).map(part => parseInt(part, 16) / 255);
  const linear = channels.map(channel => channel <= 0.04045
    ? channel / 12.92
    : ((channel + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrast(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function colorsFromValue(value, seen = new Set()) {
  const colors = [...value.matchAll(/#[0-9a-f]{3,6}/gi)].map(match => normalizeHex(match[0]));
  for (const match of value.matchAll(/var\((--[\w-]+)\)/g)) {
    const name = match[1];
    if (seen.has(name)) continue;
    colors.push(...colorsFromValue(variable(name), new Set([...seen, name])));
  }
  return colors;
}

function colorVariable(name) {
  const colors = colorsFromValue(variable(name), new Set([name]));
  if (colors.length !== 1) throw new Error(`Variável de cor ambígua: ${name}`);
  return colors[0];
}

const lightSurfaces = ["--hero-gradient", "--blue-gradient", "--panel-surface", "--panel-surface-highlight"]
  .flatMap(name => colorsFromValue(variable(name), new Set([name])));
const darkSurfaces = colorsFromValue(variable("--blue-gradient-deep"), new Set(["--blue-gradient-deep"]));

const lightForegrounds = {
  titulo: colorVariable("--on-blue-title"),
  corpo: colorVariable("--on-blue-body"),
  apoio: colorVariable("--on-blue-muted"),
};

let failures = 0;
for (const [label, foreground] of Object.entries(lightForegrounds)) {
  const minimum = Math.min(...lightSurfaces.map(background => contrast(foreground, background)));
  console.log(`${label} sobre áreas claras: contraste mínimo ${minimum.toFixed(2)}:1`);
  if (minimum < 4.5) failures += 1;
}

const red = colorVariable("--red");
const redOnLight = Math.min(...lightSurfaces.map(background => contrast(red, background)));
console.log(`acento vermelho sobre áreas claras: contraste mínimo ${redOnLight.toFixed(2)}:1`);
// O vermelho aparece somente em rótulos, barras, marcadores e links com peso alto.
if (redOnLight < 3) failures += 1;

const darkBody = colorVariable("--on-dark-body");
const darkBodyContrast = Math.min(...darkSurfaces.map(background => contrast(darkBody, background)));
console.log(`texto claro no rodapé e lightbox: contraste mínimo ${darkBodyContrast.toFixed(2)}:1`);
if (darkBodyContrast < 4.5) failures += 1;

const redButton = contrast("#ffffff", red);
console.log(`botão vermelho: contraste ${redButton.toFixed(2)}:1`);
if (redButton < 4.5) failures += 1;

const redOnWhite = contrast(red, "#ffffff");
console.log(`vermelho sobre branco: contraste ${redOnWhite.toFixed(2)}:1`);
if (redOnWhite < 4.5) failures += 1;

if (!lightSurfaces.every(color => luminance(color) >= 0.68)) {
  console.error("Falha: a paleta clara contém uma superfície intermediária escura.");
  failures += 1;
}

if (failures) {
  console.error(`Falhas de contraste: ${failures}`);
  process.exit(1);
}

console.log("Contrastes da paleta clara aprovados.");
