# 01 · Fluxo de ponta a ponta

As fases 0 a 9 vão da ideia ao fechamento de uma entrega. As Fases 0 a 3 acontecem uma vez por plano. Nas Fases 4 a 6, cada tarefa segue o [roteiro da tarefa](#roteiro-da-tarefa), na profundidade da sua trilha. As Fases 7 a 9 fecham a entrega. Antes de construir, defina o alvo e obtenha a aprovação de quem decide. Antes de concluir, mostre a evidência.

## Ciclo do Agent Skills

O método usa só duas fontes de skills ([decisão 023](../decisoes/023-addy-e-cloudflare-como-fontes.md)). O [Agent Skills](https://github.com/addyosmani/agent-skills) do Addy Osmani orienta todas as fases. A [`security-audit` da Cloudflare](https://github.com/cloudflare/security-audit-skill) faz a auditoria completa de segurança. Este núcleo não reescreve as skills: ele diz quando cada uma entra, quem decide e onde fica a evidência.

| Fase do IvyAIDevelopment | Prática do Addy | Entrega |
|---|---|---|
| 0–1 · Entender e investigar | `interview-me`, `idea-refine`, `context-engineering` e `source-driven-development`, conforme a lacuna | Intenção, estado atual e referências verificadas |
| 2 · Definir | `spec-driven-development`, `constraint-driven-development` e, se houver fronteira sensível, `security-and-hardening` | `SPEC.md`, `CONSTRAINTS.md` e riscos, conforme a trilha |
| 3 · Planejar | `planning-and-task-breakdown` | `tasks/plan.md` e uma issue por tarefa |
| 4–6 · Executar cada tarefa | `incremental-implementation` e `test-driven-development`; `code-review-and-quality` e `code-simplification`; `git-workflow-and-versioning`; `doubt-driven-development` no Profundo; navegador, segurança ou desempenho conforme o risco | Cada tarefa pronta pela linha "Pronto quando" do roteiro, com o PR integrado |
| 7 · Publicar | `shipping-and-launch`, `observability-and-instrumentation` e a `security-audit` da Cloudflare antes da primeira publicação | Decisão de prontidão, autorização e verificação após deploy |
| 8–9 · Manter e fechar | `debugging-and-error-recovery`, `deprecation-and-migration` e `documentation-and-adrs`; a `metodo:project-showcase`, do próprio método, para o README e a documentação do produto | Regressões cobertas, memória atualizada, decisões relevantes e documentação em dia |

- **Artefatos nos caminhos do Addy.** A spec fica em `SPEC.md` na raiz. A mudança numa spec existente fica em `SPEC-<mudança>.md`. O plano fica em `tasks/plan.md`, e cada tarefa é uma issue que o plano cita. As issues são a lista de tarefas: quando o projeto usa um rastreador, a `planning-and-task-breakdown` manda criar as issues no lugar do arquivo de tarefas. As metas de qualidade ficam em `CONSTRAINTS.md`. Assim os comandos do Addy encontram tudo sem adaptação. O resto do processo continua em `processo/`.
- **Projeto novo:** defina os requisitos, aprove o desenho e a spec, planeje e entregue um incremento de cada vez.
- **Projeto existente:** comece por `context-engineering` e pelos testes do trecho afetado. Se faltar rede de segurança, fixe o comportamento atual num teste de caracterização antes de refatorar. Para bug, veja o teste falhar antes da correção.
- **Comandos.** Use os comandos do plugin com o prefixo: `/agent-skills:spec`, `/agent-skills:plan`, `/agent-skills:build`, `/agent-skills:review`, `/agent-skills:ship`. O prefixo evita a colisão com os comandos `review` e `ship` do próprio Claude Code. Cada Builder usa `/agent-skills:build` para uma issue, numa sessão, com um PR. Não se usa o `/agent-skills:build auto`, que junta o plano inteiro numa branch só: a automação vem do ciclo da Lead, que abre a sessão da próxima issue ([decisão 031](../decisoes/031-builder-por-issue-e-issues-como-lista.md)). `/agent-skills:ship` devolve um parecer de prontidão; quem autoriza a publicação é a pessoa.
- **Personas.** A Lead pede pareceres a `code-reviewer`, `test-engineer`, `security-auditor`, `accessibility-auditor` e `web-performance-auditor`. Cada persona trabalha com contexto limpo, e é isso que torna a revisão independente.
- **Roteamento.** O Claude Code escolhe as skills sozinho pela descrição. Não pré-carregue `using-agent-skills` no `CLAUDE.md` nem num prompt.

## Classificação do pedido

Classifique a natureza do pedido antes de construir. Um spike termina com uma resposta. Uma mudança delimitada altera algo existente dentro de um limite conhecido. Uma mudança arquitetural reorganiza partes do sistema, introduz um subsistema ou começa um produto. Depois avalie as consequências da mudança para escolher a trilha.

## Impacto da tarefa

A Lead classifica antes da implementação e registra na issue ou no PR, em uma linha, **trilha, razão, verificação e portão aplicável**. Considere o que pode mudar ou quebrar, quais usuários e sistemas podem sentir o efeito e como recuperar código, estado e dados. Analise o conjunto quando várias tarefas compõem a mesma entrega. O tamanho do diff não muda a trilha: ele só reduz o leque de revisão no Padrão (veja o [roteiro da tarefa](#roteiro-da-tarefa)). A trilha diz quanto verificar; os [portões](#portões-de-aprovação) dizem quem aprova. As duas decisões usam a mesma lista de [áreas sensíveis](#áreas-sensíveis) ([decisão 026](../decisoes/026-matriz-de-verificacao-e-aprovacao.md)).

| Trilha | Quando usar |
|---|---|
| **Básico** | Ajuste localizado, reversível com `git revert` e dentro do que já foi aprovado. Sem mudança de comportamento combinado e sem tocar nenhuma área sensível: visual, texto, documentação, configuração local sem efeito. |
| **Padrão** | Comportamento novo ou corrigido, mudança compartilhada ou contrato aditivo, com alcance conhecido, volta por `git revert` e nenhuma área sensível. |
| **Profundo** | Toca uma área sensível, não se desfaz com `git revert`, atinge usuários reais ou a disponibilidade, é incidente ou vulnerabilidade plausível. Projeto novo e mudança arquitetural relevante também seguem esta trilha. |

Toda tarefa segue o mesmo [roteiro](#roteiro-da-tarefa), de 8 passos. A trilha muda só a profundidade de cada passo.

### Áreas sensíveis

Uma lista só, usada para classificar e para dimensionar a verificação. Tocar qualquer uma leva a tarefa ao Profundo. Quem aprova é outra decisão: só [o que pede o aprovo da pessoa](#o-que-pede-o-aprovo-da-pessoa) espera por ela.

1. **Autenticação**, sessão e permissões.
2. **Pagamentos** e cobrança.
3. **Dados pessoais** e dados de quem usa: leitura ampla, exportação, retenção ou exclusão.
4. **Migração** ou transformação de dados e qualquer exclusão de dados.
5. **Segredos**, variáveis de ambiente e configuração de conta.
6. CI, infraestrutura, ambiente e **publicação**.
7. **Contrato da API** que quebra quem usa.
8. **Entrada não confiável** que chega a consulta, HTML, comando ou URL buscada pelo servidor.

### Roteiro da tarefa

Toda tarefa percorre os mesmos 8 passos, na mesma ordem, em qualquer projeto ([decisão 042](../decisoes/042-roteiro-da-tarefa.md)). A trilha muda só a profundidade de cada passo. A verificação cresce com o risco, não com o hábito: cada célula diz o mínimo, e acima disso a Lead só acrescenta com um motivo registrado. A linha "Pronto quando" é a definição de pronto de cada trilha.

| Passo | Básico | Padrão | Profundo |
|---|---|---|---|
| **1. Entender** | O objetivo e um aceite verificável, no PR | A issue, com aceite, R-xx e escopo | Spec ou plano com quem pode ser afetado, o pior efeito plausível e como conter ou recuperar |
| **2. Planejar** | Dentro de um escopo já aprovado, sem divisão em tarefas | A issue completa no plano aprovado: arquivos permitidos em glob, trilha e efeito do merge. Spec só se houver uma decisão de desenho a aprovar | Tudo do Padrão, mais a sequência, as dependências e como parar ou recuperar |
| **3. Construir** | A Lead, direto numa branch | Uma Builder numa worktree, com o teste antes do código (TDD) | A Builder com TDD, e os guias do risco (Product, Architect) |
| **4. Verificar** | Antes e depois no ponto alterado e CI verde. No navegador, o elemento e os estados afetados | TDD do comportamento, suíte, build e metas do `CONSTRAINTS.md`. No navegador, os estados e as larguras afetados | Tudo do Padrão, mais caminhos de falha, repetição e retomada, e o ensaio da recuperação em ambiente seguro. No navegador, a matriz completa do núcleo 03 |
| **5. Revisar** | A Lead, numa passagem separada. Nenhuma persona | `code-reviewer` e `test-engineer`. Até 2 arquivos e menos de 50 linhas, só `code-reviewer` (o corte do `/agent-skills:ship`). Mais `accessibility-auditor` se muda interação, formulário ou navegação, e `web-performance-auditor` se uma meta de desempenho está em risco | O leque completo: `code-reviewer`, `test-engineer` e `security-auditor`, mais `doubt-driven-development` nas decisões que não se desfazem e as personas de domínio do risco |
| **6. Integrar** | A Lead integra, pelos [critérios comuns](#critérios-comuns-de-aceite) | Automático quando o PR segue a issue aprovada ([aprovação pelo plano](#aprovação-pelo-plano)). O desvio espera o `aprovo #N` | Como no Padrão, depois do leque completo |
| **7. Publicar** | Como o projeto publica: no merge (`merge_publica: true`) ou numa release do plano | Como no Básico | Como no Básico, com a recuperação ensaiada e o que observar combinado. A auditoria da Cloudflare só no portão da Fase 7: primeira publicação ou mudança relevante de exposição |
| **8. Pronto quando** | O aceite foi conferido, o CI está verde e a tarefa está no resumo do marco | Também: o teste novo passa, a suíte está verde e a revisão não deixou achado Critical ou Required | Também: a recuperação foi conferida e o que observar depois de publicar está combinado |

**Custo esperado:** no Básico, uma sessão e nenhuma persona. No Padrão, uma Builder e uma ou duas personas. No Profundo, várias sessões e três ou mais personas.

**Como o projeto publica.** No começo do projeto, a Lead pergunta à pessoa se o merge na `main` publica (a hospedagem põe no ar cada merge) ou se a produção sai por uma release, uma tag `vX.Y.Z` feita como issue do plano. A resposta vai para `merge_publica`, no `processo/aprovacoes.json`, e para a seção Este projeto do `CLAUDE.md`. Integrar na `main` e publicar são passos diferentes: integrar junta o código à versão principal, e publicar põe essa versão no ar para quem usa.

### O que não se gasta

- **No Básico:** spec, plano, divisão em tarefas, Builder, personas, teste novo para o que não muda comportamento e auditoria.
- **No Padrão:** `security-auditor`, `doubt-driven-development` e a auditoria da Cloudflare, porque nenhuma área sensível está em jogo; sessões de guia que a tarefa não pede; a matriz completa do navegador.
- **Em qualquer trilha:** repetir uma verificação que já passou no mesmo commit, chamar duas personas para o mesmo recorte e rodar o leque inteiro num PR que só mudou a documentação.

Se, durante o trabalho, a tarefa tocar uma área sensível, ela sobe de trilha e a verificação acompanha. Economizar não é motivo para ficar na trilha mais rasa.

- **Spike:** registre a pergunta e como pretende respondê-la. Se a sondagem exigir uma ação externa ou risco relevante, leve essa ação ao portão correspondente. Código destinado a ficar segue a trilha de mudança.
- **Reclassifique antes de avançar.** Se a investigação ampliar o alcance ou revelar um risco, pause a ação afetada, atualize a justificativa e refaça o aceite e as aprovações aplicáveis. Se ainda faltar evidência para descartar um efeito grave, use a trilha mais profunda compatível com o risco.
- **Trilha e autorização são decisões distintas.** A trilha dimensiona o trabalho. Os [portões de aprovação](#portões-de-aprovação) dizem quem autoriza cada ação. Publicar continua exigindo autorização, mesmo no Básico: a do plano, quando a publicação está declarada numa issue aprovada, ou a da pessoa, quando não está. Se o merge dispara a publicação automática, a autorização vem antes do merge.

| Exemplo | Enquadramento |
|---|---|
| Trocar a cor de um botão local, dentro da identidade aprovada | **Básico.** Atualize apenas a tela afetada no desenho e no registro, se o design mudou. Confira a cor, o contraste e os estados afetados no navegador. Aceite curto no PR, sem spec, divisão de tarefas, revisão em cinco eixos ou auditoria de segurança. |
| Alterar uma cor compartilhada em várias telas ou criar um filtro numa listagem | **Padrão** se o alcance for conhecido e a volta for viável. Na cor compartilhada, confira contraste e estados nos usos afetados. No filtro, aprove o comportamento novo e teste resultados, estado vazio e filtros existentes. |
| Permitir exportação de dados de clientes, corrigir falha de autorização ou executar uma migração destrutiva em produção | **Profundo.** Confirme o alcance, aplique o mapa de riscos do guia do Architect, chame o `security-auditor` e, se houver publicação, uma Builder de CI e publicação, e passe pelo portão antes da ação. Na migração sem volta, registre a recuperação e a contenção possíveis. |

## Fase 0 · Descobrir a intenção

- **Entrada:** o pedido da pessoa, quase sempre incompleto.
- **Passos:** identifique o resultado esperado, para quem é e como saber que deu certo. Pergunte **uma coisa por vez**, de preferência com opções. Escreva de volta o entendimento em poucas linhas, separando o que a pessoa disse do que você supôs.
- **Resultado:** um entendimento que a pessoa reconhece e corrige.
- **Portão:** confirme com a pessoa quando houver ambiguidade relevante ou mudança do combinado. Um pedido explícito dentro do escopo aprovado pode servir de alvo para a Lead.

## Fase 1 · Referências e contexto

- **Entrada:** o entendimento da Fase 0.
- **Passos:** leia o que já existe (código, documentos, histórico). Se há uma referência externa (um site, um app), estude-a de verdade, com medições, e não de memória: veja [04](04-referencias-e-engenharia-reversa.md). Ache a referência pelo **título exato** que a pessoa citou.
- **Resultado:** um registro dos achados (o quê, como, valor, fonte).
- **Portão:** se o que você achou não bate com o que foi pedido, **pare e pergunte**.

## Fase 2 · Desenho e spec

- **Profundidade:** a dos passos 1 e 2 do [roteiro da tarefa](#roteiro-da-tarefa). A sequência completa abaixo vale para projetos novos e mudanças arquiteturais. Em uma correção sensível, concentre o desenho nos riscos e no plano de verificação.
- **Entrada:** entendimento e achados.
- **Ordem** ([decisão 015](../decisoes/015-requisitos-e-telas-antes-do-codigo.md)): **requisitos → identidade → telas → spec**, cada um com o seu portão; sem interface, **requisitos → spec**. Tudo é aprovado antes do plano, e portanto antes de qualquer código, inclusive do back.
- **Requisitos:** a Lead, com o guia do Product, no papel de engenheiro de requisitos ou PO, descreve cada requisito numa ficha de `processo/requisitos.md`, pelo [modelo de requisitos](../modelos/modelo-requisitos.md): história, regras de negócio, casos de erro, critérios de aceite, dependências, telas e o peso (valor, esforço, risco), com a prioridade proposta. A pessoa aprova a lista, os pesos e a ordem.
- **Identidade e todas as telas** (com interface): o Designer ([decisão 017](../decisoes/017-agente-designer.md)) começa **pedindo as referências da pessoa** (sites, apps, marcas e os formatos desejados), sem as quais não cria nada, e segue a ordem **referências → identidade → telas nos formatos desejados**, mobile-first quando há celular. Desenha no **FigCraft**, o app de desenho instalado na máquina, pelo servidor MCP dele ([decisão 045](../decisoes/045-figcraft-no-designer.md)), do token à tela, como manda o harness do Designer. A identidade tem o seu portão antes das telas. A cada aprovação, o registro entra no repositório por PR, em `processo/telas/`, e a linha `Telas:` da seção Este projeto do `CLAUDE.md` diz onde o desenho está. O registro é a fonte: toda mudança de tela começa no desenho e no registro, e o código segue só a versão registrada. Ferramenta de desenho paga é gatilho de custo.
- **Passos da spec:** use `spec-driven-development` (no Claude Code, `/agent-skills:spec`) quando a trilha exigir uma decisão escrita. A spec vai para `SPEC.md`, ou para `SPEC-<mudança>.md` quando muda uma spec existente, e cita os R-xx e as telas registradas em vez de repeti-los.
- **System design, estilo e stack** ([decisão 047](../decisoes/047-system-design-e-stack.md)): no projeto novo e na mudança arquitetural, a Lead faz o system design pelo guia do Architect (requisitos não funcionais em números e estimativa) e escolhe como distribuir o sistema e a stack. Cada projeto decide, num ADR; por dentro, todo projeto segue a Clean Architecture ([decisão 048](../decisoes/048-clean-code-e-clean-architecture.md)).
- **Metas de qualidade:** no projeto novo, use `constraint-driven-development` para registrar em `CONSTRAINTS.md` as metas que o CI cobra (cobertura, acessibilidade, desempenho, testes-guarda). Ninguém enfraquece uma meta para passar.
- **Mapa de riscos de segurança**, no desenho inicial e quando uma mudança afeta exposição ou controles. Use `security-and-hardening` para registrar em `processo/seguranca.md` quem usa, quais fronteiras são afetadas e quais controles viram critérios de aceite. A Lead conduz com o guia do Architect. [Revisão de segurança](03-skills-e-testes.md#revisão-de-segurança)
- **Resultado:** `processo/requisitos.md`, a identidade e as telas registradas em `processo/telas/` (com interface), o `SPEC.md` e o `CONSTRAINTS.md` versionados, com o mapa de riscos.
- **Portão:** a pessoa aprova, nesta ordem, os requisitos (com os pesos e a ordem), a identidade e todas as telas (com interface) e a spec escrita.

## Fase 3 · Plano

- **Profundidade:** a do passo 2 do [roteiro da tarefa](#roteiro-da-tarefa): no Básico, o aceite registrado; no Padrão, a issue completa; no Profundo, também a sequência, as dependências e como parar ou recuperar.
- **Entrada:** aceite confirmado e spec aprovada quando ela existir.
- **Passos:** separe em tarefas que entregam um resultado verificável. Cada tarefa indica dependências, arquivos permitidos, aceite e verificação esperada. Quando uma entrega exigir várias camadas, prefira um recorte que funcione de ponta a ponta. Antes de trabalho paralelo de Back e Front, feche o contrato conforme a regra deste método.
- **Resultado:** uma issue quando ela bastar. Para várias tarefas, use `planning-and-task-breakdown` (no Claude Code, `/agent-skills:plan`): o plano vai para `tasks/plan.md`, com a linha `Source spec:`. Cada tarefa vira uma issue, e o plano lista as issues em ordem. A issue registra o estado da sua tarefa.
- **Portão:** a pessoa aprova o plano de projeto novo, mudança arquitetural ou trabalho com gatilho. A Lead decide os passos dentro do que já foi aprovado e escolhe entre execução inline, sessões divididas e Orca. Toda sessão segue o seu harness em `modelos/agentes/`, na cópia do método ([decisão 029](../decisoes/029-alinhamento-dos-agentes.md)). Todas as sessões rodam no Claude Code ([decisão 024](../decisoes/024-so-claude-code.md)). Veja [Sessões e papéis](02-sessoes-e-papeis.md).

## Fases 4 a 6 · Executar cada tarefa

- **Entrada:** o plano aprovado (no Básico, o aceite registrado) e uma branch própria a partir da `main` atualizada.
- **Passos:** cada tarefa percorre os passos 3 a 6 do [roteiro da tarefa](#roteiro-da-tarefa), na profundidade da sua trilha ([decisão 043](../decisoes/043-fases-enxutas.md)): construir com o teste antes do código, verificar, revisar e integrar. Para comportamento ou bug, **veja o teste falhar pelo motivo certo** antes de escrever o mínimo para passar. Uma tarefa por sessão; as que não colidem correm em paralelo ([núcleo 02](02-sessoes-e-papeis.md)). Registre na issue o comando, o resultado e o ponto de retomada.
- **Revisão:** os relatórios das personas, juntados pela Lead, usam os rótulos de `code-review-and-quality`: **Critical** (bloqueia o merge), **Required** (corrigir antes do merge), **Optional** e **Nit**. Critical e Required são corrigidos com um teste que falha antes. Optional e Nit viram pendências registradas ou ficam a critério de quem construiu.
- **Integração:** o PR segue o modelo. Se a base mudou, atualize a branch e repita as verificações afetadas. Use commit de merge, preserve a branch remota e confira a `main` depois. Vale a [integração direta](#integração-direta).
- **Resultado:** cada tarefa pronta pela linha "Pronto quando" da sua trilha, com a `main` e o CI verdes.

## Integração direta

A Lead pode integrar sem pedir nova validação da pessoa quando o PR atende aos critérios da trilha e nenhuma autorização aplicável está pendente. A decisão se refere ao PR, ao commit revisado e ao efeito de integrá-lo.

### Critérios comuns de aceite

1. **Escopo.** O PR resolve o aceite registrado, toca os arquivos permitidos e informa a trilha. O efeito do merge, inclusive eventual publicação, foi conferido.
2. **Evidência.** As verificações esperadas da trilha passaram. O PR aponta o commit, o resultado e as evidências. Revisões exigidas pelo projeto ou pela trilha cobrem o mesmo estado da mudança.
3. **Estado do PR.** O PR está aberto, fora de rascunho, sem conflito e com as regras da branch atendidas. O CI esperado está presente e verde para o commit atual. Check ausente, pendente ou falho precisa ser resolvido.
4. **Achados.** Os Critical e Required estão resolvidos. Evidência indispensável em falta bloqueia o merge. Optional e Nit podem virar pendências registradas.
5. **Autorização.** Só [o que pede o aprovo da pessoa](#o-que-pede-o-aprovo-da-pessoa) espera a aprovação dela: a [do plano](#aprovação-pelo-plano), quando o PR segue sem desvio uma issue aprovada, ou o `aprovo #N` do PR; [o resto a Lead integra sozinha](#o-resto-a-lead-integra-sozinha) ([decisão 034](../decisoes/034-aprovacao-so-no-que-e-maior.md), que restringe a [032](../decisoes/032-lead-integra-sem-impacto.md)). O que muda o que será construído continua pedindo a aprovação do plano ou da issue antes, e ela cobre a integração das tarefas dele quando a evidência está completa, como no `/agent-skills:build auto`. A Lead para e leva à pessoa uma falha sem correção óbvia ou uma ambiguidade que a spec não resolve. Registre a autorização na issue ou no PR. Só vale a aprovação que chega pelo canal descrito em [O que vale como aprovação](#o-que-vale-como-aprovação).

| Trilha | Quando integrar direto | Exemplos |
|---|---|---|
| **Básico** | Escopo aprovado ou fora da lista do aprovo, alteração reversível, verificação focada da Lead e todos os critérios comuns. | Correção de texto, ajuste visual local ou documentação interna. |
| **Padrão** | Escopo aprovado ou fora da lista do aprovo, reversível, testes proporcionais e revisão independente de uma persona ou de outra sessão. | Correção que restaura comportamento combinado, refatoração interna protegida por testes ou campo opcional compatível dentro do contrato aprovado. |
| **Profundo** | O leque completo de personas, com o `security-auditor`, e contenção ou recuperação prevista. Na [lista do aprovo](#o-que-pede-o-aprovo-da-pessoa), a aprovação da pessoa: a issue aprovada no plano, quando o PR fica dentro dela, ou o `aprovo #N` daquele PR. Fora da lista, a Lead integra. | Mudança no workflow do CI, revisada pelo `security-auditor`, a Lead integra; correção de permissão espera o `aprovo #N`. |

### O que pede o aprovo da pessoa

A trilha diz quanto verificar; esta lista diz o que espera a pessoa ([decisão 034](../decisoes/034-aprovacao-so-no-que-e-maior.md)). Ela não é uma regra à parte: é como os [gatilhos](#portões-de-aprovação) aparecem num PR. Só estes PRs esperam a aprovação dela, em qualquer trilha. Quando o PR segue sem desvio uma issue que ela aprovou no plano, essa aprovação já vale ([Aprovação pelo plano](#aprovação-pelo-plano)). Fora disso, o PR espera o `aprovo #N`:

1. **Segurança:** autenticação, sessão e permissões; segredos e configuração de conta; a correção de uma vulnerabilidade ou de um incidente de segurança.
2. **Pagamentos** e cobrança.
3. **Dados:** dados pessoais e dados de quem usa; migração, transformação ou exclusão de dados.
4. **Contrato da API.**
5. **Publicação em produção:** o merge que publica, o deploy e a mudança num ambiente publicado.
6. **O que não se desfaz** com `git revert`: apagar dados, reescrever histórico, mudar uma conta.
7. **As regras do método e dos agentes:** a política, os hooks, o `CLAUDE.md`, os harnesses, o `CONSTRAINTS.md` e o workflow da política. Esta fica sempre, para que um agente não afrouxe o guarda que o vigia.

Os itens 1 a 4 e 7 saem do caminho dos arquivos: as áreas de `pedem_aprovacao`, em `processo/aprovacoes.json`. O item 5 sai de `merge_publica`. O que o caminho não mostra a Lead declara: uma vulnerabilidade, dados pessoais num arquivo comum, uma ação que não se desfaz.

**O PR diz se espera a pessoa.** Ele começa com a linha `**Sua aprovação:** precisa` ou `**Sua aprovação:** não precisa`, sempre com o motivo, e leva a etiqueta correspondente: `precisa-da-sua-aprovacao` ou `lead-integra`. O check "Política de integração" fica vermelho quando:
- falta a linha;
- a linha diz "não precisa" num PR que toca a lista;
- a etiqueta não confere com a linha.

### O resto a Lead integra sozinha

Todo PR fora da lista a Lead integra sem pedir aprovação, em qualquer trilha, mesmo fora do plano e mesmo quando a tarefa nasceu dela. Isso vale para um bug que ela achou, uma refatoração que o `code-reviewer` pediu ou um teste que faltava. Vale também para CI e infraestrutura (workflows, Docker, configuração de ambiente) e para o resto do Profundo. Em todos os casos, depois da verificação da trilha: no Profundo, o leque completo de personas, com o `security-auditor`, e a recuperação prevista. A condição é que o PR cumpra os critérios comuns acima (aceite, CI verde e a revisão da trilha no SHA verificado) e volte com `git revert`.

A Lead registra cada integração no PR e no resumo por marco, e a pessoa pode reverter qualquer uma. O que muda o que será construído (funcionalidade nova, critério de aceite novo, mudança de prioridade) continua pedindo a aprovação da pessoa antes, no plano ou na issue. Custo, risco aceito e as outras decisões dos [portões](#portões-de-aprovação) também continuam com ela. Na dúvida, a Lead sobe para a pessoa.

### Aprovação pelo plano

A pessoa aprova o escopo uma vez, no plano, e o que segue esse escopo anda sozinho ([decisão 041](../decisoes/041-aprovacao-pelo-plano.md)). A Lead roda o trabalho em loop: abre as Builders, revisa pela trilha e integra, inclusive nas áreas da [lista do aprovo](#o-que-pede-o-aprovo-da-pessoa). O processo é o mesmo em todo projeto. O que muda de uma tarefa para outra é a trilha, que diz quanto verificar.

1. **O plano é completo.** Cada issue traz o aceite, a trilha e os arquivos permitidos, em globs, no campo "Arquivos que a tarefa PODE tocar". Ela diz também se o merge publica ou faz algo sem volta. O `tasks/plan.md` lista as issues em ordem.
2. **A pessoa aprova** escrevendo `aprovo o plano` na sessão da Lead, ou `aprovo a issue #N` para uma issue só. O hook guarda cada issue com uma assinatura do texto dela. Uma issue editada depois perde a aprovação.
3. **O guarda confere o encaixe.** Um PR que fecha a issue (`Closes #N`) e só toca os arquivos permitidos dela fica coberto pelo plano. Se o merge publica (`merge_publica`), a issue também precisa declarar a publicação. A trilha não muda: no Profundo, o PR passa pelo leque completo de personas, com o `security-auditor`.
4. **O loop para e chama a pessoa só em três casos:**
   - **desvio** do escopo: arquivo fora da issue, critério de aceite novo, uma tarefa que não está no plano, a issue editada depois da aprovação;
   - **descoberta**: uma ambiguidade que a spec não resolve, uma falha sem correção óbvia, um caminho melhor que muda o plano;
   - **telas**, que a pessoa continua aprovando uma a uma.

No desvio, aquele PR espera o `aprovo #N`, e a Lead mostra à pessoa o que mudou. O resumo por marco lista tudo o que a Lead integrou.

**Espelho no Jira (opcional).** Se a linha Jira da seção Este projeto traz a chave de um projeto, a Lead espelha o plano numa sprint, com um ticket por issue, e move cada ticket conforme a tarefa anda, pelo servidor MCP oficial da Atlassian ([decisão 044](../decisoes/044-jira-como-espelho.md)). A fonte continua no GitHub: as issues, os PRs e a assinatura do plano. O Jira nunca é portão: uma falha nele não para o loop, e nada escrito nele vale como aprovação.

### Resultado da verificação

- **Bloqueada:** falta critério técnico, o PR mudou ou há achado bloqueante. Corrija e reavalie.
- **Aguarda aprovação:** os critérios técnicos foram atendidos, o PR está na [lista do aprovo](#o-que-pede-o-aprovo-da-pessoa) e falta autorização para a ação ou confirmação de que uma autorização se aplica. A Lead apresenta impacto e evidência à pessoa.
- **Integração direta:** critérios cumpridos e autorizações resolvidas. A Lead integra o commit verificado, confere a `main` e registra no PR e no resumo por marco.

Ao mudar o commit ou a base, confirme de novo as verificações e revisões afetadas. Se mudar escopo, risco ou efeito da ação, reclassifique e confira a autorização. Deploy automático exige, antes do merge, a publicação declarada no plano aprovado ou a autorização da pessoa, inclusive no Básico. Para o repositório do próprio método, a aprovação da pessoa por PR segue a regra do `CLAUDE.md`.

## Fase 7 · Publicar

- **Entrada:** `main` verde e a issue de publicação do plano (por exemplo, "Publicar v1"), marcada "Publica em produção".
- **Passos:** confirme a versão e o alvo da publicação. Para ajuste básico, verifique o ponto alterado após publicar e saiba como voltar. Amplie a verificação conforme o risco: configuração, endereço público, indexação, desempenho, acessibilidade, monitoramento e recuperação. Se houver dados fictícios de exemplo, **uma trava automática** impede a publicação enquanto eles existirem.
- **Auditoria completa de segurança:** antes da primeira publicação e após mudança relevante de exposição ou controles, a auditoria é uma issue do plano. Ela traz o escopo, a estimativa e as perguntas que o `advise.cjs` da `security-audit` da Cloudflare devolve, e a pessoa as responde ao aprovar o plano. Aprovar o plano autoriza a auditoria, e a Lead abre a sessão Auditoria. Achado `critical` ou `high`, confirmado ou ainda sem conferência, bloqueia a publicação, e uma auditoria incompleta não a libera. [Roteiro de segurança](03-skills-e-testes.md#revisão-de-segurança)
- **Resultado:** o produto no ar.
- **Portão:** aprovar o plano autoriza a publicação e a auditoria que ele declara ([decisão 043](../decisoes/043-fases-enxutas.md)). Publicar ou auditar fora do plano espera a pessoa. Se publicar for efeito do merge, a autorização vem antes de integrar. No Profundo, registre também o que observar após publicar e quando interromper ou reverter.

## Fase 8 · Manter

- **Passos:** registre pendências e decisões, atualize a memória do projeto, transforme cada erro em uma regra ou em um teste; o balanço do marco fica na Fase 9. Em incidentes, registre o impacto e escale para a pessoa. Priorize a dívida técnica por impacto, risco e esforço.
- **Resultado:** pendências visíveis (issues), a memória e a documentação em dia.

### Documentação do produto

A skill `metodo:project-showcase` faz três documentos, todos na identidade visual do projeto ([decisões 035](../decisoes/035-project-showcase-no-metodo.md) e [050](../decisoes/050-showcase-tres-documentos.md)):

- o **README**, que explica o projeto: o que faz, os termos técnicos, os fluxos e como começar;
- a **documentação técnica**, em `docs/technical/`: as regras de negócio com exemplos, a arquitetura, a operação e as decisões importantes, que apontam para os ADRs;
- a **documentação de quem usa**, em `docs/user/`, só quando o produto tem alguém usando uma interface: primeiros passos, uma página por tarefa e problemas comuns, em linguagem simples.

As decisões técnicas continuam em ADR, com `documentation-and-adrs`.

1. **Primeira versão.** A documentação é uma issue do plano, na trilha Básico, depois da primeira entrega que ela explica e antes da primeira publicação. A Lead diz no plano quais dos três documentos o projeto terá; aprovar o plano autoriza a issue. O PR traz os documentos, os diagramas, as demonstrações que fizerem sentido e o mapa `docs/showcase.json`, que liga cada seção ao código que ela explica. Com interface, a identidade visual e as capturas vêm de `processo/telas/`.
2. **Atualização.** Os hooks do plugin `metodo` leem o mapa. No início da sessão, informam as seções atrasadas. No `git push` e no `gh pr create`, recusam o comando até a seção ser conferida. Quem mudou o código atualiza a seção no mesmo PR, com a skill no modo `sync`.
3. **Limite.** O hook sabe que o código mudou, não se o texto está certo. A revisão do PR confere o texto. Publicar com a documentação atrasada é decisão da pessoa.

## Fase 9 · Fechamento (retrospectiva)

Ao fim de um projeto, ou de um marco grande, o método aprende com ele. É o que mantém este repositório vivo.

- **Passos:**
  1. A Lead revê issues e PRs e registra na memória do projeto o que funcionou, o que falhou e as medidas disponíveis. No Orca, pode consultar conversas com `orca search` (só leitura, com a autorização da pessoa).
  2. Incorpore aprendizados reutilizáveis em verificações, critérios de aceite ou ajustes do fluxo. Registre mudanças de regra em [decisões](../decisoes/_modelo-decisao.md).
  3. Quando houver alteração no método, leve-a por PR com `node scripts/verificar.mjs` verde e a justificativa registrada.
- **Resultado:** memória atualizada. Se o aprendizado se aplicar ao método, a Lead propõe o ajuste no núcleo.
- **Portão:** a pessoa aprova o PR do método, quando houver.

## Portões de aprovação

A pessoa participa só das aprovações com **impacto potencialmente grande**; as demais, a Lead aprova ([decisão 026](../decisoes/026-matriz-de-verificacao-e-aprovacao.md) e [decisão 032](../decisoes/032-lead-integra-sem-impacto.md)). Uma decisão é **da pessoa** quando aciona **pelo menos um gatilho**:

1. Muda **o que** será construído (escopo, critérios de aceite, prioridade).
2. É **difícil ou impossível de desfazer** (apaga dados, reescreve histórico, configuração de conta).
3. Atinge **usuários reais** (produção, publicação, dados de quem usa).
4. Custa **dinheiro ou muita cota** (serviço pago, nuvem, auditoria completa).
5. **Aceita um risco** de segurança ou de dados pessoais.
6. Muda **as regras do jogo** (harness, método, a Lead).

Sem gatilho, decide a Lead e registra na issue, no PR ou na memória do projeto. **Na dúvida, sobe para a pessoa.**

**Duas listas, não três.** As [áreas sensíveis](#áreas-sensíveis) dizem quanto verificar. Os gatilhos abaixo dizem o que espera a pessoa. A [lista do aprovo](#o-que-pede-o-aprovo-da-pessoa) é a forma que os gatilhos tomam num PR, A pessoa a aprova de uma vez, no plano, e PR por PR só no que sai dele ([Aprovação pelo plano](#aprovação-pelo-plano)).

| Fica com a pessoa | Passa para a Lead |
|---|---|
| Entendimento ainda ambíguo, requisitos novos (com pesos e ordem), spec e plano formais | Integrar um PR que atenda à [integração direta](#integração-direta), com nenhum gatilho pendente |
| A identidade e todas as telas (o desenho e o registro em `processo/telas/`); tela ou requisito novo no meio do projeto | Ajuste pequeno numa tela aprovada, que não muda fluxo, conteúdo nem identidade (espaço, alinhamento, quebra de texto), feito no desenho primeiro e registrado |
| Mudança de escopo ou de critério de aceite já aprovado | Aceite curto e passos da tarefa dentro do escopo |
| Contrato da API que **quebra** quem usa; migração que apaga ou transforma dados | Mudança **aditiva** no contrato (um campo novo opcional) |
| Serviço ou plano pago, recurso de nuvem, auditoria completa de segurança (a pessoa aprova quando aprova o plano que as traz) | Dependência gratuita e comum, refatoração interna, testes, documentação, correção de bug que não muda o comportamento combinado |
| Aceitar um risco; deixar aberto um achado de segurança Critical ou High; o PR da [lista do aprovo](#o-que-pede-o-aprovo-da-pessoa); incidente | Achados Optional e Nit (viram pendências ou ficam a critério de quem construiu) |
| Publicar ou rodar a auditoria fora do plano, mudar um ambiente publicado, reverter a produção | Abrir e fechar Builders e fazer as passagens por cota |
| Apagar dados, sessões ou branches não integradas (depois de ver o que será apagado); reescrever histórico, `push --force`, proteção, segredos, configuração de conta | Spikes e as dúvidas das sessões |

- **Resumo por marco:** a Lead lista o que aprovou sozinha, com os links para as issues e os PRs. A pessoa lê quando quiser e pode reverter qualquer item.
- **Parâmetros por projeto:** os ajustes da tabela ficam na seção "Este projeto" do `CLAUDE.md`. Quando a pessoa disser "isso a Lead pode decidir daqui para frente" (ou o contrário), a mudança fica anotada ali e na memória.
### O que vale como aprovação

- **Vale:** a pessoa escreve `aprovo #N` na sessão da Lead (no Orca, no terminal da Lead). O hook registra a aprovação do PR N no commit em que ele está naquele momento. Valem também `aprovo o plano`, que registra cada issue de `tasks/plan.md`, e `aprovo a issue #N`. As duas guardam a assinatura do texto da issue. Para o que não é um PR (um plano, uma spec, uma publicação fora do merge), vale a mensagem dela na sessão da Lead ou o portão do Orca resolvido com a resposta dela. A resposta precisa ser inequívoca: respostas como "parece bom", "acho que sim" ou "talvez" não aprovam.
- **Não vale sozinho:** comentário, rótulo, review ou aprovação no GitHub. Os agentes usam a mesma conta da pessoa, então um registro escrito por um agente fica igual a um escrito por ela.
- **Registro:** a Lead copia a aprovação para a issue ou o PR, com a data, o texto da pessoa e o que ela cobre. O registro documenta a aprovação, mas não a substitui.
- **Cobertura:** a aprovação é anterior à ação e cobre só o escopo e os efeitos registrados. Um commit novo no PR depois da aprovação pede aprovação de novo. Peça nova autorização se a próxima ação ficar fora dela.

### Como a regra é garantida

A regra não depende só da disciplina das sessões. Três camadas a fazem valer em todo projeto ([decisão 027](../decisoes/027-politica-de-integracao.md)):

1. **A política escrita.** `processo/aprovacoes.json` traduz as [áreas sensíveis](#áreas-sensíveis) em caminhos do projeto (migrações, autenticação, workflows, segredos, a própria política) e diz se o merge publica (`merge_publica`). O script `.github/scripts/politica-de-integracao.mjs` lê o PR e decide: a trilha declarada em "Impacto e motivo:" é coerente com os arquivos tocados? O PR precisa da aprovação da pessoa, pela lista `pedem_aprovacao`, pelo `merge_publica` ou pela linha "Sua aprovação:"? A etiqueta confere?
2. **O CI.** O workflow "Política de integração" roda esse script em todo PR, a partir da base do PR, para que um PR não afrouxe a própria checagem. PR sem trilha, ou que toca área sensível sem declarar Profundo, fica vermelho. O mesmo vale para o PR sem `Papel:` ou com um cenário fora do mapa ([núcleo 03](03-skills-e-testes.md#como-carregar-uma-skill)).
3. **Os hooks do Claude Code.** O plugin `metodo` liga três hooks, que valem em toda sessão de um projeto com `processo/aprovacoes.json`, porque quem os executa é o Claude Code, não o agente.
   - `registrar-aprovacao.mjs` registra as frases `aprovo #N`, `aprovo o plano` e `aprovo a issue #N` quando é a pessoa que escreve.
   - `registrar-skill.mjs` registra cada skill carregada pela ferramenta Skill e cada persona chamada ([decisão 033](../decisoes/033-skills-carregadas-de-fato.md)).
   - `guardar-integracao.mjs` só deixa passar `gh pr merge N --merge --match-head-commit <SHA>` quando a política aceita o PR, o SHA é o atual, o registro mostra as skills e as personas que o PR exige e, se a aprovação for necessária, ela existe para aquele commit. Aceita também a issue aprovada no plano com o mesmo texto.
   - O mesmo hook bloqueia o merge pela API, o `--delete-branch`, o push direto na `main`, o `push --force`, a escrita nos registros de aprovações e de skills e qualquer sessão que tente escrever a frase de aprovação.

Com a proteção da `main` disponível, torne obrigatórios os checks do CI e da "Política de integração" ([núcleo 05](05-git-github-e-ci.md#proteção-da-main)).

**Limites conhecidos:**
- As camadas evitam erro e excesso de uma sessão, mas não impedem quem contorne de propósito, por exemplo com uma chamada direta à API.
- Áreas que não aparecem no caminho do arquivo (dados pessoais num arquivo comum, entrada não confiável) dependem da trilha declarada e da revisão. Acrescente os caminhos do projeto à política sempre que um deles virar área sensível.
- **No repositório do método** nada disso muda: a pessoa aprova cada PR, como manda o `CLAUDE.md` dele.
