# Sessões

Uma sessão é uma conversa do Claude Code com contexto próprio, aberta numa pasta do projeto, que segue o harness de um papel. A Lead é a sessão principal e a única que a pessoa abre. As outras (Builder, Designer, Auditoria e, quando o volume pede, Product e Architect) a Lead abre, cada uma na sua worktree. Esta página descreve as regras de sessão do [núcleo 02](../../../../nucleo/02-sessoes-e-papeis.md), os prompts que abrem cada sessão, os scripts de worktree e a memória do projeto. O que cada papel faz dentro da sua sessão está em [Os papéis](papeis.md).

## Sessão e subagente

| | Sessão | Subagente |
|---|---|---|
| O que é | Uma conversa do Claude Code com contexto próprio, numa worktree | Um agente que uma sessão chama dentro dela |
| Memória da conversa | Tem a sua, e o estado vive no Git e na issue | Nenhuma: recebe o pedido e devolve um relatório |
| Quem abre | A pessoa abre a Lead; a Lead abre todas as outras | Qualquer sessão, para uma tarefa curta |
| Exemplos | Lead, Builder, Designer, Auditoria, guia em sessão própria | As personas de revisão; o subagente de busca e leitura; o subagente da revisão adversária ou do teste que reproduz um bug |
| Conta no limite de sessões | Sim, pela regra da colisão e da cota | Não |

Paralelizar com subagentes dentro de uma sessão é outra coisa que abrir sessões em paralelo: os subagentes não têm memória da conversa e só devolvem um relatório. A Builder pode abrir um subagente para a revisão adversária ou para o teste que reproduz um bug, porque um subagente não é uma sessão.

## Os tipos de sessão

| Agente | Tema | Como entra | Presença |
|---|---|---|---|
| Lead | coordenação, descoberta, spec, plano, validação final (QA) e integração | a pessoa abre | sempre |
| Designer | UI e UX: identidade, design system e todas as telas no FigCraft, antes do código, com registro em `processo/telas/`; não escreve código do produto | sessão que a Lead abre | com interface (Fases 1 e 2, tela nova) |
| Builder | constrói uma issue: API e dados, interface ou CI e publicação | sessão que a Lead abre, uma por issue; várias ao mesmo tempo quando as issues não colidem | em tarefa de construção |
| Product | necessidade, requisitos R-xx com o peso, riscos e aceite | guia que a Lead aplica na própria sessão; sessão própria só quando o volume pede | Fases 0 a 2 e requisito novo |
| Architect | estrutura, contrato da API, decisões técnicas e mapa de riscos de segurança | guia que a Lead aplica na própria sessão; sessão própria só quando o volume pede | decisão técnica, contrato, desenho inicial, mudança de exposição |
| Auditoria | a `security-audit` da Cloudflare, sem harness, sob as regras do núcleo 03 | sessão que a Lead abre, com a aprovação da pessoa | antes da primeira publicação e em mudança relevante de exposição |

O Product e o Architect são guias por padrão ([decisão 028](../../../../decisoes/028-agentes-enxutos-e-penpot.md)): a Lead os aplica na própria sessão, na conversa com a pessoa. Ela abre uma sessão para um deles só quando o volume pede (projeto novo grande, contrato extenso, várias decisões transversais) e registra na issue.

## A Lead e a Builder

| | Lead (principal) | Builder (uma sessão por issue) |
|---|---|---|
| Missão | Definir, validar e integrar | Construir uma tarefa |
| Escreve código | Ajustes básicos e correções pequenas da própria validação | Sim, só nos arquivos permitidos |
| Cria tarefas e critérios de aceite | Sim | Não: segue a issue |
| Branch e PR | Coordena e mantém | Uma branch e um PR por tarefa |
| Testes | Valida o aceite e explora conforme a trilha | Executa e registra as verificações da trilha |
| Merge na `main` | **Só ela integra** | **Nunca** |
| Fala com a pessoa | Sim; reúne todas as dúvidas num lugar só | Não; sobe a dúvida para a Lead |

## A abertura das sessões

A orquestração tem um nível só, como no Agent Skills ([decisão 023](../../../../decisoes/023-addy-e-cloudflare-como-fontes.md)). A pessoa abre a Lead na pasta principal do projeto. A Lead abre cada sessão e junta os pareceres. Nenhuma sessão abaixo dela abre outra, e ninguém só repassa trabalho. A Lead também não pendura uma sessão em outra.

```text
pessoa
  └── Lead (pasta principal, claude-opus-5-6, high)
        ├── Builder #12 · login        (worktree builder-12-login)
        ├── Builder #14 · agenda       (worktree builder-14-agenda)
        ├── Designer                   (worktree designer)
        ├── Auditoria                  (worktree auditoria)
        └── subagentes da própria Lead: code-reviewer, test-engineer, security-auditor, ...
```

No Orca, o padrão **Settings → Orchestration → Nested worker depth = 1** garante esse desenho. A Lead abre todas as sessões com `worker-start --worktree new-child`, da pasta principal, e a dúvida de qualquer sessão (`ask`) chega direto a ela, que leva à pessoa só o que é dela decidir. A pessoa conversa só com a Lead. Só a Lead integra, fala com a pessoa e resolve portões.

## O momento de abrir uma Builder

A Lead abre uma Builder para cada **issue pronta** que não colide com outra aberta, sem número fixo, até o primeiro aviso de cota ([decisão 039](../../../../decisoes/039-sessoes-em-paralelo.md), [decisão 049](../../../../decisoes/049-papeis-e-sessoes.md)). Ela não abre uma Builder em quatro casos:

| Caso | Por quê |
|---|---|
| A tarefa é Básico | A Lead faz direto numa branch e confere o resultado numa passagem separada |
| A tarefa mexe nos mesmos arquivos de outra aberta | Ela espera a outra ser integrada |
| O projeto não tem testes nem CI | Isso se monta primeiro, porque dividir sem rede de segurança multiplica os erros |
| O alvo ainda não foi aprovado | Dividir antes de saber o que construir só espalha a confusão |

Tarefa pequena não precisa de sessão própria. Um bom primeiro passo num projeto é um piloto pequeno: 1 Lead e 1 Builder numa tarefa quase só de estilo ou de conteúdo, enquanto a Lead não muda código.

## Sessões em paralelo

Não há limite fixo de sessões ([decisão 039](../../../../decisoes/039-sessoes-em-paralelo.md)). A Lead abre, ao mesmo tempo, uma Builder para cada issue pronta. Cada Builder constrói a sua issue com `/agent-skills:build`, num PR, com o contexto limpo, e termina quando a Lead integra o PR.

**Issue pronta** cumpre três condições:

1. as dependências da issue já foram integradas;
2. o contrato está fechado, quando há um;
3. a tarefa não colide com nenhuma tarefa aberta.

**Colidir** tem três formas:

| Forma | Exemplo |
|---|---|
| As listas de arquivos permitidos se cruzam | A issue #12 pode tocar `src/auth/**` e a #14 também |
| As duas tarefas tocam um ponto quente | Dependências da raiz e o lockfile, migração, configuração de CI e os pontos quentes da lista do projeto |
| As duas dividem estado | O mesmo banco de teste, a mesma conta externa |

A tarefa que colide espera a outra ser integrada. O Designer, a Auditoria e os guias em sessão própria seguem a mesma regra. As personas não contam, porque são subagentes da Lead.

**O limite é a cota, não um número.** No primeiro aviso de limite de uso ou de taxa, a Lead para de abrir sessões. As abertas terminam ou passam a tarefa como na passagem por cota.

**A revisão acompanha.** A Lead revisa cada PR quando ele chega, na ordem das dependências, com as personas em paralelo. Depois de cada merge, as Builders abertas trazem a `main` antes de pedir a revisão. A Lead fica enxuta: não relê o projeto inteiro e valida o que mudou e o que pode ter quebrado.

A decisão 039 registra os riscos dessa regra. A fila de revisão da Lead cresce, e as personas rodam em paralelo para compensar. A cota acaba mais rápido, e a regra do primeiro aviso evita perder trabalho. A memória do projeto anota quantas sessões correram juntas e as colisões que escaparam da conferência, e a Fase 9 ajusta a regra com esses dados.

## Modelo e esforço por papel e trilha

Todas as sessões rodam no Claude Code ([decisão 024](../../../../decisoes/024-so-claude-code.md)). A Lead usa sempre o `claude-opus-5-6` com esforço `high`. As outras sessões e os subagentes seguem a tabela do harness da Lead, que dá o modelo e o esforço (`--effort`) pela trilha registrada na issue ([decisão 037](../../../../decisoes/037-modelo-pela-complexidade.md)). A tabela vive num lugar só, o [harness da Lead](../../../../modelos/agentes/lead.md); o núcleo, o `CLAUDE-projeto.md` e o gerador apontam para ela.

| Papel | Básico | Padrão | Profundo |
|---|---|---|---|
| Lead | `claude-opus-5-6`, `high` | `claude-opus-5-6`, `high` | `claude-opus-5-6`, `high` |
| Builder | `claude-sonnet-5-6`, `medium` | `claude-opus-5-6`, `medium` | `claude-opus-5-6`, `high` |
| Designer | `claude-sonnet-5-6`, `medium` (tela que segue o design system) | `claude-opus-5-6`, `medium` | `claude-opus-5-6`, `high`; também na identidade e no design system, em qualquer trilha |
| Product (sessão) | `claude-opus-5-6`, `medium` | `claude-opus-5-6`, `medium` | `claude-opus-5-6`, `high` |
| Architect (sessão) | `claude-opus-5-6`, `high` | `claude-opus-5-6`, `high` | `claude-opus-5-6`, `high` |
| Auditoria | `claude-opus-5-6`, `high` | `claude-opus-5-6`, `high` | `claude-opus-5-6`, `high` |
| `code-reviewer`, `test-engineer` | não entram | `claude-sonnet-5-6`, `medium` | `claude-opus-5-6`, `high` |
| `security-auditor` | `claude-opus-5-6`, `high` | `claude-opus-5-6`, `high` | `claude-opus-5-6`, `high` |
| `accessibility-auditor`, `web-performance-auditor` | `claude-sonnet-5-6`, `medium` | `claude-sonnet-5-6`, `medium` | `claude-sonnet-5-6`, `medium` |
| Subagente de busca e leitura (achar arquivo, ler página) | `claude-haiku-5-5`, `low` | `claude-haiku-5-5`, `low` | `claude-haiku-5-5`, `low` |

Cinco regras acompanham a tabela:

- **O modelo e o esforço seguem a trilha.** Se a tarefa sobe de trilha no meio do caminho, a próxima sessão já abre com o modelo e o esforço da trilha nova.
- **Sobe quando trava.** Depois de duas tentativas na mesma causa sem avanço, a sessão passa a tarefa como na passagem por cota (commit, branch enviada, comentário na issue), e a Lead abre outra com `claude-opus-5-6`, `high`, na mesma branch.
- **Fica registrado.** Ao abrir cada sessão, a Lead registra na issue o modelo, o esforço e o motivo. A memória do projeto anota o consumo e o retrabalho de cada modelo, e a Fase 9 ajusta a tabela com esses dados.
- **Como escolher.** No Orca, pelo `--model` e o `--effort` de cada `worker-start`. Num subagente ou numa persona, pelo modelo e o esforço da chamada. As personas do Agent Skills não fixam nenhum dos dois e, sem a escolha, herdam os da Lead.
- **O método não usa o Fable.**

A decisão 037 dá o motivo: a trilha já mede a complexidade antes de abrir uma sessão, e um modelo menor gasta menos cota nas tarefas simples e nas revisões do Padrão. O risco é o modelo menor errar mais, e por isso a sessão sobe para o Opus quando trava e o retrabalho é medido.

## Os comandos que abrem cada sessão

A tabela de tipo e worktree do harness da Lead é o adaptador de cada papel: modelo, esforço e worktree ficam ali, não no harness do papel.

| Papel | Tipo | Worktree |
|---|---|---|
| Designer | sessão | `designer` |
| Builder | uma por issue; várias ao mesmo tempo quando as issues não colidem | `builder-<N>-<slug>` |
| Product | guia que a Lead aplica; sessão só quando o volume pede | `product` |
| Architect | guia que a Lead aplica; sessão só quando o volume pede | `architect` |
| Auditoria | sessão da `security-audit`, sem harness | `auditoria` |

No Orca, a Lead abre cada sessão com um destes comandos:

```bash
# Designer, guia ou outra sessão
orca orchestration worker-start --agent claude --model <modelo> --effort <esforço> \
  --worktree new-child --name <papel-em-minúsculas> --display-name <Papel> \
  --base-branch origin/main \
  --spec "<issue, trilha, limites e caminho <cópia do método>/modelos/agentes/<papel>.md>"

# Builder
orca orchestration worker-start --agent claude --model <modelo> --effort <esforço> \
  --worktree new-child --base-branch origin/main \
  --name builder-<N>-<slug> --display-name "Builder #<N> · <resumo>" \
  --spec "<issue, trilha, tipo da tarefa, aceite, arquivos, verificações e caminho <cópia do método>/modelos/agentes/builder.md>"

# Auditoria, só depois da aprovação da pessoa
orca orchestration worker-start --agent claude --model claude-opus-5-6 --effort high \
  --worktree new-child --base-branch origin/main --name auditoria --display-name Auditoria \
  --spec "<rode a security-audit em auditoria completa por unidades no commit <SHA>, escopo <...>, passos aprovados <...>, --threat-model processo/seguranca.md, saída em ~/security-audit-skill/<repo>/run-<N>; consulta ao OSV <sim ou não>, links simbólicos <seguir ou pular>; o que não estiver aqui, pergunte antes>"
```

A Lead monta o `--spec` de cada sessão com `context-engineering`: só o contexto da tarefa (issue, arquivos, regras, comandos e o caminho do harness), não a conversa. Os harnesses ficam em `modelos/agentes/`, na cópia do método instalada pelo plugin, e não são copiados para o projeto ([decisão 040](../../../../decisoes/040-repo-limpo.md)), por isso o `--spec` leva o caminho completo. A Lead não pré-carrega `using-agent-skills` no `--spec`.

## Nomes de worktree, branch e sessão

A pessoa vê cada agente no Orca, na sua worktree, sempre filha da worktree principal. Numa worktree, só a dona da tarefa escreve; quem só revisa lê a worktree do trabalho.

| Sessão | Worktree | Branch | Nome de exibição |
|---|---|---|---|
| Builder no Orca | `builder-12-login` | `builder/12-login` (o Orca tira a branch do `--name`) | `Builder #12 · login` |
| Builder de um bug | sem o Orca, `../<projeto>-tarefas/fix-31-login-expira` (`nova-tarefa.sh fix 31-login-expira`) | `fix/31-login-expira`, o nome que o ciclo de um bug dá | `Builder #31 · login-expira` |
| Designer, Auditoria, guia em sessão própria | o nome do papel (`designer`, `auditoria`, `product`, `architect`) | a do papel | só o papel (`--display-name Designer`) |
| Builder sem o Orca | `../<projeto>-tarefas/feat-12-login` | `feat/12-login`, do `nova-tarefa.sh` | o nome vai na issue e no PR |

A issue é a identidade única da Builder: leva à issue, à branch e ao PR, e o resumo dá o assunto. O mesmo nome vai no título do PR e nos comentários da issue. O núcleo 02 registra que esse arranjo foi testado no Orca 1.4.241.

## Ciclo de uma tarefa

1. A Lead classifica o impacto e registra o aceite e a verificação. No Básico, pode usar o próprio PR como registro. Ao delegar, registra a tarefa na issue com os arquivos permitidos e proibidos.
2. A Lead ou a Builder trabalha em branch própria. Quando há Builder em sessão separada sem o Orca, ela cria a worktree com `nova-tarefa.sh`.
3. Quem constrói usa TDD para mudança de comportamento ou correção de bug e registra as verificações da trilha.
4. Antes do PR, atualiza a branch com a `main`, repete as verificações afetadas e abre o PR com `Closes #N` quando houver issue.
5. A Lead valida conforme a trilha e confere o CI, pelo [núcleo 03](../../../../nucleo/03-skills-e-testes.md). A sessão principal abre como Lead com `/metodo:lead`, do plugin, ou com o [prompt da Lead](../../../../modelos/prompt-lead.md).
6. A Lead aplica os [critérios de integração direta](../../../../nucleo/01-fluxo-de-ponta-a-ponta.md#integração-direta) e confere os gatilhos pendentes. Quando o merge publica automaticamente, a autorização de publicação vem antes. Ela registra a decisão e, depois de integrar, confere a `main` e o CI, preserva a branch remota e segue a regra de remoção da worktree.

## Ciclo de um bug

Um bug é um comportamento que diverge do combinado: critério de aceite, contrato, referência. Ele segue o ciclo da tarefa, com sete passos a mais ([decisão 014](../../../../decisoes/014-fluxo-de-correcao-de-bugs.md)).

1. **Registro.** Quem acha (a pessoa, uma sessão, o monitoramento) abre uma issue de bug com o [formulário de bug](../../../../modelos/issue-bug.yml): o que aconteceu, o que era esperado, os passos para reproduzir, onde e a evidência, sem dado pessoal de usuário.
2. **Triagem pela Lead,** pelo impacto e os portões do núcleo 01:
   - **incidente** (produção fora do ar, dados de usuários, segurança) segue o Profundo e vai para a pessoa na hora, com o impacto e a contenção;
   - **bug comum** usa no mínimo o Padrão para regressões de comportamento; a Lead encaixa na prioridade já aprovada e abre a Builder da issue, e mudança da prioridade combinada vai à pessoa;
   - **antes de entregar,** a Lead completa a issue como numa tarefa (arquivos permitidos e proibidos, plano e passo, ou "sem plano" e o motivo), para a Builder trabalhar sem deduzir permissões e uma passagem por cota encontrar tudo na issue;
   - **o que não é bug** (é pedido novo) vira tarefa, e mudar o que será construído é da pessoa.
3. **Dono.** A Lead abre a Builder com o nome de sempre (`Builder #31 · login-expira`) e a branch `fix/31-login-expira`.
4. **Correção:** reproduzir; achar a causa raiz, não o sintoma; escrever um teste que falha por causa do bug; a correção mínima; a suíte inteira. O teste fica para sempre, e o mesmo bug não volta.
5. **Bug achado no meio de outra tarefa:** dentro do escopo da tarefa, a Builder corrige ali; fora do escopo, abre uma issue nova de bug e segue a tarefa dela, sem crescer.
6. **Validação e merge:** a Lead confere o comportamento combinado e repete os passos que reproduziam o bug. A revisão independente segue a trilha. Sem gatilho, a Lead integra sozinha. Ela espera a pessoa quando a correção está na [lista do aprovo](../../../../nucleo/01-fluxo-de-ponta-a-ponta.md#o-que-pede-o-aprovo-da-pessoa) (segurança, pagamentos, dados, contrato da API, o que não se desfaz, as regras), que espera o `aprovo #N`. A publicação em produção também espera a pessoa.
7. **Aprendizado (Fases 8 e 9):** se a causa foi o processo (uma regra que faltou, uma verificação que não existia), a causa vai para a memória do projeto, com a proposta da verificação que previne a regressão.

**Correção urgente** (incidente em produção): a pessoa decide entre reverter a última publicação, quase sempre o mais rápido e seguro, e corrigir à frente. A correção à frente segue o mesmo ciclo, só com prioridade: o teste que reproduz o bug continua vindo antes da correção, e a publicação continua sendo um portão da pessoa. Depois, a retrospectiva do incidente vai para a memória do projeto.

## Comunicação

- **Issues** são a fila de tarefas e o registro. **Etiquetas** mostram o estado: `tarefa`, `precisa-validação`, `bloqueada` e uma por área.
- A Builder comenta na issue ao terminar uma fase e quando precisa de decisão, e a Lead responde ali.
- **Pontos de controle:** se a tarefa tem fases (por exemplo, auditoria e depois refatoração), a Builder para ao fim de cada fase e espera a aprovação.
- A pessoa conversa só com a Lead.

## Com o Orca

O [Orca](https://github.com/stablyai/orca) coordena vários agentes de código, cada um na sua worktree, e faz por comando a orquestração que antes era manual. A Lead coordena no Orca, e cada agente supervisionado é uma sessão aberta por ela ([decisão 006](../../../../decisoes/006-desenvolvimento-orquestrado-com-o-orca.md)). Esse modo entrou aprovado pela pessoa sem caso real; o primeiro projeto feito com ele confirma ou corrige as regras.

| Sessões abertas à mão | Com o Orca |
|---|---|
| A pessoa abre uma sessão por tarefa e cola o [prompt da Builder](../../../../modelos/prompt-builder.md) | A Lead abre o agente na worktree com `orca orchestration worker-start --agent claude`, com o modelo da tabela e a especificação da tarefa |
| `nova-tarefa.sh` cria a worktree | O Orca cria a worktree (`worker-start --worktree new-child`, ou `orca worktree create`) |
| A Builder comenta na issue e a Lead acompanha pelo `gh` | O agente pergunta com `orca orchestration ask` e espera; a Lead responde com `orca orchestration reply` |
| A pessoa acompanha cada terminal | A Lead espera com `orca orchestration check --wait`, e o painel do Orca avisa quando um agente termina |
| Portão humano: a sessão para e espera no chat | A Lead cria um portão (`orca orchestration gate-create`) e só o resolve (`gate-resolve`) com a resposta da pessoa |
| `remover-tarefa.sh` remove a worktree | A Lead libera o agente (`worker-release`) e o Orca remove a worktree (`orca worktree rm`) |

**Responsabilidades.** A Lead classifica o impacto, delega quando necessário, valida a entrega e integra. Builders terminam com PR e CI verde. Uma tarefa delegada tem issue e worktree próprias. Deploy, ação irreversível e merge com gatilho exigem a autorização da pessoa.

**Todo agente é uma sessão do Claude Code.** O Orca também abre outros agentes, mas eles não leem o `CLAUDE.md` do projeto e ficam fora do método. No Orca, toda sessão abre com `--agent claude --model <modelo> --effort <esforço>`, e cada uma lê o `CLAUDE.md` do projeto no início.

**Ciclo de uma tarefa no Orca:**

1. Para delegar, a Lead abre a issue e cria a tarefa no Orca com a especificação padrão do [prompt da Lead no Orca](../../../../modelos/prompt-lead-orca.md): trilha e motivo, objetivo, requisitos (R-xx), telas em `processo/telas/` quando aplicáveis, aceite, arquivos permitidos e proibidos, verificações e `Closes #N`.
2. O agente constrói, atualiza a branch com a `main`, roda as verificações da trilha, envia a branch, abre o PR e avisa o fim (`worker_done`). Dúvidas ou mudança de alcance vão para a Lead com `ask`.
3. A Lead aplica os critérios de integração direta e verifica os gatilhos. Cria portão para a autorização pendente que se aplica e registra as decisões diretas no resumo por marco.
4. Com a evidência completa e os portões resolvidos, integra o SHA verificado, confere a `main` e o CI e libera o agente.

O limite de sessões no Orca é o mesmo de [Sessões em paralelo](#sessões-em-paralelo). Na Fase 9, as conversas dos agentes ficam pesquisáveis com `orca search`, e a sessão do método pode consultá-las (só leitura, com a autorização da pessoa) para recuperar correções feitas durante o trabalho.

## Sem o Orca

O Orca é opcional ([decisão 049](../../../../decisoes/049-papeis-e-sessoes.md)). Sem ele, a pessoa abre cada sessão com o [prompt da Builder](../../../../modelos/prompt-builder.md), numa worktree criada pelo `nova-tarefa.sh`, e a Lead passa a ela a issue e o modelo da tabela. As sessões falam com a Lead por comentários na issue da tarefa: a dúvida, o pedido de decisão, o aviso de PR pronto e as notas de status, com a mesma etiqueta de estado. Depois de uma dúvida ou de um pedido de decisão, a sessão para e espera a resposta da Lead na issue. A Lead acompanha com `gh issue view <N> --comments` e `gh pr list` e responde na própria issue.

A decisão 049 considerou tornar o Orca obrigatório, o que tiraria o prompt da Builder e o script de worktree. A pessoa preferiu manter os dois caminhos.

## Worktrees e portas

Uma worktree é uma segunda pasta do mesmo repositório, em outra branch, sem clonar de novo. Cada tarefa tem a sua, fora da pasta do projeto, com o seu próprio `node_modules` (ou equivalente) e a sua própria pasta de build. As portas se atribuem por faixa, para os servidores não colidirem:

| Quem | Porta |
|---|---|
| Lead | 3000 |
| Preview | 3001 |
| Tarefas | 3010 a 3099 (90 portas, desde a decisão 039) |

Sem o Orca, dois scripts em [`modelos/`](../../../../modelos) criam e removem as worktrees. Eles rodam da pasta do projeto, pelo caminho da cópia do método, que a skill `metodo:consultar` dá. A linha Comandos da seção Este projeto do `CLAUDE.md` do projeto já traz os dois.

### nova-tarefa.sh

[`modelos/nova-tarefa.sh`](../../../../modelos/nova-tarefa.sh) cria a worktree e a branch de uma tarefa a partir da `main` do GitHub.

```bash
<cópia do método>/modelos/nova-tarefa.sh <feat|fix|chore|docs> <slug> [porta]
<cópia do método>/modelos/nova-tarefa.sh fix menu-mobile 3011
```

| Argumento | Obrigatório | Regra |
|---|---|---|
| `tipo` | sim | `feat`, `fix`, `chore` ou `docs`. Outro valor encerra com erro |
| `slug` | sim | Letras minúsculas, números e hífens (`menu-mobile`). Outro formato encerra com erro |
| `porta` | não | Sem ela, o script procura a primeira porta livre da faixa |

| Variável | Padrão | Para quê |
|---|---|---|
| `WORKTREES_DIR` | `../<nome-do-projeto>-tarefas` | A pasta das tarefas |
| `PORTA_INICIAL` | `3010` | A primeira porta da faixa de 90 portas |
| `INSTALL_CMD` | `npm ci --silent` | O comando de instalação das dependências |
| `SKIP_INSTALL` | vazio | `1` pula a instalação |
| `DEV_CMD` | `npm run dev -- --port {porta}` | O comando do servidor, com `{porta}` no lugar da porta |

O script faz, em ordem:

1. valida o tipo e o slug;
2. acha a raiz do repositório e calcula a branch (`<tipo>/<slug>`) e a pasta (`<WORKTREES_DIR>/<tipo>-<slug>`);
3. encerra se a pasta já existe;
4. busca a `main` do GitHub (`git fetch origin main`) e encerra se a branch já existe, local ou no GitHub;
5. sem a porta, testa as 90 portas da faixa, a partir de `PORTA_INICIAL`, abrindo uma conexão em `127.0.0.1`, e fica com a primeira em que nada responde; sem porta livre, encerra;
6. cria a pasta das tarefas e a worktree com a branch nova, a partir de `origin/main` (`git worktree add -b`);
7. roda o comando de instalação dentro da worktree, a menos que `SKIP_INSTALL=1`;
8. imprime a pasta, a branch e a porta, e os próximos passos: entrar na pasta, o comando do servidor com a porta já trocada, ler o documento de desenvolvimento do projeto e, ao terminar, rodar os testes macro, `git push -u origin <branch>` e abrir o PR, porque quem integra é a sessão Lead.

O script não sobe o servidor: só mostra o comando.

### remover-tarefa.sh

[`modelos/remover-tarefa.sh`](../../../../modelos/remover-tarefa.sh) remove a worktree de uma tarefa e mantém a branch, a menos que se peça para apagá-la.

```bash
<cópia do método>/modelos/remover-tarefa.sh <feat|fix|chore|docs> <slug> [--apagar-branch]
```

| Argumento | Regra |
|---|---|
| `tipo` | `feat`, `fix`, `chore` ou `docs` |
| `slug` | Obrigatório; o mesmo usado no `nova-tarefa.sh` |
| `--apagar-branch` | Depois de remover a worktree, apaga só a branch local com `git branch -d`, que só funciona se ela já foi integrada. A branch remota nunca é apagada |

A variável `WORKTREES_DIR` é a mesma do `nova-tarefa.sh`. O script encerra com erro se a pasta da tarefa não existe ou se há mudanças não salvas nela (`git status --porcelain` com saída): é preciso fazer commit ou descartar antes. Passando as duas conferências, roda `git worktree remove`. Sem `--apagar-branch`, avisa que a branch foi mantida e que a do GitHub nunca é apagada, para manter o histórico ([decisão 003](../../../../decisoes/003-branches-integradas-ficam-no-github.md)).

## Propriedade de arquivos e conflitos

- Duas tarefas abertas não tocam o mesmo arquivo. Cada issue lista o que pode e o que não pode ser tocado. Se as listas se cruzam, as tarefas rodam em sequência.
- O projeto mantém uma lista dos pontos quentes, os arquivos que mudam o tempo todo: layout principal, arquivos de configuração e de textos, testes-guarda.
- Antes do PR, a Builder traz a `main` para a branch e roda tudo de novo. Branch velha é a causa número um de conflito.

**Arquivos comuns têm dono.** A Lead escreve, com os guias do Product e do Architect, o `SPEC.md`, o contrato da API, o `processo/seguranca.md`, o `tasks/` e o `CONSTRAINTS.md`, que a pessoa aprova. Uma Builder de CI e publicação põe as metas no CI. A Lead fica também com as dependências da raiz e a memória do projeto. As outras sessões mandam as notas da memória e das referências à Lead (`orca orchestration send --type status`, ou um comentário na issue sem o Orca), e ela grava. Quando back e front correm em paralelo, cada lado tem a sua pasta, como `back/` e `front/`, decididas na Fase 2. Os arquivos comuns (CI, dependências da raiz, contrato, memória do projeto) têm um dono só, nunca duas tarefas ao mesmo tempo.

## Comando que apaga trabalho não roda

A guarda do projeto, [`guardar-integracao.mjs`](../../../../modelos/hooks/guardar-integracao.mjs), recusa em qualquer sessão, inclusive nas personas, os comandos que apagam trabalho ainda não commitado ([decisão 049](../../../../decisoes/049-papeis-e-sessoes.md)). As personas do Addy rodam na worktree da Lead com todas as ferramentas e não leem o harness, por isso a regra está na guarda e não na disciplina de cada sessão.

| Recusa | Continua passando |
|---|---|
| `git reset --hard` | `git reset` sem `--hard` |
| `git clean -f` (ou `--force`) | `git clean -n` |
| `git checkout --` (ou `git checkout .`) | `git checkout` de branch |
| `git restore` sem `--staged`, ou com `--worktree` | `git restore --staged` |

A mensagem da guarda manda perguntar à Lead. Quando o comando é mesmo preciso, a pessoa o roda com `!`. Os testes do verificador cobrem 13 comandos que a guarda bloqueia e 8 que ela deixa passar.

## Claude Code e passagens

**Revisão independente.** No Padrão e no Profundo, o PR recebe a revisão de uma persona do Agent Skills (`code-reviewer`, `test-engineer` e as outras, conforme o risco) ou de outra sessão com contexto limpo. Ela nunca vem da sessão que construiu. No Básico, a revisão focada da Lead basta.

**Passagem quando a cota acaba no meio da tarefa.** A Builder faz commit, envia a branch e comenta na issue onde parou e qual é o próximo passo. Quando a cota volta, a Lead abre outra sessão na mesma branch, e ela continua a partir do comentário e do campo "Plano e passo" da issue. O estado vive no Git e na issue, nunca só na conversa. A Lead exige o limite de sessão reiniciável de `context-engineering`: escopo, estado, arquivos, verificações e pendências gravados na issue antes de a sessão sair. A sessão que continua lê antes a issue, o plano e o `git status` real e não presume aprovação que não esteja registrada.

**Contrato primeiro, quando back e front correm em paralelo.** Antes da primeira tarefa de construção, uma tarefa fecha o contrato da API num arquivo. O arquivo é `processo/contrato-api.md`, ou o formato que a stack pedir, como OpenAPI. A pessoa o aprova num portão. Depois, o contrato só muda por uma tarefa própria. A mudança que quebra quem usa passa por um portão da pessoa; a aditiva (um campo novo opcional), pela Lead.

**Medição.** A memória do projeto anota, por tarefa, o modelo de cada sessão, quantas sessões em paralelo havia, as colisões que escaparam da conferência, as passagens, se houve retrabalho e por quê, e o consumo.

## Sessões e harnesses

Cada papel tem um harness, e o harness é a fonte de regras do papel: os prompts só apontam para ele ([decisão 029](../../../../decisoes/029-alinhamento-dos-agentes.md)). Cada harness segue a anatomia das personas do Agent Skills ([decisão 025](../../../../decisoes/025-agentes-como-personas.md), [decisão 020](../../../../decisoes/020-harnesses-agent-skills.md)). As partes são o frontmatter com `name` e `description`, um parágrafo de identidade, a abordagem em passos com perguntas verificáveis e um modelo de resposta em markdown. Fecham o harness as regras numeradas e o bloco de composição (chame diretamente quando, chame por, não chame de outra sessão). A [anatomia completa](papeis.md#a-anatomia-de-um-harness) está em Os papéis.

**Composição.** A Lead aciona as revisões especializadas e reúne os pareceres. Um parecerista recomenda outra revisão à Lead, sem chamá-la. O escopo e os portões do projeto governam o uso de skills e personas.

**Precedência.** Quando duas instruções divergem, vale a ordem do `CLAUDE.md` do projeto: a pessoa, o `CLAUDE.md`, o núcleo do método, o harness do papel e a skill do Agent Skills. O mesmo arquivo diz o que fazer quando uma skill do Addy contradiz o método.

## Os prompts

Os prompts só dizem qual harness ler: a regra mora num lugar só, o harness do papel. Todos mandam responder em português.

| Prompt | Quem usa | Onde abre | O que diz |
|---|---|---|---|
| [`prompt-lead.md`](../../../../modelos/prompt-lead.md) | A pessoa, sem o plugin. Com o plugin, `/metodo:lead` faz o mesmo | Sessão do Claude Code na pasta principal do projeto, renomeada depois (`/rename Lead`) | Você é a Lead; leia `<cópia do método>/modelos/agentes/lead.md` e siga esse harness; aplique os guias `product.md` e `architect.md` na própria sessão |
| [`prompt-lead-orca.md`](../../../../modelos/prompt-lead-orca.md) | A pessoa, no Orca | Agente do Claude Code na pasta principal, com `Nested worker depth = 1` | O mesmo do prompt da Lead, mais: o harness é a fonte de regras também para abrir as sessões (`worker-start`), os portões (`gate-create`) e a integração |
| [`prompt-builder.md`](../../../../modelos/prompt-builder.md) | A pessoa, sem o Orca | Sessão do Claude Code dentro da pasta da worktree criada por `nova-tarefa.sh <tipo> <slug>`, com `N` trocado pelo número da issue | Você é a Builder da issue #N (leia com `gh issue view N`); leia `<cópia do método>/modelos/agentes/builder.md` e siga esse harness; dúvidas vão para a Lead, comentadas na issue |
| [`prompt-sessao-do-metodo.md`](../../../../modelos/prompt-sessao-do-metodo.md) | A pessoa, para manter o próprio método | Sessão na pasta do repositório do método (`cd <pasta-do-metodo> && claude`), renomeada `/rename metodo` | O papel da sessão que mantém o método, três passos iniciais e as regras de trabalho |
| [`prompt-auditoria-de-referencia.md`](../../../../modelos/prompt-auditoria-de-referencia.md) | Uma sessão, quando o projeto precisa seguir uma referência | A sessão da tarefa | Uma auditoria só de leitura da referência, em sete passos, como Fase A da tarefa |

O comando `/metodo:lead` é a skill [`skills/lead`](../../../../skills/lead/SKILL.md) do plugin. Ela manda ler o harness da Lead pelo caminho `${CLAUDE_PLUGIN_ROOT}/modelos/agentes/lead.md`, aplicar os guias do Product e do Architect e passar o caminho completo do harness ao abrir outra sessão. Se `processo/aprovacoes.json` não existe, a skill diz à pessoa que o projeto ainda não foi preparado e sugere `/metodo:novo-projeto`. A cópia do método é só leitura.

### A sessão do método

O prompt da sessão do método define uma sessão que não escreve código de produto: escreve, organiza e verifica o método. Antes de qualquer coisa, ela:

1. lê o `CLAUDE.md` da raiz e o `README.md`, cujas regras valem para a sessão;
2. roda `node scripts/verificar.mjs` e `claude plugin validate .` e diz o resultado;
3. confere `git status` e `git config user.email` (preferindo o endereço `noreply` do GitHub, sem escrever o e-mail em nenhum arquivo) e diz o que encontrou.

O papel dela é manter o núcleo, os modelos e as decisões e registrar o motivo e a verificação de cada mudança. Na Fase 9, ela consulta o projeto em modo leitura e propõe ajustes verificáveis quando há aprendizado reutilizável. As regras de trabalho do prompt:

- responder em português e rodar a verificação antes de concluir;
- uma branch por mudança, nunca commit direto na `main`, PR com o CI verde, integração só com o "pode integrar" da pessoa, sem apagar a branch, nunca `push --force`;
- pedir confirmação antes de criar repositório, dar push, abrir ou integrar PR ou apagar algo;
- não tocar em nenhum projeto de produto nem na memória dele;
- nada de dado pessoal nos arquivos.

A sessão começa confirmando os itens 1 a 3 e espera a próxima instrução.

### A auditoria de referência

O prompt de auditoria de referência entra quando o projeto precisa seguir um site, um app ou um comportamento. A auditoria é a Fase A de uma tarefa, e a construção só começa depois que a pessoa aprova os critérios que ela propõe. O método e os cuidados estão no [núcleo 04](../../../../nucleo/04-referencias-e-engenharia-reversa.md). A sessão não altera código do projeto e segue sete passos:

1. Acha cada seção pelo título exato que consta na issue. Se o título não bate com o que encontrou, para e pergunta, mostrando o que achou, sem implementar nada.
2. Para cada seção que o projeto tem, registra estrutura, quantidade de itens, ordem, espaçamentos, tamanhos de fonte e comportamento, medidos no navegador (estilos calculados e amostras no tempo), não de memória.
3. Faz o inventário das animações: o que anima, como dispara (entrada na tela, rolagem, hover, toque), duração, atraso entre itens e curva, e o que é desligado em dispositivos de toque.
4. Repete em tela de celular (390 por 844, com toque), porque a estrutura e as animações mudam.
5. Compara com o projeto na mesma largura e lista as diferenças priorizadas (alta, média, baixa), cada uma com a evidência.
6. Propõe os critérios de aceite da fase seguinte, mensuráveis, em checklist.
7. Não copia código, imagens, fontes, logos nem textos da referência: estuda, mede e descreve.

A entrega é um documento com uma tabela por seção, o inventário de animações, as diferenças e os critérios propostos, enviado na branch e comentado na issue. Depois disso, a sessão para. Para um site público, as ferramentas são `curl` e um navegador automatizado; para um artefato fechado, valem os limites de autorização e de análise do núcleo 04.

## A memória do projeto

A memória do projeto é o que a próxima sessão precisa saber para não recomeçar do zero. Fica em `processo/memoria-do-projeto.md`, pelo modelo [`memoria-do-projeto.md`](../../../../modelos/memoria-do-projeto.md). A regra é guardar o que não dá para descobrir lendo o código ou o histórico (decisões, preferências, pendências e aprendizados) e nunca dados sensíveis. Quem grava é a Lead: as outras sessões mandam as notas a ela.

| Tipo | Exemplos |
|---|---|
| Quem é a pessoa e como trabalha | Idioma das respostas, preferências de comunicação e como confirmar a interpretação do pedido |
| Fluxo combinado | Uma branch por mudança; enviar a branch antes de integrar; só a Lead integra; proteção da `main` ativa |
| Decisões do projeto | Público-alvo, estrutura aprovada, paleta, o que não pode mudar, o que ficou de fora e por quê |
| Estado | O que está integrado, o que está em andamento, o endereço do repositório, os comandos de teste |
| Pendências | Lista curta e viva, com a decisão que cada uma espera |
| Aprendizados | O que mudou no aceite ou na verificação do projeto depois de uma regressão |
| Tarefas e retrabalho | Por tarefa: a issue, a sessão (Builder #N, Designer), as passagens por cota, se houve retrabalho e por quê, e o consumo. É a medida do trabalho na Fase 9 |
| Referências | Onde estão a spec, o plano, o painel de tarefas e a referência estudada |

**O que não entra:** e-mail, telefone, tokens, chaves e senhas. Também ficam de fora o que já está no código ou no histórico do Git (estrutura de arquivos, quem mudou o quê) e os detalhes que só valem para a conversa de hoje.

O gabarito do modelo:

```markdown
---
name: nome-curto-do-projeto
description: uma linha que diga para que serve esta memória
type: project
---

Estado (AAAA-MM-DD): o que está integrado e onde (repositório, branch principal, comandos de teste).

Decisões da pessoa: ...

Pendências (em aberto):
- ...

Tarefas (issue · trilha · sessão · passagens · retrabalho · consumo):
- #N · Padrão · Builder (API e dados) · nenhuma · sem retrabalho · consumo da sessão

**Why:** por que esta memória existe.
**How to apply:** como usar nas próximas sessões.
```

O índice (`MEMORY.md`) tem uma linha por memória, com um gancho que diz quando ela é relevante. Memórias que ficaram erradas se atualizam ou se apagam.

Além do modelo, as regras de sessão põem na memória:

| O que | Quem pede |
|---|---|
| As notas de evidências, decisões e consumo que as sessões mandam | Regra 10 da Lead |
| O modelo, o esforço, o consumo e o retrabalho de cada modelo | Decisão 037 |
| Quantas sessões correram juntas e as colisões que escaparam da conferência | Decisão 039 |
| A causa de processo de um bug e a verificação proposta | Ciclo de um bug, passo 7 |
| A retrospectiva do incidente | Correção urgente |
| O postmortem sem culpa | Passo 7 da Lead |
| A atualização ao fechar fase ou marco | Passo 7 da Lead |

## Modos de falha

| Falha | Causa | Como evitar |
|---|---|---|
| Duas tarefas mexeram no mesmo arquivo | Listas de arquivos não conferidas | A Lead confere as listas ao abrir cada issue; tarefas que se cruzam vão em sequência |
| A cota acabou com várias sessões abertas | A Lead seguiu abrindo sessões | No primeiro aviso de limite, a Lead para de abrir sessões; as abertas passam a tarefa como na passagem por cota |
| Branch desatualizada gerou conflito | A Builder não trouxe a `main` | A Builder traz a `main` antes do PR (passo 6 do harness dela) e repete as verificações afetadas |
| A Builder perguntou à pessoa | Prompt sem a regra | O [prompt da Builder](../../../../modelos/prompt-builder.md) manda subir a dúvida para a Lead |
| "CI verde" aceito como prova | Validação superficial | O checklist da Lead exige abrir o navegador e comparar com os critérios |
| A Lead virou gargalo | Valida demais, relê tudo | Foco no que mudou; critérios de aceite objetivos desde a issue |
| A construção começou sem o alvo aprovado | Faltou o ponto de controle | A Lead só abre a Builder de uma issue que está no plano aprovado |
| Sessão apagada com trabalho dentro | Limpeza sem listar antes | Listar, mostrar o que será apagado e só então confirmar. O `remover-tarefa.sh` recusa a pasta com mudanças não salvas, e a guarda recusa os comandos que apagam trabalho |

## O que observar no primeiro projeto

O núcleo 02 deixa perguntas para o primeiro projeto responder, e a Fase 9 ajusta as regras com as respostas.

| Tema | Perguntas |
|---|---|
| Orca | Algum agente perguntou direto à pessoa em vez de usar `ask`? Os portões seguraram de fato o merge e o deploy? Quantos agentes deu para acompanhar? Os scripts de worktree ainda fazem falta? |
| Passagens | Quantas passagens houve, e alguma perdeu trabalho? A revisão independente achou o que a Builder não achou? Quantas sessões em paralelo a cota aguentou? |
| Harnesses | Quantas sessões a cota aguentou? A Lead virou gargalo aplicando os guias do Product e do Architect na própria sessão? Builders em paralelo cruzaram arquivos? O `security-auditor` e a auditoria da Cloudflare acharam o que a Lead não acharia? O MCP do FigCraft ficou estável? Cada agente leu e seguiu o harness? Qual foi o consumo por tarefa? |
