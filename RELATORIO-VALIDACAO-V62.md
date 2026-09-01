# Relatório de validação v62 — reconstrução do card do transformador

## Resultado

O card principal foi reconstruído nas três versões. O PNG pequeno de 332 × 392 px deixou de ser exibido. A nova composição usa a fonte visual de 1024 × 1221 px somente para a fotografia superior e desenha os cinco campos com HTML/CSS nativo.

Isso elimina o desfoque da ampliação, as tarjas azuis incorporadas ao arquivo pequeno, a moldura torta e os textos desalinhados.

## Estrutura reconstruída

| Elemento | Implementação v62 |
|---|---|
| Fotografia | Recorte interno do asset HQ `transformador-real-hero-v2.png` |
| Área utilizada | `x=72`, `y=90`, `880 × 697` px |
| Enquadramento | Reto, sem perspectiva e sem `clip-path` |
| Cantos externos | `16px`, iguais nos quatro lados |
| Largura máxima | `486px`, limitada a `100%` da coluna |
| Recursos 01/02 | HTML real em grade simétrica de duas colunas |
| Métricas | HTML real em grade simétrica de três colunas |
| Tradução | Mantida por `data-i18n` em português, inglês e espanhol |
| Sombra externa | Nenhuma |
| Borda externa | Nenhuma |
| Tarja azul | Nenhuma |

## Proporção e alinhamento

- Geometria calculada em desktop: `486 × 573,03 px`.
- Razão da referência: `392 / 332 = 1,1807`.
- Razão reconstruída: `573,03 / 486 = 1,1791`.
- Diferença proporcional: inferior a `0,01`.
- Os dois cartões superiores usam `aspect-ratio: 3.25 / 1`.
- As três métricas usam `aspect-ratio: 1.7 / 1`.
- Margens laterais: `8px` dos dois lados.
- Espaçamento entre colunas: `8px` em ambas as grades.
- O layout 2 + 3 é preservado também abaixo de 760 px.

## Verificação das bordas

O recorte efetivo de 880 × 697 px foi analisado nas faixas externas de 8 px:

- 24.976 pixels de borda verificados.
- Zero pixels com predominância azul.
- Cantos preenchidos por tons neutros de grafite.
- O arquivo de baixa resolução que continha cantos azuis não é referenciado pelo HTML.

## Qualidade da imagem

- Asset HQ: 1024 × 1221 px, RGBA.
- SHA-256: `a645bcc2e3964a3bbfd484c28a4ed81828218356e5123b0fdf69b4a22af1f8a6`.
- A fotografia mantém `height:auto` e não recebe deformação.
- O recorte é executado por um contêiner com `overflow:hidden`; nenhuma perspectiva ou filtro é aplicado.
- Os rótulos e números não pertencem mais a um raster ampliado, portanto permanecem nítidos em telas de alta densidade.

## Funcionalidade preservada

Não foram modificados `script.js`, backend, formulário, painel privado, dependências, configurações AWS ou demais conteúdos do site. As alterações estão limitadas ao componente visual do hero, ao identificador de cache, aos testes e à documentação.

## Testes executados antes dos ZIPs

- Opção 1 — Grafite: 16 verificações/suítes aprovadas.
- Opção 2 — Aço claro: 15 verificações/suítes aprovadas.
- Opção 3 — Titânio claro: 15 verificações/suítes aprovadas.
- Sintaxe JavaScript validada.
- Referências e cache v62 validados em todas as páginas.
- Segurança, traduções, contraste, responsividade e integridade de imagens validados.
- Geometria do card validada matematicamente.
- Ausência de tarjas azuis validada por análise de pixels.

Use somente os pacotes identificados como **v62**.
