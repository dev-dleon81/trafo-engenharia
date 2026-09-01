# Publicação na AWS — Elastic Beanstalk

## Arquitetura recomendada

Este pacote está preparado para o **AWS Elastic Beanstalk com a plataforma PHP 8.2 sobre Amazon Linux 2023**. O proxy foi definido como Apache para preservar as regras de segurança já existentes nos arquivos `.htaccess`.

O pacote não deve ser publicado apenas no Amazon S3 ou em uma hospedagem exclusivamente estática: o formulário, o contador de acessos e o painel privado dependem de PHP.

## Pacote correto

Use o arquivo ZIP de publicação para AWS entregue junto com esta versão. Ao descompactá-lo, `index.html`, `composer.json`, `assets/`, `backend/`, `.ebextensions/` e `.platform/` devem aparecer diretamente na raiz, sem uma pasta intermediária.

Todos os ativos usados pelo site têm nomes em letras minúsculas e os caminhos foram verificados com diferenciação entre maiúsculas e minúsculas. As bandeiras estão em:

- `assets/flags/flag-es.png`
- `assets/flags/flag-en.png`
- `assets/flags/flag-br.png`

## Criação do ambiente

1. Crie uma aplicação web no Elastic Beanstalk.
2. Selecione a plataforma PHP 8.2 em Amazon Linux 2023.
3. Para a primeira publicação, use um ambiente de instância única. Migre para balanceamento de carga somente depois de substituir ou externalizar o banco SQLite do contador.
4. Envie o ZIP de publicação diretamente, sem recompactá-lo dentro de outra pasta.
5. Configure a verificação de integridade para `/index.html`.

## Variáveis de ambiente obrigatórias

Cadastre as variáveis abaixo no ambiente do Elastic Beanstalk. Credenciais e hashes não devem ser incluídos no ZIP nem enviados ao Git.

```text
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_ENCRYPTION=tls
SMTP_USERNAME=contato@trafoengenharia.com.br
SMTP_PASSWORD=<senha de app do Google Workspace>
MAIL_FROM=contato@trafoengenharia.com.br
MAIL_FROM_NAME=Site Trafo Engenharia
MAIL_TO=contato@trafoengenharia.com.br
MAIL_TO_NAME=Trafo Engenharia
ALLOWED_ORIGINS=https://www.trafoengenharia.com.br,https://trafoengenharia.com.br
ANALYTICS_ENABLED=true
ANALYTICS_USERNAME=<usuario do painel>
ANALYTICS_PASSWORD_HASH=<hash gerado pelo projeto>
ANALYTICS_SALT=<segredo aleatorio gerado pelo projeto>
ANALYTICS_RETENTION_DAYS=90
ANALYTICS_TIMEZONE=America/Sao_Paulo
ANALYTICS_DATA_DIR=/var/app/trafo-data
GEOIP_DATABASE=/var/app/trafo-data/GeoLite2-City.mmdb
TRUST_CLOUDFLARE=false
```

Na AWS, prefira associar valores sensíveis pelo AWS Secrets Manager ou pelo AWS Systems Manager Parameter Store, em vez de gravá-los como texto no pacote.

## Contador de acessos e persistência

O site usa SQLite. O diretório `/var/app/trafo-data` permanece fora da pasta substituída a cada nova versão do aplicativo, mas ainda está ligado à instância EC2. Para não perder o histórico em uma substituição de instância e para permitir mais de uma instância, é necessário usar armazenamento persistente compartilhado, como Amazon EFS, ou migrar as estatísticas para um banco gerenciado.

Sem essa etapa, o site público e o formulário funcionam, porém o histórico do contador não tem garantia de permanência em eventos de recriação da instância.

## Localização por cidade e país

O arquivo `GeoLite2-City.mmdb` não está incluído no pacote. Ele deve ser obtido e mantido de acordo com a licença do provedor da base, colocado no caminho configurado em `GEOIP_DATABASE` e ter permissão de leitura para o usuário `webapp`. Sem esse arquivo, o contador continua funcionando, mas cidade e país podem não ser identificados.

## HTTPS e domínio

1. Emita ou importe o certificado do domínio no AWS Certificate Manager.
2. Associe o certificado a um listener HTTPS do balanceador de carga ou configure HTTPS na instância, conforme a arquitetura escolhida.
3. Redirecione HTTP para HTTPS.
4. Aponte o DNS do domínio somente depois de validar a URL temporária do Elastic Beanstalk.

## Verificação após a publicação

- Abra a página inicial em espanhol e alterne para inglês, português e novamente espanhol.
- Confirme a exibição das três bandeiras e das imagens da página inicial.
- Acesse `conteudo-tecnico.html` e abra todos os artigos pela navegação lateral.
- Envie uma mensagem real pelo formulário e confirme o recebimento em `contato@trafoengenharia.com.br`.
- Acesse o painel privado, confirme a autenticação e valide uma nova visita.
- Verifique o certificado HTTPS, os cabeçalhos de segurança e os logs de aplicação.
- Execute `composer audit --locked --no-dev` no ambiente publicado.

## O que não pode ser validado antes da implantação

As credenciais reais do Google Workspace, o certificado, o DNS, o arquivo GeoLite2, as permissões do armazenamento persistente e o recebimento real do e-mail dependem do ambiente final. Esses itens precisam ser confirmados depois da primeira implantação de homologação.
