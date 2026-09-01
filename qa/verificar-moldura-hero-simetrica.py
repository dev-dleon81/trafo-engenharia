from hashlib import sha256
from pathlib import Path
from PIL import Image
import re
ROOT=Path(__file__).resolve().parent.parent
CSS=(ROOT/'styles.css').read_text(encoding='utf-8')
P=ROOT/'assets'/'transformador-real-hero-v4.png'
I=Image.open(P)
checks=[
 ('asset v4 preservado', sha256(P.read_bytes()).hexdigest()=='098eaad01033c665e914a3f71cb3b922a1c057c7918738e25c53dce798249b8d'),
 ('dimensões 880 × 697', I.size==(880,697)),
 ('imagem RGBA', I.mode=='RGBA'),
 ('sem perspectiva no card', bool(re.search(r'\.transformer-card\s*\{[^}]*transform:\s*none;',CSS,re.S))),
 ('imagem direta sem deslocamento', bool(re.search(r'\.hero-transformer-photo img\s*\{[^}]*position:\s*static;[^}]*width:\s*100%;[^}]*height:\s*auto;',CSS,re.S))),
 ('sem sombra externa', bool(re.search(r'\.hero-transformer-photo img\s*\{[^}]*box-shadow:\s*none;',CSS,re.S))),
]
fail=0
for label,ok in checks:
 print(('OK' if ok else 'FALHA')+' — '+label); fail += 0 if ok else 1
if fail: raise SystemExit(1)
print(f'\n{len(checks)}/{len(checks)} verificações geométricas v64 aprovadas.')
