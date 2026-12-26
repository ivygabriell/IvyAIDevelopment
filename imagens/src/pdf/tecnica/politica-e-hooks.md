# A política de integração e os hooks

Num projeto do método, a regra de quem integra cada PR não depende só da disciplina das sessões. Três camadas a fazem valer, como definem a [decisão 027](../../../../decisoes/027-politica-de-integracao.md) e o [núcleo 01](../../../../nucleo/01-fluxo-de-ponta-a-ponta.md#como-a-regra-é-garantida).

1. **A política escrita**, `processo/aprovacoes.json`, lida pelo script `.github/scripts/politica-de-integracao.mjs`.
2. **O CI** "Política de integração", que roda esse script em todo PR a partir da base dele.
3. **Os hooks do Claude Code**, que o plugin `metodo` liga em toda sessão e que só agem num projeto com `processo/aprovacoes.json`.

Esta página descreve cada arquivo dessas camadas, a partir do código. As regras que elas produzem, com exemplos e a verificação que prova cada uma, estão em [Regras de negócio](business-rules.md).

## O lugar de cada peça

O gerador (`scripts/novo-projeto.sh`) copia para o projeto só o que o GitHub precisa ler: a política, o script e o workflow. Os hooks e o relatório das skills rodam da cópia do método que o plugin instala, e nunca entram no repositório do projeto ([decisão 040](../../../../decisoes/040-repo-limpo.md)).

| Arquivo no método | Destino no projeto | Quem usa |
|---|---|---|
| [`modelos/aprovacoes.json`](../../../../modelos/aprovacoes.json) | `processo/aprovacoes.json` | O script da política, o CI e os hooks |
| [`modelos/politica-de-integracao.mjs`](../../../../modelos/politica-de-integracao.mjs) | `.github/scripts/politica-de-integracao.mjs` | O CI e os hooks |
| Gerado por `--exportar-papeis` | `.github/scripts/papeis.json` | O script da política (papéis e cenários) |
| [`modelos/ci-politica.yml`](../../../../modelos/ci-politica.yml) | `.github/workflows/politica.yml` | O GitHub Actions |
| [`modelos/ci-node.yml`](../../../../modelos/ci-node.yml) | `.github/workflows/ci.yml` | O GitHub Actions |
| [`modelos/hooks/hooks.json`](../../../../modelos/hooks/hooks.json) e os quatro scripts ao lado | Não é copiado | O Claude Code, pelo plugin |
| [`modelos/skills-carregadas.mjs`](../../../../modelos/skills-carregadas.mjs) | Não é copiado | A Builder e a Lead, da pasta do projeto |

O `.claude-plugin/plugin.json` registra dois arquivos de hooks: `./skills/project-showcase/hooks.json` (o da documentação) e `./modelos/hooks/hooks.json` (o da política). O verificador confere que o gerador não copia os hooks para o projeto.

## O arquivo processo/aprovacoes.json

O modelo é este, na versão 3:

```json
{
  "versao": 3,
  "merge_publica": false,
  "pedem_aprovacao": ["autenticacao", "pagamentos", "dados", "segredos", "contrato", "regras"],
  "areas_sensiveis": { "autenticacao": ["**/auth/**", "..."], "...": [] }
}
```

| Campo | Tipo | Significado | Efeito |
|---|---|---|---|
| `versao` | número | A versão do formato. Hoje é 3, sem os campos antigos `perfil` e `modo` ([decisão 041](../../../../decisoes/041-aprovacao-pelo-plano.md)) | O script não lê o campo. A skill `/metodo:atualizar-projeto` leva um arquivo da versão 2 para a 3, e o verificador confere que o modelo está na 3 |
| `merge_publica` | booleano | Se o merge na `main` publica em produção (deploy automático) | Com `true`, todo PR pede a pessoa, com o motivo "o merge publica", a menos que uma issue aprovada que declara a publicação o cubra. Só o valor `true` liga a regra |
| `pedem_aprovacao` | lista de nomes de área | As áreas sensíveis que esperam a aprovação da pessoa ([decisão 034](../../../../decisoes/034-aprovacao-so-no-que-e-maior.md)) | Um PR que toca uma delas pede a pessoa. Sem o campo, toda área de `areas_sensiveis` pede a pessoa |
| `areas_sensiveis` | objeto: nome da área para lista de globs | Os caminhos do projeto que pedem a trilha Profundo | Um PR que toca um desses caminhos precisa declarar Profundo |

### As sete áreas sensíveis do modelo

| Área | Globs | Pede a pessoa |
|---|---|---|
| `autenticacao` | `**/auth/**`, `**/autenticacao/**`, `**/permissions/**`, `**/permissoes/**` | Sim |
| `pagamentos` | `**/payments/**`, `**/pagamentos/**`, `**/billing/**`, `**/cobranca/**` | Sim |
| `dados` | `**/migrations/**`, `**/migracoes/**`, `**/*.sql`, `prisma/schema.prisma` | Sim |
| `segredos` | `**/.env`, `**/.env.*`, `**/secrets/**`, `**/*.pem`, `**/*.key` | Sim |
| `infraestrutura` | `.github/workflows/**`, `infra/**`, `terraform/**`, `**/Dockerfile`, `**/docker-compose*.yml`, `vercel.json`, `netlify.toml`, `fly.toml` | Não: pede Profundo, e a Lead integra |
| `contrato` | `processo/contrato-api.md`, `**/openapi.yaml`, `**/openapi.json` | Sim |
| `regras` | `processo/aprovacoes.json`, `.github/scripts/**`, `.github/workflows/politica.yml`, `CONSTRAINTS.md`, `CLAUDE.md` | Sim |

O arquivo da política, o script e o workflow da política estão na área `regras`. Mudar qualquer um deles pede Profundo e a aprovação da pessoa, para que um agente não afrouxe o check que o vigia. O gerador termina pedindo que os caminhos sejam ajustados à stack do projeto, e o núcleo 01 manda acrescentar um caminho sempre que ele virar área sensível.

### De glob a caminho

O script converte cada glob numa expressão regular ancorada no caminho inteiro do arquivo, relativo à raiz do repositório:

| No glob | Casa com | Exemplo |
|---|---|---|
| `**/` | Nenhuma ou várias pastas | `**/.env` casa `.env` e `config/.env` |
| `**` (sem barra depois) | Qualquer sequência, inclusive barras | `infra/**` casa `infra/rede/vpc.tf` |
| `*` | Qualquer sequência sem barra | `**/*.sql` casa `db/001.sql` |
| `?` | Um caractere que não é barra | `v?.json` casa `v1.json` |
| Outro caractere | Ele mesmo, sem significado especial | `.` casa só o ponto |

## O script politica-de-integracao.mjs

O script mora em `.github/scripts/` e encontra a raiz do projeto duas pastas acima de si. Ele lê `processo/aprovacoes.json` e `papeis.json`, que fica ao lado dele. Usa só os módulos do próprio Node e o executável `gh`.

### Os modos de uso

| Comando | O que faz | Saída |
|---|---|---|
| `--pr <N> [--resumo]` | Lê o PR pelo `gh` e avalia tudo: trilha, áreas, aprovação, etiqueta, papel, cenários, plano | JSON, ou markdown com `--resumo` |
| `--arquivos a,b --trilha <Básico\|Padrão\|Profundo> [--papel p] [--cenarios "A, B"] [--linhas N] [--resumo]` | Avalia uma lista de arquivos sem PR. Sem `--papel`, só classifica a trilha e as áreas | JSON, ou markdown com `--resumo` |
| `--issue <N>` | Lê a issue e devolve a assinatura, os arquivos permitidos e o efeito declarado | JSON |
| `--exportar-papeis <pasta-dos-harnesses>` | Lê os harnesses do método e escreve o conteúdo do `papeis.json` | JSON formatado |

A variável de ambiente `POLITICA_GH` troca o executável do `gh`. O verificador usa isso para simular PRs e issues com um `gh` falso.

### Os códigos de saída

| Código | Quando |
|---|---|
| 0 | A classificação é coerente: nenhum erro. Também é o código do `--exportar-papeis` e do `--issue` bem-sucedido |
| 1 | O PR (ou a lista de arquivos) não segue a política: há pelo menos um erro |
| 2 | Uso errado, falha ao ler `processo/aprovacoes.json`, falha ao ler o PR ou, no `--issue`, falha ao ler a issue |

As mensagens do código 2 são três: `Não consegui ler processo/aprovacoes.json: <motivo>`, `Não consegui ler o PR #<N>: <saída do gh>` e a linha de uso, `Uso: politica-de-integracao.mjs --pr <N> | --arquivos a,b --trilha <Básico|Padrão|Profundo> [--resumo]`.

### O que o script lê do PR

No modo `--pr`, o script chama `gh pr view <N> --json number,headRefOid,headRefName,body,files,additions,deletions,labels`. Antes de procurar cada campo no corpo, ele apaga os comentários HTML (`<!-- ... -->`), então o texto de ajuda do modelo de PR nunca conta.

| Dado | De onde vem | Como é lido |
|---|---|---|
| Número, SHA e branch | `number`, `headRefOid`, `headRefName` | Como vêm do GitHub |
| Arquivos | `files` | O caminho de cada arquivo |
| Linhas | `additions` + `deletions` | Sem `additions`, fica desconhecido |
| Etiquetas | `labels` | O nome de cada etiqueta |
| Trilha | Linha "Impacto e motivo:" | A primeira palavra depois dos dois-pontos (e de asteriscos opcionais) precisa ser Básico, Padrão ou Profundo, com ou sem acento |
| Papel | Linha "Papel:" | O texto até o fim da linha ou até um `·`, sem asteriscos, em minúsculas |
| Cenários | Linha "Cenários:" (ou "Cenarios:") | O mesmo texto, separado por vírgula ou ponto e vírgula |
| Aprovação declarada | Linha "Sua aprovação:" | Começa com "não" (ou "nao"): não precisa. Começa com "precisa": precisa. Outro texto ou linha ausente: não declarada |
| Issue que o PR fecha | O primeiro `close`, `closes`, `closed`, `fix`, `fixes`, `fixed`, `resolve`, `resolves` ou `resolved` seguido de `#N` | O número N |

No modo `--arquivos`, a trilha vem de `--trilha` pelas primeiras letras: começa com "b" é Básico, "pa" é Padrão, "pr" é Profundo. Nesse modo não há etiquetas nem aprovação declarada, então as verificações de etiqueta e da linha "Sua aprovação:" não rodam.

### O que o script lê da issue

Quando o PR fecha uma issue, o script chama `gh issue view <N> --json number,body,state` e usa o corpo. O formulário de tarefa grava cada campo sob um título `###`. O script acha o título sem diferenciar maiúsculas e acentos e lê duas seções.

- **"Arquivos que a tarefa PODE tocar".** Uma entrada por linha. O script tira o marcador de lista (`-` ou `*`) e as crases, descarta linhas vazias e `_No response_`, e completa com `**` a entrada que termina em `/`. Assim, `test/auth/` vira `test/auth/**`.
- **"O merge publica ou faz algo sem volta".** A primeira linha da seção. A issue declara publicação quando essa linha existe e não começa com "não".

A **assinatura** da issue é o SHA-256 do corpo inteiro, com as quebras de linha normalizadas e sem espaços nas pontas, cortado nos 16 primeiros caracteres hexadecimais. Qualquer edição no corpo muda a assinatura. É ela que liga a aprovação do plano ao texto que a pessoa leu.

A saída do `--issue` é `{"issue", "hash", "arquivos", "efeito", "publica"}`. Se o `gh` falha, é `{"issue", "falha"}`, com código 2.

### As verificações, na ordem

A função `avaliar` faz as verificações nesta ordem. Cada erro entra na lista `erros`, e o script sai com código 1 se a lista não estiver vazia.

1. **Áreas tocadas.** Para cada área de `areas_sensiveis`, o script lista os arquivos do PR que casam com algum glob dela.
2. **Trilha declarada.** Sem trilha, o erro é: `O PR não declara a trilha. Preencha "Impacto e motivo:" com Básico, Padrão ou Profundo.`
3. **Trilha coerente.** Com área tocada e trilha diferente de Profundo, o erro é: `O PR toca <áreas> e declara <trilha>. Área sensível pede Profundo.`
4. **Motivos para pedir a pessoa.** Cada área tocada que está em `pedem_aprovacao` vira o motivo `área que pede a pessoa (<áreas>)`. Com `merge_publica: true`, entra o motivo `o merge publica`.
5. **Cobertura pelo plano.** Só roda quando há motivo. O script procura desvios, explicados na seção seguinte. Sem desvio, o PR fica coberto pelo plano e os motivos se apagam. Com desvio, cada desvio vira mais um motivo.
6. **Declaração da Lead.** Se a linha "Sua aprovação:" diz "precisa", entra o motivo `a Lead declara no PR que precisa`. Com qualquer motivo, o PR requer a aprovação da pessoa (`requer_aprovacao: true`).
7. **Linha "Sua aprovação:"** (só no modo `--pr`). Sem a linha: `O PR não diz se precisa da sua aprovação. Comece a descrição com "**Sua aprovação:** precisa" ou "**Sua aprovação:** não precisa", com o motivo.` Com "não precisa" e algum motivo vindo dos arquivos, do `merge_publica` ou de um desvio: `O PR diz "Sua aprovação: não precisa", mas <motivos>. Corrija para "precisa".`
8. **Etiqueta** (só no modo `--pr`). A etiqueta esperada é `precisa-da-sua-aprovacao` quando o PR requer a pessoa, e `lead-integra` quando não requer. Falta a esperada ou sobra a outra: `A etiqueta do PR precisa ser "<esperada>"[, sem "<outra>"]: gh pr edit <N> --add-label <esperada>[ --remove-label <outra>]`.
9. **Papel.** Sem papel, quando ele é exigido: `O PR não declara o papel. Preencha "Papel:" com o harness de quem fez o trabalho: <papéis>.` Papel fora do `papeis.json`: `O papel "<papel>" não é um papel do método (.github/scripts/papeis.json). Use: <papéis>.` O papel é exigido sempre no modo `--pr`, e no modo `--arquivos` só quando `--papel` foi passado.
10. **Cenários.** Papel `builder` ou `lead` sem cenário: `O PR não declara o cenário. Preencha "Cenários:" com os nomes do mapa de cenários da Builder: <nomes>.` Cada cenário fora do mapa: `O cenário "<nome>" não está no mapa de cenários da Builder. Use: <nomes>.` O nome do cenário é comparado sem acento e sem diferenciar maiúsculas. Os papéis `designer`, `product` e `architect` não precisam declarar cenário.

### O que é "coberto pelo plano"

Um PR que pede a pessoa pelos arquivos ou pelo `merge_publica` fica coberto pela aprovação do plano quando segue sem desvio uma issue aprovada ([decisão 041](../../../../decisoes/041-aprovacao-pelo-plano.md)). O script procura estes desvios, nesta ordem:

| Desvio | Motivo que aparece |
|---|---|
| O PR não tem `Closes #N` | `sem "Closes #N", o PR não está coberto pelo plano` |
| O `gh` não leu a issue | `não consegui ler a issue #N[: <erro>]` |
| A issue não lista arquivos permitidos | `a issue #N não lista os arquivos que a tarefa pode tocar` |
| Um arquivo do PR não casa com nenhum glob da issue | `arquivos fora da issue #N (desvio do plano): <arquivos>` |
| `merge_publica: true` e a issue não declara a publicação | `o merge publica e a issue #N não declara a publicação` |

Sem nenhum desvio, o resultado traz `plano: { issue, hash }` e nenhum motivo. O script não sabe se a pessoa aprovou a issue: ele só diz que o PR cabe nela. Quem confere a aprovação, comparando a assinatura com o registro, é o guarda, no merge. A declaração "precisa" da Lead (passo 6) entra depois dessa conta e não é apagada pelo plano.

Um PR fora de toda área que pede a pessoa, com `merge_publica: false`, não precisa de issue nenhuma. O script ainda lê o `Closes #N` e a issue, mas não os usa na conta.

### As skills e as personas que o PR exige

O mesmo resultado diz o que o registro de skills precisa mostrar no merge, em três listas ([decisão 033](../../../../decisoes/033-skills-carregadas-de-fato.md)).

- **`skills_exigidas`**: as skills do papel (a linha "**Carregue sempre:**" do harness) e as de cada cenário declarado, sem repetição, cada uma com a origem (`papel builder`, `cenário Correção de bug`).
- **`personas_exigidas`**: as personas da trilha, com a origem `trilha <nome>`.
- **`skills_da_lead`**: as skills do papel `lead`, com a origem `a Lead, na sessão que integra`.

As personas seguem a linha "5. Revisar" do [roteiro da tarefa](../../../../nucleo/01-fluxo-de-ponta-a-ponta.md#roteiro-da-tarefa), no núcleo 01. O corte de 2 arquivos e 50 linhas é o do `/agent-skills:ship`:

| Trilha | Tamanho do PR | Personas |
|---|---|---|
| Básico | Qualquer | Nenhuma |
| Padrão | Até 2 arquivos e menos de 50 linhas | `agent-skills:code-reviewer` |
| Padrão | Maior, ou com as linhas desconhecidas | `agent-skills:code-reviewer` e `agent-skills:test-engineer` |
| Profundo | Qualquer | `agent-skills:code-reviewer`, `agent-skills:test-engineer` e `agent-skills:security-auditor` |

### O papeis.json

O gerador roda `node modelos/politica-de-integracao.mjs --exportar-papeis modelos/agentes` e grava a saída em `.github/scripts/papeis.json` ([decisão 040](../../../../decisoes/040-repo-limpo.md)). O arquivo traz três campos.

- `origem`: o texto fixo `harnesses do método (modelos/agentes/)`.
- `papeis`: um item por harness de `modelos/agentes/` (sem os arquivos que começam com `_`), com as skills da linha "**Carregue sempre:**". Só entram nomes com o prefixo `agent-skills:` ou `security-audit:`.
- `cenarios`: as linhas da seção "Mapa de cenários" do [harness da Builder](../../../../modelos/agentes/builder.md). O nome é o texto em negrito da primeira coluna. As skills são os nomes entre crases da segunda coluna, com o prefixo `agent-skills:` acrescentado quando falta.

Na versão atual, a exportação dá estes papéis:

| Papel | Skills de "Carregue sempre" |
|---|---|
| `architect` | `api-and-interface-design`, `documentation-and-adrs` |
| `builder` | `context-engineering`, `incremental-implementation`, `test-driven-development`, `code-review-and-quality` |
| `designer` | `frontend-ui-engineering`, `accessibility-engineering` |
| `lead` | `code-review-and-quality`, `git-workflow-and-versioning` |
| `product` | `spec-driven-development`, `planning-and-task-breakdown` |

E estes 14 cenários, todos com skills do Agent Skills (o prefixo `agent-skills:` fica implícito na tabela):

| Cenário | Skills exigidas |
|---|---|
| Funcionalidade nova | `context-engineering`, `incremental-implementation`, `test-driven-development`, `code-simplification` |
| Correção de bug | `debugging-and-error-recovery`, `test-driven-development` |
| Refatoração | `test-driven-development`, `code-simplification`, `incremental-implementation` |
| API ou contrato | `api-and-interface-design`, `security-and-hardening`, `observability-and-instrumentation`, `test-driven-development` |
| Migração de dados | `deprecation-and-migration`, `doubt-driven-development` |
| Tela ou componente | `frontend-ui-engineering`, `test-driven-development`, `browser-testing-with-devtools`, `accessibility-engineering` |
| Desempenho | `performance-optimization` |
| Integração externa | `security-and-hardening`, `api-and-interface-design`, `observability-and-instrumentation` |
| CI e pipeline | `ci-cd-and-automation`, `constraint-driven-development` |
| Publicação | `shipping-and-launch`, `observability-and-instrumentation` |
| Framework ou biblioteca | `source-driven-development` |
| Decisão de alto risco | `doubt-driven-development` |
| Documentação | `documentation-and-adrs` |
| Teste ou build quebrado | `debugging-and-error-recovery` |

Se o `papeis.json` não existe ou não é um JSON válido, o script segue com nenhum papel e nenhum cenário. Nesse caso, todo papel declarado é recusado.

### A saída

Sem `--resumo`, a saída é uma linha JSON com `pr`, `sha`, `branch`, `trilha`, `areas` (cada uma com os arquivos), `plano`, `requer_aprovacao`, `motivos`, `aprovacao_declarada`, `etiquetas`, `papel`, `cenarios`, `skills_exigidas`, `personas_exigidas`, `skills_da_lead` e `erros`.

Com `--resumo`, a saída é o markdown que o CI publica no resumo da execução:

```text
## Política de integração · PR #12

- Trilha: Profundo
- Áreas sensíveis: autenticacao (src/auth/login.js)
- Sua aprovação: não precisa: a Lead integra
- Plano: coberto pela issue #7, se a pessoa a aprovou com este texto
- Papel: builder
- Cenários: Funcionalidade nova
- Skills exigidas: agent-skills:context-engineering, agent-skills:incremental-implementation, ...
- Personas exigidas: agent-skills:code-reviewer, agent-skills:test-engineer, agent-skills:security-auditor
```

Quando o PR requer a pessoa, a linha diz `Sua aprovação: **PRECISA** (<motivos>)`. Cada erro aparece numa linha `- **Erro:** <mensagem>`.

## Os hooks do plugin

O arquivo [`modelos/hooks/hooks.json`](../../../../modelos/hooks/hooks.json) liga três scripts em três eventos do Claude Code. Cada comando roda com `node "${CLAUDE_PLUGIN_ROOT}/modelos/hooks/<script>"`.

| Evento | Filtro (`matcher`) | Scripts, na ordem |
|---|---|---|
| `UserPromptSubmit` (a pessoa envia uma mensagem) | Nenhum | `registrar-aprovacao.mjs`, depois `registrar-skill.mjs` |
| `PreToolUse` (antes de uma ferramenta rodar) | `Bash\|Write\|Edit\|MultiEdit\|NotebookEdit` | `guardar-integracao.mjs` |
| `PostToolUse` (depois de uma ferramenta rodar) | `Skill\|Agent\|Task` | `registrar-skill.mjs` |

Os scripts leem da entrada padrão o JSON que o Claude Code envia e usam os campos `prompt`, `tool_name`, `tool_input`, `session_id`, `cwd` e `hook_event_name`. Todos saem com código 0, sem fazer nada, quando a raiz do projeto não tem `processo/aprovacoes.json`. Assim, o plugin pode ficar ligado em qualquer sessão sem afetar repositórios de fora do método. A raiz é `CLAUDE_PROJECT_DIR`, depois o `cwd` da entrada, depois a pasta atual. O `registrar-skill.mjs` inverte as duas primeiras e usa o `cwd` antes.

### O módulo registro.mjs

[`registro.mjs`](../../../../modelos/hooks/registro.mjs) não é um hook. Ele reúne as funções que os hooks e o relatório compartilham.

| Função | O que faz |
|---|---|
| `projetoComPolitica(raiz)` | Diz se existe `processo/aprovacoes.json` na raiz |
| `caminhoRegistro(raiz)` | O caminho de `aprovacoes-registradas.json` no diretório comum do Git (`git rev-parse --git-common-dir`) |
| `lerRegistro` e `gravarRegistro` | Leem e regravam a lista inteira de aprovações. Um arquivo ilegível conta como lista vazia |
| `caminhoSkills(raiz)` | O caminho de `registro-de-skills.jsonl`, no mesmo diretório |
| `lerSkills` e `gravarSkill` | Leem as linhas JSON do registro de skills (linha inválida é ignorada) e acrescentam uma linha nova |
| `branchAtual(raiz)` | A branch atual, por `git symbolic-ref --short -q HEAD` |
| `avaliarPr(raiz, N)` | Roda `.github/scripts/politica-de-integracao.mjs --pr N` do projeto e devolve o JSON, ou `{ falha }` |
| `lerIssue(raiz, N)` | Roda o mesmo script com `--issue N`, para usar a mesma assinatura que o CI usa |
| `lerEntrada()` | Lê o JSON da entrada padrão (vazio ou inválido vira `{}`) |
| `conferirSkills(raiz, resultado, sessao)` | Compara o que a política exige com o registro de skills e devolve o que falta |

Os dois registros moram no **diretório comum do Git** (num clone comum, a pasta `.git/`). Esse diretório fica fora do que é versionado e é o mesmo para todas as worktrees do repositório. Por isso, uma aprovação escrita na sessão da Lead vale na worktree da Builder, e uma skill carregada na worktree da Builder aparece para a Lead.

### registrar-aprovacao.mjs

Roda no `UserPromptSubmit`, então só lê o que a pessoa escreve. Ele procura três frases na mensagem, sem diferenciar maiúsculas:

| Frase | O que registra |
|---|---|
| `aprovo #N` (pode aparecer várias vezes) | Para cada PR, roda a política e guarda `{ pr, sha, em, texto }`, com o SHA atual do PR |
| `aprovo o plano` | Lê `tasks/plan.md`, junta cada `#N` do arquivo e registra cada issue |
| `aprovo a issue #N`, ou `aprovo as issues #7, #8 e #9` | Registra as issues citadas |

Cada issue é registrada como `{ tipo: "plano", issue, hash, em, texto }`, com a assinatura que `--issue` devolve. O campo `texto` guarda os primeiros 200 caracteres da mensagem, e `em` guarda a data e a hora em ISO 8601.

O hook nunca bloqueia: ele sai sempre com código 0 e escreve os avisos na saída padrão.

| Situação | Aviso |
|---|---|
| PR registrado | `Aprovação da pessoa registrada pelo hook: PR #N no commit <SHA curto>. Copie a aprovação para o PR, com a data.` |
| A política falhou ou o PR não tem commit | `Não registrei a aprovação do PR #N: <motivo>.` |
| `aprovo o plano` sem `tasks/plan.md` | `Não achei tasks/plan.md, e nenhuma issue foi registrada. Para uma issue só, escreva: aprovo a issue #N` |
| `tasks/plan.md` sem nenhum `#N` | `O tasks/plan.md não lista nenhuma issue (#N), e nada foi registrado.` |
| Issue registrada | `Aprovação da pessoa registrada pelo hook: issue #N (assinatura <hash>). Se o texto da issue mudar, a aprovação deixa de valer.` |
| A issue não foi lida | `Não registrei a aprovação da issue #N: <motivo>.` |

O registro guarda o commit do PR no momento da frase e não confere se o PR segue a política. Essa conferência acontece no merge, pelo guarda. Comentário, review ou etiqueta no GitHub não valem como aprovação, porque os agentes usam a conta da pessoa no GitHub ([decisão 027](../../../../decisoes/027-politica-de-integracao.md)).

### registrar-skill.mjs

Roda no `UserPromptSubmit` e no `PostToolUse` das ferramentas Skill, Agent e Task. Ele acrescenta uma linha a `registro-de-skills.jsonl` em três casos:

| Origem | Condição | Linha gravada |
|---|---|---|
| Mensagem da pessoa | A mensagem começa com `/agent-skills:<nome>` ou `/security-audit:<nome>` | `{ tipo: "skill", skill, via: "comando" }` |
| Ferramenta Skill | O campo `skill` (ou `command`) não está vazio. A barra inicial sai | `{ tipo: "skill", skill, via: "Skill" }` |
| Ferramenta Agent ou Task | O campo `subagent_type` não está vazio | `{ tipo: "persona", skill: <subagent_type>, prs: [cada #N da descrição e do pedido] }` |

Toda linha ganha `branch` (a branch atual), `sessao` (o `session_id`) e `em` (data e hora). Um comando no meio da mensagem, como "leia /agent-skills:shipping-and-launch depois", não conta. O hook sai sempre com código 0, mesmo quando a gravação falha: sem o registro, o guarda aponta no merge o que falta.

### guardar-integracao.mjs

Roda antes de toda chamada às ferramentas Bash, Write, Edit, MultiEdit e NotebookEdit. Quando recusa, escreve `Política de integração: <motivo>` na saída de erro e sai com **código 2**, que bloqueia a ação e devolve o motivo à sessão. Quando deixa passar, sai com código 0.

O guarda lê só o texto do comando ou o caminho do arquivo. As verificações seguem esta ordem, e a primeira recusa encerra o hook.

#### A escrita nos registros

Para Write, Edit, MultiEdit e NotebookEdit, o guarda confere só o caminho do arquivo (`file_path` ou `notebook_path`). Qualquer outra ferramenta além do Bash passa.

| O caminho contém | Mensagem |
|---|---|
| `aprovacoes-registradas.json` | `o registro de aprovações só é escrito pelo hook, a partir da mensagem da pessoa.` |
| `registro-de-skills.jsonl` | `o registro de skills só é escrito pelo hook, quando a skill é carregada pela ferramenta Skill.` |

#### O comando Bash, por inteiro

| O comando contém | Mensagem |
|---|---|
| `aprovacoes-registradas.json` | `o registro de aprovações só é escrito pelo hook, a partir da mensagem da pessoa.` |
| `registro-de-skills.jsonl` | `o registro de skills só é escrito pelo hook. Para ler, use node "<caminho de skills-carregadas.mjs>".` |
| `aprovo #N` | `só a pessoa escreve "aprovo #N". Nenhuma sessão passa essa frase adiante.` |
| `aprovo o plano`, `aprovo a issue #N` ou `aprovo as issues #N` | `só a pessoa aprova o plano ou uma issue. Nenhuma sessão passa essa frase adiante.` |

A recusa da frase vale para qualquer comando: um `echo`, um `gh pr comment` ou um pedido para outra sessão que carregue o texto `aprovo #12` é bloqueado. Rodar o relatório `skills-carregadas.mjs` passa, porque o comando não cita o nome do arquivo de registro.

#### O comando que apaga trabalho não commitado

O guarda divide o comando em trechos nos separadores `&&`, `||`, `;`, `|` e quebra de linha. Em cada trecho, procura `git`, opções globais opcionais (como `-C <pasta>` ou `-c <chave>`) e um destes subcomandos ([decisão 049](../../../../decisoes/049-papeis-e-sessoes.md)):

| Subcomando | Recusado quando | Exemplos recusados | Exemplos que passam |
|---|---|---|---|
| `git reset` | Tem `--hard` | `git reset --hard origin/main`, `git -C ../wt reset --hard HEAD~1` | `git reset`, `git reset --soft HEAD~1`, `git reset src/a.ts` |
| `git clean` | Tem uma opção curta com `f` (`-f`, `-fd`, `-xdf`) ou `--force` | `git clean -fd`, `git clean --force` | `git clean -n` |
| `git checkout` | Tem `--` ou `.` como argumento | `git checkout -- src/app.ts`, `git checkout .` | `git checkout -b feat/12-x`, `git checkout main` |
| `git restore` | Não tem `--staged` (ou `-S`), ou tem `--worktree` (ou `-W`) | `git restore src/app.ts`, `git restore --worktree src/a.ts` | `git restore --staged src/a.ts` |

A mensagem é a mesma para todos: `comando que apaga trabalho não commitado (git reset --hard, git clean -f, git checkout -- e git restore sem --staged). Pergunte à Lead; se for mesmo preciso, a pessoa roda com "!".` A recusa vale em toda sessão e nas personas. Quando o comando é mesmo necessário, quem o roda é a pessoa, com `!` ([núcleo 02](../../../../nucleo/02-sessoes-e-papeis.md)).

#### O git push

Em cada trecho com `git push`:

| Condição | Mensagem |
|---|---|
| Tem `--force`, `--force-with-lease` ou `-f` | `push --force só com a confirmação explícita da pessoa, e quem roda é ela.` |
| O destino é `main` ou `master`, sozinho ou depois de `:` (`origin main`, `HEAD:main`, `+feat:main`), e o remoto já tem a `main` | `nada vai direto para a main. Abra um PR.` |

O `git push -u origin feat/12-login` passa. O primeiro push de um repositório vazio também passa: antes de recusar, o guarda roda `git ls-remote --heads <remoto> main master` na pasta do projeto, com o remoto do comando (ou `origin`), e só recusa quando a resposta traz a `main` ou quando não consegue perguntar. O guarda lê o texto do comando, então um `git push` sem destino, rodado com a `main` como branch atual, não aparece nele.

#### O merge

O merge pela API é recusado: um comando `gh api` com `/pulls/<N>/merge` recebe `integre com gh pr merge N --merge --match-head-commit <SHA>, para a política conferir o PR.`

Um comando sem `gh pr merge` passa a partir daqui. Com `gh pr merge`, o guarda separa as opções do resto. As opções `--match-head-commit`, `--subject`, `-t`, `--body`, `-b`, `--body-file`, `-F`, `--author-email`, `-A`, `--repo` e `-R` levam um valor. O número do PR é o primeiro argumento que não é opção, aceito como `12`, `#12` ou o endereço que termina em `pull/12`. As conferências seguem esta ordem:

| Conferência | Mensagem da recusa |
|---|---|
| O número do PR | `informe o número do PR: gh pr merge N --merge --match-head-commit <SHA>.` |
| A opção `--merge` | `integre com commit de merge (--merge).` |
| Sem `--delete-branch` nem `-d` | `a branch integrada fica no GitHub. Tire --delete-branch.` |
| `--match-head-commit` com pelo menos 7 caracteres | `informe o SHA verificado: --match-head-commit <SHA>.` |
| A política roda | `não consegui avaliar o PR #N: <falha>` |
| A política não acha erro | `o PR #N não segue a política:` seguido de cada erro numa linha |
| O SHA informado é o começo do commit atual do PR | `o --match-head-commit (<SHA>) não é o commit atual do PR #N (<SHA do PR>). Verifique de novo antes de integrar.` |
| O registro mostra as skills e as personas exigidas | `o registro não mostra o que o PR #N exige:`, a lista do que falta e as instruções de como carregar, terminando em `Confira com: node "<skills-carregadas.mjs>" --pr N` |
| Se o PR requer a pessoa, existe `aprovo #N` registrado com o mesmo PR e o mesmo SHA | `o PR #N precisa da aprovação da pessoa (<motivos>) para o commit <SHA curto>. Mostre a ela o impacto e a evidência e peça que escreva, nesta sessão: aprovo #N` |
| Se o PR está coberto pelo plano, a issue foi aprovada com a mesma assinatura (ou o PR tem `aprovo #N` no mesmo SHA) | Duas mensagens, abaixo |

O guarda tem duas recusas para o PR coberto pelo plano.

- A issue tem aprovação registrada, mas com outra assinatura: `a issue #N mudou depois que a pessoa a aprovou, e o PR #M toca área que pede aprovação. Mostre a ela o que mudou e peça: aprovo a issue #N (ou aprovo #M)`.
- A issue não tem aprovação nenhuma: `o PR #M segue a issue #N, mas ela não está num plano aprovado pela pessoa. Mostre o plano e peça: aprovo o plano (ou aprovo a issue #N)`.

Um PR que não requer a pessoa e não depende do plano passa depois da conferência das skills. É o caso de um PR fora da lista do aprovo, ou de um PR de infraestrutura no Profundo com a etiqueta `lead-integra`.

#### A conferência das skills no merge

A função `conferirSkills` decide o que conta como carregado:

| O que a política exige | Conta quando o registro tem |
|---|---|
| Skill do papel ou de um cenário | A skill carregada na branch do PR. No PR da própria Lead (papel `lead`, `product` ou `architect`), também na sessão que integra |
| Skill da Lead | A skill carregada na sessão que integra (o `session_id` do merge). No PR da própria Lead, também na branch do PR. A skill que já é do papel não se repete |
| Persona | Uma linha `persona` com o nome exato (`agent-skills:code-reviewer`) e o número do PR na lista `prs` |

Uma skill carregada sem o prefixo (`test-driven-development`) conta para a exigida `agent-skills:test-driven-development`. A persona precisa do nome completo e do `#N` no pedido: a chamada para o PR #21 não conta para o #20.

## O relatório skills-carregadas.mjs

[`modelos/skills-carregadas.mjs`](../../../../modelos/skills-carregadas.mjs) mostra o que o registro de skills contém. Ele roda da pasta do projeto, com o caminho da cópia do método que a skill `metodo:consultar` informa. Fora de um repositório Git, recusa com `Rode da pasta do projeto (um repositório Git).` e código 2.

| Uso | Saída | Código |
|---|---|---|
| `--pr <N>` | A seção `## Skills usadas` do PR: uma linha sobre a branch, o papel e a trilha; a tabela "Exigida, Por quê, Carregada, Quando"; as skills carregadas na branch que o PR não exige ("Também carregadas na branch:"); e cada erro da política como `- **Erro da política:** <mensagem>` | 0 se tudo foi carregado e a política não achou erro; 1 se falta algo ou há erro; 2 se a política não rodou (`Não consegui avaliar o PR #N: <falha>`) |
| `[--branch <b>]` | A lista do que foi carregado na branch (a atual, por padrão), com o tipo, a origem e a hora. Sem nada, diz "Nenhuma carga registrada. Carregue cada skill pela ferramenta Skill, com o nome completo (`agent-skills:<nome>`)." | 0 |

No relatório, as skills da Lead contam em qualquer sessão. No guarda, só na sessão que integra. A saída do `--pr` é o que vai na seção "Skills usadas" do modelo de PR, para que a lista venha do registro e não da memória da sessão.

## O CI da política

[`modelos/ci-politica.yml`](../../../../modelos/ci-politica.yml) vira `.github/workflows/politica.yml` no projeto.

| Item | Valor | Por quê |
|---|---|---|
| Nome do workflow e do job | `Política de integração` | É o nome do check que a proteção da `main` pode exigir |
| Eventos | `pull_request` com `opened`, `edited`, `synchronize`, `reopened`, `labeled` e `unlabeled` | Roda de novo quando o corpo muda, quando chega commit novo e quando a etiqueta muda |
| Permissões | `contents: read`, `pull-requests: read`, `issues: read` | Só leitura. `issues: read` permite ler a issue que o PR fecha |
| Concorrência | Grupo `politica-<N>`, com `cancel-in-progress` | Um evento novo no mesmo PR cancela a execução antiga |
| Máquina e limite | `ubuntu-latest`, 5 minutos | |
| Checkout | `ref: ${{ github.event.pull_request.base.sha }}` | O script, o `papeis.json` e o `processo/aprovacoes.json` vêm da base do PR. Um PR não afrouxa a própria checagem |
| Node | Versão 24, por `actions/setup-node@v4` | |
| Passo | `Conferir trilha e áreas sensíveis`, com `GH_TOKEN`, `GH_REPO` e `PR` no ambiente | O `gh` lê o PR e a issue com o token do workflow |
| Comando | `node .github/scripts/politica-de-integracao.mjs --pr "$PR" --resumo`, com a saída em `tee -a "$GITHUB_STEP_SUMMARY"` | O resumo aparece na página da execução, e o código de saída do script (`PIPESTATUS[0]`) decide a cor do check |

O comentário no topo do modelo pede que o check "Política de integração" se torne obrigatório na proteção da `main` quando ela estiver disponível ([Git, GitHub e CI](git-e-ci.md#a-proteção-da-main)).

## O CI do projeto

[`modelos/ci-node.yml`](../../../../modelos/ci-node.yml) vira `.github/workflows/ci.yml`. Ele roda em todo push de qualquer branch (`branches: ['**']`), para a branch ser checada no GitHub antes de chegar à `main`.

| Item | Valor |
|---|---|
| Nome do workflow | `CI` |
| Nome do job | `Testes, tipos e build`, o nome do check que a proteção da `main` exige |
| Permissões | `contents: read` |
| Concorrência | Grupo `ci-<ref>`, com `cancel-in-progress` |
| Máquina e limite | `ubuntu-latest`, 15 minutos |

Os passos seguem esta ordem.

1. `actions/checkout@v4`.
2. **Conferir se a stack já foi definida.** Com `package.json`, a saída `definida` vale `sim`. Sem ele, vale `nao`, e o passo emite o aviso `Stack ainda não definida (sem package.json): este CI ainda não roda testes. Ajuste este arquivo à stack no primeiro PR depois da spec.` Um projeto recém-criado passa o CI com esse aviso.
3. `actions/setup-node@v4`, com Node 24 e cache do npm.
4. `npm ci`.
5. `npm test`.
6. `npm run check` (os tipos).
7. `npm run test:build`.

Os passos 3 a 7 só rodam com a stack definida. Para outra stack, o [núcleo 05](../../../../nucleo/05-git-github-e-ci.md#verificação-automática-ci) traz os passos de Python, Java e .NET.

## As etiquetas de aprovação

Todo PR leva uma de duas etiquetas, e a política confere que ela bate com a conta ([decisão 034](../../../../decisoes/034-aprovacao-so-no-que-e-maior.md)):

| Etiqueta | Cor | Descrição | Quando |
|---|---|---|---|
| `precisa-da-sua-aprovacao` | `B60205` | "Espera o aprovo #N da pessoa" | O PR requer a pessoa: área de `pedem_aprovacao` sem cobertura do plano, `merge_publica` sem issue que declare a publicação, desvio do plano ou a Lead declarou "precisa" |
| `lead-integra` | `0E8A16` | "A Lead integra sozinha" | Todo o resto, inclusive o PR coberto pelo plano |

A Lead marca a etiqueta com `gh pr edit N --add-label lead-integra` e, se as etiquetas não existem no repositório, cria as duas uma vez ([harness da Lead](../../../../modelos/agentes/lead.md)):

```bash
gh label create precisa-da-sua-aprovacao --color B60205 --description "Espera o aprovo #N da pessoa" --force
gh label create lead-integra --color 0E8A16 --description "A Lead integra sozinha" --force
```

Um PR sem etiqueta, com a etiqueta errada ou com as duas juntas fica vermelho no CI e é recusado pelo guarda no merge. Como o CI reage a `labeled` e `unlabeled`, corrigir a etiqueta roda o check de novo.

## Os limites conhecidos

O núcleo 01 registra três limites.

- As camadas evitam erro e excesso de uma sessão, mas não impedem quem contorne de propósito, por exemplo com uma chamada direta à API.
- Áreas que não aparecem no caminho do arquivo (dados pessoais num arquivo comum, entrada não confiável) dependem da trilha declarada e da revisão. O núcleo manda acrescentar à política o caminho que virar área sensível. O que o caminho não mostra, a Lead declara com "precisa" na linha "Sua aprovação:".
- No repositório do próprio método nada disso vale: a pessoa aprova cada PR, como manda o `CLAUDE.md` dele.

A [decisão 040](../../../../decisoes/040-repo-limpo.md) acrescenta um quarto: a guarda dentro da sessão depende do plugin. Uma sessão aberta sem ele não tem os hooks, mas o check "Política de integração" no GitHub continua barrando o merge fora da regra.
