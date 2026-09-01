# Relatório de validação — versão 42

**Data:** 26 de agosto de 2026  
**Base recebida:** versão 41  
**Destino preparado:** AWS Elastic Beanstalk, PHP 8.2, Amazon Linux 2023 e Apache

## 1. Alteração editorial realizada

O estudo **“Transformadores Reformados no Brasil”** foi posicionado como destaque institucional logo após a abertura da página inicial.

- A página inicial apresenta o título, a autoria de Eng. Ivan Leon, um resumo metodológico e os três cenários estimados do documento.
- O título principal da abertura foi discretamente reduzido para equilibrar a nova hierarquia sem alterar sua mensagem.
- O fundo quase preto da abertura foi substituído por um degradê azul técnico, com maior luminosidade ao redor do transformador e contraste preservado na coluna de texto.
- A biblioteca recorrente permanece com os quatro conteúdos técnicos já aprovados.
- O estudo ganhou URL própria: `estudo-transformadores-reformados-brasil.html`.
- O estudo foi retirado da grade e da navegação lateral de conteúdos técnicos, conforme a nova decisão editorial.
- A troca entre artigos continua usando a navegação parcial já existente, sem remontar cabeçalho e rodapé.
- A página do estudo identifica `Autor: Eng. Ivan Leon` e preserva o escopo “Estimativa de volume, economia e impacto ambiental — 1990 a 2026”.
- O conteúdo foi estruturado com aviso metodológico, cenários, tabelas responsivas, limitações, síntese e fontes.
- Nenhuma fonte, estatística ou referência externa foi acrescentada além do que consta no documento recebido.
- O novo conteúdo possui versões em português, espanhol e inglês.

## 2. Revisão de texto

Foram revisados os textos em português das nove páginas, com correções objetivas de gramática, concordância, artigos, paralelismo e clareza. A essência dos materiais técnicos existentes foi preservada.

O HTML-base agora usa corretamente `lang="pt-BR"`. Na primeira visita com JavaScript habilitado, o site continua abrindo em espanhol, conforme o comportamento aprovado. Sem JavaScript, o conteúdo-base em português permanece semanticamente identificado de forma correta.

## 3. Preparação para AWS

Foram acrescentados:

- `.ebextensions/01-trafo-platform.config`;
- `.platform/httpd/conf.d/trafo-app.conf`;
- `.platform/hooks/postdeploy/01-runtime-directories.sh`;
- `AWS-ELASTIC-BEANSTALK.md`;
- `robots.txt`;
- `sitemap.xml`.

A configuração:

- seleciona Apache para aplicar os controles dos arquivos `.htaccess`;
- publica `assets/` como diretório estático;
- define `/index.html` como verificação de integridade;
- desativa listagem de diretórios;
- habilita `AllowOverride All` no diretório da aplicação;
- prepara os diretórios graváveis do analytics e do rate limit para o usuário `webapp`;
- preserva os nomes e caminhos exatos das bandeiras em letras minúsculas;
- normaliza diretórios para permissão `0755`, arquivos públicos para `0644` e o hook de implantação para `0755`, evitando bloqueios de leitura de imagens no Linux/AWS;
- não inclui `.env`, credenciais, banco SQLite, GeoLite2 ou arquivos de rate limit.

## 4. Validações executadas nesta versão

| Verificação | Resultado |
| --- | --- |
| Integridade do ZIP da versão 41 recebida | Aprovada |
| Sintaxe de `script.js` com Node.js | Aprovada |
| Suíte estática de segurança | 62 de 62 verificações aprovadas |
| Páginas HTML verificadas | 9 |
| Referências locais declaradas no HTML e auditadas | 294 |
| Referências ausentes | 0 |
| Diferenças entre maiúsculas e minúsculas | 0 |
| IDs HTML duplicados | 0 |
| Chaves de tradução PT/EN/ES verificadas | 445, sem ausências |
| Contraste no lado textual do novo hero | Branco 13,61:1; coral 4,79:1 sobre azul-base |
| Páginas atendidas por servidor HTTP local | 9 de 9 |
| Recursos locais únicos referenciados pelo HTML e atendidos por HTTP local | 26 de 26 |
| Imagens raster verificadas | 34, sem corrupção |
| SVGs analisados | 3, sem erro de XML |
| Permissões de leitura dos ativos públicos | Normalizadas e aprovadas |
| `sitemap.xml` | XML válido |
| Configuração `.ebextensions` | YAML válido |
| Hook de pós-implantação | Sintaxe Bash válida e permissão de execução presente |
| Estrutura de blocos do CSS | Válida |
| Backend, painel, Composer e `vendor` | Idênticos à versão 41 já validada |

## 5. Limite de validação deste ambiente

O ambiente de preparação não disponibilizou um executável de navegador compatível com a automação instalada, e o navegador remoto não pode abrir um servidor local. Por isso, não foi registrada uma nova aprovação visual automatizada da versão 42. Os testes estruturais, responsivos por regras CSS, de integridade, recursos e segurança foram executados, mas a homologação visual final deve ser repetida na URL temporária do Elastic Beanstalk em Chrome, Edge, Firefox, Safari, Android e iOS.

Também dependem do ambiente real:

- envio e recebimento pelo SMTP do Google Workspace;
- criação e gravação do SQLite pelo usuário do PHP;
- autenticação e sessão do painel;
- arquivo GeoLite2 para cidade e país;
- certificado TLS e redirecionamento HTTPS;
- cabeçalhos efetivamente entregues pelo Apache e por eventual CDN;
- persistência e backup do analytics;
- auditoria Composer na data da implantação.

## 6. Condição de publicação

O pacote está **pronto para ser enviado a um ambiente de homologação do AWS Elastic Beanstalk**. Não é tecnicamente correto declarar produção 100% validada antes de cadastrar os segredos, publicar o pacote e executar o checklist pós-implantação descrito em `AWS-ELASTIC-BEANSTALK.md`.

O DNS de produção deve ser alterado somente depois que formulário, analytics, painel, GeoIP, HTTPS, imagens, idiomas e cabeçalhos tiverem sido confirmados na URL temporária da AWS.
