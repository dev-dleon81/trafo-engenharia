# Relatório de validação v63 — Trafo Engenharia

## Escopo concluído

- WhatsApp e número alinhados horizontalmente, com espaçamento de 12 px e quebra responsiva.
- Breadcrumb dos quatro artigos corrigido para mostrar o título real da página atual em vermelho institucional e peso 800.
- Troca dinâmica entre artigos sincroniza breadcrumb, título, URL, metadados e item ativo.
- Oito logotipos de empresas sem referência removidos de assets: Itaipu, Enertrafo, Trael, Medral, Potencial, Rhede, Tamura e TJ.
- Vermelho institucional preservado em #DA3545, com #A71928 apenas como apoio em gradientes e estados.
- Camadas decorativas do hero isoladas atrás do conteúdo para não desbotar textos nem a imagem do transformador.
- Card do transformador mantido em 486 × 573 px no desktop validado, foto em proporção 880:697, dois recursos com alturas idênticas e três métricas com alturas idênticas.
- Nenhuma rolagem horizontal encontrada na validação em navegador.

## Conteúdo técnico

Não foi criada uma página genérica adicional chamada “Artigo técnico”, porque ela repetiria a função de conteudo-tecnico.html. A arquitetura correta é:

1. conteudo-tecnico.html funciona como índice dos quatro artigos;
2. cada artigo possui sua própria URL;
3. o terceiro nível do breadcrumb identifica o título do artigo que está aberto;
4. a navegação lateral permite trocar de artigo sem perder o contexto.

## Testes

- 615 verificações estáticas por versão.
- Sintaxe de script.js aprovada.
- Referências locais e imagens públicas verificadas.
- Nove páginas HTML por versão verificadas.
- Breakpoints de 1120, 1020, 760 e 560 px presentes.
- Geometria e proporção do card validadas.
- Contraste, vermelho unificado, segurança, responsividade, superfícies e remoção do bloco de empresas aprovados.
- Navegação real entre artigos testada no navegador.
- WhatsApp testado nas três versões: mesma linha, intervalo de 12 px e número correto.
- Console da página sem erros originados pelo site.

## Publicação

O pacote inclui backend PHP, dependências, configurações da AWS Elastic Beanstalk, documentação de migração, política de privacidade, painel de acessos e os verificadores de QA. Credenciais e arquivos de ambiente não fazem parte do ZIP.

## Paleta

Areia Solar: superfícies claras entre #FFFDF8 e #F6D99D, títulos #30271D e vermelho institucional #DA3545. Contrastes mínimos: títulos 10,69:1; corpo 6,14:1; apoio 5,20:1.

