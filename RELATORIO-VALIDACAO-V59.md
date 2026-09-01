# Relatório de validação v59 — opção 3 titânio neutro

## Escopo preservado

- Estrutura HTML, ordem das seções, conteúdo, traduções e comportamento JavaScript preservados.
- Formulários, navegação, menu móvel, artigos, estudo técnico independente, lightbox e configuração AWS não foram reestruturados.
- As únicas alterações de marcação foram dimensões intrínsecas em quatro imagens e a nova versão de cache do CSS.

## Identidade visual

- O azul claro foi substituído por titânio e carvão neutros, mantendo profundidade sem competir com o vermelho.
- Todas as palavras, barras e marcadores vermelhos usam o mesmo preenchimento `#DA3545`.
- `#A71928` aparece apenas como apoio escuro em gradientes e estados de botões.
- Os antigos rosas e corais `#FF929A`, `#FF969E`, `#FF7A84` e o vermelho `#B91925` foram eliminados dos estilos ativos.
- Rótulos vermelhos sobre a superfície quase-preta alcançam contraste mínimo de 4,53:1 sem contorno, sombra clara ou tarja.

## Imagem principal

- Arquivo preservado: `assets/transformador-real-hero-v3.png`, 1024 × 1221.
- Proporção preservada por `width: 100%` e `height: auto`.
- Recorte: `inset(2.62% 3.13% 2.62% 3.13% round 1.56% / 1.31%)`.
- O recorte remove a borda inclinada e as rebarbas da arte sem redimensionar o transformador.
- Moldura externa, sombra externa, transformação e conteúdo duplicado permanecem desativados.

## Outras imagens

- Modelos CAD preservados em 3:4 com `object-fit: contain`.
- Imagens da proposta preservadas inteiras com `height: auto` e `object-fit: contain`.
- Galeria técnica usa arquivos 4:3 reais.
- Dimensões intrínsecas foram declaradas nos modelos CAD e nas imagens da proposta para evitar deslocamento de layout.

## Responsividade

- 1020 px: navegação móvel e layouts principais em uma coluna.
- 760 px: grades, conteúdos técnicos, modelos e formulários em uma coluna.
- 560 px: botões do hero em largura total, bandeiras compactas e imagens fluidas.

## Contraste medido

- Títulos claros sobre superfícies escuras: mínimo 20,77:1.
- Texto de corpo claro sobre superfícies escuras: mínimo 16,60:1.
- Vermelho institucional sobre branco: 4,59:1.
- Vermelho institucional sobre a superfície escura: 4,53:1.
- Botão vermelho com texto branco: 4,59:1.

## Publicação

- HTML, CSS e JavaScript verificados estaticamente.
- Referências locais, imagens, traduções e JSON-LD verificados.
- Arquivos AWS, dependências e permissões públicas verificados.
- Arquivos sensíveis (`.env`, bancos e logs) ausentes do pacote.

Consulte `docs/manutencao/FLUXOGRAMA-MANUTENCAO.md` para o fluxo seguro de futuras alterações.
