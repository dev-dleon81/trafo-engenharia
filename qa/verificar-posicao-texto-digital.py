from pathlib import Path
import re


ROOT = Path(__file__).resolve().parent.parent
HOME = (ROOT / "index.html").read_text(encoding="utf-8")
CSS = (ROOT / "styles.css").read_text(encoding="utf-8")

labels = [
    "Cálculo eletromagnético",
    "Gestão do conhecimento",
    "Engenharia",
    "Rastreabilidade",
    "Integração",
    "360°",
    "100%",
    "CAD + 3D",
]

checks = [
    ("todos os textos esperados existem no HTML", all(label in HOME for label in labels)),
    ("recursos usam tradução dinâmica", 'data-i18n="hero.note1"' in HOME and 'data-i18n="hero.note2"' in HOME),
    ("métricas usam tradução dinâmica", all(f'data-i18n="hero.metric{i}"' in HOME for i in range(1, 4))),
    ("campos inferiores usam proporção idêntica", bool(re.search(r"\.metric-grid > div\s*\{[^}]*aspect-ratio:\s*1\.7\s*/\s*1;", CSS, re.S))),
    ("campos superiores usam proporção idêntica", bool(re.search(r"\.hero-feature-list > div\s*\{[^}]*aspect-ratio:\s*3\.25\s*/\s*1;", CSS, re.S))),
    ("Rastreabilidade não quebra em duas linhas", bool(re.search(r"\.metric-grid span\s*\{[^}]*white-space:\s*nowrap;", CSS, re.S))),
    ("nenhum texto é ocultado por clip", not re.search(r"\.transformer-card\s*>\s*\.(?:hero-feature-list|metric-grid)[\s\S]*?clip-path:\s*inset", CSS)),
]

failures = 0
for label, passed in checks:
    print(f"{'OK' if passed else 'FALHA'} — {label}")
    if not passed:
        failures += 1

if failures:
    raise SystemExit(1)

print(f"\n{len(checks)}/{len(checks)} verificações de texto e alinhamento aprovadas.")
