# Skills e testes

Esta página descreve como o método usa as skills, as personas e os testes, como estão em [`nucleo/03-skills-e-testes.md`](../../../../nucleo/03-skills-e-testes.md), e como a política de integração e os hooks fazem valer cada exigência. O código citado é o de [`modelos/politica-de-integracao.mjs`](../../../../modelos/politica-de-integracao.mjs), [`modelos/hooks/registrar-skill.mjs`](../../../../modelos/hooks/registrar-skill.mjs), [`modelos/hooks/registro.mjs`](../../../../modelos/hooks/registro.mjs), [`modelos/hooks/guardar-integracao.mjs`](../../../../modelos/hooks/guardar-integracao.mjs) e [`modelos/skills-carregadas.mjs`](../../../../modelos/skills-carregadas.mjs).

A ordem é sempre a mesma: primeiro a [trilha por impacto](fluxo.md#o-impacto-e-as-três-trilhas), depois as skills e o alcance da verificação. O núcleo diz quando cada skill entra, quem decide e que evidência fica. O passo a passo está nas próprias skills.

## As fontes das skills

| Fonte | O que traz | Versão fixada |
|---|---|---|
| [Agent Skills](https://github.com/addyosmani/agent-skills/tree/57d90c8b288b6d87787e6451f24af6e095ef4488), do Addy Osmani | As práticas de todas as fases, as personas e os comandos `/agent-skills:*` | SHA `57d90c8`, versão 0.6.19 |
| [`security-audit`](https://github.com/cloudflare/security-audit-skill/tree/15939b9ecd55c2dcf402c1fb053d370ac94da467), da Cloudflare | A auditoria completa de segurança, na Fase 7 | SHA `15939b9` |
| `metodo:project-showcase`, do próprio método | O README e a documentação do produto ([decisão 035](../../../../decisoes/035-project-showcase-no-metodo.md)) | A versão do plugin |

As duas fontes externas foram escolhidas na [decisão 023](../../../../decisoes/023-addy-e-cloudflare-como-fontes.md). O SHA de cada uma fica em [`fontes.json`](../../../../fontes.json), e o marketplace do plugin usa o mesmo.

## As skills por fase e por papel

A tabela é a de [`docs/reference.md`](../../../../docs/reference.md). A [referência de cada papel](../../../../modelos/referencias) diz quando ele usa cada skill e o que ela exige.

| Fase | Skill | Quem usa |
|---|---|---|
| Meta | `using-agent-skills` | Ninguém pré-carrega |
| Definir | `interview-me`, `idea-refine`, `spec-driven-development` | Lead, com o guia do Product |
| Definir | `constraint-driven-development` | Lead e Builder |
| Planejar | `planning-and-task-breakdown` | Lead |
| Construir | `incremental-implementation`, `test-driven-development` | Builder (a Lead no Básico) |
| Construir | `context-engineering` | Lead e Builder |
| Construir | `source-driven-development`, `api-and-interface-design` | Architect e Builder |
| Construir | `doubt-driven-development` | Lead, Architect e Builder |
| Construir | `frontend-ui-engineering` | Designer e Builder |
| Verificar | `browser-testing-with-devtools`, `debugging-and-error-recovery` | Builder e Lead |
| Revisar | `code-review-and-quality` | Lead (revisão) e Builder (autorrevisão) |
| Revisar | `code-simplification`, `performance-optimization` | Builder |
| Revisar | `security-and-hardening` | Architect (mapa de riscos) e Builder |
| Revisar | `accessibility-engineering` | Designer e Builder |
| Entregar | `git-workflow-and-versioning`, `shipping-and-launch` | Lead e Builder |
| Entregar | `ci-cd-and-automation` | Builder |
| Entregar | `deprecation-and-migration`, `observability-and-instrumentation` | Architect e Builder |
| Entregar | `documentation-and-adrs` | Lead, Architect e Builder |
| Entregar | `metodo:project-showcase` | Lead e Builder |
| Auditar | `security-audit:security-audit` (Cloudflare) | Sessão Auditoria, na Fase 7 |

O `using-agent-skills` é a meta-skill do Addy. O Claude Code escolhe as skills pela descrição, então nenhuma sessão a pré-carrega no `CLAUDE.md`, num prompt ou num `--spec`.

## A carga pela ferramenta Skill

Uma skill só vale quando é carregada. Citar o nome no harness não basta, porque o agente pode aplicar de memória o que lembra dela e ninguém confere. Por isso, toda sessão carrega cada skill que o seu harness cita pela ferramenta Skill, com o nome completo (`agent-skills:<nome>`), antes do passo que a usa ([decisão 033](../../../../decisoes/033-skills-carregadas-de-fato.md)). Os comandos do Addy fazem o mesmo: `/agent-skills:build` manda carregar `agent-skills:incremental-implementation` e `agent-skills:test-driven-development`.

A decisão 033 nasceu de uma contagem: nas 165 transcrições do computador da pessoa, nenhuma chamada da ferramenta Skill tinha carregado uma skill `agent-skills:*`. Os harnesses citavam as skills pelo nome curto e nunca mandavam carregá-las.

### As skills fixas de cada papel

Cada harness tem uma linha **Carregue sempre:**. A política lê essa linha e exige as skills dela no PR do papel.

| Papel | Carregue sempre |
|---|---|
| [Lead](../../../../modelos/agentes/lead.md) | `agent-skills:code-review-and-quality`, `agent-skills:git-workflow-and-versioning` |
| [Product](../../../../modelos/agentes/product.md) | `agent-skills:spec-driven-development`, `agent-skills:planning-and-task-breakdown` |
| [Architect](../../../../modelos/agentes/architect.md) | `agent-skills:api-and-interface-design`, `agent-skills:documentation-and-adrs` |
| [Designer](../../../../modelos/agentes/designer.md) | `agent-skills:frontend-ui-engineering`, `agent-skills:accessibility-engineering` |
| [Builder](../../../../modelos/agentes/builder.md) | `agent-skills:context-engineering`, `agent-skills:incremental-implementation`, `agent-skills:test-driven-development`, `agent-skills:code-review-and-quality` e as do cenário |

A Auditoria é uma sessão da `security-audit`, sem harness, e por isso não aparece na lista de papéis da política.

### O mapa de cenários da Builder

O harness da Builder tem um mapa com 14 cenários. A política lê cada linha: o nome em negrito na primeira coluna e os nomes de skill entre crases na segunda. Uma tarefa pode cair em mais de um cenário, e as skills se somam sem repetir. Na dúvida entre dois, vale o mais exigente.

| Cenário | Skills que a política exige | O que precisa estar provado |
|---|---|---|
| Funcionalidade nova | `context-engineering`, `incremental-implementation`, `test-driven-development`, `code-simplification` | Cada critério de aceite coberto por um teste que falhou antes; suíte e build verdes |
| Correção de bug | `debugging-and-error-recovery`, `test-driven-development` | O teste que falhava passa, a suíte inteira passa e a causa raiz está escrita no PR |
| Refatoração | `test-driven-development`, `code-simplification`, `incremental-implementation` | Os mesmos testes passam antes e depois; nenhum comportamento mudou |
| API ou contrato | `api-and-interface-design`, `security-and-hardening`, `observability-and-instrumentation`, `test-driven-development` | Compatível com quem consome, ou a quebra está autorizada; erros e repetição testados |
| Migração de dados | `deprecation-and-migration`, `doubt-driven-development` | Volta prevista; o estado confere depois de falha e retomada |
| Tela ou componente | `frontend-ui-engineering`, `test-driven-development`, `browser-testing-with-devtools`, `accessibility-engineering` | Igual à tela registrada em `processo/telas/`, console limpo, WCAG 2.2 AA conferida |
| Desempenho | `performance-optimization` | A medida antes e depois, com a fonte |
| Integração externa | `security-and-hardening`, `api-and-interface-design`, `observability-and-instrumentation` | Assinatura do webhook verificada, entrada validada, falha do serviço tratada e visível |
| CI e pipeline | `ci-cd-and-automation`, `constraint-driven-development` | A meta falha com uma violação conhecida e passa com o código limpo |
| Publicação | `shipping-and-launch`, `observability-and-instrumentation` | Versão, alvo, recuperação ensaiada quando viável e o limite para parar |
| Framework ou biblioteca | `source-driven-development` | O link da documentação da versão usada |
| Decisão de alto risco | `doubt-driven-development` | Os achados da revisão adversária resolvidos ou levados à Lead |
| Documentação | `documentation-and-adrs` | O texto confere com o comportamento atual; links e comandos citados funcionam |
| Teste ou build quebrado | `debugging-and-error-recovery` | Verde de novo antes de qualquer fatia nova |

A política acrescenta o prefixo `agent-skills:` a cada nome. Os harnesses não são copiados para o projeto ([decisão 040](../../../../decisoes/040-repo-limpo.md)): o gerador roda `politica-de-integracao.mjs --exportar-papeis modelos/agentes` e grava o resultado em `.github/scripts/papeis.json`, ao lado da política. Os papéis são os arquivos `.md` da pasta que não começam por `_`.

## O que cada PR exige

O PR declara `Papel:` e, no trabalho da Builder e da Lead, `Cenários:`, com os nomes do mapa. A função `exigencias` da política monta, a partir disso, quatro grupos.

1. **As skills fixas do papel**, da linha **Carregue sempre:**.
2. **As skills dos cenários**, uma lista por cenário declarado.
3. **As personas da trilha**, as do passo 5 do [roteiro da tarefa](fluxo.md#passo-5--revisar). A Lead cita o PR (`#N`) no pedido de cada uma.
4. **As skills da Lead**, que ela carrega na sessão que integra.

As personas que a política exige saem da função `personasDaTrilha`:

| Trilha | Personas exigidas |
|---|---|
| Básico | Nenhuma |
| Padrão, com até 2 arquivos e menos de 50 linhas | `agent-skills:code-reviewer` |
| Padrão, acima do corte | `agent-skills:code-reviewer` e `agent-skills:test-engineer` |
| Profundo | `agent-skills:code-reviewer`, `agent-skills:test-engineer` e `agent-skills:security-auditor` |

As linhas são a soma de adições e remoções do PR. Quando a política não sabe o número de linhas (no modo `--arquivos` sem `--linhas`), o PR não conta como pequeno, e o `test-engineer` entra. A política não exige `accessibility-auditor` nem `web-performance-auditor`: essas duas entram pela decisão da Lead, quando o risco está no escopo.

### Os erros da política sobre papel e cenário

| Situação | Erro |
|---|---|
| Sem `Papel:` | O PR não declara o papel, com a lista dos papéis do projeto |
| Papel fora de `papeis.json` | O papel não é um papel do método |
| Papel `builder` ou `lead` sem `Cenários:` | O PR não declara o cenário, com os nomes do mapa |
| Cenário fora do mapa | O cenário não está no mapa de cenários da Builder |

Os cenários são separados por vírgula ou ponto e vírgula, e a comparação ignora acento e maiúsculas. O CI roda a mesma política, mas o registro de skills é local, porque as sessões rodam na máquina da pessoa. No CI, a política confere só se `Papel:` e `Cenários:` existem e são válidos. A conferência do registro acontece no merge, pelo guarda.

A política sai com código 0 quando a classificação é coerente, 1 quando o PR não segue a regra e 2 em uso errado ou falha ao ler o PR. Com `--resumo`, ela escreve em Markdown a trilha, as áreas sensíveis, se precisa da aprovação, o papel, os cenários, as skills e as personas exigidas e cada erro.

## O registro das skills

O hook [`registrar-skill.mjs`](../../../../modelos/hooks/registrar-skill.mjs) é declarado em [`modelos/hooks/hooks.json`](../../../../modelos/hooks/hooks.json) em dois eventos e só age num projeto com `processo/aprovacoes.json`. Ele nunca bloqueia: sai sempre com código 0, e uma falha ao gravar não interrompe a sessão.

| Evento | O que dispara | O que grava |
|---|---|---|
| `PostToolUse` da ferramenta Skill | Uma skill carregada | `tipo: "skill"`, o nome completo da skill e `via: "Skill"` |
| `PostToolUse` das ferramentas Agent ou Task | Uma persona chamada | `tipo: "persona"`, o `subagent_type` e os números `#N` citados na descrição e no pedido (`prs`) |
| `UserPromptSubmit` | Um comando digitado pela pessoa que começa com `/agent-skills:` ou `/security-audit:` | `tipo: "skill"`, o nome do comando e `via: "comando"` |

Cada anotação leva também a branch, a sessão e a hora. Ela vai, como uma linha JSON, para `registro-de-skills.jsonl`, no diretório comum do Git (`git rev-parse --git-common-dir`). O arquivo fica fora do que é versionado e é o mesmo para todas as worktrees. Quem escreve é o Claude Code, e o guarda impede que uma sessão escreva nele, pelas ferramentas de edição ou por um comando.

### As regras da conferência

A função `conferirSkills`, de [`registro.mjs`](../../../../modelos/hooks/registro.mjs), compara o que a política exige com o registro:

| O que se exige | Onde precisa estar carregado |
|---|---|
| Skills do papel e dos cenários | Na branch do PR. Se o papel é `lead`, `product` ou `architect`, também vale a carga na sessão que integra |
| Skills da Lead | Na sessão que integra. No PR da própria Lead, a skill que já é do papel não se repete |
| Personas | Uma chamada com aquele `subagent_type` e o número do PR entre os `prs` registrados |

Um nome curto no registro conta como o nome com o prefixo `agent-skills:`.

### O relatório "Skills usadas"

A seção "Skills usadas" do PR é a saída de [`skills-carregadas.mjs`](../../../../modelos/skills-carregadas.mjs), e não a lista de memória da sessão. O script roda da pasta do projeto, com a cópia do método que o plugin instala (a skill `metodo:consultar` dá o caminho).

| Uso | Saída |
|---|---|
| `node <cópia do método>/modelos/skills-carregadas.mjs --pr 12` | A tabela "Exigida, Por quê, Carregada, Quando" de cada skill e persona do PR #12, as outras skills carregadas na branch e os erros da política |
| `node <cópia do método>/modelos/skills-carregadas.mjs --branch feat/login` | A lista do que foi carregado na branch (a atual, sem `--branch`) |

Com `--pr`, o código de saída é 0 quando tudo está no registro, 1 quando falta algo ou a política acusa erro e 2 em uso errado. No relatório, as skills da Lead contam em qualquer sessão; o guarda, no merge, exige a sessão que integra.

### O bloqueio no merge

No `gh pr merge`, o [`guardar-integracao.mjs`](../../../../modelos/hooks/guardar-integracao.mjs) confere estes pontos, nesta ordem.

1. o número do PR, a opção `--merge`, a ausência de `--delete-branch` e um `--match-head-commit` com pelo menos 7 caracteres;
2. a política sem erros;
3. o SHA informado igual ao commit atual do PR;
4. o registro com todas as skills e personas exigidas, com a lista do que falta e o comando do relatório;
5. a aprovação da pessoa para aquele commit, quando o PR precisa dela, ou a issue do plano aprovada com o mesmo texto.

### Os limites do registro

O registro prova que a skill foi carregada, e não que foi seguida. Quem julga se ela foi seguida são as personas e os testes. Uma sessão pode carregar a skill tarde, só para passar no guarda. O registro guarda a hora de cada carga, e a Lead a compara com os commits quando desconfia.

## As personas

A Lead chama cada persona com contexto limpo, e é isso que torna a revisão independente ([detalhes no Agent Skills](https://github.com/addyosmani/agent-skills/blob/57d90c8b288b6d87787e6451f24af6e095ef4488/docs/agents.md)). Cada persona devolve o seu relatório e não chama outra. O pedido leva aceite, testes, diff, SHA e o número do PR.

| Persona | Quando entra | Modelo e esforço (pela trilha) |
|---|---|---|
| `code-reviewer` | Padrão e Profundo; sozinha no Padrão com até 2 arquivos e menos de 50 linhas. Confere também os princípios de escrita do harness da Builder | Não entra no Básico; `claude-sonnet-5-6` `medium` no Padrão; `claude-opus-5-6` `high` no Profundo |
| `test-engineer` | Padrão acima do corte e Profundo | Como o `code-reviewer` |
| `security-auditor` | Profundo, e portanto todo PR que toca área sensível | `claude-opus-5-6` `high` em qualquer trilha |
| `accessibility-auditor` | Quando a mudança mexe em interação, formulário ou navegação (`/agent-skills:a11y`) | `claude-sonnet-5-6` `medium` |
| `web-performance-auditor` | Quando uma meta de desempenho está em risco (`/agent-skills:webperf`) | `claude-sonnet-5-6` `medium` |

O modelo e o esforço vêm da tabela do passo 4 do [harness da Lead](../../../../modelos/agentes/lead.md) ([decisão 037](../../../../decisoes/037-modelo-pela-complexidade.md)). As personas do Agent Skills não fixam nenhum dos dois e, sem a escolha na chamada, herdam os da Lead.

A Lead junta os relatórios como na fase de junção do `/agent-skills:ship` e classifica os achados pelos rótulos de `code-review-and-quality`: Critical, Required, Optional e Nit. Os achados de segurança usam os rótulos do `security-auditor`: Critical e High bloqueiam a publicação, e Medium, Low e Info viram pendências. No Profundo, as decisões que não se desfazem passam também por `doubt-driven-development`, uma revisão adversária por um subagente com contexto limpo. Quando a skill oferece a opinião de outro modelo, a sessão pula esse passo e registra, porque o método usa só o Claude Code.

## Os comandos do Agent Skills

Os comandos levam o prefixo `/agent-skills:`, que evita a colisão com os comandos `review` e `ship` do Claude Code. Cada comando manda o modelo carregar a skill dele, e o comando digitado pela pessoa também entra no registro.

| Comando | Uso no método |
|---|---|
| `/agent-skills:spec` | A spec da Fase 2, em `SPEC.md` |
| `/agent-skills:plan` | O plano da Fase 3, em `tasks/plan.md`, com uma issue por tarefa |
| `/agent-skills:build` | Uma issue por vez, numa sessão, com um PR. O método não usa o `build auto`, que junta o plano numa branch só ([decisão 031](../../../../decisoes/031-builder-por-issue-e-issues-como-lista.md)) |
| `/agent-skills:test` | Testes |
| `/agent-skills:review` | Revisão |
| `/agent-skills:constraints` | As metas do `CONSTRAINTS.md` |
| `/agent-skills:code-simplify` | Simplificação sem mudar comportamento |
| `/agent-skills:ship` | Um parecer de prontidão. Quem autoriza a publicação é a pessoa ou o plano aprovado |
| `/agent-skills:a11y` | Parecer do `accessibility-auditor` |
| `/agent-skills:webperf` | Parecer do `web-performance-auditor` |

A `security-audit` não tem comando: a Lead a pede em linguagem natural, com o escopo que a pessoa aprovou.

## A revisão de segurança

São duas fontes com papéis separados. A `security-and-hardening` e a persona `security-auditor`, do Agent Skills, cuidam do mapa de riscos e da revisão do dia a dia. A `security-audit` da Cloudflare faz a auditoria completa do repositório. O mapa de riscos sai do guia do Architect, que a Lead aplica. A revisão de cada PR é da persona `security-auditor`, chamada pela Lead. A auditoria completa roda numa sessão que a Lead abre com a skill da Cloudflare.

Por padrão, a auditoria é uma revisão por unidades ([decisão 036](../../../../decisoes/036-auditoria-por-unidades.md)). Um revisor lê cada grupo de arquivos, um segundo agente confere cada achado e uma passagem cruzada resolve o que ficou aberto entre as unidades.

| Momento | Fonte | Resultado |
|---|---|---|
| Fase 2, primeiro mapa de riscos | `security-and-hardening` | Quem usa, os dados, as fronteiras de confiança e os controles, em `processo/seguranca.md`, e os controles como critérios de aceite |
| Revisão de PR sensível ou correção de vulnerabilidade | `security-and-hardening` e a persona `security-auditor` | Veredito, achados com gravidade e correção verificável |
| Fase 7, antes da primeira publicação e após mudança relevante de exposição ou controles | `security-audit` da Cloudflare, com escopo e custo aprovados pela pessoa ou dispensa registrada | Relatório privado, com os achados, os vereditos e as lacunas, e a triagem no mapa de riscos |

### A auditoria completa

| Aspecto | Regra |
|---|---|
| **Custo** | A skill abre muitos subagentes, então é gatilho de custo. A Lead carrega a `security-audit:security-audit` e roda o `advise.cjs` dela no commit a auditar. O script só lê o repositório e devolve os passos, a estimativa de agentes e horas e as perguntas para a pessoa. A Lead põe isso numa issue de auditoria do plano, com o motivo, o escopo e o limite, e a pessoa responde às perguntas e aprova a auditoria ao aprovar o plano ([decisão 043](../../../../decisoes/043-fases-enxutas.md)) |
| **O que só a pessoa autoriza** | A consulta de dependências, que envia nomes e versões de pacotes públicos ao OSV e aos registros de pacotes; seguir ou pular links simbólicos, quando o script os encontra; ler outro repositório |
| **Entrada** | O mapa `processo/seguranca.md`, como modelo de ameaças (`--threat-model`) |
| **Saída** | Tudo fica fora do repositório, em `~/security-audit-skill/<repo>/run-<N>`. Evidência sensível só circula em canal privado. O relatório é o `FINAL-REPORT.md` |
| **Execução** | A revisão por unidades só lê o código e não executa nada do projeto |

A sessão Auditoria roda com `claude-opus-5-6` e esforço `high`, numa worktree `auditoria`, e só abre depois da aprovação da pessoa. O `--spec` dela leva o commit, o escopo, os passos aprovados, o modelo de ameaças, a pasta de saída e as respostas sobre o OSV e os links simbólicos. O que não estiver ali, ela pergunta antes.

### A triagem do relatório

Na triagem do `FINAL-REPORT.md`, vale a gravidade dada pela conferência. Sem conferência, vale a do revisor.

| Veredito | O que a Lead faz |
|---|---|
| `confirmed` | Abre uma issue de correção com teste defensivo. Se é `critical` ou `high`, bloqueia a publicação até a correção |
| `unclear` ou sem conferência | Se é `critical` ou `high`, bloqueia do mesmo jeito, até a correção ou até uma conferência que o refute. Os demais viram pendência |
| `primitive` | Fraqueza real que sozinha não dá ataque. Vira pendência com o que falta para virar um. Bloqueia se a etapa de cadeia (*chain step*) a liga a um ataque `critical` ou `high` |
| `refuted` ou `not-security` | A Lead lê o motivo e a linha citada antes de fechar. A conferência também é feita por um modelo e pode errar |
| Fatos para quem mantém | Pendência com o fato a conferir fora do código. O de infraestrutura vai para uma Builder de CI e publicação |

Três regras fecham a triagem.

- **Auditoria incompleta não libera a publicação.** O relatório lista as lacunas: unidade sem revisão, achado sem conferência, passo indicado que não rodou. A Lead completa o passo ou leva a lacuna à pessoa, que decide.
- **Aceitar um achado `critical` ou `high` sem correção é decisão só da pessoa.** A Lead registra o motivo no mapa de riscos.
- **As próximas rodadas partem do `baseline.json`.** Com ele, a skill relê só as unidades que mudaram. O arquivo lista os defeitos ainda abertos e fica junto do relatório, nunca no repositório. O mapa de riscos registra o commit e o escopo de cada rodada.

### A auditoria em seis fases

É o modo mais caro da skill: pela medição dela, de 120 a 150 agentes e de 6 a 9 horas. O método a usa só quando a pessoa pede ou quando um achado `critical` ou `high` precisa ser reproduzido, com escopo limitado e aprovação própria. Nela, o código do projeto só roda numa sandbox imposta pelo sistema, sem rede, com ambiente limpo e limites de recurso. Sem essa sandbox, o que depende de execução fica como `needs_validation` e segue a regra do `unclear`.

A skill também revisa um PR isolado. O método não usa esse modo: a revisão de cada PR continua com a persona `security-auditor`.

## A estratégia de testes

A prática é a de `test-driven-development`: o teste falha pelo motivo certo, o código mínimo o faz passar e a suíte inteira roda de novo. A escolha da camada segue a pirâmide da skill e a persona `test-engineer`. O CI obrigatório do projeto vale em todas as trilhas.

### O teste que falha pelo motivo certo

O ciclo da Builder, no passo 3 do [harness](../../../../modelos/agentes/builder.md), segue o `/agent-skills:build`:

1. Começar pela coisa mais simples que funciona. Três linhas parecidas são melhores que uma abstração antes do terceiro uso.
2. Escrever o teste do comportamento esperado e vê-lo falhar pelo motivo certo. Um teste que passa de primeira não prova nada.
3. Escrever o mínimo para passar.
4. Rodar o teste focado e, ao fim da fatia, a suíte inteira, o build, os tipos, o lint e as metas do `CONSTRAINTS.md`. Um comando que já passou não se repete se o código não mudou.
5. Fazer um commit pequeno, só com os arquivos da fatia. Se uma fatia quebra o que funcionava, a sessão volta ao último commit e investiga.
6. Repetir até cumprir o aceite, sem nunca escrever mais de cerca de 100 linhas sem rodar os testes.

Antes do ciclo, a Builder descobre a stack: o sistema de build, os comandos do repositório (os wrappers versionados, o `Makefile`, o CI) e como rodar um teste focado e a suíte inteira. Ela nunca presume `npm test`. Na revisão, a Lead confirma que o teste novo falhava pelo motivo certo antes da correção.

### Micro e macro

| Nível | O que verifica | Como |
|---|---|---|
| **Micro** | O menor ponto alterado | TDD quando muda comportamento ou corrige bug. Num ajuste Básico só visual, de texto ou de documentação, o antes e o depois |
| **Macro** | Regressões | A suíte, o build, a checagem de tipos e a exploração do que o ajuste pode afetar |

Quanto testar e quantas revisões chamar em cada trilha está nos passos 4 e 5 do [roteiro da tarefa](fluxo.md#o-roteiro-da-tarefa), junto com [o que não se gasta](fluxo.md#o-que-não-se-gasta) no Básico e no Padrão.

### A pirâmide e os tamanhos

A mistura fica perto de 80% de testes de unidade, 15% de integração e 5% ponta a ponta, como em `test-driven-development`. A Builder escolhe pelo tamanho do teste, como em "Testing Overview", e prefere o pequeno:

| Tamanho | Onde roda |
|---|---|
| Pequeno | Num processo só, sem rede, disco nem espera |
| Médio | Só na própria máquina |
| Grande | Pode usar tudo |

O mapa de cenários pede camadas específicas: testes de integração e de contrato no cenário API ou contrato, teste de componente no cenário Tela ou componente, teste de caracterização na refatoração. O relatório da Builder registra, para cada teste novo, se falhou antes e a camada (unidade, integração ou ponta a ponta).

### Os testes que duram

O passo 5 do harness da Builder fixa como um teste é escrito.

- **O que tem teste.** Pela regra do Beyoncé, o que não pode quebrar tem um teste. A cobertura é um piso, não a meta.
- **Pela API pública.** O teste chama o código do jeito que quem usa chama, nunca o detalhe privado. Ele verifica o estado, não a interação. Um comportamento por teste, com um nome que diz a ação e o resultado; se o nome pede "e", são dois testes.
- **O teste ideal não muda.** Refatorar ou corrigir um bug não deveria exigir editar os testes existentes; só a mudança de comportamento edita.
- **DAMP em vez de DRY.** Repetir para deixar o teste claro vale mais que abstrair. O teste fica em linha reta, sem laços nem condicionais, e a mensagem de falha mostra o esperado e o obtido.
- **Dublês nesta ordem:** a implementação real, se rápida e previsível; um fake, com um teste de contrato contra a real; o stub e o mock por último. Mock em excesso vira teste detector de mudança. As dependências são injetadas para poder trocá-las.
- **Hermético.** O teste não depende de serviço externo em produção nem de quem o roda. Teste instável se corrige na causa, e rodar de novo até passar não resolve.

### Bug e código difícil de ler

Bug segue `debugging-and-error-recovery`: reproduzir, localizar, reduzir, corrigir e proteger com o teste que falhava antes. No cenário Correção de bug, o padrão é o Prove-It: o teste que reproduz o bug falha antes da correção da causa raiz. Num bug difícil, um subagente escreve o teste que reproduz, sem conhecer a correção. Código difícil de ler, mas correto, passa por `code-simplification`, sem mudar o comportamento.

## As metas e os testes-guarda

As metas do projeto ficam em `CONSTRAINTS.md`, escritas com `constraint-driven-development`: cobertura, acessibilidade, desempenho, privacidade e os testes-guarda que protegem decisões. Os exemplos de teste-guarda do núcleo são três.

- congelar arquivos aprovados;
- travar a publicação enquanto houver dados fictícios;
- procurar dado pessoal fora dos arquivos de conteúdo.

Cada meta tem um comando no CI. O comando é visto falhando com uma violação conhecida antes de a meta contar como cobrada. Ninguém afrouxa uma meta, desliga uma checagem ou pula um teste para chegar ao verde, e mudar uma meta é decisão da pessoa. O `CONSTRAINTS.md` está na lista do aprovo: um PR que o altera espera a pessoa.

Na revisão, a Lead vigia o diff contra a meta enfraquecida, como manda `constraint-driven-development`. Supressões novas, testes pulados ou apagados e asserções retiradas são achados Required.

## A verificação no navegador

Quando a mudança aparece no navegador, a Lead confere o resultado de verdade. A skill `browser-testing-with-devtools`, com o Chrome DevTools MCP, cobre DOM, console, rede e desempenho. `accessibility-engineering` e `performance-optimization` entram quando o risco pede. Para um parecer dedicado, a Lead chama `accessibility-auditor` ou `web-performance-auditor` (`/agent-skills:a11y` e `/agent-skills:webperf`).

| Trilha | O que conferir |
|---|---|
| Básico | O elemento e os estados afetados |
| Padrão e Profundo | Os tamanhos de tela, idiomas, estados e preferências (como movimento reduzido) que podem regredir |

O registro traz ambiente, dispositivo e a fonte de cada medida. O que só foi visto no código fica como potencial, e a métrica, como não medida.

## A definição de pronto

Vale a [Definição de Pronto do Addy](https://github.com/addyosmani/agent-skills/blob/57d90c8b288b6d87787e6451f24af6e095ef4488/references/definition-of-done.md), com a profundidade de cada trilha que o método acrescenta. A tabela por trilha e a aprovação que ela pede estão em [A definição de pronto](fluxo.md#a-definição-de-pronto). Dois bloqueios valem em qualquer trilha: achado Critical ou Required bloqueia a integração, e achado de segurança confirmado como crítico ou alto bloqueia a publicação.
