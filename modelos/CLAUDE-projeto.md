# Instruções para as sessões deste projeto

Este arquivo é lido automaticamente por qualquer sessão do Claude Code aberta nesta pasta. Ele foi gerado pelo método de desenvolvimento; ajuste-o à medida que o projeto decidir.

Versão do método: {{VERSAO}}

@processo/memoria-do-projeto.md

O conhecimento do projeto (memória, requisitos, telas, decisões, segurança, contrato da API e a política) fica em `processo/`: a raiz é do código. O que é do método (harnesses, referências, hooks e scripts) vem da cópia instalada pelo plugin e não fica no repositório; a skill `metodo:consultar` dá o caminho, que este arquivo chama de `<cópia do método>`. As exceções são os artefatos que os comandos do Agent Skills procuram em caminho fixo: `SPEC.md`, `SPEC-<mudança>.md`, `CONSTRAINTS.md` e `tasks/`. A documentação do produto usa a própria pasta (`docs/`), que não é do método.

## Este projeto

O que vale só aqui. A Lead preenche e mantém esta seção; as regras do método ficam no núcleo e nos harnesses, sem cópia neste arquivo.

- **Publicação:** (o merge na `main` põe no ar, ou a produção sai por release; o mesmo `merge_publica` de `processo/aprovacoes.json`)
- **Jira:** (a chave do projeto Scrum que espelha o plano, como `ABC`, ou "não usa"; a Lead mantém a sprint e os tickets pelo MCP da Atlassian)
- **Stack:** (linguagem e versão, framework, banco e hospedagem, escolhidos na Fase 2 e registrados num ADR)
- **Telas:** (caminho do arquivo `.figcraft` do FigCraft; o registro em `processo/telas/` é a fonte; "sem interface" se não houver)
- **Comandos:**
  - Testes: (preencha)
  - Tipos / lint: (preencha)
  - Build: (preencha)
  - Servidor local: (preencha)
  - Worktree sem o Orca: `<cópia do método>/modelos/nova-tarefa.sh <tipo> <slug>` e `<cópia do método>/modelos/remover-tarefa.sh <tipo> <slug>`
- **Ajustes de aprovação** combinados com a pessoa, além da lista do núcleo 01 ("isso a Lead pode decidir daqui para frente", ou o contrário):
  - (nenhum ajuste ainda)
- **Antes do primeiro push para um repositório público:** rode a higiene de dados do método. Nada de e-mail pessoal, telefone, token ou outro dado pessoal em documentos, testes e commits.

## Como as sessões trabalham aqui

- **Responda em português.** Nomes de comandos e código ficam como são. Pronomes não declarados: use o neutro.
- **Uma mudança, uma branch e um PR com o CI verde.** Nunca faça commit direto na `main`.
- **Consulte o método pelo plugin `metodo`.** A skill `metodo:consultar` dá o caminho da cópia do método instalada pelo plugin: o núcleo em `nucleo/` e os exemplos em `modelos/`. A Lead abre com `/metodo:lead`.
- **Siga a trilha de impacto da tarefa.** A Lead classifica pelo núcleo 01. Defina o alvo, escreva o teste antes do código quando mudar comportamento ou corrigir bug e registre a evidência prevista.
- **Use o Agent Skills.** Aplique as skills do ciclo do núcleo 01 nos caminhos e portões deste projeto. Os comandos levam o prefixo `/agent-skills:` (por exemplo, `/agent-skills:build`). Use as personas quando a Lead pedir parecer especializado. Carregue cada skill pela ferramenta Skill, com o nome completo (`agent-skills:<nome>`), antes do passo que a usa, nunca de memória: o hook registra a carga, o PR mostra o registro com `node <cópia do método>/modelos/skills-carregadas.mjs --pr N`, e o merge não passa sem ela.
- **Metas e artefatos do Agent Skills.** A spec fica em `SPEC.md` (ou `SPEC-<mudança>.md`), o plano em `tasks/plan.md`, e cada tarefa é uma issue do GitHub: as issues são a lista de tarefas. Se houver `CONSTRAINTS.md`, leia-o antes de escrever código; não o enfraqueça para uma mudança passar.
- **Comece lendo a memória** (`processo/memoria-do-projeto.md`) e atualize-a ao fim de cada fase, numa branch, junto com o trabalho da fase.
- **Só o Claude Code.** Todas as sessões rodam no Claude Code. A Lead usa o `claude-opus-5-6`; as outras sessões e os subagentes usam o modelo da tabela do harness da Lead, pela trilha da tarefa. No Orca, use `--agent claude --model <modelo>`. No Padrão e no Profundo, a revisão independente vem de uma persona do Agent Skills ou de outra sessão. Em passagem por cota, registre commit, branch e ponto de retomada na issue.
- **Orquestração com o Orca**: se este projeto roda no Orca, a Lead coordena e abre as sessões; os agentes nunca integram e perguntam à Lead com `orca orchestration ask`, nunca à pessoa; o que aciona um gatilho de aprovação (deploy, o irreversível, o merge com gatilho) passa por um portão que só a pessoa resolve; o resto a Lead decide e registra (núcleo 01 e os ajustes da seção Este projeto). Quando back e front são construídos em tarefas paralelas, o contrato da API é fechado e aprovado antes de qualquer tarefa de construção.
- **Cada sessão tem um harness**, na cópia do método, em `modelos/agentes/`: a Lead (`lead.md`), o Designer (`designer.md`) e a Builder (`builder.md`). A referência de cada papel fica em `modelos/referencias/`. O Product e o Architect são guias que a Lead aplica. Leia o seu antes de começar e atue dentro dele. A Lead abre todas as sessões, e nenhuma sessão abre outra (um nível de orquestração).
- **Método mais novo:** depois de atualizar o plugin, `/metodo:atualizar-projeto` compara a versão deste projeto com a do método e propõe a atualização numa branch.
- **Requisitos e telas.** Cite os R-xx de `processo/requisitos.md` quando aplicáveis. Implemente as telas aprovadas e registradas em `processo/telas/`, que é a fonte do desenho. A Lead aprova ajustes básicos dentro da identidade e do fluxo aprovados. Se o desenho mudar, atualize o desenho e o registro em `processo/telas/` antes do código. Requisito ou tela nova passa pela pessoa.
- **README e documentação do produto** (o README, a documentação técnica e, quando faz sentido, a de quem usa) nascem com a skill `metodo:project-showcase`, numa issue do plano, e evoluem com o código: o `docs/showcase.json` liga cada seção aos arquivos que ela explica, e os hooks do plugin `metodo` recusam o push quando uma seção fica para trás. Atualize a seção no mesmo PR, com a skill no modo `sync`.
- **Bugs** seguem o "Ciclo de um bug" do método: issue com o formulário de bug, triagem da Lead, teste que falha por causa do bug antes da correção. Bug achado **fora do escopo** da tarefa vira issue nova; não cresça a tarefa.
- **Política de integração.** Os hooks do plugin `metodo` e o check "Política de integração" fazem valer a regra de `processo/aprovacoes.json`: o merge só passa como `gh pr merge N --merge --match-head-commit <SHA>`, com a trilha coerente, com a linha "Sua aprovação:" e a etiqueta (`precisa-da-sua-aprovacao` ou `lead-integra`) que conferem e, quando o PR está na lista do aprovo, com a aprovação que a pessoa escreve como `aprovo #N`. Quando a pessoa escreve `aprovo o plano` (ou `aprovo a issue #N`), o PR que fecha uma issue aprovada e fica nos arquivos dela não espera o `aprovo #N`. Nenhuma sessão escreve essas frases nem mexe no registro de aprovações.
- **Integração direta.** Use os critérios e os gatilhos do núcleo 01, com os ajustes da seção Este projeto. A Lead integra e registra quando aceite, CI, revisão e autorizações estão completos. Se houver gatilho pendente para merge ou deploy, obtenha a autorização antes. Nunca use `push --force`.

## Quando duas instruções divergem

Vale, nesta ordem: a pessoa; este `CLAUDE.md`; o núcleo do método; o harness do seu papel; a skill do Agent Skills. O harness manda, e a skill diz como fazer dentro do que o harness permite. Se a divergência não estiver resolvida aqui, pare e pergunte à Lead.

## Quando uma skill do Addy diz outra coisa

| A skill diz | Neste projeto vale |
|---|---|
| `git-workflow-and-versioning`: apagar a branch depois do merge | A branch integrada fica no GitHub. Nunca use `--delete-branch`; o hook bloqueia. |
| `planning-and-task-breakdown` e `/agent-skills:build`: escrever a lista em `tasks/todo.md` e marcar a tarefa feita nela | As issues do GitHub são a lista de tarefas, em vez do `tasks/todo.md`, como a própria skill manda quando o projeto usa um rastreador. O PR fecha a tarefa com `Closes #N`. |
| `documentation-and-adrs`: o ADR em `docs/decisions/` quando o projeto não declara outro lugar | Os ADRs deste projeto ficam em `processo/decisoes/NNN-slug.md`, no modelo da skill (status, data, contexto, decisão, alternativas consideradas e consequências). |
| `definition-of-done`: aprovação humana antes do merge | A aprovação do plano ou da issue cobre as tarefas dele. Um PR fora da lista do aprovo a Lead integra sozinha, em qualquer trilha (núcleo 01, "O resto a Lead integra sozinha"). Na lista vale o `aprovo #N`: segurança, pagamentos, dados, contrato da API, publicação em produção, o que não se desfaz e as regras. |
| `/agent-skills:build auto`: rodar o plano inteiro numa sessão | Não se usa. Cada Builder roda `/agent-skills:build` para uma issue, numa sessão, com uma branch e um PR. A Lead abre a sessão da próxima issue. |
| `constraint-driven-development`: acrescentar a linha do `CONSTRAINTS.md` no `AGENTS.md` e no `CLAUDE.md` | Só neste `CLAUDE.md`. Não crie `AGENTS.md`: o projeto usa só o Claude Code. |
| `doubt-driven-development` e `code-review-and-quality`: pedir a segunda opinião de outro modelo | Pule a escalada para outro modelo e registre que pulou. A revisão independente vem das personas e de subagentes com contexto limpo. |
| `spec-driven-development` e `planning-and-task-breakdown`: confirmar com a pessoa | Quem fala com a pessoa é a Lead. As outras sessões perguntam à Lead. |
| Qualquer skill: abrir outra sessão para delegar | Só a Lead abre sessões. Um subagente para revisão adversária, pesquisa ou o teste que reproduz um bug pode, porque não é uma sessão. |
| Qualquer skill: um passo que o harness do seu papel não permite | Vale o harness. A skill diz como fazer dentro do que o harness permite. |
| Qualquer skill: aprovação da pessoa para uma ação | Vale o que diz "O que vale como aprovação" no núcleo 01: para um PR, a frase `aprovo #N` que a pessoa escreve na sessão da Lead. |

