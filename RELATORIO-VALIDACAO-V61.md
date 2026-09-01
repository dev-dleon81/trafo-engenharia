# Relatório de correção v61 — arte do transformador

## Correção realizada

A arte em perspectiva usada na v60 foi removida das três versões. O arquivo do **print 1 aprovado pelo usuário** passou a ser a fonte efetiva do hero.

| Item | V60 incorreta | V61 corrigida |
|---|---|---|
| Composição | Painel em perspectiva | Painel frontal e alinhado |
| Campos inferiores | Inclinados pela própria imagem | Horizontais na própria imagem aprovada |
| Dimensões do asset | 1024 × 1221 | 332 × 392 |
| Correção por CSS | `clip-path` proporcional | Nenhum recorte corretivo |
| Cantos | Recorte calculado | Raio simples de 8 px |
| Largura máxima | 560 px | 500 px |

## Garantia de fidelidade

- Arquivo aplicado nas três versões: `assets/transformador-real-hero-v3.png`.
- SHA-256: `4de03933b70980513147cfdfadb568d3b2ce46b8b24cefe3f01ffb87d1876a8d`.
- Esse hash é idêntico ao arquivo anexado como print 1 em três ocasiões diferentes.
- A imagem foi copiada sem reconstrução, geração, perspectiva ou alteração de texto.
- `DIGITAL ENGINEERING`, `Cálculo eletromagnético`, `Gestão do conhecimento`, `Engenharia`, `Rastreabilidade`, `Integração` e suas métricas permanecem dentro da arte original aprovada.
- O HTML declara as dimensões reais `width="332"` e `height="392"`.
- O CSS usa `width:100%` e `height:auto`, evitando deformação.
- Não existem sombra, borda, transformação, camada externa ou conteúdo visual duplicado criados pelo CSS.

## Paletas preservadas

- Opção 1: grafite da referência v41.
- Opção 2: aço claro, frio e técnico.
- Opção 3: titânio claro, neutro e levemente aquecido.
- Vermelho único de textos, barrinhas e marcadores: `#DA3545`.
- Vermelho escuro de apoio em botões: `#A71928`.

## Escopo funcional preservado

`script.js`, backend, dependências, configuração AWS e todos os demais assets permanecem idênticos à v60. Somente a imagem do hero, suas dimensões HTML, seus estilos específicos, os identificadores de cache, os testes e a documentação foram alterados.

## Validação

- 9 páginas, 27 referências locais, 444 chaves de tradução e 39 imagens verificadas por versão.
- 615 verificações estáticas de publicação por versão.
- 62 verificações de segurança por versão.
- 14/14 suítes aprovadas na opção grafite.
- 13/13 suítes aprovadas na opção aço claro.
- 13/13 suítes aprovadas na opção titânio claro.
- Teste dedicado confirma que as três versões contêm exatamente o arquivo aprovado, byte a byte.

## Recomendação

Use somente os pacotes identificados como **v61**. Eles substituem os ZIPs v60 entregues anteriormente.
