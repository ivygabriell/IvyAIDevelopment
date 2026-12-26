# Git, GitHub e CI

O [núcleo 05](../../../../nucleo/05-git-github-e-ci.md) define a infraestrutura que sustenta o método num projeto: branches, Pull Requests, verificação automática, proteção da `main`, etiquetas, issues e worktrees. Os comandos usam o `git` e o GitHub CLI (`gh`), já autenticado com `gh auth login`.

Duas skills do Agent Skills fazem o trabalho: `git-workflow-and-versioning` organiza branches e commits, e `ci-cd-and-automation` configura ou revisa o pipeline. O núcleo 05 acrescenta quem integra e quais portões resolvem cada ação. A conferência automática dessas regras está em [A política de integração e os hooks](politica-e-hooks.md).

## As branches

Nenhum commit vai direto para a `main`. Cada mudança ganha uma branch própria, criada a partir da `main` atualizada:

```bash
git switch main && git pull --ff-only && git switch -c fix/menu-mobile
```

O nome da branch é um prefixo e um *slug* em minúsculas com hifens:

| Prefixo | Uso | Exemplo |
|---|---|---|
| `feat/` | Funcionalidade | `feat/agenda-do-barbeiro` |
| `fix/` | Correção | `fix/menu-mobile` |
| `chore/` | Configuração e manutenção | `chore/atualiza-node` |
| `docs/` | Documentação | `docs/guia-de-reserva` |
| `builder/<N>-<slug>` | A Builder aberta no Orca, que tira a branch do `--name` da worktree | `builder/12-login` |

A branch vive de 1 a 3 dias, como em `git-workflow-and-versioning`. Ela é enviada ao GitHub **antes** de integrar, com `git push -u origin fix/menu-mobile`.

A única diferença em relação ao Addy é o destino da branch integrada: ela não se apaga e fica no GitHub como histórico ([decisão 003](../../../../decisoes/003-branches-integradas-ficam-no-github.md)). O guarda recusa `gh pr merge` com `--delete-branch`, e o script `remover-tarefa.sh` nunca apaga a branch remota.

## Os commits

Os commits seguem **Conventional Commits** (`feat: ...`, `fix: ...`, `chore: ...`, `docs: ...`). Cada um é pequeno e a mensagem diz o porquê. Se o projeto exige atribuição de coautoria, o trailer padrão vai em todos os commits.

## O tamanho do PR

O PR fica perto de ~100 linhas. Acima de ~1000 linhas, ele é dividido pelo roteiro de `code-review-and-quality`. Esse tamanho também decide as personas no Padrão: até 2 arquivos e menos de 50 linhas pedem só o `code-reviewer`.

## O fluxo de um Pull Request

1. A branch é enviada e o CI roda sozinho, porque o workflow roda em todo push.
2. O PR nasce com `gh pr create --base main --head <branch> --title "..." --body-file corpo.md`, a partir do [modelo de PR](../../../../modelos/pull_request_template.md).
3. A Lead aplica os [critérios de integração direta](../../../../nucleo/01-fluxo-de-ponta-a-ponta.md#integração-direta). Com o PR pronto, ela integra com `gh pr merge N --merge --match-head-commit <SHA-verificado>` e preserva a branch remota.
4. A `main` local é atualizada (`git switch main && git pull --ff-only && git fetch --prune`) e as suítes rodam de novo **na `main`**.
5. A Lead acompanha o CI da `main` com `gh run list --branch main --limit 1`.

Antes de integrar, a Lead confere o estado do PR:

```bash
gh pr view N --json state,isDraft,headRefOid,mergeable,mergeStateStatus,statusCheckRollup
```

Ela compara os checks com os que o projeto espera e o `headRefOid` com o SHA revisado. O estado `UNKNOWN` pede nova consulta. Quando o repositório tem proteção da branch ou fila de merge configuradas, a Lead as usa. As opções do comando estão no [manual do `gh pr merge`](https://cli.github.com/manual/gh_pr_merge).

### A forma do merge

O merge tem uma forma só, e o guarda recusa as outras ([política e hooks](politica-e-hooks.md#o-merge)):

| Parte do comando | O que o guarda faz com ela |
|---|---|
| `gh pr merge N` | Usa o número para rodar a política sobre o PR. Sem ele, recusa |
| `--merge` | Exige o commit de merge. `--squash` ou `--rebase` sem `--merge` são recusados |
| `--match-head-commit <SHA>` | Exige o SHA verificado, com pelo menos 7 caracteres, e confere que ele é o começo do commit atual do PR |
| Sem `--delete-branch` (ou `-d`) | Recusa a opção: a branch integrada fica no GitHub ([decisão 003](../../../../decisoes/003-branches-integradas-ficam-no-github.md)) |
| Sem `gh api .../pulls/N/merge` | Recusa o merge pela API, que não passaria pela política |

## O modelo de PR

[`modelos/pull_request_template.md`](../../../../modelos/pull_request_template.md) vira `.github/pull_request_template.md` no projeto. As linhas que a política lê estão marcadas.

| Parte | O que pede | A política lê |
|---|---|---|
| `**Sua aprovação:**` | A primeira linha: "precisa" ou "não precisa", com o motivo. Precisa: segurança, pagamentos, dados, contrato da API, publicação em produção, o que não se desfaz com `git revert`, as regras. "Não precisa (segue a issue #N do plano aprovado)" quando o PR fecha uma issue aprovada e fica nos arquivos dela. A etiqueta acompanha: `precisa-da-sua-aprovacao` ou `lead-integra` | Sim |
| `## O que mudou` | Em uma ou duas frases, o que a branch entrega | Não |
| `## Por quê` | O pedido ou o problema que originou a mudança, com `Closes #N` quando houver issue | Sim, o `Closes #N` |
| `Requisitos atendidos:` | Os R-xx de `processo/requisitos.md`, quando houver | Não |
| `Impacto e motivo:` | Básico, Padrão ou Profundo, com a razão | Sim, a trilha |
| `Papel:` | `lead`, `product`, `architect`, `designer` ou `builder`: o harness de quem fez o trabalho | Sim |
| `Cenários:` | Para Builder e Lead, os nomes do mapa de cenários do harness da Builder, separados por vírgula | Sim |
| `## Aceite e evidências` | Por trilha (abaixo), e o item "CI obrigatório verde" | Não |
| `## Skills usadas` | A saída de `node <cópia do método>/modelos/skills-carregadas.mjs --pr N`: o registro do hook, não a lista de memória | Não |
| `## Validação da Lead` | O commit verificado, os gatilhos de aprovação, três itens de conferência e a decisão de integração | Não |

A seção "Aceite e evidências" muda com a trilha:

| Trilha | O que registrar |
|---|---|
| Básico | O aceite curto e a verificação focada. Com mudança visual, o antes e depois e a tela registrada em `processo/telas/` |
| Padrão | Os testes, as regressões exploradas e a revisão independente |
| Profundo | Também os riscos, a contenção ou recuperação e os sinais a acompanhar se publicar. Evidência sensível vai por canal privado |

A seção "Validação da Lead" tem quatro campos e três itens de conferência.

- **Commit verificado:** o SHA do PR com a evidência e a revisão correspondentes.
- **Gatilhos de aprovação:** "nenhum pendente", ou o gatilho, a ação e o registro da autorização. Se o merge publicar, a autorização de publicação é conferida.
- Os itens: escopo, arquivos permitidos e efeito do merge conferidos; verificações da trilha e CI esperado verdes no commit verificado; revisão aplicável registrada, com os achados bloqueantes resolvidos.
- **Decisão de integração:** integração direta, aguarda aprovação ou bloqueada, com o motivo e a evidência.

## Os formulários de issue

Os três arquivos vão para `.github/ISSUE_TEMPLATE/`, e o `novo-projeto.sh` copia todos.

| Modelo | Destino | Função |
|---|---|---|
| [`issue-tarefa.yml`](../../../../modelos/issue-tarefa.yml) | `tarefa.yml` | Uma tarefa para uma sessão Builder |
| [`issue-bug.yml`](../../../../modelos/issue-bug.yml) | `bug.yml` | Um comportamento errado do produto |
| [`issue-config.yml`](../../../../modelos/issue-config.yml) | `config.yml` | `blank_issues_enabled: false`: desliga a issue em branco, e toda issue usa um dos dois formulários |

### O formulário de tarefa

O título começa com `[tarefa] ` e a issue nasce com a etiqueta `tarefa`. O texto de abertura diz que a Lead classifica o impacto e integra na `main`, e que a Builder executa quando a tarefa é delegada.

| Campo | Tipo | Obrigatório | O que pede |
|---|---|---|---|
| Impacto e motivo | Linha | Sim | Básico, Padrão ou Profundo; quem pode ser afetado, por quê e qual portão se aplica |
| Objetivo | Texto | Sim | O que precisa ficar pronto, em poucas frases, e por quê |
| Requisitos (R-xx) | Linha | Sim | Os IDs de `processo/requisitos.md`, ou "sem R-xx aplicável". Requisito novo passa pela pessoa |
| Critérios de aceite | Texto | Sim | Como a Lead vai saber que está certo, em checklist, com a referência quando houver |
| Arquivos que a tarefa PODE tocar | Texto | Sim | Um caminho ou glob por linha (`src/auth/**`, `test/auth/login.test.js`). O guarda confere que o PR fica dentro desta lista ([decisão 041](../../../../decisoes/041-aprovacao-pelo-plano.md)) |
| O merge publica ou faz algo sem volta? | Lista | Sim | "Não", "Publica em produção" ou "Faz algo sem volta (descrito no objetivo)". Só a issue que declara a publicação ou a ação sem volta a cobre no plano aprovado |
| Arquivos que a tarefa NÃO pode tocar | Texto | Sim | Os que outra tarefa está mexendo ou que estão congelados |
| Verificação do ajuste (micro) | Texto | Sim | A evidência esperada. Para mudança de comportamento ou bug, o teste vem antes do código |
| Testes macro esperados | Texto | Sim | O CI obrigatório e as verificações de regressão proporcionais à trilha |
| Plano e passo | Linha | Não | O link do plano e o passo. Para trabalho simples, o aceite e as verificações ficam na issue |
| Dependências | Linha | Não | Issues ou contratos que precisam estar prontos antes |
| Sessão e worktree | Linha | Não | Preenchido ao começar: o nome da Builder ("Builder #12 · login"), a branch, a pasta e a porta |

Dois campos têm efeito automático. A política lê "Arquivos que a tarefa PODE tocar" para saber se o PR fica dentro da issue, e "O merge publica ou faz algo sem volta?" para saber se a issue cobre a publicação. Os dois entram na assinatura da issue, como o resto do corpo. Uma edição depois da aprovação do plano tira a cobertura.

### O formulário de bug

O título começa com `[bug] ` e a issue nasce com a etiqueta `bug`. Qualquer um abre: a pessoa, uma sessão ou o monitoramento. A Lead faz a triagem. Incidente (produção fora do ar, dados de usuários, segurança) vai para a pessoa na hora. Bug comum, a Lead encaixa na prioridade já aprovada, completa os campos finais e abre a Builder.

| Campo | Tipo | Obrigatório | O que pede |
|---|---|---|---|
| O que aconteceu | Texto | Sim | O comportamento errado, em poucas frases |
| Requisitos (R-xx) que o bug quebra | Linha | Sim | Os IDs, como "R-03, R-04", ou "nenhum" |
| O que era esperado | Texto | Sim | O comportamento combinado, citando o critério de aceite, o contrato ou a referência |
| Passos para reproduzir | Texto | Sim | Os passos exatos e os dados usados. Se não reproduz sempre, a frequência |
| Onde | Linha | Sim | Produção, ambiente de teste ou branch; navegador, aparelho ou endpoint |
| Evidência | Texto | Sim | Mensagem de erro, log, captura ou vídeo, sem dado pessoal de usuário |
| Triagem | Lista | A Lead preenche | "Incidente (vai para a pessoa na hora)", "Bug comum" ou "Não é bug (vira tarefa ou é fechado)" |
| Arquivos que a correção PODE tocar | Texto | A Lead preenche antes de entregar | |
| Impacto e motivo | Linha | A Lead preenche | A trilha, quem é afetado e o portão aplicável. Dado sensível vai por canal privado |
| Arquivos que a correção NÃO pode tocar | Texto | A Lead preenche antes de entregar | |
| Plano e passo | Linha | A Lead preenche | "Sem plano" e o motivo, se for o caso |
| Sessão | Linha | A Lead preenche | O nome da Builder ("Builder #31 · login-expira") e a branch |

O título da seção de arquivos permitidos do bug é "Arquivos que a correção PODE tocar". A política procura a seção "Arquivos que a tarefa PODE tocar", então só a issue de tarefa entra na cobertura pelo plano.

## As etiquetas

O núcleo 05 pede etiquetas por tipo e por estado: `tarefa`, `precisa-validação`, `bloqueada` e uma por área (`mobile`, `desempenho`, `conteúdo`, `deploy`). Cada uma é criada assim:

```bash
gh label create tarefa --color 1f4fff --description "Tarefa para uma sessão Builder" --force
```

As tarefas abertas pelo terminal usam `gh issue create --label tarefa --body-file corpo.md`. As duas etiquetas de aprovação, `precisa-da-sua-aprovacao` e `lead-integra`, estão em [A política de integração e os hooks](politica-e-hooks.md#as-etiquetas-de-aprovação).

## A verificação automática

O CI é um workflow do GitHub Actions que roda em **todo push de qualquer branch**, para a branch ser checada antes de ir para a `main`. O modelo é [`ci-node.yml`](../../../../modelos/ci-node.yml). O núcleo 05 destaca cinco pontos:

| Ponto | No modelo |
|---|---|
| Privilégio mínimo | `permissions: contents: read` |
| Execução antiga cancelada | `concurrency` com `cancel-in-progress`: um push novo cancela a execução antiga da mesma branch |
| Versões fixas | `actions/checkout@v4`, `actions/setup-node@v4` e Node 24 |
| Passos na ordem | Instalar pelo arquivo de travamento (`npm ci`), testes, tipos, testes de build |
| Nome do job | "Testes, tipos e build" vira o nome do check, e é ele que a proteção da `main` exige |

Sem `package.json`, o CI passa com um aviso até o primeiro PR da stack. O passo a passo do modelo está em [O CI do projeto](politica-e-hooks.md#o-ci-do-projeto).

Para outra stack, só os passos de instalação e teste mudam:

| Stack | Ação de preparo | Instalar | Testar |
|---|---|---|---|
| Python | `actions/setup-python@v5`, `python-version: '3.12'` | `pip install -r requirements.txt` | `pytest` |
| Java (Maven) | `actions/setup-java@v4`, `distribution: temurin`, `java-version: '21'` | | `mvn -B verify` |
| .NET | `actions/setup-dotnet@v4`, `dotnet-version: '8.0.x'` | | `dotnet test` |

O segundo workflow, "Política de integração", roda em todo PR e confere trilha, áreas, aprovação, etiqueta, papel e cenários ([o CI da política](politica-e-hooks.md#o-ci-da-política)).

## A proteção da main

A proteção é ativada **depois** do primeiro CI verde, porque o check precisa existir para ser exigido. Ela exige PR, o check verde e a branch em dia; bloqueia push forçado e exclusão; e deixa o administrador contornar numa emergência.

```bash
cat > protecao.json <<'EOF'
{
  "required_status_checks": { "strict": true, "contexts": ["Testes, tipos e build"] },
  "enforce_admins": false,
  "required_pull_request_reviews": null,
  "restrictions": null,
  "allow_force_pushes": false,
  "allow_deletions": false,
  "required_conversation_resolution": true
}
EOF
gh api -X PUT repos/DONO/REPO/branches/main/protection --input protecao.json
gh api repos/DONO/REPO/branches/main/protection   # leia de volta para confirmar
```

| Campo | Valor | Efeito |
|---|---|---|
| `required_status_checks.contexts` | `["Testes, tipos e build"]` | Os checks exigidos. Troque pelo nome do seu job e acrescente `"Política de integração"` ([decisão 027](../../../../decisoes/027-politica-de-integracao.md)) |
| `required_status_checks.strict` | `true` | A branch precisa estar em dia com a `main`. Se não estiver, `gh pr update-branch N` |
| `enforce_admins` | `false` | O administrador contorna numa emergência |
| `required_pull_request_reviews` | `null` | Sem aprovação de revisão exigida: num repositório de uma pessoa só, o autor não aprova o próprio PR |
| `restrictions` | `null` | Sem restrição de quem envia |
| `allow_force_pushes` | `false` | Bloqueia push forçado |
| `allow_deletions` | `false` | Bloqueia a exclusão da `main` |
| `required_conversation_resolution` | `true` | As conversas do PR precisam estar resolvidas |

A proteção depende do plano do GitHub. Num repositório **privado** de uma conta gratuita, o comando recebe HTTP 403: *"Upgrade to GitHub Pro or make this repository public to enable this feature."* A visibilidade se confere antes, com `gh repo view --json visibility`.

Sem proteção disponível, a pessoa escolhe entre plano pago, repositório público ou seguir sem proteção. No último caso, a seção Este projeto do `CLAUDE.md` registra que a regra "nunca commit direto na `main`" vale só pela disciplina das sessões. Os hooks do plugin continuam recusando o push direto na `main` e o push forçado em toda sessão do projeto.

## O primeiro push de um projeto

O núcleo 05 e os modelos dão a ordem para um repositório novo.

1. **Higiene de dados pessoais**, antes do primeiro push para um repositório público (seção abaixo). O `CLAUDE.md` do projeto repete a regra.
2. **O primeiro commit e o push** só com a autorização da pessoa, como diz a skill `/metodo:novo-projeto`.
3. **O CI roda** no primeiro push. Sem `package.json`, passa com o aviso de stack não definida.
4. **A proteção da `main`** é ativada depois do primeiro CI verde, com os checks "Testes, tipos e build" (ou o nome do seu job) e "Política de integração".

## A estrutura do projeto

O método mantém a raiz do projeto limpa ([decisão 016](../../../../decisoes/016-processo-fora-da-raiz.md)). Tudo o que ele cria fica em `processo/`. Na raiz ficam só o que as ferramentas e o GitHub exigem ali, os artefatos que os comandos do Agent Skills procuram em caminho fixo ([decisão 023](../../../../decisoes/023-addy-e-cloudflare-como-fontes.md)) e o código.

| Caminho | O que guarda |
|---|---|
| `README.md` e `CLAUDE.md` | O README e as instruções da sessão. O `CLAUDE.md` é curto e importa `processo/` |
| `SPEC.md` e `SPEC-<mudança>.md` | A spec, pelo `spec-driven-development` |
| `CONSTRAINTS.md` | As metas de qualidade, pelo `constraint-driven-development` |
| `tasks/` | O `plan.md`, pelo `planning-and-task-breakdown`. As tarefas são issues |
| `.github/` | O CI, os formulários de issue e o modelo de PR |
| `processo/` | Só o conhecimento do projeto: `memoria-do-projeto.md`, `requisitos.md`, `telas/`, `decisoes/`, `seguranca.md`, `contrato-api.md` e `aprovacoes.json` ([decisão 040](../../../../decisoes/040-repo-limpo.md)) |
| `src/` | O código |
| `docs/` | Livre para a documentação do produto |

Tudo continua versionado e sobe para o GitHub, para que as worktrees e os agentes enxerguem o processo. Harnesses, referências, hooks e scripts de worktree não ficam no projeto: vêm da cópia do método que o plugin instala, e a skill `metodo:consultar` dá o caminho, chamado de `<cópia do método>` nos arquivos.

## As worktrees

Uma worktree é outra pasta do mesmo repositório, em outra branch. Ela permite sessões paralelas sem que uma pise nos arquivos da outra.

```bash
git worktree add -b fix/menu-mobile ../projeto-tarefas/fix-menu-mobile origin/main
git worktree list
git worktree remove ../projeto-tarefas/fix-menu-mobile
```

Remover a worktree **não apaga a branch no GitHub**: ela fica como histórico. Se sobrar uma pasta (arquivos ignorados, como dependências), confira o que é, apague-a só depois de a branch estar integrada e enviada, e rode `git worktree prune`.

Sem o Orca, dois scripts da cópia do método fazem isso com validação:

| Script | Uso | O que confere |
|---|---|---|
| [`nova-tarefa.sh`](../../../../modelos/nova-tarefa.sh) | `<cópia do método>/modelos/nova-tarefa.sh <feat\|fix\|chore\|docs> <slug> [porta]` | O tipo, o *slug* em minúsculas com hifens, a pasta que já existe e a branch que já existe (local ou no GitHub). Escolhe uma porta livre na faixa de 90 portas a partir de 3010 e instala as dependências (`npm ci --silent`, ou `INSTALL_CMD`; `SKIP_INSTALL=1` pula) |
| [`remover-tarefa.sh`](../../../../modelos/remover-tarefa.sh) | `<cópia do método>/modelos/remover-tarefa.sh <feat\|fix\|chore\|docs> <slug> [--apagar-branch]` | **Recusa** remover uma worktree com mudanças não salvas. Com `--apagar-branch`, apaga só a branch local com `git branch -d`, que só funciona se ela já foi integrada. A remota nunca é apagada |

Com o [Orca](https://github.com/stablyai/orca) ([núcleo 02](../../../../nucleo/02-sessoes-e-papeis.md)), as worktrees são criadas e removidas por ele (`orca worktree create --name <slug> --issue <N>`, `orca worktree rm`), inclusive pela Lead ao distribuir tarefas. As mesmas regras valem: a branch fica no GitHub depois do merge, e uma worktree com mudanças não salvas não se apaga.

## A higiene de dados pessoais

Antes do primeiro `push` para um repositório **público**, o núcleo 05 pede quatro passos.

1. **Procure o que não deve sair:** e-mail da conta, telefone, tokens, chaves, endereços, caminhos locais (`/Users/seu-nome/...`). Use `git grep -n -i "trecho"` e confira também documentos e testes, não só o código.
2. **Mantenha dados pessoais só nos arquivos de conteúdo do produto**, e escreva um teste-guarda que os procure no resultado gerado.
3. **Deixe o `.gitignore` completo desde o início:** `.env` e `.env.*` (mantendo `!.env.example`), dependências, pastas de build, `.DS_Store`, `.vercel`, `.netlify`, `*.log`, `coverage`, pastas de editor e configurações locais de ferramentas.
4. **Se algo vazou, revogue e troque chaves e tokens.** Apagar do histórico não basta. Remover um dado do histórico exige reescrever commits e `push --force`, uma ação destrutiva que muda os códigos de todos os commits e só se faz com aviso e confirmação. Cópias e caches antigos podem continuar existindo.

## Os comandos úteis

```bash
gh run list --branch minha-branch --limit 1                    # estado do CI
gh run view ID --json status,conclusion                        # acompanhar
gh pr view N --json state,mergeable,mergeStateStatus           # estado do PR
gh pr update-branch N                                          # trazer a main para a branch do PR
gh issue view N                                                # ler a tarefa
git fetch --prune                                              # limpar referências antigas
```

No macOS, o `sed -i` exige um argumento vazio (`sed -i '' ...`), o comando `timeout` não existe (use um laço com `sleep`) e a pasta `/tmp` é limpa pelo sistema, então as ferramentas temporárias precisam ser recriáveis.
