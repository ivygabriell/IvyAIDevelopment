# O plugin e o gerador

O método chega a quem usa como um plugin do Claude Code e entra num projeto por um gerador. O plugin traz os comandos, o núcleo, os harnesses, os modelos e os hooks. O gerador copia para o projeto só o que precisa morar no repositório: o CI, a política de integração, os formulários e o conhecimento do projeto ([decisões 030](../../../../decisoes/030-metodo-como-plugin.md) e [040](../../../../decisoes/040-repo-limpo.md)). Este capítulo descreve cada peça desse caminho, a atualização de um projeto, a rotina que atualiza as fontes de skills e o verificador que confere o repositório do método.

## O plugin `metodo`

### O manifesto do plugin

O arquivo [`.claude-plugin/plugin.json`](../../../../.claude-plugin/plugin.json) declara o plugin. A raiz do plugin é a raiz do repositório, então as pastas `skills/`, `nucleo/`, `modelos/`, `scripts/` e `decisoes/` chegam inteiras à máquina de quem instala.

| Campo | Valor | Para que serve |
|---|---|---|
| `name` | `metodo` | O prefixo dos comandos: `/metodo:lead`, `metodo:consultar` |
| `version` | A versão do método | Sempre igual ao arquivo [`VERSION`](../../../../VERSION) |
| `description` | Prepara o projeto, abre a Lead, mantém o README e a documentação em dia e instala o Agent Skills e a `security-audit` nas versões fixadas | O texto que o Claude Code mostra na instalação |
| `author`, `homepage`, `repository` | O dono no GitHub e o endereço do repositório | Identificação |
| `keywords` | `metodo`, `lead`, `builder`, `agent-skills`, `security-audit`, `readme`, `documentation`, `tdd`, `spec` | Busca no marketplace |
| `hooks` | `./skills/project-showcase/hooks.json` e `./modelos/hooks/hooks.json` | Os hooks da documentação e os da política de integração, ligados em toda sessão com o plugin ativo |
| `dependencies` | `agent-skills` e `security-audit` | Os dois plugins que o `metodo` exige para carregar |

Os dois arquivos de hooks rodam a partir da cópia instalada, pela variável `${CLAUDE_PLUGIN_ROOT}`. Os da política (`registrar-aprovacao.mjs`, `registrar-skill.mjs`, `guardar-integracao.mjs` e o módulo comum `registro.mjs`) só agem num projeto que tem `processo/aprovacoes.json`. O da documentação roda `drift.mjs` e só age num projeto que tem `docs/showcase.json` ([A documentação do produto](documentacao-do-produto.md)).

Sem o `agent-skills` ou a `security-audit` instalados, o Claude Code desliga o plugin `metodo` inteiro, e os hooks deixam de conferir sem recusar nada. A [decisão 035](../../../../decisoes/035-project-showcase-no-metodo.md) registra esse comportamento, testado na versão 2.1.348 do Claude Code.

### O marketplace e as três entradas

O arquivo [`.claude-plugin/marketplace.json`](../../../../.claude-plugin/marketplace.json) faz do repositório um marketplace chamado `metodo-de-desenvolvimento`, com três plugins:

| Plugin | Origem | SHA fixado | O que traz |
|---|---|---|---|
| `metodo` | `./`, a raiz deste repositório | O commit instalado | Os comandos do método, a skill `metodo:consultar` e os hooks |
| `agent-skills` | `addyosmani/agent-skills`, no GitHub | `57d90c8b288b6d87787e6451f24af6e095ef4488` | As 26 skills, as 5 personas e os comandos `/agent-skills:*` |
| `security-audit` | `cloudflare/security-audit-skill`, no GitHub | `15939b9ecd55c2dcf402c1fb053d370ac94da467` | A skill de auditoria completa de segurança |

As duas fontes externas ficam presas a um commit. Uma mudança delas só chega a quem usa depois de passar por um PR que a pessoa lê e aprova, aberto pela rotina semanal descrita mais abaixo. O verificador confere que existem só essas três entradas e que o SHA de cada fonte é o mesmo de `fontes.json`.

### O registro das fontes: `fontes.json`

O arquivo [`fontes.json`](../../../../fontes.json) é o lugar único do SHA de cada fonte de skills ([decisão 023](../../../../decisoes/023-addy-e-cloudflare-como-fontes.md)). Cada fonte tem quatro campos:

| Fonte | `repo` | `ramo` | `sha` | `versao` |
|---|---|---|---|---|
| `agent-skills` | `addyosmani/agent-skills` | `main` | `57d90c8…` | `0.6.19` |
| `security-audit` | `cloudflare/security-audit-skill` | `main` | `15939b9…` | sem versão publicada (`null`) |

O mesmo arquivo guarda a lista `conceitos`: os endereços de onde as referências dos papéis podem tirar conceitos, cada um com o motivo. Uma referência que cita um endereço fora desta lista reprova no verificador.

| Prefixo | Por que está na lista |
|---|---|
| `https://github.com/addyosmani/agent-skills` | Fonte de skills do método (decisão 023) |
| `https://github.com/cloudflare/security-audit-skill` | Fonte de skills do método (decisão 023) |
| `https://abseil.io/resources/swe-book` | *Software Engineering at Google*, a base que o README do Addy cita |
| `https://google.github.io/eng-practices` | Guia de práticas de engenharia do Google, citado no README do Addy |
| `https://dora.dev` | Pesquisa DORA, citada em `git-workflow-and-versioning` |
| `https://www.hyrumslaw.com` | Lei de Hyrum, citada em `api-and-interface-design` e `deprecation-and-migration` |
| `https://owasp.org` | OWASP Top 10, citado em `security-and-hardening` e `security-auditor` |
| `https://cheatsheetseries.owasp.org` | Cartilhas da OWASP, a mesma fonte do Top 10 e do STRIDE que o Addy usa |
| `https://genai.owasp.org` | OWASP Top 10 para LLM, citado em `security-auditor` |
| `https://www.w3.org/WAI` | WCAG 2.2 e ARIA APG, citados nas skills de acessibilidade e de interface |
| `https://web.dev` | Core Web Vitals, citados em `performance-optimization` |
| `https://opentelemetry.io` | OpenTelemetry, citado em `observability-and-instrumentation` |
| `https://learn.microsoft.com/en-us/azure/architecture` | Estilos de arquitetura e padrões de nuvem do Azure Architecture Center ([decisão 047](../../../../decisoes/047-system-design-e-stack.md)) |
| `https://docs.aws.amazon.com/wellarchitected` | AWS Well-Architected Framework, pilares de qualidade (decisão 047) |
| `https://sre.google/sre-book` | SLO e falhas em cascata, do livro de SRE do Google (decisão 047) |
| `https://alistair.cockburn.us` | Arquitetura hexagonal, de Alistair Cockburn (decisão 047) |
| `https://12factor.net` | Configuração da aplicação, *The Twelve-Factor App* (decisão 047) |
| `https://blog.cleancoder.com` | SOLID, de Robert C. Martin, nos princípios de código da Builder ([decisão 046](../../../../decisoes/046-principios-de-codigo.md)) |
| `https://martinfowler.com` | YAGNI e as regras de desenho de Beck, de Martin Fowler (decisão 046) |
| `https://refactoring.com` | Catálogo de refatorações de Martin Fowler (decisão 046) |
| `https://www.designtokens.org` | Formato DTCG dos tokens do Designer ([decisão 045](../../../../decisoes/045-figcraft-no-designer.md)) |

Todo link fixado para uma das duas fontes (`github.com/<repo>/blob/<sha>/...` ou `/tree/<sha>/...`), em qualquer arquivo vivo, usa o SHA de `fontes.json`. A tabela de plugins do README mostra o SHA curto e a versão do mesmo arquivo. O verificador confere os dois.

### A versão do método

O arquivo `VERSION` guarda a versão do método em semver (`MAIOR.MENOR.CORREÇÃO`), e o `version` do `plugin.json` é sempre igual a ela. O [`CLAUDE.md`](../../../../CLAUDE.md) do repositório diz como subir:

| Mudança | Versão |
|---|---|
| Estrutura ou regra do núcleo | Maior: o primeiro número sobe, e os outros voltam a zero |
| Conteúdo novo | Menor: o segundo número sobe |
| Fontes de skills atualizadas pela rotina semanal | Correção: o terceiro número sobe, pelo próprio script |

O `CHANGELOG.md` tem uma entrada para cada versão, e o verificador exige a entrada da versão atual. O `CLAUDE.md` de cada projeto guarda, na linha `Versão do método:`, a versão com que o projeto foi preparado ou atualizado pela última vez.

### Instalação e atualização do plugin

Dentro do Claude Code, a instalação usa três comandos, os mesmos do README.

```text
/plugin marketplace add ivygabriell/IvyAIDevelopment
/plugin install metodo@metodo-de-desenvolvimento
/reload-plugins
```

Para trazer uma versão nova do método:

```text
/plugin marketplace update metodo-de-desenvolvimento
/plugin update metodo@metodo-de-desenvolvimento
/plugin install agent-skills@metodo-de-desenvolvimento
/plugin install security-audit@metodo-de-desenvolvimento
/reload-plugins
```

O `update` não instala as dependências novas, e sem elas o `metodo` não carrega. Os dois `install` cobrem esse caso e só avisam quando o plugin já está lá. Antes de abrir um PR que mexe no plugin, a sessão do método roda `claude plugin validate .`, que confere o manifesto e o marketplace.

Quem clona o repositório e roda `scripts/novo-projeto.sh` direto prepara um projeto sem os comandos do plugin, sem os harnesses e sem os hooks da política. As sessões desse projeto não acham o método, porque `metodo:consultar` e `/metodo:lead` vêm do plugin. O clone serve para desenvolver e testar o método.

## As skills do plugin

As skills ficam em [`skills/`](../../../../skills), uma pasta por skill, cada uma com o seu `SKILL.md`. Quatro delas só apontam para o que já existe (o gerador, o harness, o núcleo) e não trazem regra própria: regra nova vai no núcleo ou no harness. O verificador limita cada uma a 40 linhas. A quinta, `project-showcase`, traz o próprio conteúdo, os scripts, os testes e os hooks ([decisão 035](../../../../decisoes/035-project-showcase-no-metodo.md)).

| Skill | Como se chama | Argumento | Quem pode chamar |
|---|---|---|---|
| `novo-projeto` | `/metodo:novo-projeto` | `[pasta-do-projeto]` | Só a pessoa (`disable-model-invocation: true`) |
| `lead` | `/metodo:lead` | `[o que você quer construir]` | Só a pessoa |
| `atualizar-projeto` | `/metodo:atualizar-projeto` | Nenhum | Só a pessoa |
| `consultar` | `metodo:consultar` | Nenhum | Qualquer sessão, sozinha |
| `project-showcase` | `/metodo:project-showcase` | `[all \| sync \| readme \| docs \| user \| images \| demo \| pdf \| slides \| social] [pasta do projeto]` | A pessoa e qualquer sessão |

### `/metodo:novo-projeto`

O [`SKILL.md`](../../../../skills/novo-projeto/SKILL.md) prepara um projeto para o método. A pasta pedida vem no argumento; vazio, vale a pasta atual. A skill segue quatro passos, nesta ordem.

1. Confere que a pasta existe e é um repositório Git. Se não for, pergunta à pessoa antes de rodar `git init`.
2. Roda o gerador da cópia instalada, `"${CLAUDE_PLUGIN_ROOT}/scripts/novo-projeto.sh" "<pasta>"`. O gerador nunca sobrescreve um arquivo que já existe.
3. Mostra à pessoa o que foi criado e o que o gerador avisou.
4. Diz os próximos passos, na ordem do gerador: o primeiro commit e o push da `main` só com a autorização da pessoa, com o repositório do GitHub ainda vazio, o CI verde e só então a proteção da `main`; a seção Este projeto do `CLAUDE.md` (com interface, o arquivo `.figcraft` na linha `Telas:`) e a memória; os caminhos das áreas sensíveis em `processo/aprovacoes.json` e o check Política de integração obrigatório; a Lead, com `/metodo:lead`.

A skill lê a pasta do projeto e o gerador. Quem escreve no projeto é o gerador.

### `/metodo:lead`

O [`SKILL.md`](../../../../skills/lead/SKILL.md) abre a sessão principal do projeto no papel de Lead. O pedido da pessoa vem no argumento.

1. A sessão lê `${CLAUDE_PLUGIN_ROOT}/modelos/agentes/lead.md` e segue esse harness, que é a fonte de regras do papel. Os guias `product.md` e `architect.md`, da mesma pasta, a Lead aplica na própria sessão. Ao abrir outra sessão, passa o caminho completo do harness dela (`${CLAUDE_PLUGIN_ROOT}/modelos/agentes/<papel>.md`).
2. Se `processo/aprovacoes.json` não existe, o projeto ainda não foi preparado: a sessão diz isso à pessoa e sugere `/metodo:novo-projeto`.
3. O núcleo (`nucleo/`) e os modelos (`modelos/`) estão em `${CLAUDE_PLUGIN_ROOT}`. A sessão lê e nunca altera.
4. A sessão responde em português.

### `/metodo:atualizar-projeto`

Esta [skill](../../../../skills/atualizar-projeto/SKILL.md) traz um projeto que já usa o método para a versão instalada. Os sete passos estão em [A atualização de um projeto](#a-atualização-de-um-projeto).

### `metodo:consultar`

Esta [skill](../../../../skills/consultar/SKILL.md) dá o caminho da cópia do método instalada, `${CLAUDE_PLUGIN_ROOT}`, que os arquivos do projeto chamam de `<cópia do método>`. A cópia é só de leitura. Os harnesses mandam ler algo "da cópia do método", e esta skill diz onde está:

| O que | Onde |
|---|---|
| Fluxo, trilhas, fases e portões | `nucleo/01-fluxo-de-ponta-a-ponta.md` |
| Sessões e papéis | `nucleo/02-sessoes-e-papeis.md` |
| Testes e auditoria de segurança | `nucleo/03-skills-e-testes.md` |
| Referências e engenharia reversa | `nucleo/04-referencias-e-engenharia-reversa.md` |
| Git, GitHub e CI | `nucleo/05-git-github-e-ci.md` |
| Referência de cada papel | `modelos/referencias/<papel>.md` |
| README e documentação do produto | A skill `metodo:project-showcase` |
| Modelos (requisitos, critérios de aceite) | `modelos/` |
| Por que cada regra mudou | `decisoes/` |
| Versão e mudanças | `VERSION` e `CHANGELOG.md` |

A skill termina com a ordem de precedência do `CLAUDE.md` do projeto: a pessoa, o `CLAUDE.md`, o núcleo, o harness do papel e, por último, a skill.

### `metodo:project-showcase`

A skill do README e da documentação do produto tem o capítulo próprio, [A documentação do produto](documentacao-do-produto.md).

## O gerador `scripts/novo-projeto.sh`

O [gerador](../../../../scripts/novo-projeto.sh) é um script Bash (`set -euo pipefail`) que prepara um projeto com os modelos do método. Ele recebe um único argumento, a pasta do projeto, e acha os modelos a partir da própria localização, a raiz da cópia instalada.

### As recusas

O gerador para, com código de saída 1 e sem escrever nada, nestes casos:

| Caso | Mensagem |
|---|---|
| Nenhum argumento | `Uso: scripts/novo-projeto.sh <pasta-do-projeto>` |
| Mais de um argumento, inclusive as opções que o gerador aceitava em versões antigas | A mesma mensagem de uso |
| A pasta não existe | `A pasta <pasta> não existe. Crie o repositório do projeto primeiro.` |
| Algum destino já existe | `Nada foi alterado. Estes arquivos já existem em <pasta>:` e a lista |

A conferência de conflitos acontece antes de qualquer cópia, e cobre os dez destinos da tabela abaixo, a pasta `processo/telas` e o arquivo `.github/scripts/papeis.json`. Basta um deles existir para o gerador não tocar em nada. O script em si não exige um repositório Git: quem confere isso, e pergunta antes do `git init`, é a skill `/metodo:novo-projeto`.

### Os arquivos copiados

| Origem no método | Destino no projeto | O que é |
|---|---|---|
| `modelos/issue-tarefa.yml` | `.github/ISSUE_TEMPLATE/tarefa.yml` | Formulário de tarefa: impacto, objetivo, requisitos, critérios, arquivos permitidos, efeito do merge, arquivos proibidos, testes micro e macro, plano, dependências e sessão |
| `modelos/issue-bug.yml` | `.github/ISSUE_TEMPLATE/bug.yml` | Formulário de bug: o que aconteceu, requisitos, o esperado, como reproduzir, onde, evidência, triagem, arquivos permitidos, impacto, arquivos proibidos, plano e sessão |
| `modelos/issue-config.yml` | `.github/ISSUE_TEMPLATE/config.yml` | `blank_issues_enabled: false`: toda issue usa um dos dois formulários |
| `modelos/pull_request_template.md` | `.github/pull_request_template.md` | O modelo de PR, que abre com a linha "Sua aprovação:" e tem as seções de aceite, skills usadas e validação da Lead |
| `modelos/ci-node.yml` | `.github/workflows/ci.yml` | O CI do projeto, job "Testes, tipos e build" |
| `modelos/memoria-do-projeto.md` | `processo/memoria-do-projeto.md` | O guia e o gabarito da memória |
| `modelos/modelo-requisitos.md` | `processo/requisitos.md` | O guia e o gabarito dos requisitos |
| `modelos/aprovacoes.json` | `processo/aprovacoes.json` | A lista de áreas sensíveis do projeto (versão 3) e se o merge publica |
| `modelos/politica-de-integracao.mjs` | `.github/scripts/politica-de-integracao.mjs` | O script da política, que o CI roda em cada PR |
| `modelos/ci-politica.yml` | `.github/workflows/politica.yml` | O check "Política de integração" |

O CI copiado roda em todo push de qualquer branch, com permissão só de leitura, e cancela a execução antiga quando chega um push novo na mesma branch. Num projeto recém-criado, sem `package.json`, o passo `stack` marca `definida=nao`, emite o aviso "Stack ainda não definida" e pula os passos de Node (`setup-node` na versão 24, `npm ci`, `npm test`, `npm run check` e `npm run test:build`). O CI termina verde até o primeiro PR depois da spec ajustar o arquivo à stack.

Já o workflow da política roda nos eventos `opened`, `edited`, `synchronize`, `reopened`, `labeled` e `unlabeled` do PR. Ele faz o checkout da base do PR, para que um PR não afrouxe a própria checagem, e tem só as permissões `contents: read`, `pull-requests: read` e `issues: read`. As regras que o script aplica estão em [A política e os hooks](politica-e-hooks.md).

Na cópia, `aprovacoes.json` sai com `merge_publica: false`, com seis áreas que pedem a pessoa (`autenticacao`, `pagamentos`, `dados`, `segredos`, `contrato` e `regras`) e com caminhos de exemplo para sete áreas sensíveis, a `infraestrutura` entre elas. Os caminhos se ajustam à stack de cada projeto.

### Os arquivos gerados

Três arquivos não são cópias simples.

- **`.github/scripts/papeis.json`.** O gerador roda `node modelos/politica-de-integracao.mjs --exportar-papeis modelos/agentes` e grava a saída. O arquivo traz, para cada harness da pasta (os que não começam por `_`), as skills que ele carrega, e o mapa de cenários da Builder. A política lê esse arquivo no CI para saber que skills exigir de cada papel.
- **`CLAUDE.md`.** O gerador troca `{{VERSAO}}` pela versão do método em `modelos/CLAUDE-projeto.md` e grava na raiz. Se o projeto já tem um `CLAUDE.md`, o gerador não o toca e avisa: acrescente a ele a linha `@processo/memoria-do-projeto.md` e a seção Este projeto do modelo. Esse caso não interrompe o resto da preparação.
- **`processo/telas/README.md`.** O registro das telas aprovadas, com a tabela vazia `Tela | Requisitos | Estados | Aprovada em | Onde está o original`. O texto diz que o registro é a fonte do desenho e que, a cada aprovação, o Designer acrescenta num PR uma captura por tela e estado (`R-NN-nome-estado.png`), a data e onde está o original, e atualiza `tokens.json` e o catálogo `design-system.md`. Projeto sem interface escreve "sem interface" e deixa a pasta assim.

Depois da preparação, a raiz do projeto tem só `.github/`, `CLAUDE.md` e `processo/`, e `processo/` tem só `aprovacoes.json`, `memoria-do-projeto.md`, `requisitos.md` e `telas/`. O verificador confere as duas listas.

### O que fica na cópia do método

O gerador não copia os harnesses (`modelos/agentes/`), as referências dos papéis (`modelos/referencias/`), os hooks (`modelos/hooks/`), os scripts de worktree (`modelos/nova-tarefa.sh` e `modelos/remover-tarefa.sh`), o `modelos/skills-carregadas.mjs`, os prompts das sessões nem o `modelos/modelo-criterios-de-aceite.md`. As sessões leem e rodam esses arquivos a partir da cópia instalada ([decisão 040](../../../../decisoes/040-repo-limpo.md)). Uma atualização do plugin chega assim a todos os projetos de uma vez.

### A saída

No fim, o gerador escreve:

```text
Projeto preparado em: <pasta> (método <versão>, Claude Code)
Próximos passos:
  1. Faça o primeiro push da main com o repositório do GitHub ainda vazio (a guarda só deixa passar esse), deixe o CI rodar e só depois ative a proteção da main.
  2. Preencha a seção Este projeto do CLAUDE.md (telas e comandos) e processo/memoria-do-projeto.md.
  3. Ajuste os caminhos das áreas sensíveis em processo/aprovacoes.json à stack, e torne obrigatório o check Política de integração.
  4. Abra a Lead com /metodo:lead (plugin metodo) e defina com ela o alvo da primeira entrega. Os hooks da política vêm do plugin.
```

## Os modelos que o gerador usa

### `modelos/CLAUDE-projeto.md`

O [modelo](../../../../modelos/CLAUDE-projeto.md) vira o `CLAUDE.md` do projeto, que toda sessão do Claude Code aberta na pasta lê sozinha ([decisão 038](../../../../decisoes/038-um-claude-md-por-projeto.md)). O topo traz a linha `Versão do método:` com a versão carimbada e a importação `@processo/memoria-do-projeto.md`. Um parágrafo diz que o conhecimento do projeto fica em `processo/` e a raiz é do código. O que é do método vem da cópia instalada, chamada de `<cópia do método>`. As exceções são `SPEC.md`, `SPEC-<mudança>.md`, `CONSTRAINTS.md` e `tasks/`, que os comandos do Agent Skills procuram em caminho fixo, e `docs/`, que é da documentação do produto.

#### A seção Este projeto

É o que vale só naquele projeto. A Lead preenche e mantém a seção, e as regras do método ficam no núcleo e nos harnesses, sem cópia aqui.

| Linha | O que se escreve | Quem decide e quando |
|---|---|---|
| **Publicação** | Se o merge na `main` põe no ar ou se a produção sai por release; é o mesmo `merge_publica` de `processo/aprovacoes.json` | A Lead pergunta no começo do projeto como ele publica |
| **Jira** | A chave do projeto Scrum que espelha o plano (como `ABC`) ou "não usa"; a Lead mantém a sprint e os tickets pelo MCP da Atlassian | A pessoa, no começo do projeto ([decisão 044](../../../../decisoes/044-jira-como-espelho.md)) |
| **Stack** | Linguagem e versão, framework, banco e hospedagem | Escolhidos na Fase 2 e registrados num ADR ([decisão 047](../../../../decisoes/047-system-design-e-stack.md)) |
| **Telas** | O caminho do arquivo `.figcraft`; o registro em `processo/telas/` é a fonte; "sem interface" quando não houver | Anotado na preparação ([decisão 045](../../../../decisoes/045-figcraft-no-designer.md)) |
| **Comandos: Testes** | O comando da suíte | Preenchido quando a stack existe |
| **Comandos: Tipos / lint** | O comando de tipos e lint | Idem |
| **Comandos: Build** | O comando de build | Idem |
| **Comandos: Servidor local** | O comando que sobe o projeto | Idem |
| **Comandos: Worktree sem o Orca** | `<cópia do método>/modelos/nova-tarefa.sh <tipo> <slug>` e `<cópia do método>/modelos/remover-tarefa.sh <tipo> <slug>` | Já vem escrito |
| **Ajustes de aprovação** | O que a pessoa combinou além da lista do núcleo 01: "isso a Lead pode decidir daqui para frente", ou o contrário. Começa com "(nenhum ajuste ainda)" | A pessoa, a qualquer momento |
| **Antes do primeiro push para um repositório público** | Rodar a higiene de dados do método: nada de e-mail pessoal, telefone, token ou outro dado pessoal em documentos, testes e commits | Já vem escrito |

#### As regras de trabalho

A seção "Como as sessões trabalham aqui" tem dezesseis regras, cada uma apontando para o núcleo ou para o harness.

1. Responder em português, com nomes de comandos e código como são e pronome neutro para quem não declarou o seu.
2. Uma mudança, uma branch e um PR com o CI verde, nunca commit direto na `main`.
3. Consultar o método pelo plugin `metodo`: `metodo:consultar` dá o caminho, e a Lead abre com `/metodo:lead`.
4. Seguir a trilha de impacto que a Lead classifica pelo núcleo 01: definir o alvo, escrever o teste antes do código quando mudar comportamento ou corrigir bug e registrar a evidência prevista.
5. Usar o Agent Skills com o prefixo `/agent-skills:`, carregar cada skill pela ferramenta Skill com o nome completo antes do passo que a usa e nunca de memória. O hook registra a carga, o PR mostra o registro com `node <cópia do método>/modelos/skills-carregadas.mjs --pr N`, e o merge não passa sem ela.
6. Os artefatos do Agent Skills: a spec em `SPEC.md` (ou `SPEC-<mudança>.md`), o plano em `tasks/plan.md`, cada tarefa numa issue. Havendo `CONSTRAINTS.md`, ler antes de escrever código e nunca enfraquecê-lo para uma mudança passar.
7. Começar lendo a memória e atualizá-la ao fim de cada fase, numa branch, junto com o trabalho da fase.
8. Só o Claude Code: a Lead usa o `claude-opus-5-6`, as outras sessões e os subagentes usam o modelo da tabela do harness da Lead, pela trilha. No Orca, `--agent claude --model <modelo>`. Em passagem por cota, registrar commit, branch e ponto de retomada na issue.
9. No Orca, a Lead coordena e abre as sessões; os agentes nunca integram e perguntam à Lead com `orca orchestration ask`. O que aciona um gatilho passa por um portão que só a pessoa resolve. Com back e front em tarefas paralelas, o contrato da API fecha antes.
10. Cada sessão tem um harness na cópia do método (`lead.md`, `designer.md`, `builder.md`), e o Product e o Architect são guias que a Lead aplica. A Lead abre todas as sessões, e nenhuma sessão abre outra.
11. Método mais novo: depois de atualizar o plugin, `/metodo:atualizar-projeto` propõe a atualização numa branch.
12. Requisitos e telas: citar os R-xx, implementar as telas registradas em `processo/telas/`, atualizar o desenho e o registro antes do código. Requisito ou tela nova passa pela pessoa.
13. README e documentação do produto nascem com `metodo:project-showcase` numa issue do plano e evoluem com o código, no mesmo PR, pelo modo `sync`.
14. Bugs seguem o "Ciclo de um bug": formulário de bug, triagem da Lead, teste que falha por causa do bug antes da correção. Bug fora do escopo vira issue nova.
15. Política de integração: o merge só passa como `gh pr merge N --merge --match-head-commit <SHA>`, com trilha coerente, a linha "Sua aprovação:", a etiqueta (`precisa-da-sua-aprovacao` ou `lead-integra`) e, na lista do aprovo, a frase `aprovo #N`. Com `aprovo o plano` ou `aprovo a issue #N`, o PR que fecha uma issue aprovada e fica nos arquivos dela não espera o `aprovo #N`. Nenhuma sessão escreve essas frases nem mexe no registro.
16. Integração direta pelos critérios e gatilhos do núcleo 01, com os ajustes da seção Este projeto. Nunca `push --force`.

#### A precedência

Quando duas instruções divergem, vale nesta ordem: a pessoa; o `CLAUDE.md`; o núcleo do método; o harness do papel; a skill do Agent Skills. O harness manda, e a skill diz como fazer dentro do que o harness permite. Divergência sem resposta para e vai à Lead ([decisão 029](../../../../decisoes/029-alinhamento-dos-agentes.md)).

#### O conflito com uma skill do Addy

| A skill diz | No projeto vale |
|---|---|
| `git-workflow-and-versioning`: apagar a branch depois do merge | A branch integrada fica no GitHub; o hook bloqueia `--delete-branch` |
| `planning-and-task-breakdown` e `/agent-skills:build`: manter a lista de tarefas num arquivo e marcar a tarefa feita nele | As issues do GitHub são a lista, como a própria skill manda quando o projeto usa um rastreador; o PR fecha a tarefa com `Closes #N` |
| `documentation-and-adrs`: o ADR em `docs/decisions/` | Os ADRs ficam em `processo/decisoes/NNN-slug.md`, no modelo da skill |
| `definition-of-done`: aprovação humana antes do merge | A aprovação do plano ou da issue cobre as tarefas dele; fora da lista do aprovo, a Lead integra sozinha; na lista, vale o `aprovo #N` |
| `/agent-skills:build auto`: rodar o plano inteiro numa sessão | Não se usa; cada Builder roda `/agent-skills:build` para uma issue, numa sessão, com uma branch e um PR |
| `constraint-driven-development`: a linha do `CONSTRAINTS.md` no `AGENTS.md` e no `CLAUDE.md` | Só no `CLAUDE.md`; o projeto não cria `AGENTS.md` |
| `doubt-driven-development` e `code-review-and-quality`: a segunda opinião de outro modelo | Pula-se a escalada e registra-se que pulou; a revisão independente vem das personas e de subagentes com contexto limpo |
| `spec-driven-development` e `planning-and-task-breakdown`: confirmar com a pessoa | Quem fala com a pessoa é a Lead; as outras sessões perguntam à Lead |
| Qualquer skill: abrir outra sessão para delegar | Só a Lead abre sessões; um subagente para revisão, pesquisa ou o teste que reproduz um bug pode |
| Qualquer skill: um passo que o harness não permite | Vale o harness |
| Qualquer skill: aprovação da pessoa para uma ação | Vale "O que vale como aprovação" do núcleo 01: para um PR, a frase `aprovo #N` escrita na sessão da Lead |

### `modelos/memoria-do-projeto.md`

O [modelo da memória](../../../../modelos/memoria-do-projeto.md) diz o que a próxima sessão precisa saber para não recomeçar do zero. A regra é guardar o que não dá para descobrir lendo o código ou o histórico, e nunca dado sensível.

| Tipo | Exemplos do modelo |
|---|---|
| Quem é a pessoa e como trabalha | Idioma das respostas, preferências de comunicação, como confirmar a interpretação do pedido |
| Fluxo combinado | Uma branch por mudança, enviar a branch antes de integrar, só a Lead integra, proteção da `main` ativa |
| Decisões do projeto | Público-alvo, estrutura aprovada, paleta, o que não pode mudar, o que ficou de fora e por quê |
| Estado | O que está integrado, o que está em andamento, o endereço do repositório, os comandos de teste |
| Pendências | Lista curta e viva, com a decisão que cada uma espera |
| Aprendizados | O que mudou no aceite ou na verificação depois de uma regressão |
| Tarefas e retrabalho | Por tarefa: a issue, a sessão, as passagens por cota, o retrabalho e o motivo, o consumo; é a medida da Fase 9 |
| Referências | Onde estão a spec, o plano, o painel de tarefas e a referência estudada |

Fica fora: e-mail, telefone, tokens, chaves e senhas; o que já está no código ou no Git; os detalhes que só valem para a conversa do dia. O gabarito tem o cabeçalho (`name`, `description`, `type: project`), o estado datado, as decisões da pessoa, as pendências em aberto, uma linha por tarefa (`#N · trilha · sessão · passagens · retrabalho · consumo`) e os campos **Why** e **How to apply**. O índice `MEMORY.md` tem uma linha por memória, com um gancho que diz quando ela é relevante.

### `modelos/modelo-requisitos.md`

O [modelo de requisitos](../../../../modelos/modelo-requisitos.md) é o gabarito de `processo/requisitos.md`, escrito na Fase 2 pela Lead com o guia do Product, antes da identidade, das telas e da spec. O requisito é descrito, não desenhado. A pessoa aprova a lista, os pesos e a ordem. O modelo pede quatro cuidados. Cada requisito é um comportamento, no tamanho que gera tarefas de XS a M. Cada regra e cada erro ficam escritos. Nos critérios de aceite, dois avaliadores chegam ao mesmo "sim" ou "não". O peso é uma estimativa com motivo, e a ordem final é da pessoa.

A tabela do topo tem as colunas `ID`, `Requisito`, `Valor`, `Esforço`, `Risco` e `Prioridade proposta`. Cada requisito ganha uma ficha (`## R-01 · Entrar com e-mail e senha`) com doze campos:

| Campo | O que se escreve |
|---|---|
| Necessidade | O problema em palavras de quem usa, se veio de quem usa ou é hipótese, e como confirmar |
| História | Como <quem usa>, quero <o quê>, para <por quê> |
| Regras de negócio | Uma regra por linha: quem pode, limites, prazos, cálculos |
| Casos de erro | Cada erro e o que a pessoa vê |
| Critérios de sucesso | Específicos e testáveis, um por erro, em caixas de seleção |
| Dependências | Os R-xx que vêm antes, ou "nenhuma" |
| Telas | As telas ligadas ao requisito no registro, ou "sem interface" |
| Peso: Valor | Alto, médio ou baixo, e por quê |
| Peso: Esforço | P, M ou G, com a cota de tokens prevista |
| Peso: Risco | Alto, médio ou baixo, ligado ao mapa de riscos |
| Premissas | O que se aposta sem confirmar, e como confirmar |
| Prioridade proposta e Fora do escopo | A posição com o motivo, e o que o requisito não cobre |

A seção "Requisitos não funcionais" tem seis linhas: carga, latência, disponibilidade, consistência, dados e custo. Cada issue cita os requisitos que atende, cada PR diz quais atendeu, e requisito novo ou mudado no meio do projeto passa pela pessoa (gatilho "muda o que será construído").

### `modelos/modelo-criterios-de-aceite.md`

O [modelo de critérios de aceite](../../../../modelos/modelo-criterios-de-aceite.md) fica na cópia do método e se copia para a issue à mão. O critério é o contrato entre quem pede, quem constrói e quem valida, e precisa ser observável e mensurável. O modelo dá cinco regras com exemplo. "Sem rolagem horizontal em 360, 390 e 430 px" substitui "bonito no celular". A opacidade de 0 a 1 em 2 s substitui "animar suavemente", e "Lighthouse mobile ≥ 95" substitui "rápido". Cada critério que depende de uma referência a cita, e o que não muda fica dito por escrito.

| Seção do gabarito | Itens |
|---|---|
| Funcional | Um critério por comportamento; os casos de erro e os vazios |
| Estrutura e conteúdo | Quantidade e ordem dos itens; textos nos idiomas combinados |
| Visual e movimento | Medidas e tokens do projeto; gatilho, duração e curva de cada animação, no celular e com movimento reduzido |
| Qualidade | Suíte, tipos, build e CI verdes; desempenho e acessibilidade nas metas; sem erro no console nem rolagem horizontal; sem regressão nas áreas listadas |
| Segurança e dados | Nenhum dado pessoal fora dos arquivos de conteúdo; dados fictícios marcados e protegidos por trava de publicação |
| Fora de escopo | O que não faz parte da entrega |

## A atualização de um projeto

A skill [`/metodo:atualizar-projeto`](../../../../skills/atualizar-projeto/SKILL.md) leva um projeto à versão do plugin instalado. Nada é sobrescrito sem a aprovação da pessoa, e o trabalho nunca acontece direto na `main`.

1. Lê a linha `Versão do método:` do `CLAUDE.md` do projeto e compara com `${CLAUDE_PLUGIN_ROOT}/VERSION`. Iguais, diz que está em dia e para.
2. Lê no `CHANGELOG.md` da cópia as entradas entre as duas versões e resume o que muda para o projeto.
3. Gera os modelos numa pasta temporária vazia, iniciada com `git init`, rodando o gerador da cópia.
4. Compara cada arquivo gerado com o do projeto e mostra à pessoa o diff preparado. Os ajustes locais (o CI, os caminhos de `processo/aprovacoes.json`, a seção Este projeto do `CLAUDE.md`) se preservam.
5. Com a aprovação, aplica as mudanças numa branch nova, atualiza a linha `Versão do método:` e abre um PR. Num projeto anterior à versão 25.0.0, leva para a seção Este projeto o que era só do projeto no documento à parte que ele ainda tem (a linha `Telas:`, os comandos e os ajustes de aprovação), mostra o que vai mover, apaga o arquivo e tira a importação dele do `CLAUDE.md`, no mesmo PR ([decisão 038](../../../../decisoes/038-um-claude-md-por-projeto.md)).
6. Num projeto anterior à 27.0.0, que ainda guarda as cópias do método, tira essas cópias no mesmo PR, mostrando antes o que sai ([decisão 040](../../../../decisoes/040-repo-limpo.md)): as pastas de harnesses e referências (um ajuste local vira uma linha na seção Este projeto, com aprovação), as pastas de hooks e scripts, as entradas de hooks nas configurações locais do Claude Code (o arquivo sai se ficar vazio). A política passa para `.github/scripts/politica-de-integracao.mjs`, com o `papeis.json` gerado, e o `politica.yml` passa a rodá-la de lá. A área `regras` de `processo/aprovacoes.json` passa a listar `.github/scripts/**`.
7. Se o `processo/aprovacoes.json` ainda é da versão 2 (anterior à 28.0.0), leva-o à versão 3 no mesmo PR e explica a aprovação pelo plano: o PR que segue sem desvio uma issue aprovada passa a ser integrado pela Lead. Dá ao `politica.yml` a permissão `issues: read` e traz o campo "O merge publica ou faz algo sem volta?" do formulário de tarefa ([decisão 041](../../../../decisoes/041-aprovacao-pelo-plano.md)).

## As fontes semanais

### O script `scripts/atualizar-fontes.mjs`

O [script](../../../../scripts/atualizar-fontes.mjs) compara o SHA de cada fonte em `fontes.json` com o último commit do ramo dela no GitHub, pelo `gh api`. Ele tem dois modos:

```bash
node scripts/atualizar-fontes.mjs --verificar               # diz o que mudou, sem tocar em nada
node scripts/atualizar-fontes.mjs --aplicar --corpo <arq>   # troca os SHAs, sobe a versão e escreve o corpo do PR
```

A opção `--raiz <pasta>` troca a raiz do repositório, e a variável `FONTES_GH` troca o executável do `gh`, para os testes. Para cada fonte, o script lê `repos/<repo>/commits/<ramo>`. Se o SHA é o mesmo, segue. Se mudou, lê a última release (`releases/latest`, cujo `tag_name` vira a versão) e a comparação entre os dois commits. Sem resposta do commit ou da comparação, sai com código 2 e diz qual repositório falhou.

Sem mudança, escreve "As fontes estão em dia." e sai com 0. Com `--verificar`, escreve uma linha por fonte (`agent-skills: 57d90c8 → aaaaaaa (2 commits)`) e sai com 0. Sem nenhum dos dois modos, sai com 2.

Com `--aplicar`, o script faz, em ordem:

1. **Troca os links fixados.** Percorre os arquivos `.md`, `.json`, `.sh`, `.yml`, `.yaml` e `.mjs`, fora de `.git`, `node_modules`, `decisoes/`, `planos/`, `CHANGELOG.md` e `scripts/verificar.mjs`. Em cada link `github.com/<repo>/blob/<sha>` ou `/tree/<sha>`, troca o SHA antigo pelo novo e guarda o caminho citado. Também troca o SHA curto entre crases, com a versão entre parênteses que vier depois dele (a tabela de plugins do README); sem versão nova, a antiga sai.
2. **Grava `fontes.json`** com o `sha` e a `versao` novos.
3. **Atualiza o marketplace,** trocando o `source.sha` de cada plugin cuja origem é o repositório que mudou.
4. **Procura os caminhos que sumiram.** Lê a árvore do commit novo (`git/trees/<sha>?recursive=1`) e lista os caminhos citados pelo método que não existem mais, nem como arquivo nem como pasta.
5. **Sobe a versão de correção** em `VERSION` e no `version` do `plugin.json`.
6. **Escreve a entrada do `CHANGELOG.md`** antes da primeira versão: `## <versão> (<data>)`, "Fontes de skills atualizadas pela rotina semanal." e uma linha por fonte, com os SHAs curtos e a versão.
7. **Escreve o corpo do PR** no arquivo de `--corpo`: a seção "O que muda no método"; para cada fonte, os SHAs, a versão, o link da comparação, o número de commits e os últimos 15, as skills, personas, referências e comandos que mudaram (arquivos em `skills/`, `agents/`, `references/`, `.claude/commands/` ou `SKILL.md`) e, em destaque, os caminhos citados que deixaram de existir; a seção "Justificativa e evidência"; e um checklist de três itens (o verificador passa, a comparação foi lida, nenhum dado pessoal).

Decisões, planos e as entradas antigas do CHANGELOG são histórico e nunca mudam.

### A rotina `.github/workflows/atualizar-fontes.yml`

A [rotina](../../../../.github/workflows/atualizar-fontes.yml) roda toda segunda-feira às 9h UTC (`cron: '0 9 * * 1'`) e sob demanda (`workflow_dispatch`). Tem as permissões `contents: write`, `pull-requests: write` e `actions: write`, um grupo de concorrência que nunca cancela uma execução em curso e um limite de 10 minutos. O repositório precisa da opção "Allow GitHub Actions to create and approve pull requests" ligada.

1. Conta os PRs abertos com a etiqueta `fontes`. Havendo um, a rotina para aí.
2. Roda `node scripts/atualizar-fontes.mjs --aplicar --corpo "$RUNNER_TEMP/corpo.md"` e confere se o `git diff` mudou algo.
3. Com mudança, cria a branch `chore/fontes-<versão>`, faz o commit "chore: atualiza as fontes de skills (<versão>)" como `github-actions[bot]`, envia a branch, cria a etiqueta `fontes` se faltar, abre o PR contra a `main` com o corpo escrito pelo script e dispara o workflow `verificar.yml` na branch.

O PR passa pela aprovação da pessoa como qualquer outro. Antes de aprovar, ela lê a comparação: uma skill que mudou de comportamento pode pedir ajuste nos harnesses e no núcleo, por um PR próprio.

## O verificador `scripts/verificar.mjs`

O [verificador](../../../../scripts/verificar.mjs) confere se o repositório do método está completo e coerente. Roda sem dependências, em qualquer pasta, e não toca em nenhum projeto: os testes funcionais acontecem em repositórios temporários, apagados no fim. Cada conferência soma uma verificação; numa execução de 2026-12-26 foram 2.873. O resultado é `✓ N verificações passaram.` ou `✗ X de N verificações falharam`, com as 40 primeiras falhas listadas e código de saída 1.

| Grupo | O que confere |
|---|---|
| Arquivos obrigatórios | Mais de cinquenta arquivos que precisam existir (README, VERSION, CHANGELOG, CLAUDE.md, o núcleo, os modelos, os scripts, decisões específicas) e os nomes antigos de harnesses e prompts que não podem voltar |
| Termos proibidos nos arquivos vivos | Fora de `decisoes/`, `planos/` e `CHANGELOG.md`: ferramentas e limites antigos de sessões, nomes antigos dos papéis, a ferramenta de desenho anterior, skills e plugins que saíram, caminhos antigos de `processo/` e de `docs/`, comandos do Addy sem o prefixo `/agent-skills:`, o modelo antigo, rótulos antigos de achado e links para as decisões da época de duas ferramentas |
| README | As imagens SVG com título, descrição, `role="img"`, tema escuro e nenhum recurso externo; texto alternativo de 40 caracteres ou mais; até 230 linhas; as seções obrigatórias na ordem da skill; nenhum título em forma de pergunta; nenhuma história; os comandos de instalação, os SHAs fixados e o link para `docs/reference.md` |
| Núcleo | Cada arquivo do núcleo com pelo menos 350 palavras e as seções e termos de que o método depende: as Fases 0 a 9, as trilhas, os gatilhos, o roteiro de 8 passos na ordem, as áreas sensíveis, o que vale como aprovação, a integração direta, o ciclo de um bug, a revisão de segurança, a proteção da `main` e a higiene de dados |
| Harnesses e referências | Os cinco harnesses (Lead, Architect, Designer, Product, Builder) com as quatro partes das personas na ordem, as skills que cada um carrega, os conceitos aplicados, a tabela de desculpas e respostas; as referências citando as URLs lidas, classificando todas as skills das duas fontes e usando só as fontes aprovadas em `fontes.json` |
| Decisões e versão | Cada decisão com nome `NNN-slug`, numeração sem buraco e as seções Data, Contexto, Decisão e Consequências; `VERSION` em semver, com a entrada no CHANGELOG e acima do mínimo exigido por cada decisão |
| Modelos e scripts | Os scripts Bash executáveis e com sintaxe válida; os campos dos formulários de issue; os passos do CI condicionados ao `package.json`; as seções do modelo de PR |
| Testes funcionais | Em repositórios temporários: `nova-tarefa.sh` e `remover-tarefa.sh`; o gerador em cada caso de recusa e de sucesso; a política de integração contra PRs simulados com um `gh` falso; os hooks contra entradas simuladas do Claude Code; o `atualizar-fontes.mjs` contra respostas falsas do GitHub; os testes do `drift.mjs` e o `hooks.json` da documentação; o `prose.mjs` |
| Plugin | O `plugin.json` com nome, versão igual ao VERSION e as duas dependências; o marketplace com três entradas e os SHAs de `fontes.json`; nenhuma pasta `commands`, `agents`, `hooks` ou `.mcp.json` na raiz; as quatro skills curtas, com descrição, e só a `consultar` chamável pelas sessões |
| Fontes | Os SHAs de 40 caracteres em `fontes.json`, os links fixados no mesmo SHA, a tabela de plugins do README e a rotina semanal |
| Documentação do produto | A skill `project-showcase` com nome, descrição, referências, scripts, testes e hooks; os hooks só em `SessionStart` e `PreToolUse` do Bash; o `docs/showcase.json` deste repositório com toda seção conferida; as fontes citadas pelas referências; o PDF de cada documentação |
| Consistência geral | Nenhuma pendência marcada no texto, nenhum e-mail fora de `exemplo.com` e dos endereços `noreply`, nenhum telefone, todo link relativo apontando para um arquivo que existe e nenhum arquivo repetido pela sincronização de pastas (`nome 2.ext`) |

No GitHub, o workflow [`.github/workflows/verificar.yml`](../../../../.github/workflows/verificar.yml), "Verificar o método", roda o verificador em todo PR, em todo push na `main` e sob demanda (é assim que a rotina das fontes o dispara). Tem permissão só de leitura, cancela a execução antiga da mesma referência e configura uma identidade do Git fictícia para os testes dos scripts. Um PR deste repositório só integra com esse check verde.
