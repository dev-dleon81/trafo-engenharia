# Relatório comparativo v60 — Trafo Engenharia

## Resultado

A aparência pública da versão grafite aprovada foi preservada. As opções 2 e 3 foram reconstruídas como alternativas claras, sem azul dominante e sem modificar estrutura, conteúdo, traduções, navegação, formulários, backend ou implantação. O painel privado das três versões recebeu o mesmo vermelho institucional e neutros no lugar do antigo azul administrativo.

| Opção | Direção | Grandes áreas | Texto principal | Acento | Indicação |
|---|---|---|---|---|---|
| 1 — Grafite | Continuidade da referência v41 | Carvão e grafite | Branco e branco suave | `#DA3545` | Maior continuidade de marca |
| 2 — Aço claro | Clara, fria e técnica | Branco a `#E7ECEF` | `#1C2027` e `#3F4852` | `#DA3545` | Melhor alternativa clara para engenharia |
| 3 — Titânio claro | Clara, neutra e levemente aquecida | Branco a `#EEEAE4` | `#1E2025` e `#47494F` | `#DA3545` | Alternativa clara mais acolhedora |

O sistema cromático permanece limitado a neutros, vermelho institucional e verde exclusivamente semântico no WhatsApp. Não existem coral, rosa alternativo, azul médio nem tarja clara atrás de rótulos.

## Imagem principal

- A arte usada nas três opções é `assets/transformador-real-hero-v3.png`, com 1024 × 1221 px.
- A composição moderna do transformador, os cards `01/02`, as três métricas e as inscrições originais são parte da própria arte.
- O CSS não redesenha, duplica ou estica esse conteúdo.
- Escala: `width: 100%` e `height: auto`.
- Recorte: `inset(2.62% 3.13% 2.62% 3.13% round 1.56% / 1.31%)`.
- O recorte equivale a 32 px nos quatro lados e raio de 16 px, eliminando a antiga borda inclinada sem cortar o equipamento.
- Não há borda, sombra, perspectiva, transformação ou camada externa criada pelo CSS.

## Vermelho unificado

- Textos de destaque, barrinhas, números e marcadores: `#DA3545`.
- Apoio escuro de gradientes e estados de botão: `#A71928`.
- Botões primários: gradiente formado somente por esses dois tokens e texto branco.
- Ações secundárias: contorno neutro, sem introduzir outra cor.

## Contraste medido

| Verificação | Grafite | Aço claro | Titânio claro |
|---|---:|---:|---:|
| Títulos principais | 13,84:1 | 12,23:1 | 12,63:1 |
| Texto corrente | 11,06:1 | 6,95:1 | 6,97:1 |
| Texto auxiliar | — | 4,58:1 | 4,73:1 |
| Acento vermelho nos rótulos de peso alto | 3,02:1 | 3,43:1 | 3,56:1 |
| Botão vermelho com texto branco | 4,59:1 | 4,59:1 | 4,59:1 |

## Escopo preservado

- Nove páginas HTML e suas URLs.
- 444 chaves de tradução em espanhol, inglês e português.
- Navegação, menu móvel, troca parcial entre artigos e History API.
- Estudo técnico independente fora da lista dos quatro artigos recorrentes.
- Formulário, proteção antispam, SMTP, analytics e painel privado.
- Configuração AWS Elastic Beanstalk, dependências PHP e cabeçalhos de segurança.
- Modelos CAD em 3:4, imagens da proposta na proporção natural e galeria técnica em 4:3.

## Validação executada

- 9 páginas, 27 referências locais, 444 chaves usadas, 39 imagens e 615 verificações estáticas por opção.
- 62 verificações de segurança por opção.
- 14 suítes atuais aprovadas na opção grafite.
- 13 suítes atuais aprovadas em cada opção clara.
- Breakpoints verificados: 1120, 1020, 760 e 560 px; suporte mínimo previsto a 320 px.
- Integridade dos três arquivos ZIP confirmada com `unzip -tq`; cada pacote abre com `index.html` na raiz e não contém `.env`, banco, log ou arquivo GeoLite2 de produção.

## Limite do ambiente de prévia

O navegador seguro disponível neste ambiente bloqueou endereços locais. Por isso, não foi produzida uma captura de tela do site por esse navegador. O arquivo `PREVIEW-COMPARATIVO-V60.html` abre os três sites reais em quadros responsivos e os três `index.html` permanecem disponíveis para inspeção direta.

## Recomendação

Para manter a personalidade tecnológica já aprovada, a opção 1 continua sendo a escolha mais segura. Se a decisão for por uma versão clara, a opção 2 — aço claro — é a alternativa mais coerente com engenharia e apresenta leitura objetiva sem competir com a arte escura do transformador.
