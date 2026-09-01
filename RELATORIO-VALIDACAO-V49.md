# Relatório de validação v49 — opção 3, azul claro com vermelho

Data: 27 de agosto de 2026

## Correção solicitada

- Removida a sombra CSS de 90px aplicada à imagem do transformador.
- Mantida somente a moldura existente na própria arte.
- Confirmado que o contêiner externo continua sem fundo, borda, preenchimento, sombra ou transformação.
- Auditadas as demais sombras do site. Nenhuma outra imagem combina moldura incorporada com uma sombra que produza uma segunda janela.
- Sombras funcionais de menus, cards, formulários, modal e cabeçalho foram preservadas.

## Validações aprovadas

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
- Imagens: 34 arquivos raster e 3 SVG íntegros.
- JavaScript válido; backend e dependências preservados.
- AWS/Linux: arquivos legíveis e hooks executáveis.
- Nenhum `.env`, banco, GeoLite2, log ou credencial incluído.

