# Opção 3 — areia solar

Versão completa do site com identidade clara, acolhedora e mais viva, mantendo uma paleta reduzida.

- Grandes áreas: branco quente e areia solar (`#FFFDF8` a `#F6D99D`).
- Hero: progressão luminosa de areia, com títulos em marrom profundo (`#30271D`).
- Texto corrente nas áreas claras: marrom médio (`#594B3D`).
- Barras, rótulos e acentos: vermelho institucional único (`#DA3545`), sem tarja.
- Vermelho escuro (`#A71928`): reservado a gradientes e estados de botão.
- Botões primários: fundo vermelho e texto branco; ações secundárias permanecem contornadas.
- Rodapé e lightbox: grafite profundo para manter hierarquia e foco.
- Verde: reservado exclusivamente ao WhatsApp.

Contrastes de referência nas áreas de conteúdo:

- Títulos escuros sobre as áreas claras: mínimo de `10,69:1`.
- Texto corrente sobre as áreas claras: mínimo de `6,14:1`.
- Texto auxiliar sobre as áreas claras: mínimo de `5,20:1`.
- Vermelho institucional nos acentos de peso alto: mínimo de `3,35:1`.
- Texto claro no rodapé e lightbox: mínimo de `7,35:1`.
- Vermelho institucional sobre branco: `4,59:1`.
- Branco sobre o vermelho institucional: `4,59:1`.

O conteúdo, a estrutura, os idiomas, o backend e os arquivos de implantação são os mesmos das outras duas opções.

Atualização v48: removidos da página inicial o painel de relacionamentos profissionais e a grade com oito logotipos. Na v63, os oito arquivos de logotipo que ficaram órfãos também foram excluídos de `assets`.

Atualização v49: removida a sombra externa aplicada pelo CSS à imagem do transformador. Permanece somente a moldura incorporada na própria imagem.

Atualização v50: recortada da própria imagem a camada escura externa ao painel. Os cantos fora da moldura principal agora são transparentes; transformador, textos, números e cartões internos foram preservados sem reconstrução.

Atualização v51: corrigida a proporção responsiva da imagem do transformador. A largura continua adaptável, mas a altura agora é calculada automaticamente pela proporção intrínseca, sem alongamento vertical.

Atualização v52: acrescentado respiro transparente ao redor do painel, sem reintroduzir fundo externo, borda ou sombra.

Atualização v53: a inscrição `DIGITAL ENGINEERING` foi deslocada para cima, permanecendo dentro do quadro e sem contato visual com o primeiro isolador.

Atualização v54: removida a tarja branca dos rótulos sobre azul; barrinhas e textos agora usam o mesmo vermelho coral luminoso, com contraste calculado para a zona escura dos degradês.

Atualização v55: o vermelho coral luminoso foi estendido a todos os acentos visuais sobre azul — rótulos, barrinhas, números, marcadores, bordas, links técnicos, contato e rodapé. Títulos e textos corridos permanecem claros. A ação da biblioteca recebeu fundo vermelho e texto branco para manter contraste no trecho mais claro do degradê.

Revisão visual adicional: removidas a moldura externa do painel do transformador e a repetição visual dos blocos `01/02` e das três métricas. O conteúdo HTML equivalente foi preservado de forma não visual para acessibilidade e traduções. O estudo **Transformadores Reformados no Brasil** foi separado da biblioteca técnica e permanece acessível pelo destaque da página inicial.

Atualização v56: os degradês ficaram restritos às grandes áreas. Cards, painéis e chamadas usam azuis sólidos mais escuros, preservando a leitura do vermelho coral; o acento superior foi movido para dentro do componente, evitando falhas visuais nos cantos. Imagens verticais passaram a preservar a proporção integral, sem corte ou deformação.

Atualização v57: as faixas vermelhas superiores e laterais foram removidas de todas as superfícies azuis. O vermelho permanece somente em marcadores curtos, textos de destaque e botões. A borda residual da imagem do hero é eliminada por um recorte antialiasado mínimo, sem deformar ou redimensionar o transformador.

Atualização v58: substituído o recorte elíptico por uma geometria proporcional e circular. A borda inclinada da arte e a rebarba do canto superior esquerdo ficam fora da área visível, sem alterar o transformador nem o conteúdo interno do painel.

Atualização v59: o azul claro foi substituído por titânio e carvão neutros nas áreas com texto. Todos os textos, barras e marcadores vermelhos usam `#DA3545`, com contraste mínimo de 4,53:1 sobre a superfície escura. O hero agora usa recorte uniforme de 32 px nos quatro lados e raio de 16 px, sem deformação.

Atualização v60: as superfícies quase-pretas foram substituídas por branco e titânio claro. Títulos e textos corridos passaram a usar carvão e cinza neutro; o mesmo vermelho `#DA3545` da opção grafite permanece em rótulos, barrinhas, marcadores e links de destaque. A arte escura do transformador continua como ponto focal, sem moldura CSS, sombra ou alteração de proporção.

Atualização v61: a imagem em perspectiva foi substituída, sem geração ou reconstrução, pelo próprio print 1 aprovado (`332 × 392`). Os cinco campos agora pertencem à arte frontal alinhada; o CSS não usa mais recorte corretivo e aplica somente raio simples de 8 px.

Atualização v62: o PNG pequeno deixou de ser exibido. A fotografia agora vem do asset HQ e os cinco campos foram reconstruídos em HTML/CSS, com proporções simétricas, tradução preservada e nenhuma tarja azul ao redor.
