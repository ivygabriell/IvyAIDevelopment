# 01 · Fluxo de ponta a ponta

As dez fases (0 a 9) são a referência da ideia ao fechamento. O impacto da tarefa define a profundidade de cada fase. Antes de construir, defina o alvo e obtenha a aprovação de quem decide. Antes de concluir, mostre a evidência.

## Ciclo do Agent Skills

O método usa só duas fontes de skills ([decisão 023](../decisoes/023-addy-e-cloudflare-como-fontes.md)). O [Agent Skills](https://github.com/addyosmani/agent-skills) do Addy Osmani orienta todas as fases. A [`security-audit` da Cloudflare](https://github.com/cloudflare/security-audit-skill) faz a auditoria completa de segurança. Este núcleo não reescreve as skills: ele diz quando cada uma entra, quem decide e onde fica a evidência.

| Fase do IvyAIDevelopment | Prática do Addy | Entrega |
|---|---|---|
| 0–1 · Entender e investigar | `interview-me`, `idea-refine`, `context-engineering` e `source-driven-development`, conforme a lacuna | Intenção, estado atual e referências verificadas |
| 2 · Definir | `spec-driven-development`, `constraint-driven-development` e, se houver fronteira sensível, `security-and-hardening` | `SPEC.md`, `CONSTRAINTS.md` e riscos, conforme a trilha |
| 3 · Planejar | `planning-and-task-breakdown` | `tasks/plan.md` e uma issue por tarefa |
| 4 · Construir | `incremental-implementation` e `test-driven-development`; `doubt-driven-development` no Profundo | Um resultado verificável por tarefa, com evidência |
| 5 · Validar | `code-review-and-quality`, `code-simplification`; navegador, segurança ou desempenho conforme o risco | Parecer, resultados dos testes e pendências |
| 6 · Integrar | `git-workflow-and-versioning` | PR com CI verde e revisão no commit que será integrado |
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

A Lead classifica antes da implementação e registra na issue ou no PR, em uma linha, **trilha, razão, verificação e portão aplicável**. Considere o que pode mudar ou quebrar, quais usuários e sistemas podem sentir o efeito e como recuperar código, estado e dados. Analise o conjunto quando várias tarefas compõem a mesma entrega. O tamanho do diff não muda a trilha: ele só reduz o leque de revisão no Padrão (veja [Quanto verificar](#quanto-verificar)). A trilha diz quanto verificar; os [portões](#portões-de-aprovação) dizem quem aprova. As duas decisões usam a mesma lista de [áreas sensíveis](#áreas-sensíveis) ([decisão 026](../decisoes/026-matriz-de-verificacao-e-aprovacao.md)).

| Trilha | Quando usar | Como executar | Como validar |
|---|---|---|---|
| **Básico** | Ajuste localizado, reversível com `git revert` e dentro do que já foi aprovado. Sem mudança de comportamento combinado e sem tocar nenhuma área sensível: visual, texto, documentação, configuração local sem efeito. | Registre o objetivo e um aceite verificável. Faça direto em uma branch, com um PR. Para ajuste puramente visual, de texto ou documentação, confira a mudança antes e depois. | Evidência no ponto alterado e nos estados afetados, revisão focada da Lead e CI verde. A própria Lead pode executar e conferir em uma passagem separada. |
| **Padrão** | Comportamento novo ou corrigido, mudança compartilhada ou contrato aditivo, com alcance conhecido, volta por `git revert` e nenhuma área sensível. | Issue com critérios, escopo e passos curtos. Use spec de mudança quando houver uma decisão de desenho que precise ser aprovada. Divida em tarefas quando houver entregas independentes ou dependências a coordenar. | TDD para comportamento, suíte do projeto e revisão independente do que mudou e pode regredir. |
| **Profundo** | Toca uma área sensível, não se desfaz com `git revert`, atinge usuários reais ou a disponibilidade, é incidente ou vulnerabilidade plausível. Projeto novo e mudança arquitetural relevante também seguem esta trilha. | Antes da ação de risco, registre desenho ou plano proporcional, quem pode ser afetado, o pior efeito plausível e como conter ou recuperar. Para projeto novo e mudança arquitetural, siga requisitos, spec e plano das fases abaixo. | Revisão independente e especializada nos riscos relevantes. Em produção, valide em ambiente seguro quando possível, prepare a publicação e monitore o resultado. Ensaie a reversão ou confirme a recuperação disponível. A auditoria completa segue o portão da Fase 7. |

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

### Quanto verificar

A verificação cresce com o risco, não com o hábito. Cada linha diz o mínimo da trilha. Acima disso, a Lead só acrescenta com um motivo registrado.

| | Básico | Padrão | Profundo |
|---|---|---|---|
| Sessões | A Lead sozinha | A Lead e uma Builder | A Lead, a Builder e os guias e as personas do risco |
| Spec e plano | Aceite curto no PR | Issue com aceite; spec só se houver decisão de desenho a aprovar | Spec ou plano com riscos, contenção e recuperação |
| Testes | Antes e depois do ponto alterado e CI verde | TDD do comportamento, suíte, build e metas do `CONSTRAINTS.md` | Tudo do Padrão, mais caminhos de falha, repetição e retomada, e o ensaio da recuperação em ambiente seguro |
| Revisão | Verificação focada da Lead | `code-reviewer` e `test-engineer`. Se a mudança tem até 2 arquivos e menos de 50 linhas, só `code-reviewer` (o corte do `/agent-skills:ship` para dispensar o leque) | O leque completo: `code-reviewer`, `test-engineer` e `security-auditor`, mais `doubt-driven-development` nas decisões que não se desfazem |
| Personas de domínio | Nenhuma | `accessibility-auditor` se muda interação, formulário ou navegação; `web-performance-auditor` se uma meta de desempenho está em risco | As do risco, sempre que ele estiver no escopo |
| Navegador | O elemento e os estados afetados | Os estados e as larguras afetados | A matriz completa do núcleo 03 |
| Auditoria da Cloudflare | Nunca | Nunca | Só no portão da Fase 7: primeira publicação ou mudança relevante de exposição |
| Custo esperado | Uma sessão e nenhuma persona | Uma Builder e uma ou duas personas | Várias sessões e três ou mais personas |

### O que não se gasta

- **No Básico:** spec, plano, divisão em tarefas, Builder, personas, teste novo para o que não muda comportamento e auditoria.
- **No Padrão:** `security-auditor`, `doubt-driven-development` e a auditoria da Cloudflare, porque nenhuma área sensível está em jogo; sessões de guia que a tarefa não pede; a matriz completa do navegador.
- **Em qualquer trilha:** repetir uma verificação que já passou no mesmo commit, chamar duas personas para o mesmo recorte e rodar o leque inteiro num PR que só mudou a documentação.

Se, durante o trabalho, a tarefa tocar uma área sensível, ela sobe de trilha e a verificação acompanha. Economizar não é motivo para ficar na trilha mais rasa.

- **Spike:** registre a pergunta e como pretende respondê-la. Se a sondagem exigir uma ação externa ou risco relevante, leve essa ação ao portão correspondente. Código destinado a ficar segue a trilha de mudança.
- **Reclassifique antes de avançar.** Se a investigação ampliar o alcance ou revelar um risco, pause a ação afetada, atualize a justificativa e refaça o aceite e as aprovações aplicáveis. Se ainda faltar evidência para descartar um efeito grave, use a trilha mais profunda compatível com o risco.
- **Trilha e autorização são decisões distintas.** A trilha dimensiona o trabalho. Os [portões de aprovação](#portões-de-aprovação) dizem quem autoriza cada ação. Publicar um ajuste básico continua exigindo autorização da pessoa. Se o merge dispara a publicação automática, obtenha a autorização antes do merge.

| Exemplo | Enquadramento |
|---|---|
| Trocar a cor de um botão local, dentro da identidade aprovada | **Básico.** Atualize apenas a tela afetada no desenho e no registro, se o design mudou. Confira a cor, o contraste e os estados afetados no navegador. Aceite curto no PR, sem spec, divisão de tarefas, revisão em cinco eixos ou auditoria de segurança. |
| Alterar uma cor compartilhada em várias telas ou criar um filtro numa listagem | **Padrão** se o alcance for conhecido e a volta for viável. Na cor compartilhada, confira contraste e estados nos usos afetados. No filtro, aprove o comportamento novo e teste resultados, estado vazio e filtros existentes. |
| Permitir exportação de dados de clientes, corrigir falha de autorização ou executar uma migração destrutiva em produção | **Profundo.** Confirme o alcance, aplique o mapa de riscos do guia do Architect, chame o `security-auditor` e, se houver publicação, uma Builder de CI e publicação, e passe pelo portão antes da ação. Na migração sem volta, registre a recuperação e a contenção possíveis. |

### Perfil do projeto

O perfil diz quanto processo o projeto inteiro recebe, acima da trilha de cada tarefa ([decisão 041](../decisoes/041-aprovacao-pelo-plano.md)). A Lead pergunta na Fase 0 e grava em `"perfil"`, no `processo/aprovacoes.json`.

- **Pago:** um projeto feito para um cliente, que precisa sair da melhor maneira possível. Passa por todas as fases (requisitos, spec, telas, plano), mesmo quando o pedido parece pequeno. Nenhuma tarefa fica no Básico: o mínimo é o Padrão, com TDD e revisão independente. A auditoria completa de segurança roda antes da primeira publicação.
- **Interno** e **pessoal:** seguem as trilhas como estão, pelo risco de cada tarefa.

## Fase 0 · Descobrir a intenção

- **Entrada:** o pedido da pessoa, quase sempre incompleto.
- **Passos:** identifique o resultado esperado, para quem é e como saber que deu certo. Pergunte **uma coisa por vez**, de preferência com opções. Escreva de volta o entendimento em poucas linhas, separando o que a pessoa disse do que você supôs.
- **Projeto novo:** a Lead pergunta também o [perfil](#perfil-do-projeto) (pago, interno ou pessoal) e o [modo de aprovação](#modo-de-aprovação-do-projeto) (por PR ou pelo plano). Grava os dois em `processo/aprovacoes.json` e na seção Este projeto do `CLAUDE.md`.
- **Resultado:** um entendimento que a pessoa reconhece e corrige.
- **Portão:** confirme com a pessoa quando houver ambiguidade relevante ou mudança do combinado. Um pedido explícito dentro do escopo aprovado pode servir de alvo para a Lead.

## Fase 1 · Referências e contexto

- **Entrada:** o entendimento da Fase 0.
- **Passos:** leia o que já existe (código, documentos, histórico). Se há uma referência externa (um site, um app), estude-a de verdade, com medições, e não de memória: veja [04](04-referencias-e-engenharia-reversa.md). Ache a referência pelo **título exato** que a pessoa citou.
- **Resultado:** um registro dos achados (o quê, como, valor, fonte).
- **Portão:** se o que você achou não bate com o que foi pedido, **pare e pergunte**.

## Fase 2 · Desenho e spec

- **Profundidade:** no Básico, o aceite curto fecha o desenho. No Padrão, detalhe só a mudança e escreva uma spec se o desenho exigir decisão formal. A sequência completa abaixo vale para projetos novos e mudanças arquiteturais. Em uma correção sensível, concentre o desenho nos riscos e no plano de verificação.
- **Entrada:** entendimento e achados.
- **Ordem** ([decisão 015](../decisoes/015-requisitos-e-telas-antes-do-codigo.md)): **requisitos → identidade → telas → spec**, cada um com o seu portão; sem interface, **requisitos → spec**. Tudo é aprovado antes do plano, e portanto antes de qualquer código, inclusive do back.
- **Requisitos:** a Lead, com o guia do Product, no papel de engenheiro de requisitos ou PO, descreve cada requisito numa ficha de `processo/requisitos.md`, pelo [modelo de requisitos](../modelos/modelo-requisitos.md): história, regras de negócio, casos de erro, critérios de aceite, dependências, telas e o peso (valor, esforço, risco), com a prioridade proposta. A pessoa aprova a lista, os pesos e a ordem.
- **Identidade e todas as telas** (com interface): o Designer ([decisão 017](../decisoes/017-agente-designer.md)) começa **pedindo as referências da pessoa** (sites, apps, marcas de que ela gosta, e os formatos desejados: celular, tablet, desktop), sem as quais não cria nada, e segue a ordem **referências → identidade → telas nos formatos desejados**. Desenha no **Penpot**, pelo servidor MCP oficial dele ([decisão 028](../decisoes/028-agentes-enxutos-e-penpot.md)), seguindo o padrão **do token à tela**: 1) tokens (cores, tipografia, espaçamentos, em duas camadas), 2) componentes base com variantes e estados, 3) padrões (formulário, lista, vazio, erro), 4) todas as telas de cada requisito, com os estados (vazio, carregando, erro, sucesso), celular e desktop, e 5) o fluxo navegável. Com celular entre os formatos, vale o **mobile-first**: o celular é desenhado e construído primeiro, e depois a tela se adapta a tablet e desktop. A identidade (etapas 1 a 3, com logo, ícones e tom de voz) tem o seu portão antes das telas (etapas 4 e 5). A cada aprovação da pessoa, o registro entra no repositório por PR: `processo/telas/` com uma captura por tela e estado, a data e o caminho ou link do original, `processo/telas/tokens.json` com os tokens e o catálogo `processo/telas/design-system.md`, que a Builder transforma no design system do código. A linha `Telas:` da seção Este projeto do `CLAUDE.md` diz onde o desenho está. O registro é a fonte: toda mudança de tela começa no desenho e no registro, e o código segue só a versão registrada. Ferramenta de desenho paga é gatilho de custo.
- **Passos da spec:** use `spec-driven-development` (no Claude Code, `/agent-skills:spec`) quando a trilha exigir uma decisão escrita. A spec vai para `SPEC.md`, ou para `SPEC-<mudança>.md` quando muda uma spec existente, e cita os R-xx e as telas registradas em vez de repeti-los.
- **Metas de qualidade:** no projeto novo, use `constraint-driven-development` para registrar em `CONSTRAINTS.md` as metas que o CI cobra (cobertura, acessibilidade, desempenho, testes-guarda). Ninguém enfraquece uma meta para passar.
- **Mapa de riscos de segurança**, no desenho inicial e quando uma mudança afeta exposição ou controles. Use `security-and-hardening` para registrar em `processo/seguranca.md` quem usa, quais fronteiras são afetadas e quais controles viram critérios de aceite. A Lead conduz com o guia do Architect. [Revisão de segurança](03-skills-e-testes.md#revisão-de-segurança)
- **Resultado:** `processo/requisitos.md`, a identidade e as telas registradas em `processo/telas/` (com interface), o `SPEC.md` e o `CONSTRAINTS.md` versionados, com o mapa de riscos.
- **Portão:** a pessoa aprova, nesta ordem, os requisitos (com os pesos e a ordem), a identidade e todas as telas (com interface) e a spec escrita.

## Fase 3 · Plano

- **Profundidade:** o Básico segue com o aceite registrado. No Padrão, a issue basta quando há um único passo verificável. No Profundo, registre a sequência, dependências, verificações e como parar ou recuperar, conforme a ação.
- **Entrada:** aceite confirmado e spec aprovada quando ela existir.
- **Passos:** separe em tarefas que entregam um resultado verificável. Cada tarefa indica dependências, arquivos permitidos, aceite e verificação esperada. Quando uma entrega exigir várias camadas, prefira um recorte que funcione de ponta a ponta. Antes de trabalho paralelo de Back e Front, feche o contrato conforme a regra deste método.
- **Resultado:** uma issue quando ela bastar. Para várias tarefas, use `planning-and-task-breakdown` (no Claude Code, `/agent-skills:plan`): o plano vai para `tasks/plan.md`, com a linha `Source spec:`. Cada tarefa vira uma issue, e o plano lista as issues em ordem. A issue registra o estado da sua tarefa.
- **Portão:** a pessoa aprova o plano de projeto novo, mudança arquitetural ou trabalho com gatilho. A Lead decide os passos dentro do que já foi aprovado e escolhe entre execução inline, sessões divididas e Orca. Toda sessão segue o seu harness em `modelos/agentes/`, na cópia do método ([decisão 029](../decisoes/029-alinhamento-dos-agentes.md)). Todas as sessões rodam no Claude Code ([decisão 024](../decisoes/024-so-claude-code.md)). Veja [Sessões e papéis](02-sessoes-e-papeis.md).

## Fase 4 · Construir com TDD

- **Entrada:** aceite definido e plano aprovado quando aplicável, em branch própria a partir da `main` atualizada.
- **Passos:** execute uma tarefa por vez. Para comportamento ou bug, escreva o teste, **veja-o falhar pelo motivo certo** e escreva o mínimo para passar. Para ajuste básico, confira o aceite antes e depois. Rode as verificações da trilha e registre comando, resultado e ponto de retomada antes de seguir.
- **Resultado:** incremento verificado na branch, com desvio relevante registrado na issue.
- **Portão:** os testes macro verdes (veja [03](03-skills-e-testes.md)).

## Fase 5 · Validar

- **Entrada:** branch com as verificações previstas para a trilha verdes.
- **Passos:** confira os critérios de aceite, a referência e as evidências da trilha. No Básico, a revisão é a verificação focada da Lead. No Padrão e no Profundo, a Lead chama em paralelo as personas `code-reviewer` e `test-engineer`, mais `security-auditor`, `accessibility-auditor` ou `web-performance-auditor` conforme o risco, e junta os relatórios. Explore o navegador ou ambiente real nos pontos em que o risco pede.
- **Resultado:** os relatórios das personas, juntados pela Lead, com os rótulos de `code-review-and-quality`: **Critical** (bloqueia o merge), **Required** (corrigir antes do merge), **Optional** e **Nit**. Critical e Required são corrigidos com teste que falha antes; Optional e Nit viram pendências registradas ou ficam a critério de quem construiu.
- **Portão:** nenhum Critical ou Required em aberto.

## Fase 6 · Integrar

- **Entrada:** validação concluída.
- **Passos:** envie a branch e abra o PR com o modelo. Se a base mudou, atualize a branch e repita as verificações afetadas. Confirme CI e portões no commit que será integrado. Use commit de merge, preserve a branch remota e verifique a `main` após integrar.
- **Resultado:** a `main` com a mudança, suítes e CI verdes.
- **Portão:** aplique os [critérios de integração direta](#integração-direta). A Lead integra quando a evidência está completa e o PR está autorizado.

## Integração direta

A Lead pode integrar sem pedir nova validação da pessoa quando o PR atende aos critérios da trilha e nenhuma autorização aplicável está pendente. A decisão se refere ao PR, ao commit revisado e ao efeito de integrá-lo.

### Critérios comuns de aceite

1. **Escopo.** O PR resolve o aceite registrado, toca os arquivos permitidos e informa a trilha. O efeito do merge, inclusive eventual publicação, foi conferido.
2. **Evidência.** As verificações esperadas da trilha passaram. O PR aponta o commit, o resultado e as evidências. Revisões exigidas pelo projeto ou pela trilha cobrem o mesmo estado da mudança.
3. **Estado do PR.** O PR está aberto, fora de rascunho, sem conflito e com as regras da branch atendidas. O CI esperado está presente e verde para o commit atual. Check ausente, pendente ou falho precisa ser resolvido.
4. **Achados.** Os Critical e Required estão resolvidos. Evidência indispensável em falta bloqueia o merge. Optional e Nit podem virar pendências registradas.
5. **Autorização.** Só [o que pede o aprovo da pessoa](#o-que-pede-o-aprovo-da-pessoa) espera o `aprovo #N` dela, e no [modo pelo plano](#modo-de-aprovação-do-projeto) a issue aprovada que o PR segue sem desvio já o cobre; [o resto a Lead integra sozinha](#o-resto-a-lead-integra-sozinha) ([decisão 034](../decisoes/034-aprovacao-so-no-que-e-maior.md), que restringe a [032](../decisoes/032-lead-integra-sem-impacto.md)). O que muda o que será construído continua pedindo a aprovação do plano ou da issue antes, e ela cobre a integração das tarefas dele quando a evidência está completa, como no `/agent-skills:build auto`. A Lead para e leva à pessoa uma falha sem correção óbvia ou uma ambiguidade que a spec não resolve. Registre a autorização na issue ou no PR. Só vale a aprovação que chega pelo canal descrito em [O que vale como aprovação](#o-que-vale-como-aprovação).

| Trilha | Quando integrar direto | Exemplos |
|---|---|---|
| **Básico** | Escopo aprovado ou fora da lista do aprovo, alteração reversível, verificação focada da Lead e todos os critérios comuns. | Correção de texto, ajuste visual local ou documentação interna. |
| **Padrão** | Escopo aprovado ou fora da lista do aprovo, reversível, testes proporcionais e revisão independente de uma persona ou de outra sessão. | Correção que restaura comportamento combinado, refatoração interna protegida por testes ou campo opcional compatível dentro do contrato aprovado. |
| **Profundo** | O leque completo de personas, com o `security-auditor`, e contenção ou recuperação prevista. No modo por PR, na [lista do aprovo](#o-que-pede-o-aprovo-da-pessoa), o `aprovo #N` da pessoa para aquele PR, porque a aprovação do plano não basta. No [modo pelo plano](#modo-de-aprovação-do-projeto), a issue aprovada cobre o PR que fica dentro dela. Fora da lista, a Lead integra. | Mudança no workflow do CI, revisada pelo `security-auditor`, a Lead integra; correção de permissão espera o `aprovo #N`. |

### O que pede o aprovo da pessoa

A trilha diz quanto verificar; esta lista diz o que espera a pessoa ([decisão 034](../decisoes/034-aprovacao-so-no-que-e-maior.md)). Ela não é uma regra à parte: é como os [gatilhos](#portões-de-aprovação) aparecem num PR. No modo por PR, só estes PRs esperam o `aprovo #N` dela, em qualquer trilha. No modo pelo plano, a aprovação do plano cobre estes itens nas issues aprovadas ([Modo de aprovação do projeto](#modo-de-aprovação-do-projeto)):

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

### Modo de aprovação do projeto

O modo diz quando a pessoa aprova o que os [gatilhos](#portões-de-aprovação) pedem ([decisão 041](../decisoes/041-aprovacao-pelo-plano.md)). A Lead pergunta na Fase 0 e grava em `"modo"`, no `processo/aprovacoes.json`. Até lá, vale o modo por PR.

- **Por PR** (`"modo": "pr"`): cada PR da [lista do aprovo](#o-que-pede-o-aprovo-da-pessoa) espera o `aprovo #N` da pessoa, mesmo quando segue o plano.
- **Pelo plano** (`"modo": "plano"`): a pessoa aprova o plano uma vez, e a Lead roda o trabalho em loop. Abre as Builders, revisa pela trilha e integra, inclusive nas áreas sensíveis.
  1. **O plano é completo.** Cada issue traz o aceite, a trilha e os arquivos permitidos, em globs, no campo "Arquivos que a tarefa PODE tocar". Ela diz também se o merge publica ou faz algo sem volta. O `tasks/plan.md` lista as issues em ordem.
  2. **A pessoa aprova** escrevendo `aprovo o plano` na sessão da Lead, ou `aprovo a issue #N` para uma issue só. O hook guarda cada issue com uma assinatura do texto dela. Uma issue editada depois perde a aprovação.
  3. **O guarda confere o encaixe.** Um PR que fecha a issue (`Closes #N`) e só toca os arquivos permitidos dela fica coberto pelo plano. Se o merge publica (`merge_publica`), a issue também precisa declarar a publicação. A trilha não muda: no Profundo, o PR passa pelo leque completo de personas, com o `security-auditor`.
  4. **O loop para e chama a pessoa só em três casos:**
     - **desvio** do plano: arquivo fora da issue, critério de aceite novo, uma tarefa que não está no plano, a issue editada depois da aprovação;
     - **descoberta**: uma ambiguidade que a spec não resolve, uma falha sem correção óbvia, um caminho melhor que muda o plano;
     - **telas**, que a pessoa continua aprovando uma a uma.

  Um desvio volta ao modo por PR para aquele PR: a política pede o `aprovo #N`, e a Lead mostra à pessoa o que mudou. O resumo por marco lista tudo o que a Lead integrou.

### Resultado da verificação

- **Bloqueada:** falta critério técnico, o PR mudou ou há achado bloqueante. Corrija e reavalie.
- **Aguarda aprovação:** os critérios técnicos foram atendidos, o PR está na [lista do aprovo](#o-que-pede-o-aprovo-da-pessoa) e falta autorização para a ação ou confirmação de que uma autorização se aplica. A Lead apresenta impacto e evidência à pessoa.
- **Integração direta:** critérios cumpridos e autorizações resolvidas. A Lead integra o commit verificado, confere a `main` e registra no PR e no resumo por marco.

Ao mudar o commit ou a base, confirme de novo as verificações e revisões afetadas. Se mudar escopo, risco ou efeito da ação, reclassifique e confira a autorização. Deploy automático exige autorização de publicação antes do merge, inclusive no Básico. Para o repositório do próprio método, a aprovação da pessoa por PR segue a regra do `CLAUDE.md`.

## Fase 7 · Publicar

- **Entrada:** `main` verde.
- **Passos:** confirme a versão e o alvo da publicação. Para ajuste básico, verifique o ponto alterado após publicar e saiba como voltar. Amplie a verificação conforme o risco: configuração, endereço público, indexação, desempenho, acessibilidade, monitoramento e recuperação. Se houver dados fictícios de exemplo, **uma trava automática** impede a publicação enquanto eles existirem.
- **Auditoria completa de segurança:** antes da primeira publicação e após mudança relevante de exposição ou controles, a Lead propõe o escopo da `security-audit` da Cloudflare e, com a aprovação, abre a sessão Auditoria. A auditoria custa cota e abre muitos subagentes, então a pessoa aprova o escopo e a estimativa ou registra a dispensa. Achado `critical` ou `high`, confirmado ou ainda sem conferência, bloqueia a publicação, e uma auditoria incompleta não a libera. [Roteiro de segurança](03-skills-e-testes.md#revisão-de-segurança)
- **Resultado:** o produto no ar.
- **Portão:** a pessoa autoriza a publicação. Se publicar for efeito do merge, esse portão vem antes de integrar. No Profundo, registre também o que observar após publicar e quando interromper ou reverter.

## Fase 8 · Manter

- **Passos:** registre pendências e decisões, atualize a memória do projeto, faça uma retrospectiva curta dos erros e transforme cada erro em uma regra ou em um teste. Em incidentes, registre o impacto e escale para a pessoa. Priorize a dívida técnica por impacto, risco e esforço.
- **Resultado:** pendências visíveis (issues), a memória e a documentação em dia.

### Documentação do produto

O README e a pasta `docs/` explicam o produto em texto e em imagem, com a skill `metodo:project-showcase` ([decisão 035](../decisoes/035-project-showcase-no-metodo.md)). As decisões técnicas continuam em ADR, com `documentation-and-adrs`.

1. **Primeira versão.** Depois da primeira entrega integrada, a Lead abre uma issue de documentação, na trilha Básico. O PR traz o README, os diagramas, as demonstrações que fizerem sentido e o mapa `docs/showcase.json`, que liga cada seção ao código que ela explica. Com interface, a identidade visual vem de `processo/telas/`.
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

**Duas listas, não três.** As [áreas sensíveis](#áreas-sensíveis) dizem quanto verificar. Os gatilhos abaixo dizem o que espera a pessoa. A [lista do aprovo](#o-que-pede-o-aprovo-da-pessoa) é a forma que os gatilhos tomam num PR, e o [modo do projeto](#modo-de-aprovação-do-projeto) diz se ela é aprovada PR por PR ou de uma vez, no plano.

| Fica com a pessoa | Passa para a Lead |
|---|---|
| Entendimento ainda ambíguo, requisitos novos (com pesos e ordem), spec e plano formais | Integrar um PR que atenda à [integração direta](#integração-direta), com nenhum gatilho pendente |
| A identidade e todas as telas (o desenho e o registro em `processo/telas/`); tela ou requisito novo no meio do projeto | Ajuste pequeno numa tela aprovada, que não muda fluxo, conteúdo nem identidade (espaço, alinhamento, quebra de texto), feito no desenho primeiro e registrado |
| Mudança de escopo ou de critério de aceite já aprovado | Aceite curto e passos da tarefa dentro do escopo |
| Contrato da API que **quebra** quem usa; migração que apaga ou transforma dados | Mudança **aditiva** no contrato (um campo novo opcional) |
| Serviço ou plano pago, recurso de nuvem, auditoria completa de segurança | Dependência gratuita e comum, refatoração interna, testes, documentação, correção de bug que não muda o comportamento combinado |
| Aceitar um risco; deixar aberto um achado de segurança Critical ou High; o PR da [lista do aprovo](#o-que-pede-o-aprovo-da-pessoa); incidente | Achados Optional e Nit (viram pendências ou ficam a critério de quem construiu) |
| Publicar, mudar um ambiente publicado, reverter a produção | Abrir e fechar Builders e fazer as passagens por cota |
| Apagar dados, sessões ou branches não integradas (depois de ver o que será apagado); reescrever histórico, `push --force`, proteção, segredos, configuração de conta | Spikes e as dúvidas das sessões |

- **Resumo por marco:** a Lead lista o que aprovou sozinha, com os links para as issues e os PRs. A pessoa lê quando quiser e pode reverter qualquer item.
- **Parâmetros por projeto:** os ajustes da tabela ficam na seção "Este projeto" do `CLAUDE.md`. Quando a pessoa disser "isso a Lead pode decidir daqui para frente" (ou o contrário), a mudança fica anotada ali e na memória.
### O que vale como aprovação

- **Vale:** a pessoa escreve `aprovo #N` na sessão da Lead (no Orca, no terminal da Lead). O hook registra a aprovação do PR N no commit em que ele está naquele momento. No modo pelo plano, valem também `aprovo o plano`, que registra cada issue de `tasks/plan.md`, e `aprovo a issue #N`. As duas guardam a assinatura do texto da issue. Para o que não é um PR (um plano, uma spec, uma publicação fora do merge), vale a mensagem dela na sessão da Lead ou o portão do Orca resolvido com a resposta dela. A resposta precisa ser inequívoca: respostas como "parece bom", "acho que sim" ou "talvez" não aprovam.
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
   - `guardar-integracao.mjs` só deixa passar `gh pr merge N --merge --match-head-commit <SHA>` quando a política aceita o PR, o SHA é o atual, o registro mostra as skills e as personas que o PR exige e, se a aprovação for necessária, ela existe para aquele commit. No modo pelo plano, aceita também a issue aprovada com o mesmo texto.
   - O mesmo hook bloqueia o merge pela API, o `--delete-branch`, o push direto na `main`, o `push --force`, a escrita nos registros de aprovações e de skills e qualquer sessão que tente escrever a frase de aprovação.

Com a proteção da `main` disponível, torne obrigatórios os checks do CI e da "Política de integração" ([núcleo 05](05-git-github-e-ci.md#proteção-da-main)).

**Limites conhecidos:**
- As camadas evitam erro e excesso de uma sessão, mas não impedem quem contorne de propósito, por exemplo com uma chamada direta à API.
- Áreas que não aparecem no caminho do arquivo (dados pessoais num arquivo comum, entrada não confiável) dependem da trilha declarada e da revisão. Acrescente os caminhos do projeto à política sempre que um deles virar área sensível.
- **No repositório do método** nada disso muda: a pessoa aprova cada PR, como manda o `CLAUDE.md` dele.
