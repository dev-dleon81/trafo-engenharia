# Site Trafo Engenharia — formulário e painel de acessos

Site institucional responsivo e trilíngue em HTML, CSS e JavaScript, com backend PHP para envio do formulário por SMTP e estatísticas próprias de acesso.

## Campos obrigatórios

Somente estes campos estão marcados com asterisco vermelho e validados no navegador e no servidor:

- Nome
- E-mail
- Assunto
- Mensagem

Empresa e Telefone são opcionais.

## Requisitos do servidor

- PHP 8.2 ou superior; PHP 8.4 recomendado para a nova publicação
- Extensões PHP verificadas pelo pacote: `ctype`, `curl`, `filter`, `hash`, `json`, `mbstring`, `openssl`, `pcre`, `pdo`, `pdo_sqlite` e `session`
- Composer
- Conta SMTP do domínio ou de um provedor de e-mail
- Hospedagem com PHP; GitHub Pages não executa o backend

Para AWS, o pacote desta versão está preparado para Elastic Beanstalk com PHP 8.2 sobre Amazon Linux 2023 e Apache. Consulte `AWS-ELASTIC-BEANSTALK.md` antes da implantação.

## Configuração

1. No terminal, entre na pasta do site e instale as dependências:

   ```bash
   composer install --no-dev --optimize-autoloader
   ```

2. Copie `.env.example` para `.env`:

   ```bash
   cp .env.example .env
   ```

3. Edite `.env` com os dados SMTP fornecidos pela hospedagem ou pelo serviço de e-mail.

4. Envie todos os arquivos para a hospedagem, incluindo a pasta `vendor` criada pelo Composer. Não publique o arquivo `.env` em repositórios públicos.

5. Abra o site por uma URL HTTP/HTTPS. O formulário não deve ser testado abrindo apenas o `index.html` com `file://`.

## Dados SMTP normalmente necessários

- servidor SMTP, como `smtp.seudominio.com.br`
- porta `587` com `tls` ou porta `465` com `ssl`
- usuário, geralmente o endereço completo de e-mail
- senha da conta ou senha específica de aplicativo
- endereço que receberá as mensagens em `MAIL_TO`
- domínios públicos corretos em `ALLOWED_ORIGINS`

## Segurança incluída

- validação dos campos obrigatórios também no servidor
- validação do endereço de e-mail
- conteúdo HTML escapado antes de montar a mensagem
- campo honeypot contra robôs
- limite de cinco tentativas por IP a cada quinze minutos
- verificação opcional da origem da solicitação
- credenciais SMTP armazenadas fora do código, no arquivo `.env`
- mensagens técnicas detalhadas registradas somente no log do servidor

## Teste local

Depois de configurar `.env` e executar `composer install`:

```bash
php -S localhost:8000
```

Acesse `http://localhost:8000` no navegador.

## Google Workspace configurado

O projeto está preparado para enviar pelo servidor `smtp.gmail.com`, porta `587`, com TLS e autenticação da conta `contato@trafoengenharia.com.br`. O destinatário também está definido como `contato@trafoengenharia.com.br`.

A senha comum da conta não deve ser usada. Ative a verificação em duas etapas, gere uma senha de app exclusiva para o site e grave-a somente no arquivo `.env` do servidor. Consulte `CONFIGURACAO-GOOGLE-WORKSPACE.md` para o procedimento completo e para a alternativa com SMTP relay.

## Painel privado de acessos

O contador não aparece no website. Depois de configurado, o painel é acessado diretamente em:

`https://www.trafoengenharia.com.br/painel-acessos/`

Ele apresenta visualizações, visitantes aproximados, origem do tráfego, cidade, país, páginas, dispositivos e navegadores. Não usa cookies e não grava o endereço IP original. Consulte `GUIA-PAINEL-ACESSOS.md` para criar a senha, instalar a base de geolocalização e validar a publicação.


## Idioma inicial

Na primeira visita, o site abre em espanhol. Quando o visitante escolhe ES, EN ou BR, a preferência é salva no navegador e reutilizada nas próximas visitas e recarregamentos.


## Atualização CAD e 3D

- Removidas as referências a inteligência artificial/IA do conteúdo público.
- Integração visual reorganizada em triângulo com CAD, 3D e BOM.
- A antiga grade institucional foi retirada; na v63, os oito arquivos de logotipo que ficaram sem uso também foram removidos de `assets`.


## Proposta internacional

- O card "Parcerias tecnológicas" foi substituído por "Nova proposta internacional".
- A nova seção apresenta obstáculos comuns, atuação técnica, proposta de kit completo e solução logística internacional.
- Os três botões redundantes de idioma da seção internacional foram removidos.
- O único WhatsApp publicado é `+55 (19) 98330-6259`; o número fica branco no estado normal e verde apenas ao passar o mouse ou navegar por teclado.
- O favicon, o cabeçalho, o rodapé e o painel de acessos usam as novas marcas oficiais fornecidas. As versões do cabeçalho e do rodapé possuem fundo transparente, sem caixa branca ou diferença de cor com as áreas vizinhas.


## Página da proposta internacional

A proposta internacional foi movida para `proposta-internacional.html`. O card na página inicial abre essa página, que preserva o cabeçalho, o seletor de idiomas, o rodapé e oferece links para retornar à página principal ou ao formulário de contato.

## Alinhamento da proposta internacional

As colunas “Obstáculos comuns” e “Nossa atuação” usam a mesma estrutura de linhas, altura de títulos e espaçamento vertical. A seta permanece centralizada entre as listas no desktop e muda para o fluxo vertical em telas menores.


## Navegação da proposta

Na página `proposta-internacional.html`, o breadcrumb e o link “Voltar para a página inicial” permanecem acessíveis em uma barra fixa logo abaixo do cabeçalho.

## Revisão final para publicação

- Alinhados os títulos “Obstáculos comuns” e “Nossa atuação” ao início de suas respectivas listas.
- As imagens da proposta preservam a proporção original e exibem a legenda “Imagem meramente ilustrativa” nos três idiomas.
- Corrigido o contraste de “Empresa” e do submenu no menu móvel.
- Eliminada a rolagem horizontal em telas estreitas, com suporte a partir de 320 px.
- Adicionados fallbacks para preferência de movimento reduzido, armazenamento local bloqueado e ausência de `IntersectionObserver`.
- As mensagens do formulário acompanham o idioma ativo, inclusive no limite de tentativas.
- Atualizada a versão de cache do CSS e do JavaScript para a nova publicação.
- Incluído contador próprio e oculto, painel restrito por senha e política de privacidade trilíngue.
- O retorno da proposta internacional permanece acessível durante a rolagem, em uma barra fixa abaixo do cabeçalho.
- A ilustração esquemática do hero foi substituída pelo transformador real fornecido, mantendo os textos e indicadores responsivos e traduzíveis.
- A seção de integração com SolidWorks agora utiliza dois modelos CAD fornecidos como evidência visual de modelagem externa e detalhamento interno; a terceira imagem não foi utilizada por ter resolução insuficiente para o padrão visual do site.
- `conteudo-tecnico.html` funciona como biblioteca central dos quatro conteúdos editoriais recorrentes, cada um com página própria e URL individual; o antigo “Estudo de caso” foi corrigido para “Análise técnica”, evitando resultados fictícios sem dados de um projeto documentado.
- A página de conteúdo técnico possui retorno persistente para a página inicial, seguindo o mesmo padrão visual e de navegação da Proposta Internacional.
- A troca entre artigos usa um registro local de conteúdo e History API: cabeçalho, retorno, índice e rodapé permanecem montados, enquanto somente o artigo, a URL, o título e o item ativo são atualizados. Não há nova requisição ao trocar de artigo; os links continuam funcionando normalmente sem JavaScript.
- A troca mantém o foco semântico no novo título para leitores de tela, sem desenhar um retângulo de foco temporário sobre o título.
- O hero da página inicial mantém somente a moldura externa do card; o transformador foi reenquadrado com margens proporcionais, pés completos e a identificação original “CALC_TR 2.0”, sem remover descrições ou indicadores.
- Os dois cards de integração CAD/SolidWorks foram alinhados pelo topo e pela base, com a mesma altura e sem rotação, reforçando precisão visual e comparação direta.
- As imagens CAD originais foram preservadas e receberam versões derivadas de 1200 × 1600 px com engrossamento determinístico das linhas e contraste reforçado, sem geração nem alteração da geometria técnica.
- Cada card CAD pode ser ampliado por clique ou toque em uma janela acessível, com imagem completa, legenda traduzida, fechamento por botão, fundo ou tecla Esc e fallback para nova aba.
- O card do transformador no hero mantém exatamente a mesma largura nos três idiomas. A escala do título foi limitada à própria coluna para que palavras longas em inglês, espanhol ou português nunca avancem sobre a imagem.
- As imagens da proposta internacional são exibidas integralmente na proporção natural, sem recorte nem deformação; a legenda permanece logo abaixo.
- O recorte do transformador no hero foi refinado para ocultar o canto interno da arte original que aparecia como uma pequena falha de preenchimento; equipamento, indicadores e identificação “CALC_TR 2.0” foram preservados.
- A identificação superior do hero mantém “Engenharia de transformadores • Tecnologia • Conhecimento” em uma única linha no desktop, com escala responsiva por largura e quebra permitida somente em telas pequenas.
- No rodapé, “Trafo Engenharia” usa uma única família e um único peso tipográfico. Logo e nome formam um único link acessível para o topo da página inicial, com retorno suave na home e navegação explícita a partir das páginas internas.
- O seletor `ES / EN / BR` está marcado com `translate="no"` e `notranslate`, impedindo que o tradutor automático do navegador altere as siglas; os três controles também possuem largura estável como proteção visual adicional.
- A bandeira brasileira foi renomeada de `flag-pt.png` para `flag-br.png`, com todas as referências atualizadas.
- Os requisitos do formulário, contador e painel estão documentados em `REQUISITOS-TECNICOS.md`; o mínimo de publicação é PHP 8.2 e a versão recomendada é PHP 8.4 atualizada.
- A publicação inclui CSP restritiva, HSTS em HTTPS, cabeçalhos defensivos, bloqueio de arquivos internos, limites de requisição, rate limits atômicos e sessões do painel com expiração.
- O relatório completo está em `RELATORIO-QA-SEGURANCA.md`; o verificador local pode ser executado com `node qa/verificar-seguranca.mjs`.

## Óleo vegetal isolante

- O material fornecido foi transformado em um quarto artigo técnico, com síntese editorial para leitura na web, nota de aplicação e referências bibliográficas preservadas.
- A página inicial apresenta os quatro conteúdos em uma grade editorial uniforme de duas colunas, sem alterar a ordem das demais seções.
- As duas imagens foram convertidas para WebP em 1600 × 1200 px, mantendo proporção e legibilidade com menor peso de transferência.
- A página `oleo-vegetal-isolante.html` reúne benefícios, comparação qualitativa entre fluidos, critérios de projeto, limitações, cuidados e fontes técnicas.
- A troca para esse artigo usa a mesma navegação parcial dos demais conteúdos e mantém cabeçalho, retorno, índice e rodapé montados.
- Todo o novo conteúdo possui versões em português, espanhol e inglês.
- As imagens do artigo preservam a proporção original 4:3 e exibem o equipamento completo, sem recorte, ampliação forçada ou deformação.
- Na página inicial, todos os artigos usam o mesmo formato de card, sem imagem ou resumo exclusivo. As imagens permanecem dentro do artigo, onde possuem função técnica e contexto.
- A home funciona como vitrine fixa de quatro conteúdos selecionados em grade 2 × 2, com acesso para a biblioteca. Novos artigos devem entrar em `conteudo-tecnico.html`; a home não deve acumular novos cards indefinidamente.
- Ao publicar um conteúdo prioritário, renove editorialmente um dos quatro cards da home em vez de aumentar a grade.
- Na biblioteca completa, os títulos dos cards usam carvão sobre superfície branca e mantêm quebra segura para títulos longos em diferentes idiomas e larguras de tela.
- O menu principal mantém o rótulo curto “Conteúdo”, favorecendo leitura imediata e responsividade; “Conteúdo técnico” permanece no rodapé e na identificação interna da página.

## Estudo sobre transformadores reformados no Brasil

- O estudo recebido possui a página própria `estudo-transformadores-reformados-brasil.html` e é apresentado como destaque institucional logo após a abertura da página inicial, fora da biblioteca recorrente de conteúdos técnicos.
- O destaque da página inicial apresenta o título curto “Transformadores Reformados no Brasil”, a autoria de Eng. Ivan Leon e os três cenários estimados do documento.
- O azul claro foi substituído por branco e titânio claro; a arte escura do transformador permanece como ponto focal técnico.
- A página apresenta os números como estimativas técnicas preliminares e mantém visíveis a ausência de uma série estatística oficial, as premissas, as limitações e as fontes fornecidas.
- As tabelas e os indicadores foram adaptados para leitura em desktop, tablet e celular; a grade editorial 2 × 2 de `conteudo-tecnico.html` permanece reservada aos quatro conteúdos técnicos recorrentes.
- O conteúdo possui versões em português, espanhol e inglês e preserva a mesma estrutura de página e navegação parcial do restante do site.

## Checklist para nova publicação

- Execute `composer install --no-dev --optimize-autoloader` antes de enviar o projeto.
- Execute `composer audit --locked --no-dev` depois da instalação e trate qualquer alerta antes de publicar.
- Crie o arquivo `.env` no servidor com os dados reais de SMTP e mantenha-o fora de qualquer repositório público.
- Envie as pastas `assets`, `backend` e `vendor`, além dos arquivos da raiz.
- Confirme que o PHP pode criar e gravar em `backend/rate-limit`.
- Confirme que o PHP pode criar e gravar em `backend/data` e que `pdo_sqlite` está ativo.
- Configure o painel e a base GeoLite2 conforme `GUIA-PAINEL-ACESSOS.md`.
- Publique em HTTPS e atualize `ALLOWED_ORIGINS` com os endereços finais, separados por vírgula e sem barra no fim.
- Após a publicação, teste os três idiomas, o menu em celular, os links da proposta e um envio real do formulário.
- Na AWS, use o ZIP específico para Elastic Beanstalk e siga `AWS-ELASTIC-BEANSTALK.md`; não envolva os arquivos em uma pasta adicional ao recompactar.

## Revisão v58

- Os degradês permanecem restritos às grandes áreas; cards e painéis usam superfícies contínuas para eliminar recortes entre tons.
- Cards, painéis e controles sobre fundos escuros não possuem tarjas superiores ou laterais; a superfície é uniforme até os cantos.
- A imagem do transformador mantém a proporção natural e recebe um recorte proporcional com raio circular para eliminar a borda inclinada e a rebarba do PNG.
- As imagens CAD verticais e as imagens da proposta são exibidas integralmente, sem `cover`, corte ou deformação.
- A página `proposta-internacional.html` recebeu um `h1` sem alteração visual.
- Execute `node qa/verificar-publicacao-v59.mjs` para a auditoria estática de publicação.
- Consulte `docs/manutencao/FLUXOGRAMA-MANUTENCAO.md` para o fluxo de arquitetura, alteração, teste e publicação.

## Revisão v59

- O azul claro foi retirado das superfícies com texto vermelho e substituído por titânio e carvão neutros.
- Textos, barras e marcadores vermelhos usam exclusivamente `#DA3545`, com contraste mínimo de 4,53:1 sobre a superfície escura.
- A moldura inclinada da arte do hero foi completamente retirada do campo visível e substituída por quatro cantos pequenos e iguais, sem deformar a imagem.
- Modelos CAD e imagens da proposta receberam dimensões intrínsecas para estabilidade de layout.
- Execute `node qa/verificar-publicacao-v59.mjs` e os demais testes da pasta `qa` antes de publicar.
- Consulte `docs/manutencao/FLUXOGRAMA-MANUTENCAO.md` para o fluxo atualizado.

## Revisão v60

- A opção 3 passou a usar branco e titânio claro, com títulos e textos em carvão.
- Rótulos, barrinhas, marcadores e links de destaque usam o mesmo vermelho `#DA3545` da opção grafite, sem tarja nem sombra corretiva.
- Botões primários usam o gradiente institucional `#DA3545 → #A71928`; ações secundárias permanecem contornadas.
- A arte moderna do transformador, sua proporção, seus cards e suas métricas foram preservados sem moldura ou sombra criada pelo CSS.
- Execute `node qa/verificar-publicacao-v60.mjs` e os demais testes da pasta `qa` antes de publicar.

## Revisão v61

- A arte em perspectiva foi substituída exatamente pelo print 1 aprovado, com os campos inferiores retos.
- O CSS preserva a proporção natural, limita o card a 500 px e não usa `clip-path`, sombra ou transformação.
- Execute `node qa/verificar-publicacao-v61.mjs` e os demais testes da pasta `qa` antes de publicar.

## Revisão v62

- O PNG pequeno do hero foi substituído por uma composição responsiva com fotografia HQ e textos HTML nativos.
- O recorte começa dentro da área grafite do asset e não contém tarjas azuis, moldura antiga ou perspectiva.
- Recursos e métricas usam proporções iguais e preservam a grade 2 + 3 em desktop, tablet e celular.
- Execute `node qa/verificar-publicacao-v62.mjs`, `node qa/verificar-geometria-card-v62.mjs` e os demais testes da pasta `qa` antes de publicar.

## Revisão v63 — estado atual

- A antiga paleta Titânio Claro foi substituída por Areia Solar, mais viva e acolhedora, com contraste validado.
- O vermelho institucional permanece exclusivamente em `#DA3545`, com `#A71928` como apoio.
- WhatsApp e número permanecem na mesma linha, com intervalo de 12 px.
- O breadcrumb dos artigos usa o título atual em vermelho e negrito e acompanha a navegação parcial.
- Os oito logotipos de empresas sem uso foram removidos de `assets`.
- As camadas decorativas do hero foram isoladas atrás do conteúdo, sem alterar o card nem a imagem do transformador.
- Execute `node qa/verificar-publicacao-v63.mjs`, `node qa/verificar-geometria-card-v62.mjs` e os demais testes atuais da pasta `qa` antes de publicar.
