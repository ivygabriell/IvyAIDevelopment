# O fluxo da ideia à entrega

As fases 0 a 9 levam um pedido da ideia ao fechamento da entrega. Esta página descreve cada fase, cada portão e cada passo do roteiro da tarefa como estão em [`nucleo/01-fluxo-de-ponta-a-ponta.md`](../../../../nucleo/01-fluxo-de-ponta-a-ponta.md), com o detalhe que os harnesses da [Lead](../../../../modelos/agentes/lead.md) e da [Builder](../../../../modelos/agentes/builder.md) acrescentam. Duas regras atravessam o fluxo inteiro: antes de construir, o alvo está definido e aprovado por quem decide; antes de concluir, a evidência está à vista.

![Oito passos, do pedido ao produto no ar: você pede, a Lead entende, o desenho sai no FigCraft, a Lead monta o plano, a Builder constrói, as personas revisam, a Lead integra e o produto é publicado. Os selos amarelos marcam onde a pessoa aprova.](../../../fluxo.svg)

## Os três blocos de uma entrega

| Bloco | Fases | Frequência |
|---|---|---|
| Planejar | 0 a 3: intenção, referências, desenho e spec, plano | Uma vez por plano |
| Executar | 4 a 6: cada tarefa percorre o [roteiro da tarefa](#o-roteiro-da-tarefa) na profundidade da sua trilha | Uma vez por tarefa |
| Fechar | 7 a 9: publicar, manter e a retrospectiva | Ao fim da entrega ou do marco |

A numeração de 0 a 9 continua mesmo com as Fases 4 a 6 reunidas numa seção só. A pessoa preferiu manter os números para não mudar as referências do método, como "portão da Fase 7" ([decisão 043](../../../../decisoes/043-fases-enxutas.md)).

## O ciclo do Agent Skills em cada fase

O método usa duas fontes de skills ([decisão 023](../../../../decisoes/023-addy-e-cloudflare-como-fontes.md)). O [Agent Skills](https://github.com/addyosmani/agent-skills) orienta todas as fases, e a [`security-audit` da Cloudflare](https://github.com/cloudflare/security-audit-skill) faz a auditoria completa de segurança. O núcleo não reescreve as skills: ele diz quando cada uma entra, quem decide e onde fica a evidência. A lista completa, com quem usa cada skill, está em [Skills e testes](skills-e-testes.md).

| Fase | Prática do Agent Skills | Entrega |
|---|---|---|
| 0 e 1 · Entender e investigar | `interview-me`, `idea-refine`, `context-engineering` e `source-driven-development`, conforme a lacuna | Intenção, estado atual e referências verificadas |
| 2 · Definir | `spec-driven-development`, `constraint-driven-development` e, com fronteira sensível, `security-and-hardening` | `SPEC.md`, `CONSTRAINTS.md` e riscos, conforme a trilha |
| 3 · Planejar | `planning-and-task-breakdown` | `tasks/plan.md` e uma issue por tarefa |
| 4 a 6 · Executar cada tarefa | `incremental-implementation` e `test-driven-development`; `code-review-and-quality` e `code-simplification`; `git-workflow-and-versioning`; `doubt-driven-development` no Profundo; navegador, segurança ou desempenho conforme o risco | Cada tarefa pronta pela linha "Pronto quando" do roteiro, com o PR integrado |
| 7 · Publicar | `shipping-and-launch`, `observability-and-instrumentation` e a `security-audit` antes da primeira publicação | Decisão de prontidão, autorização e verificação após o deploy |
| 8 e 9 · Manter e fechar | `debugging-and-error-recovery`, `deprecation-and-migration` e `documentation-and-adrs`; a `metodo:project-showcase` para o README e a documentação do produto | Regressões cobertas, memória atualizada, decisões relevantes e documentação em dia |

### Os artefatos nos caminhos do Addy

Os comandos do Agent Skills encontram tudo sem adaptação porque os artefatos ficam onde as skills esperam:

| Artefato | Caminho |
|---|---|
| Spec | `SPEC.md`, na raiz |
| Mudança numa spec existente | `SPEC-<mudança>.md` |
| Plano | `tasks/plan.md`, com a linha `Source spec:` |
| Tarefas | Uma issue por tarefa, citada pelo plano. Com um rastreador, a `planning-and-task-breakdown` cria as issues no lugar do arquivo de tarefas |
| Metas de qualidade | `CONSTRAINTS.md` |
| O resto do processo | `processo/` (requisitos, telas, segurança, memória, aprovações) |

### Projeto novo e projeto existente

No projeto novo, a ordem é definir os requisitos, aprovar o desenho e a spec, planejar e entregar um incremento de cada vez. No projeto existente, o trabalho começa por `context-engineering` e pelos testes do trecho afetado. Se falta rede de segurança, um teste de caracterização fixa o comportamento atual antes de qualquer refatoração. Para bug, o teste falha antes da correção.

### Comandos, personas e roteamento

Os comandos levam o prefixo do plugin: `/agent-skills:spec`, `/agent-skills:plan`, `/agent-skills:build`, `/agent-skills:review` e `/agent-skills:ship`. O prefixo evita a colisão com os comandos `review` e `ship` do próprio Claude Code. Cada Builder usa `/agent-skills:build` para uma issue, numa sessão, com um PR. O método não usa o `/agent-skills:build auto`, que junta o plano inteiro numa branch: a automação vem do ciclo da Lead, que abre a sessão da próxima issue ([decisão 031](../../../../decisoes/031-builder-por-issue-e-issues-como-lista.md)). O `/agent-skills:ship` devolve um parecer de prontidão, e quem autoriza a publicação é a pessoa ou o plano aprovado.

A Lead pede pareceres a `code-reviewer`, `test-engineer`, `security-auditor`, `accessibility-auditor` e `web-performance-auditor`. Cada persona trabalha com contexto limpo, e é isso que torna a revisão independente.

O Claude Code escolhe as skills pela descrição. Nenhuma sessão pré-carrega `using-agent-skills` no `CLAUDE.md` nem num prompt.

## A classificação do pedido

Antes de construir, a Lead classifica a natureza do pedido:

| Natureza | Como termina |
|---|---|
| Spike | Com uma resposta |
| Mudança delimitada | Altera algo existente dentro de um limite conhecido |
| Mudança arquitetural | Reorganiza partes do sistema, introduz um subsistema ou começa um produto |

Depois ela avalia as consequências da mudança para escolher a trilha.

## O impacto e as três trilhas

A Lead registra a classificação na issue ou no PR, numa linha com quatro campos: **trilha, razão, verificação e portão aplicável**. Para chegar a ela, considera o que pode mudar ou quebrar, quais usuários e sistemas podem sentir o efeito e como recuperar código, estado e dados. Quando várias tarefas compõem a mesma entrega, analisa o conjunto.

O tamanho do diff não muda a trilha. Ele só reduz o leque de revisão no Padrão (o corte de 2 arquivos e 50 linhas, no passo 5). A trilha diz quanto verificar, e os [portões](#os-portões-de-aprovação) dizem quem aprova. As duas decisões usam a mesma lista de [áreas sensíveis](#as-áreas-sensíveis) ([decisão 026](../../../../decisoes/026-matriz-de-verificacao-e-aprovacao.md)).

![As três trilhas lado a lado. Básico: ajuste local que volta com git revert, como trocar a cor de um botão, verificado com antes e depois e CI verde, pela Lead sozinha. Padrão: comportamento novo ou corrigido sem área sensível, como criar um filtro de busca, com teste primeiro e uma ou duas revisões, pela Lead e uma Builder. Profundo: toca área sensível ou é difícil de desfazer, como login, pagamento ou migração, com revisão completa e plano de volta.](../../../trilhas.svg)

| Trilha | Quando usar |
|---|---|
| **Básico** | Ajuste localizado, reversível com `git revert` e dentro do que já foi aprovado. Sem mudança de comportamento combinado e sem tocar área sensível: visual, texto, documentação, configuração local sem efeito |
| **Padrão** | Comportamento novo ou corrigido, mudança compartilhada ou contrato aditivo, com alcance conhecido, volta por `git revert` e nenhuma área sensível |
| **Profundo** | Toca uma área sensível, não se desfaz com `git revert`, atinge usuários reais ou a disponibilidade, é incidente ou vulnerabilidade plausível. Projeto novo e mudança arquitetural relevante também seguem esta trilha |

### As áreas sensíveis

Uma lista só serve para classificar e para dimensionar a verificação. Tocar qualquer item leva a tarefa ao Profundo. Quem aprova é outra decisão: só [o que pede o aprovo da pessoa](#o-que-pede-o-aprovo-da-pessoa) espera por ela.

1. **Autenticação**, sessão e permissões.
2. **Pagamentos** e cobrança.
3. **Dados pessoais** e dados de quem usa: leitura ampla, exportação, retenção ou exclusão.
4. **Migração** ou transformação de dados e qualquer exclusão de dados.
5. **Segredos**, variáveis de ambiente e configuração de conta.
6. CI, infraestrutura, ambiente e **publicação**.
7. **Contrato da API** que quebra quem usa.
8. **Entrada não confiável** que chega a consulta, HTML, comando ou URL buscada pelo servidor.

Num projeto, a política de integração traduz essas áreas em caminhos de arquivo, em `processo/aprovacoes.json`. Um PR que toca um desses caminhos e declara outra trilha fica vermelho no CI (veja [As três camadas que garantem a regra](#as-três-camadas-que-garantem-a-regra)).

### A escolha da trilha na prática

| Exemplo | Enquadramento |
|---|---|
| Trocar a cor de um botão local, dentro da identidade aprovada | **Básico.** Atualizar só a tela afetada no desenho e no registro, se o design mudou. Conferir a cor, o contraste e os estados afetados no navegador. Aceite curto no PR, sem spec, divisão de tarefas, revisão em cinco eixos ou auditoria de segurança |
| Alterar uma cor compartilhada em várias telas ou criar um filtro numa listagem | **Padrão**, se o alcance é conhecido e a volta é viável. Na cor compartilhada, conferir contraste e estados nos usos afetados. No filtro, aprovar o comportamento novo e testar resultados, estado vazio e filtros existentes |
| Permitir exportação de dados de clientes, corrigir falha de autorização ou executar uma migração destrutiva em produção | **Profundo.** Confirmar o alcance, aplicar o mapa de riscos do guia do Architect, chamar o `security-auditor` e, se houver publicação, uma Builder de CI e publicação, e passar pelo portão antes da ação. Na migração sem volta, registrar a recuperação e a contenção possíveis |

Quatro regras completam a escolha.

- **Spike.** A Lead registra a pergunta e como pretende respondê-la. Se a sondagem exige uma ação externa ou um risco relevante, essa ação vai ao portão correspondente. Código destinado a ficar segue a trilha de mudança.
- **Reclassificar antes de avançar.** Se a investigação amplia o alcance ou revela um risco, a ação afetada pausa, a justificativa é atualizada e o aceite e as aprovações aplicáveis são refeitos. Se ainda falta evidência para descartar um efeito grave, vale a trilha mais profunda compatível com o risco.
- **Subir de trilha.** A tarefa que toca uma área sensível durante o trabalho sobe de trilha, e a verificação acompanha. Economizar não justifica ficar na trilha mais rasa.
- **Trilha e autorização são decisões distintas.** A trilha dimensiona o trabalho, e os portões dizem quem autoriza cada ação. Publicar exige autorização mesmo no Básico: a do plano, quando a publicação está declarada numa issue aprovada, ou a da pessoa, quando não está. Se o merge dispara a publicação, a autorização vem antes do merge.

A trilha também escolhe o modelo e o esforço de cada sessão que a Lead abre ([decisão 037](../../../../decisoes/037-modelo-pela-complexidade.md)). A tabela está no passo 4 do [harness da Lead](../../../../modelos/agentes/lead.md).

## O roteiro da tarefa

Toda tarefa percorre os mesmos 8 passos, na mesma ordem, em qualquer projeto ([decisão 042](../../../../decisoes/042-roteiro-da-tarefa.md)). A trilha muda só a profundidade de cada passo. A verificação cresce com o risco: cada item abaixo diz o mínimo, e acima disso a Lead só acrescenta com um motivo registrado. Os harnesses citam os passos: a Builder faz o 3 e o 4, e a Lead chama as personas do 5.

### Passo 1 · Entender

- **Básico:** o objetivo e um aceite verificável, no PR.
- **Padrão:** a issue, com aceite, R-xx e escopo.
- **Profundo:** spec ou plano com quem pode ser afetado, o pior efeito plausível e como conter ou recuperar.

### Passo 2 · Planejar

- **Básico:** dentro de um escopo já aprovado, sem divisão em tarefas.
- **Padrão:** a issue completa no plano aprovado, com os arquivos permitidos em glob, a trilha e o efeito do merge. Spec só se há uma decisão de desenho a aprovar.
- **Profundo:** tudo do Padrão, mais a sequência, as dependências e como parar ou recuperar.

### Passo 3 · Construir

- **Básico:** a Lead, direto numa branch.
- **Padrão:** uma Builder numa worktree, com o teste antes do código (TDD).
- **Profundo:** a Builder com TDD e os guias do risco (Product, Architect).

A Builder segue o ciclo do `/agent-skills:build`. Começa pela coisa mais simples que funciona, vê o teste falhar pelo motivo certo e escreve o mínimo para passar. Roda o teste focado e, ao fim da fatia, a suíte, o build, os tipos, o lint e as metas do `CONSTRAINTS.md`. Cada fatia vira um commit pequeno, e nenhuma passa de cerca de 100 linhas sem rodar os testes. No Básico sem mudança de comportamento, a verificação direta do antes e do depois substitui o teste novo.

### Passo 4 · Verificar

- **Básico:** antes e depois no ponto alterado e CI verde. No navegador, o elemento e os estados afetados.
- **Padrão:** TDD do comportamento, suíte, build e metas do `CONSTRAINTS.md`. No navegador, os estados e as larguras afetados.
- **Profundo:** tudo do Padrão, mais caminhos de falha, repetição e retomada, e o ensaio da recuperação em ambiente seguro. No navegador, a matriz completa do núcleo 03 (tamanhos de tela, idiomas, estados e preferências como movimento reduzido).

### Passo 5 · Revisar

- **Básico:** a Lead, numa passagem separada. Nenhuma persona.
- **Padrão:** `code-reviewer` e `test-engineer`. Com até 2 arquivos e menos de 50 linhas, só `code-reviewer`, o mesmo corte do `/agent-skills:ship`. Entra `accessibility-auditor` se a mudança mexe em interação, formulário ou navegação, e `web-performance-auditor` se uma meta de desempenho está em risco.
- **Profundo:** o leque completo, com `code-reviewer`, `test-engineer` e `security-auditor`, mais `doubt-driven-development` nas decisões que não se desfazem e as personas de domínio do risco.

A Lead cita o número do PR (`#N`) no pedido de cada persona, porque é por ele que o registro de skills liga o parecer ao PR. Cada persona devolve o seu relatório e não chama outra. A Lead junta os relatórios como na fase de junção do `/agent-skills:ship`: qualidade, segurança, desempenho, acessibilidade, infraestrutura e documentação, sem duplicatas entre revisores.

### Passo 6 · Integrar

- **Básico:** a Lead integra, pelos [critérios comuns](#os-critérios-comuns-de-aceite).
- **Padrão:** automático quando o PR segue a issue aprovada ([aprovação pelo plano](#a-aprovação-pelo-plano)). O desvio espera o `aprovo #N`.
- **Profundo:** como no Padrão, depois do leque completo.

### Passo 7 · Publicar

- **Básico:** como o projeto publica: no merge (`merge_publica: true`) ou numa release do plano.
- **Padrão:** como no Básico.
- **Profundo:** como no Básico, com a recuperação ensaiada e o que observar combinado. A auditoria da Cloudflare entra só no portão da Fase 7: primeira publicação ou mudança relevante de exposição.

### Passo 8 · Pronto quando

- **Básico:** o aceite foi conferido, o CI está verde e a tarefa está no resumo do marco.
- **Padrão:** também o teste novo passa, a suíte está verde e a revisão não deixou achado Critical ou Required.
- **Profundo:** também a recuperação foi conferida e o que observar depois de publicar está combinado.

### O custo esperado

| Trilha | Sessões | Personas |
|---|---|---|
| Básico | Uma sessão | Nenhuma |
| Padrão | Uma Builder | Uma ou duas |
| Profundo | Várias sessões | Três ou mais |

### A forma de publicar do projeto

No começo do projeto, a Lead pergunta à pessoa como a produção sai. Ou o merge na `main` publica (a hospedagem põe no ar cada merge), ou a produção sai por uma release, uma tag `vX.Y.Z` feita como issue do plano. A resposta vai para `merge_publica`, no `processo/aprovacoes.json`, e para a linha Publicação da seção Este projeto do `CLAUDE.md`. Integrar e publicar são passos diferentes: integrar junta o código à versão principal, e publicar põe essa versão no ar para quem usa.

### O que não se gasta

| Onde | O que fica de fora |
|---|---|
| No Básico | Spec, plano, divisão em tarefas, Builder, personas, teste novo para o que não muda comportamento e auditoria |
| No Padrão | `security-auditor`, `doubt-driven-development` e a auditoria da Cloudflare, porque nenhuma área sensível está em jogo; sessões de guia que a tarefa não pede; a matriz completa do navegador |
| Em qualquer trilha | Repetir uma verificação que já passou no mesmo commit, chamar duas personas para o mesmo recorte e rodar o leque inteiro num PR que só mudou a documentação |

## A definição de pronto

Vale a [Definição de Pronto do Addy](https://github.com/addyosmani/agent-skills/blob/57d90c8b288b6d87787e6451f24af6e095ef4488/references/definition-of-done.md) (`definition-of-done`): o aceite da tarefa cumprido e a barra fixa do projeto atendida. A linha "Pronto quando" do roteiro é a definição de pronto de cada trilha, e o [núcleo 03](../../../../nucleo/03-skills-e-testes.md#definição-de-pronto) descreve a evidência que cada uma pede:

| Trilha | Evidência de pronto |
|---|---|
| Básico | O antes e o depois comprovam o ajuste e foram conferidos nos estados afetados |
| Padrão | Os testes novos de comportamento ou de bug falham antes e passam depois. As verificações do projeto e a revisão independente cobrem o alcance |
| Profundo | As evidências cobrem os riscos levantados e os portões da ação foram atendidos. Na publicação de alto impacto, a validação inclui os sinais combinados após publicar |

A aprovação humana que a Definição de Pronto pede antes do merge é a do plano ou a do pedido Básico. Um PR fora da lista do aprovo a Lead aprova sozinha, em qualquer trilha ([decisão 034](../../../../decisoes/034-aprovacao-so-no-que-e-maior.md)). Na lista do aprovo, a aprovação é o `aprovo #N` da pessoa para aquele PR, ou a issue aprovada no plano que o PR segue sem desvio. Achados Critical ou Required bloqueiam a integração. Achados de segurança confirmados como críticos ou altos bloqueiam a publicação.

## Fase 0 · Descobrir a intenção

| | |
|---|---|
| **Entra** | O pedido da pessoa, quase sempre incompleto |
| **Acontece** | A Lead identifica o resultado esperado, para quem é e como saber que deu certo. Pergunta uma coisa por vez, de preferência com opções, e escreve de volta o entendimento em poucas linhas, separando o que a pessoa disse do que ela supôs |
| **Quem faz** | A Lead, com o guia do Product e a entrevista de `interview-me` quando o pedido é vago |
| **Sai** | Um entendimento que a pessoa reconhece e corrige |
| **Portão** | Confirmação da pessoa quando há ambiguidade relevante ou mudança do combinado. Um pedido explícito dentro do escopo aprovado pode servir de alvo para a Lead |

## Fase 1 · Referências e contexto

| | |
|---|---|
| **Entra** | O entendimento da Fase 0 |
| **Acontece** | Leitura do que já existe: código, documentos, histórico. Uma referência externa (um site, um app) é estudada de verdade, com medições, pelo [núcleo 04](../../../../nucleo/04-referencias-e-engenharia-reversa.md). A referência é achada pelo título exato que a pessoa citou |
| **Quem faz** | A Lead, com `context-engineering` e `source-driven-development` conforme a lacuna |
| **Sai** | Um registro dos achados: o quê, como, valor e fonte |
| **Portão** | Se o achado não bate com o pedido, a Lead para e pergunta |

## Fase 2 · Desenho e spec

| | |
|---|---|
| **Entra** | O entendimento e os achados |
| **Acontece** | Requisitos, identidade, telas, system design, spec, metas de qualidade e mapa de riscos, na ordem abaixo |
| **Quem faz** | A Lead com o guia do Product (requisitos e spec), o Designer (identidade e telas) e a Lead com o guia do Architect (system design e riscos) |
| **Sai** | `processo/requisitos.md`, a identidade e as telas registradas em `processo/telas/` (com interface), o `SPEC.md` e o `CONSTRAINTS.md` versionados, com o mapa de riscos |
| **Portão** | A pessoa aprova, nesta ordem, os requisitos (com os pesos e a ordem), a identidade e todas as telas (com interface) e a spec escrita |

**Profundidade.** A Fase 2 segue a profundidade dos passos 1 e 2 do roteiro. A sequência completa vale para projeto novo e mudança arquitetural. Numa correção sensível, o desenho se concentra nos riscos e no plano de verificação.

**Ordem.** Requisitos, identidade, telas e spec, cada um com o seu portão. Sem interface, requisitos e spec. Tudo é aprovado antes do plano, e portanto antes de qualquer código, inclusive o do back ([decisão 015](../../../../decisoes/015-requisitos-e-telas-antes-do-codigo.md)).

**Requisitos.** A Lead, com o guia do Product, no papel de engenheiro de requisitos ou PO, descreve cada requisito numa ficha de `processo/requisitos.md`, pelo [modelo de requisitos](../../../../modelos/modelo-requisitos.md). A ficha traz história, regras de negócio, casos de erro, critérios de aceite, dependências, telas e o peso (valor, esforço, risco), com a prioridade proposta. A pessoa aprova a lista, os pesos e a ordem.

**Identidade e telas.** Com interface, o Designer ([decisão 017](../../../../decisoes/017-agente-designer.md)) começa pedindo as referências da pessoa (sites, apps, marcas e os formatos desejados) e não cria nada sem elas. A ordem é referências, identidade e telas nos formatos desejados, mobile-first quando há celular. O desenho é feito no FigCraft, pelo servidor MCP dele, do token à tela, como manda o harness do Designer ([decisão 045](../../../../decisoes/045-figcraft-no-designer.md)). A identidade tem o seu portão antes das telas. A cada aprovação, o registro entra no repositório por PR, em `processo/telas/`, e a linha `Telas:` da seção Este projeto diz onde o desenho está. O registro é a fonte: toda mudança de tela começa no desenho e no registro, e o código segue só a versão registrada. Ferramenta de desenho paga é gatilho de custo.

**Spec.** Quando a trilha exige uma decisão escrita, a Lead usa `spec-driven-development` (`/agent-skills:spec`). A spec vai para `SPEC.md`, ou para `SPEC-<mudança>.md` quando muda uma spec existente, e cita os R-xx e as telas registradas sem repeti-los.

**System design, estilo e stack.** No projeto novo e na mudança arquitetural, a Lead faz o system design pelo guia do Architect, com os requisitos não funcionais em números e a estimativa. Depois escolhe como distribuir o sistema e a stack. Cada projeto decide num ADR. Por dentro, todo projeto segue a Clean Architecture ([decisões 047](../../../../decisoes/047-system-design-e-stack.md) e [048](../../../../decisoes/048-clean-code-e-clean-architecture.md)).

**Metas de qualidade.** No projeto novo, `constraint-driven-development` registra em `CONSTRAINTS.md` as metas que o CI cobra: cobertura, acessibilidade, desempenho e testes-guarda. Ninguém enfraquece uma meta para passar.

**Mapa de riscos de segurança.** No desenho inicial e quando uma mudança afeta exposição ou controles, `security-and-hardening` registra em `processo/seguranca.md` quem usa, quais fronteiras são afetadas e quais controles viram critérios de aceite. A Lead conduz com o guia do Architect. O papel de cada fonte de segurança está em [A revisão de segurança](skills-e-testes.md#a-revisão-de-segurança).

## Fase 3 · Plano

| | |
|---|---|
| **Entra** | O aceite confirmado e a spec aprovada, quando ela existe |
| **Acontece** | O trabalho é separado em tarefas que entregam um resultado verificável. Cada tarefa indica dependências, arquivos permitidos, aceite e verificação esperada |
| **Quem faz** | A Lead, com `planning-and-task-breakdown` (`/agent-skills:plan`) |
| **Sai** | Uma issue, quando ela basta. Com várias tarefas, o `tasks/plan.md` com a linha `Source spec:`, uma issue por tarefa e o plano listando as issues em ordem. A issue registra o estado da sua tarefa |
| **Portão** | A pessoa aprova o plano de projeto novo, mudança arquitetural ou trabalho com gatilho |

**Profundidade.** A do passo 2 do roteiro: no Básico, o aceite registrado; no Padrão, a issue completa; no Profundo, também a sequência, as dependências e como parar ou recuperar.

**Recorte.** Quando uma entrega exige várias camadas, o plano prefere um recorte vertical, que funcione da interface ao dado. Antes de trabalho paralelo de back e front, o contrato fica fechado. Fatias independentes correm em paralelo; migração, estado compartilhado e cadeias de dependência vão em sequência. Cada tarefa faz uma coisa só, traz os testes junto e mira em PRs de cerca de 100 linhas. Perto de 1000, a Lead divide. Refatoração vai numa tarefa separada da funcionalidade.

**A issue completa.** Cada issue traz aceite, trilha, o campo "Arquivos que a tarefa PODE tocar" em globs (um por linha) e o campo "O merge publica ou faz algo sem volta". O guarda só cobre o PR que fica dentro desses arquivos, então a Lead escreve globs justos: uma issue com `src/**` cobre mais do que devia ([decisão 041](../../../../decisoes/041-aprovacao-pelo-plano.md)).

**Depois do portão.** A Lead decide os passos dentro do que já foi aprovado e escolhe entre execução inline, sessões divididas e o Orca. Toda sessão segue o seu harness em `modelos/agentes/`, na cópia do método ([decisão 029](../../../../decisoes/029-alinhamento-dos-agentes.md)), e todas rodam no Claude Code ([decisão 024](../../../../decisoes/024-so-claude-code.md)). Os papéis estão no [núcleo 02](../../../../nucleo/02-sessoes-e-papeis.md).

## Fases 4 a 6 · Executar cada tarefa

| | |
|---|---|
| **Entra** | O plano aprovado (no Básico, o aceite registrado) e uma branch própria a partir da `main` atualizada |
| **Acontece** | Os passos 3 a 6 do roteiro, na profundidade da trilha: construir com o teste antes do código, verificar, revisar e integrar ([decisão 043](../../../../decisoes/043-fases-enxutas.md)) |
| **Quem faz** | A Builder constrói e verifica (passos 3 e 4); a Lead chama as personas, junta os relatórios e integra (passos 5 e 6). No Básico, a Lead faz tudo |
| **Sai** | Cada tarefa pronta pela linha "Pronto quando" da sua trilha, com a `main` e o CI verdes |
| **Portão** | Os [critérios comuns de aceite](#os-critérios-comuns-de-aceite) e, na lista do aprovo, a aprovação do plano ou o `aprovo #N` |

A seção reúne a Fase 4 (Construir), a Fase 5 (Validar) e a Fase 6 (Integrar), que antes repetiam os passos 3 a 6 do roteiro ([decisão 043](../../../../decisoes/043-fases-enxutas.md)). Ela guarda só o que o roteiro não diz.

- **O teste que falha pelo motivo certo.** Para comportamento ou bug, o teste falha antes, pelo motivo esperado, e só então vem o mínimo para passar. Um teste que passa de primeira não prova nada.
- **Uma tarefa por sessão.** As tarefas que não colidem correm em paralelo ([núcleo 02](../../../../nucleo/02-sessoes-e-papeis.md)). A issue registra o comando, o resultado e o ponto de retomada.
- **Os rótulos dos achados.** Os relatórios das personas usam os rótulos de `code-review-and-quality`: **Critical** bloqueia o merge, **Required** é corrigido antes do merge, **Optional** e **Nit** viram pendências registradas ou ficam a critério de quem construiu. Critical e Required são corrigidos com um teste que falha antes. Para segurança, valem os rótulos do `security-auditor`: **Critical** e **High** bloqueiam a publicação, e **Medium**, **Low** e **Info** viram pendências.
- **Como integrar.** O PR segue o modelo. Se a base mudou, a branch é atualizada e as verificações afetadas se repetem. A integração usa commit de merge, preserva a branch remota e termina com a conferência da `main`, sempre com `gh pr merge N --merge --match-head-commit <SHA>`.

## A integração direta

A Lead integra sem pedir nova validação da pessoa quando o PR atende aos critérios da trilha e nenhuma autorização aplicável está pendente. A decisão se refere ao PR, ao commit revisado e ao efeito de integrá-lo.

### Os critérios comuns de aceite

1. **Escopo.** O PR resolve o aceite registrado, toca os arquivos permitidos e informa a trilha. O efeito do merge, inclusive uma eventual publicação, foi conferido.
2. **Evidência.** As verificações esperadas da trilha passaram. O PR aponta o commit, o resultado e as evidências. As revisões exigidas pelo projeto ou pela trilha cobrem o mesmo estado da mudança.
3. **Estado do PR.** O PR está aberto, fora de rascunho, sem conflito e com as regras da branch atendidas. O CI esperado está presente e verde para o commit atual. Check ausente, pendente ou falho precisa ser resolvido.
4. **Achados.** Os Critical e Required estão resolvidos. Evidência indispensável em falta bloqueia o merge. Optional e Nit podem virar pendências registradas.
5. **Autorização.** Só o que está na lista do aprovo espera a pessoa: a aprovação do plano, quando o PR segue sem desvio uma issue aprovada, ou o `aprovo #N` do PR. O resto a Lead integra sozinha ([decisão 034](../../../../decisoes/034-aprovacao-so-no-que-e-maior.md), que restringe a [032](../../../../decisoes/032-lead-integra-sem-impacto.md)). O que muda o que será construído continua pedindo a aprovação do plano ou da issue antes, e essa aprovação cobre a integração das tarefas quando a evidência está completa. A Lead para e leva à pessoa uma falha sem correção óbvia ou uma ambiguidade que a spec não resolve. A autorização fica registrada na issue ou no PR, e só vale a que chega pelo canal de [O que vale como aprovação](#o-que-vale-como-aprovação).

### A integração direta em cada trilha

| Trilha | Quando integrar direto | Exemplos |
|---|---|---|
| **Básico** | Escopo aprovado ou fora da lista do aprovo, alteração reversível, verificação focada da Lead e todos os critérios comuns | Correção de texto, ajuste visual local ou documentação interna |
| **Padrão** | Escopo aprovado ou fora da lista do aprovo, reversível, testes proporcionais e revisão independente de uma persona ou de outra sessão | Correção que restaura comportamento combinado, refatoração interna protegida por testes ou campo opcional compatível dentro do contrato aprovado |
| **Profundo** | O leque completo de personas, com o `security-auditor`, e contenção ou recuperação prevista. Na lista do aprovo, a aprovação da pessoa: a issue aprovada no plano, quando o PR fica dentro dela, ou o `aprovo #N` daquele PR. Fora da lista, a Lead integra | Mudança no workflow do CI, revisada pelo `security-auditor`, a Lead integra; correção de permissão espera o `aprovo #N` |

### O que pede o aprovo da pessoa

Esta lista diz o que espera a pessoa, e a trilha diz só quanto verificar ([decisão 034](../../../../decisoes/034-aprovacao-so-no-que-e-maior.md)). Ela é a forma que os [gatilhos](#os-portões-de-aprovação) tomam num PR. Só estes PRs esperam a aprovação dela, em qualquer trilha:

1. **Segurança:** autenticação, sessão e permissões; segredos e configuração de conta; a correção de uma vulnerabilidade ou de um incidente de segurança.
2. **Pagamentos** e cobrança.
3. **Dados:** dados pessoais e dados de quem usa; migração, transformação ou exclusão de dados.
4. **Contrato da API.**
5. **Publicação em produção:** o merge que publica, o deploy e a mudança num ambiente publicado.
6. **O que não se desfaz** com `git revert`: apagar dados, reescrever histórico, mudar uma conta.
7. **As regras do método e dos agentes:** a política, os hooks, o `CLAUDE.md`, os harnesses, o `CONSTRAINTS.md` e o workflow da política. Este item fica sempre, para que um agente não afrouxe o guarda que o vigia.

Quando o PR segue sem desvio uma issue aprovada no plano, essa aprovação já vale. Fora disso, o PR espera o `aprovo #N`.

| Item | De onde a política tira |
|---|---|
| 1 a 4 e 7 | Do caminho dos arquivos: as áreas de `pedem_aprovacao`, em `processo/aprovacoes.json`. Sem essa chave, vale toda área sensível |
| 5 | De `merge_publica` |
| O que o caminho não mostra | Da declaração da Lead: uma vulnerabilidade, dados pessoais num arquivo comum, uma ação que não se desfaz |

**O PR diz se espera a pessoa.** A descrição começa com `**Sua aprovação:** precisa` ou `**Sua aprovação:** não precisa`, sempre com o motivo, e o PR leva a etiqueta correspondente: `precisa-da-sua-aprovacao` ou `lead-integra`. Se as etiquetas não existem no repositório, a Lead as cria uma vez com `gh label create`. O check "Política de integração" fica vermelho em três casos:

- falta a linha;
- a linha diz "não precisa" num PR que toca a lista;
- a etiqueta não confere com a linha.

### O resto a Lead integra sozinha

Todo PR fora da lista a Lead integra sem pedir aprovação, em qualquer trilha, mesmo fora do plano e mesmo quando a tarefa nasceu dela. Exemplos: um bug que ela achou, uma refatoração que o `code-reviewer` pediu, um teste que faltava. Vale também para CI e infraestrutura (workflows, Docker, configuração de ambiente) e para o resto do Profundo. Em todos os casos, depois da verificação da trilha: no Profundo, o leque completo de personas, com o `security-auditor`, e a recuperação prevista. A condição é que o PR cumpra os critérios comuns (aceite, CI verde e a revisão da trilha no SHA verificado) e volte com `git revert`.

A Lead registra cada integração no PR e no resumo por marco, e a pessoa pode reverter qualquer uma. Continuam com a pessoa, antes, o que muda o que será construído (funcionalidade nova, critério de aceite novo, mudança de prioridade), o custo, o risco aceito e as outras decisões dos portões. Na dúvida, a Lead sobe para a pessoa.

### A aprovação pelo plano

A pessoa aprova o escopo uma vez, no plano, e o que segue esse escopo anda sozinho ([decisão 041](../../../../decisoes/041-aprovacao-pelo-plano.md)). A Lead roda o trabalho em loop: abre as Builders, revisa pela trilha e integra, inclusive nas áreas da lista do aprovo. O processo é o mesmo em todo projeto, sem perfil nem modo de aprovação. O que muda de uma tarefa para outra é a trilha.

1. **O plano é completo.** Cada issue traz o aceite, a trilha e os arquivos permitidos, em globs, no campo "Arquivos que a tarefa PODE tocar". Ela diz também se o merge publica ou faz algo sem volta. O `tasks/plan.md` lista as issues em ordem.
2. **A pessoa aprova** escrevendo `aprovo o plano` na sessão da Lead, ou `aprovo a issue #N` para uma issue só. O hook guarda cada issue com uma assinatura do texto dela (os 16 primeiros caracteres do SHA-256 do corpo). Uma issue editada depois perde a aprovação. O título fica fora da assinatura.
3. **O guarda confere o encaixe.** Um PR que fecha a issue (`Closes #N`) e só toca os arquivos permitidos dela fica coberto pelo plano. Se o merge publica (`merge_publica`), a issue também precisa declarar a publicação. A trilha não muda: no Profundo, o PR passa pelo leque completo de personas, com o `security-auditor`.
4. **O loop para e chama a pessoa só em três casos:**
   - **desvio** do escopo: arquivo fora da issue, critério de aceite novo, uma tarefa que não está no plano, a issue editada depois da aprovação;
   - **descoberta**: uma ambiguidade que a spec não resolve, uma falha sem correção óbvia, um caminho melhor que muda o plano;
   - **telas**, que a pessoa continua aprovando uma a uma.

No desvio, aquele PR espera o `aprovo #N`, e a Lead mostra à pessoa o que mudou. O resumo por marco lista tudo o que a Lead integrou. A assinatura confere o texto da issue e não o que o código faz: quem diz se o PR cumpre o aceite é a revisão da trilha.

A política lê a issue pelo número de `Closes #N` (aceita também `close`, `closed`, `fix`, `fixes`, `fixed`, `resolve`, `resolves` e `resolved`). Um glob que termina em `/` vale como a pasta inteira. Os desvios que ela aponta são:

| Situação | Mensagem da política |
|---|---|
| PR sem `Closes #N` | O PR não está coberto pelo plano |
| Issue ilegível | Não consegui ler a issue |
| Issue sem a lista de arquivos | A issue não lista os arquivos que a tarefa pode tocar |
| Arquivo fora dos globs | Arquivos fora da issue (desvio do plano) |
| `merge_publica` sem a publicação declarada | O merge publica e a issue não declara a publicação |

**O espelho no Jira (opcional).** Se a linha Jira da seção Este projeto traz a chave de um projeto, a Lead espelha o plano numa sprint, com um ticket por issue. Ela move cada ticket conforme a tarefa anda, pelo servidor MCP oficial da Atlassian ([decisão 044](../../../../decisoes/044-jira-como-espelho.md)). A chave do ticket vai no título da issue, nunca no corpo, porque o corpo é o que a assinatura cobre. A fonte continua no GitHub: as issues, os PRs e a assinatura do plano. O Jira nunca é portão: uma falha nele não para o loop, e nada escrito nele vale como aprovação.

### O resultado da verificação

| Resultado | Quando | O que a Lead faz |
|---|---|---|
| **Bloqueada** | Falta critério técnico, o PR mudou ou há achado bloqueante | Devolve com a evidência, corrige e reavalia. Se a correção não é óbvia ou a spec não resolve a dúvida, leva à pessoa |
| **Aguarda aprovação** | Os critérios técnicos foram atendidos, o PR está na lista do aprovo e falta autorização para a ação ou a confirmação de que uma autorização se aplica | Apresenta impacto e evidência à pessoa |
| **Integração direta** | Critérios cumpridos e autorizações resolvidas | Integra o commit verificado, confere a `main` e registra no PR e no resumo por marco |

Quando o commit ou a base mudam, as verificações e revisões afetadas são confirmadas de novo. Se mudam escopo, risco ou efeito da ação, a Lead reclassifica e confere a autorização. Deploy automático exige, antes do merge, a publicação declarada no plano aprovado ou a autorização da pessoa, inclusive no Básico. No repositório do próprio método, a aprovação da pessoa por PR segue a regra do [`CLAUDE.md`](../../../../CLAUDE.md).

## Fase 7 · Publicar

| | |
|---|---|
| **Entra** | A `main` verde e a issue de publicação do plano (por exemplo, "Publicar v1"), marcada "Publica em produção" |
| **Acontece** | A Lead confirma a versão e o alvo da publicação. No ajuste básico, verifica o ponto alterado depois de publicar e sabe como voltar. A verificação cresce com o risco: configuração, endereço público, indexação, desempenho, acessibilidade, monitoramento e recuperação |
| **Quem faz** | A Lead, como portão de lançamento, com uma Builder de CI e publicação, o relatório da auditoria e quem construiu, seguindo `shipping-and-launch` |
| **Sai** | O produto no ar |
| **Portão** | Aprovar o plano autoriza a publicação e a auditoria que ele declara ([decisão 043](../../../../decisoes/043-fases-enxutas.md)). Publicar ou auditar fora do plano espera a pessoa. Se publicar é efeito do merge, a autorização vem antes de integrar |

**A trava dos dados fictícios.** Se há dados fictícios de exemplo, uma trava automática impede a publicação enquanto eles existirem. É um dos testes-guarda do `CONSTRAINTS.md`.

**No Profundo,** a Lead registra também o que observar depois de publicar e quando interromper ou reverter.

**Lotes pequenos.** O harness da Lead pede publicação em lotes pequenos, com cada mudança atrás de uma chave liga/desliga e aberta para quem usa aos poucos. A decisão sai dos dados, contra limites combinados antes. Um canário mostra quebra, e não diz se a versão é melhor.

### A auditoria completa de segurança no plano

Antes da primeira publicação e depois de uma mudança relevante de exposição ou de controles, a auditoria é uma issue do plano, ao lado da issue de publicação. A Lead carrega a `security-audit:security-audit` e roda o `advise.cjs` dela no commit a auditar. A issue traz o escopo, a estimativa e as perguntas que o script devolve, e a pessoa as responde ao aprovar o plano. Aprovar o plano autoriza a auditoria, e a Lead abre a sessão Auditoria. O roteiro completo, com o custo, o que só a pessoa autoriza e a triagem do relatório, está em [A revisão de segurança](skills-e-testes.md#a-revisão-de-segurança).

### Os achados critical e high

Um achado `critical` ou `high` bloqueia a publicação, confirmado ou ainda sem conferência. O confirmado vira issue de correção com teste defensivo. O `unclear` ou sem conferência bloqueia até a correção ou até uma conferência que o refute. Uma auditoria incompleta não libera a publicação: a Lead completa o passo que faltou ou leva a lacuna à pessoa. Só a pessoa decide aceitar um achado `critical` ou `high` sem correção, e a Lead registra o motivo no mapa de riscos.

## Fase 8 · Manter

| | |
|---|---|
| **Entra** | O que acontece depois da entrega: bugs, dívida técnica, incidentes, documentação |
| **Acontece** | Registrar pendências e decisões, atualizar a memória do projeto e transformar cada erro numa regra ou num teste. Em incidente, registrar o impacto e escalar para a pessoa. A dívida técnica é priorizada por impacto, risco e esforço |
| **Quem faz** | A Lead, com `debugging-and-error-recovery` na triagem de bugs, `deprecation-and-migration` e `documentation-and-adrs` |
| **Sai** | Pendências visíveis em issues, a memória e a documentação em dia |

A Fase 8 cuida do que é contínuo; o balanço do marco fica na Fase 9. Na triagem de bugs, a Lead para a linha quando algo quebrou, confirma que existe um jeito de reproduzir e abre a Builder da issue de correção. Incidente vai à pessoa na hora, e bug comum entra na prioridade já aprovada. Depois de incidente, perda de dados, reversão em produção ou falha de monitoramento, a Lead escreve um postmortem sem culpa na memória do projeto. Ele traz resumo, linha do tempo, causa principal, impacto, ações com dono e o que se aprendeu.

### A documentação do produto

A skill `metodo:project-showcase` faz três documentos, todos na identidade visual do projeto ([decisões 035](../../../../decisoes/035-project-showcase-no-metodo.md) e [050](../../../../decisoes/050-showcase-tres-documentos.md)):

| Documento | Onde | Conteúdo | Quando existe |
|---|---|---|---|
| README | Raiz | O que o projeto faz, os termos técnicos, os fluxos e como começar | Sempre |
| Documentação técnica | `docs/technical/` | As regras de negócio com exemplos, a arquitetura, a operação e as decisões importantes, que apontam para os ADRs | Sempre |
| Documentação de quem usa | `docs/user/` | Primeiros passos, uma página por tarefa e problemas comuns, em linguagem simples | Só quando o produto tem alguém usando uma interface |

As decisões técnicas continuam em ADR, com `documentation-and-adrs`. A documentação segue três regras.

1. **Primeira versão.** A documentação é uma issue do plano, na trilha Básico, depois da primeira entrega que ela explica e antes da primeira publicação. A Lead diz no plano quais dos três documentos o projeto terá, e aprovar o plano autoriza a issue. O PR traz os documentos, os diagramas, as demonstrações que fizerem sentido e o mapa `docs/showcase.json`, que liga cada seção ao código que ela explica. Com interface, a identidade visual e as capturas vêm de `processo/telas/`.
2. **Atualização.** Os hooks do plugin `metodo` leem o mapa. No início da sessão, informam as seções atrasadas. No `git push` e no `gh pr create`, recusam o comando até a seção ser conferida. Quem mudou o código atualiza a seção no mesmo PR, com a skill no modo `sync`. As seções apontadas, as imagens delas e o `docs/showcase.json` contam como arquivos permitidos da issue. `SHOWCASE_SKIP=1` só entra num comando a pedido da pessoa.
3. **Limite.** O hook sabe que o código mudou, não se o texto está certo. A revisão do PR confere o texto. Publicar com a documentação atrasada é decisão da pessoa.

## Fase 9 · Fechamento (retrospectiva)

Ao fim de um projeto ou de um marco grande, o método aprende com ele. É o que mantém o repositório do método vivo.

| | |
|---|---|
| **Entra** | As issues, os PRs e a memória do marco que fechou |
| **Acontece** | Os três passos abaixo |
| **Quem faz** | A Lead |
| **Sai** | A memória atualizada. Se o aprendizado se aplica ao método, a Lead propõe o ajuste no núcleo |
| **Portão** | A pessoa aprova o PR do método, quando há um |

1. A Lead revê issues e PRs e registra na memória do projeto o que funcionou, o que falhou e as medidas disponíveis. No Orca, pode consultar conversas com `orca search`, só leitura e com a autorização da pessoa.
2. Os aprendizados reutilizáveis viram verificações, critérios de aceite ou ajustes do fluxo. As mudanças de regra ficam registradas em [decisões](../../../../decisoes/_modelo-decisao.md).
3. Uma alteração no método entra por PR, com `node scripts/verificar.mjs` verde e a justificativa registrada.

O harness da Lead acrescenta duas leituras na Fase 9. As métricas DORA da entrega: vazão (tempo de mudança, frequência de publicação, tempo de recuperação) e instabilidade (taxa de falha e de retrabalho), usadas para entender e nunca como meta. E o consumo e o retrabalho de cada modelo, anotados na memória, que ajustam a tabela de modelo e esforço por trilha.

## Os portões de aprovação

A pessoa participa só das aprovações com impacto potencialmente grande, e as demais a Lead aprova ([decisões 026](../../../../decisoes/026-matriz-de-verificacao-e-aprovacao.md) e [032](../../../../decisoes/032-lead-integra-sem-impacto.md)). Uma decisão é da pessoa quando aciona pelo menos um gatilho:

1. Muda **o que** será construído (escopo, critérios de aceite, prioridade).
2. É **difícil ou impossível de desfazer** (apaga dados, reescreve histórico, configuração de conta).
3. Atinge **usuários reais** (produção, publicação, dados de quem usa).
4. Custa **dinheiro ou muita cota** (serviço pago, nuvem, auditoria completa).
5. **Aceita um risco** de segurança ou de dados pessoais.
6. Muda **as regras do jogo** (harness, método, a Lead).

Sem gatilho, decide a Lead e registra na issue, no PR ou na memória do projeto. Na dúvida, sobe para a pessoa.

**Duas listas, não três** ([decisão 041](../../../../decisoes/041-aprovacao-pelo-plano.md)). As áreas sensíveis dizem quanto verificar, e os gatilhos dizem o que espera a pessoa. A lista do aprovo é a forma que os gatilhos tomam num PR: a pessoa a aprova de uma vez, no plano, e PR por PR só no que sai dele.

| Fica com a pessoa | Passa para a Lead |
|---|---|
| Entendimento ainda ambíguo, requisitos novos (com pesos e ordem), spec e plano formais | Integrar um PR que atenda à integração direta, sem gatilho pendente |
| A identidade e todas as telas (o desenho e o registro em `processo/telas/`); tela ou requisito novo no meio do projeto | Ajuste pequeno numa tela aprovada, que não muda fluxo, conteúdo nem identidade (espaço, alinhamento, quebra de texto), feito no desenho primeiro e registrado |
| Mudança de escopo ou de critério de aceite já aprovado | Aceite curto e passos da tarefa dentro do escopo |
| Contrato da API que quebra quem usa; migração que apaga ou transforma dados | Mudança aditiva no contrato (um campo novo opcional) |
| Serviço ou plano pago, recurso de nuvem, auditoria completa de segurança (aprovados com o plano que os traz) | Dependência gratuita e comum, refatoração interna, testes, documentação, correção de bug que não muda o comportamento combinado |
| Aceitar um risco; deixar aberto um achado de segurança Critical ou High; o PR da lista do aprovo; incidente | Achados Optional e Nit |
| Publicar ou rodar a auditoria fora do plano, mudar um ambiente publicado, reverter a produção | Abrir e fechar Builders e fazer as passagens por cota |
| Apagar dados, sessões ou branches não integradas (depois de ver o que será apagado); reescrever histórico, `push --force`, proteção, segredos, configuração de conta | Spikes e as dúvidas das sessões |

- **Resumo por marco.** A Lead lista o que aprovou sozinha, com os links para as issues e os PRs. A pessoa lê quando quiser e pode reverter qualquer item.
- **Parâmetros por projeto.** Os ajustes da tabela ficam na seção Este projeto do `CLAUDE.md`. Quando a pessoa diz "isso a Lead pode decidir daqui para frente" (ou o contrário), a mudança fica anotada ali e na memória.

### O que vale como aprovação

| | Regra |
|---|---|
| **Vale** | A pessoa escreve `aprovo #N` na sessão da Lead (no Orca, no terminal da Lead), e o hook registra a aprovação do PR N no commit em que ele está naquele momento. Valem também `aprovo o plano`, que registra cada issue de `tasks/plan.md`, e `aprovo a issue #N`; as duas guardam a assinatura do texto da issue. Para o que não é PR (um plano, uma spec, uma publicação fora do merge), vale a mensagem dela na sessão da Lead ou o portão do Orca resolvido com a resposta dela. A resposta precisa ser inequívoca: "parece bom", "acho que sim" ou "talvez" não aprovam |
| **Não vale sozinho** | Comentário, rótulo, review ou aprovação no GitHub. Os agentes usam a mesma conta da pessoa, então um registro escrito por um agente fica igual a um escrito por ela |
| **Registro** | A Lead copia a aprovação para a issue ou o PR, com a data, o texto da pessoa e o que ela cobre. O registro documenta a aprovação e não a substitui |
| **Cobertura** | A aprovação vem antes da ação e cobre só o escopo e os efeitos registrados. Um commit novo no PR depois da aprovação pede aprovação de novo. Uma ação fora dela pede nova autorização |

A Lead nunca escreve uma frase de aprovação. No Orca, ela abre `gate-create` para pausar e só executa `gate-resolve` com a resposta da pessoa.

### As três camadas que garantem a regra

A regra não depende só da disciplina das sessões. Três camadas a fazem valer em todo projeto ([decisão 027](../../../../decisoes/027-politica-de-integracao.md)).

1. **A política escrita.** `processo/aprovacoes.json` traduz as áreas sensíveis em caminhos do projeto (migrações, autenticação, workflows, segredos, a própria política) e diz se o merge publica (`merge_publica`). O script `.github/scripts/politica-de-integracao.mjs` lê o PR e responde três perguntas: a trilha declarada em "Impacto e motivo:" é coerente com os arquivos tocados; o PR precisa da aprovação da pessoa, pela lista `pedem_aprovacao`, pelo `merge_publica` ou pela linha "Sua aprovação:"; a etiqueta confere. O código-fonte está em [`modelos/politica-de-integracao.mjs`](../../../../modelos/politica-de-integracao.mjs).
2. **O CI.** O workflow "Política de integração" roda esse script em todo PR, a partir da base do PR, para que um PR não afrouxe a própria checagem. Fica vermelho o PR sem trilha, o que toca área sensível sem declarar Profundo, o que não tem `Papel:` e o que declara um cenário fora do mapa ([Skills e testes](skills-e-testes.md#o-que-cada-pr-exige)).
3. **Os hooks do Claude Code.** O plugin `metodo` liga três hooks, declarados em [`modelos/hooks/hooks.json`](../../../../modelos/hooks/hooks.json). Eles valem em toda sessão de um projeto com `processo/aprovacoes.json`, porque quem os executa é o Claude Code, e o agente não tem como pulá-los.

| Hook | Evento | O que faz |
|---|---|---|
| [`registrar-aprovacao.mjs`](../../../../modelos/hooks/registrar-aprovacao.mjs) | `UserPromptSubmit` | Registra `aprovo #N`, `aprovo o plano` e `aprovo a issue #N` quando é a pessoa que escreve |
| [`registrar-skill.mjs`](../../../../modelos/hooks/registrar-skill.mjs) | `PostToolUse` (Skill, Agent, Task) e `UserPromptSubmit` | Registra cada skill carregada, cada persona chamada e cada comando digitado ([decisão 033](../../../../decisoes/033-skills-carregadas-de-fato.md)) |
| [`guardar-integracao.mjs`](../../../../modelos/hooks/guardar-integracao.mjs) | `PreToolUse` (Bash, Write, Edit, MultiEdit, NotebookEdit) | Só deixa passar `gh pr merge N --merge --match-head-commit <SHA>` quando a política aceita o PR, o SHA é o atual, o registro mostra as skills e as personas exigidas e, se a aprovação é necessária, ela existe para aquele commit ou para a issue do plano com o mesmo texto |

Além do merge fora da regra, o guarda bloqueia estas ações.

- o merge pela API (`gh api .../pulls/N/merge`);
- o `gh pr merge` sem `--merge`, sem número, com `--delete-branch` ou `-d`, ou sem um `--match-head-commit` de pelo menos 7 caracteres;
- o push direto na `main` e o `push --force` (inclusive `--force-with-lease` e `-f`);
- a escrita nos registros de aprovações e de skills, pelas ferramentas de edição ou por um comando;
- qualquer sessão que tente escrever uma frase de aprovação;
- os comandos que apagam trabalho não commitado: `git reset --hard`, `git clean -f`, `git checkout --` e `git restore` sem `--staged` ([decisão 049](../../../../decisoes/049-papeis-e-sessoes.md)).

Com a proteção da `main` disponível, os checks do CI e da "Política de integração" ficam obrigatórios ([núcleo 05](../../../../nucleo/05-git-github-e-ci.md#proteção-da-main)).

### Os limites conhecidos

- As camadas evitam erro e excesso de uma sessão, mas não impedem quem contorne de propósito, por exemplo com uma chamada direta à API.
- Áreas que não aparecem no caminho do arquivo (dados pessoais num arquivo comum, entrada não confiável) dependem da trilha declarada e da revisão. Os caminhos do projeto entram na política sempre que um deles vira área sensível.
- No repositório do método, nada disso muda: a pessoa aprova cada PR, como manda o `CLAUDE.md` dele.

## As desculpas que a Lead recusa

O harness da Lead fecha com as justificativas que levariam o fluxo para fora da regra e a resposta a cada uma:

| Desculpa | Resposta |
|---|---|
| "Falta um detalhe; aprovo quando ficar perfeito." | Código perfeito não existe. Aprove se melhora a saúde do código e marque o detalhe como Nit |
| "O PR é enorme, mas já está pronto." | PR grande é revisado pior e revertido pior. Devolva para dividir |
| "No Padrão, reviso sozinha, que é mais rápido." | A independência vem das personas. Chame `code-reviewer` e `test-engineer` |
| "Esse PR está fora da lista do aprovo, mas não estava no plano; vou pedir aprovação." | Fora da lista, a Lead integra sozinha e registra no resumo por marco |
| "É Profundo, então peço aprovação para garantir." | A trilha diz quanto verificar, não quem aprova. Fora da lista, chame o leque completo e integre |
| "É reversível, mas vou pedir aprovação de tudo para garantir." | O que se desfaz com `git revert` segue o processo leve |
| "A bagunça entra agora e arrumamos depois." | A mudança que piora a saúde do código não se aprova; a limpeza entra no PR ou vira issue |
| "O CI está verde, pode integrar." | CI verde não basta: confira aceite, testes, revisões e o SHA verificado |
| "Quem errou foi aquela Builder." | Postmortem sem culpa: o que falhou foi o sistema ou o processo |
| "A frequência de publicação caiu, vamos publicar mais." | Métrica não vira meta. Entenda o motivo antes de mexer |
| "Já conheço essa skill, não preciso carregar." | Carregue pela ferramenta Skill. Sem o registro da carga, o PR não integra |
