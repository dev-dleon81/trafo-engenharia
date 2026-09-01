# Relatório de validação v58 — opção 3 azul claro

Data: 30 de agosto de 2026

## Correção da moldura

- Identificada a inclinação da borda original do PNG e a rebarba escura do canto superior esquerdo.
- Removido o recorte elíptico da v57.
- Aplicado recorte proporcional com raios horizontal e vertical equivalentes a 64 pixels intrínsecos, formando cantos circulares.
- Excluídas da área visível as linhas irregulares superior, laterais e inferior.
- Mantidas as dimensões 1024 × 1221, `width: 100%`, `height: auto`, o transformador e todas as informações internas.

## Resultados

- Moldura simétrica: 9/9 verificações.
- Publicação estática: 615/615 verificações.
- Segurança: 62/62 verificações.
- Superfícies e proporções: 13/13 verificações.
- Hero: 9/9 de recorte, 6/6 de moldura duplicada e 4/4 de sombra externa.
- Contraste: aprovado em todos os pares testados.
- Servidor local: 9 páginas e 26 referências locais sem falhas.
- ZIP extraído e revalidado: aprovado.

Esta revisão alterou somente o recorte visual do hero, o cache do CSS e a documentação/testes correspondentes. Backend, JavaScript, textos, imagens e funcionalidades permaneceram inalterados.
