# Relatório de validação v50 — opção 3, azul claro com vermelho

Data: 27 de agosto de 2026

## Correção da imagem do transformador

- A camada escura externa foi removida diretamente do PNG.
- Recorte final: 1024 × 1221 pixels.
- Laterais, topo e prolongamento inferior externos ao painel foram eliminados.
- Cantos externos à moldura principal possuem transparência real.
- A imagem original foi preservada e o site usa o novo arquivo `transformador-real-hero-v2.png`.
- Comparação RGB do conteúdo recortado com o original: zero pixels diferentes.
- CSS sem borda, raio adicional ou sombra sobre a imagem.

## Validações aprovadas

- Hero recortado: 6/6.
- Hero sem sombra externa: 4/4.
- Hero sem moldura ou conteúdo visual duplicado: 6/6.
- Remoção do bloco de empresas: 4/4.
- Estudo independente: 9/9.
- Segurança: 62/62.
- Padronização vermelha: 5/5.
- Contraste: títulos 5,91:1; textos 4,73:1; rótulos 5,23:1; botão vermelho 6,50:1.
- HTML: 9 páginas, sem erro de análise ou IDs duplicados.
- Referências locais: 282, sem ausência ou divergência de maiúsculas/minúsculas.
- Traduções usadas: 444, sem ausência em inglês ou espanhol.
- Recursos via servidor HTTP local: 27/27.
- Imagens: 35 arquivos raster e 3 SVG íntegros.
- JavaScript válido; backend e dependências preservados.
- AWS/Linux: arquivos legíveis e hooks executáveis.
- Nenhum `.env`, banco, GeoLite2, log ou credencial incluído.

