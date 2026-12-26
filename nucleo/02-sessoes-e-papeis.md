# 02 · Sessões e papéis

Uma sessão **Lead** define, valida e integra. Sessões **Builders** constroem tarefas isoladas quando o trabalho pede divisão. A [trilha de impacto](01-fluxo-de-ponta-a-ponta.md#impacto-da-tarefa) determina a profundidade da validação.

## Quando abrir uma Builder

A Lead abre uma Builder para cada **issue pronta** que não colide com outra aberta, sem número fixo, até o primeiro aviso de cota ([Limites e custo](#limites-e-custo), [decisão 039](../decisoes/039-sessoes-em-paralelo.md)).

Não abra uma Builder quando:

- a tarefa é Básico: a Lead faz direto numa branch e confere o resultado numa passagem separada;
- a tarefa mexe nos mesmos arquivos de outra aberta: ela espera a outra ser integrada;
- o projeto não tem testes nem CI: monte isso primeiro, porque dividir sem rede de segurança multiplica os erros;
- o alvo ainda não foi aprovado: dividir antes de saber o que construir só espalha a confusão.

## Papéis

| | Lead (principal) | Builder (uma sessão por issue) |
|---|---|---|
| Missão | Definir, validar e integrar | Construir uma tarefa |
| Escreve código | Ajustes básicos e correções pequenas da própria validação | Sim, só nos arquivos permitidos |
| Cria tarefas e critérios de aceite | Sim | Não: segue a issue |
| Branch e PR | Coordena e mantém | Uma branch e um PR por tarefa |
| Testes | Valida o aceite e explora conforme a trilha | Executa e registra as verificações da trilha |
| Merge na `main` | **Só ela integra** | **Nunca** |
| Fala com a pessoa | Sim; reúne todas as dúvidas num lugar só | Não; sobe a dúvida para a Lead |

## Ciclo de uma tarefa

1. A Lead classifica o impacto e registra o aceite e a verificação. No Básico, pode usar o próprio PR como registro. Ao delegar, registra a tarefa na issue com os arquivos permitidos e proibidos.
2. A Lead ou a Builder trabalha em branch própria. Quando há Builder em sessão separada, ela cria a worktree com `nova-tarefa.sh`.
3. Quem constrói usa TDD para mudança de comportamento ou correção de bug e registra as verificações da trilha.
4. Antes do PR, atualiza a branch com a `main`, repete as verificações afetadas e abre o PR com `Closes #N` quando houver issue.
5. A Lead valida conforme a trilha e confere o CI. Veja [Testes e auditoria](03-skills-e-testes.md). A sessão principal abre como Lead com `/metodo:lead`, do plugin, ou com o [prompt da Lead](../modelos/prompt-lead.md).
6. A Lead aplica os [critérios de integração direta](01-fluxo-de-ponta-a-ponta.md#integração-direta) e confere os gatilhos pendentes. Quando o merge publica automaticamente, a autorização de publicação vem antes. Registre a decisão e, após integrar, confira a `main` e o CI. Preserve a branch remota e siga a regra de remoção da worktree.

## Ciclo de um bug

Um bug é um comportamento que diverge do combinado (critério de aceite, contrato, referência). Ele segue o ciclo da tarefa, com estes passos a mais ([decisão 014](../decisoes/014-fluxo-de-correcao-de-bugs.md)):

1. **Registro.** Quem acha (a pessoa, uma sessão, o monitoramento) abre uma **issue de bug** com o [formulário de bug](../modelos/issue-bug.yml): o que aconteceu, o que era esperado, os passos para reproduzir, onde e a evidência, sem dado pessoal de usuário.
2. **Triagem pela Lead** pelo [impacto e os portões](01-fluxo-de-ponta-a-ponta.md#impacto-da-tarefa):
   - **Incidente** (produção fora do ar, dados de usuários, segurança): segue o Profundo e vai para a pessoa na hora, com o impacto e a contenção.
   - **Bug comum:** use no mínimo o Padrão para regressões de comportamento. A Lead encaixa na prioridade já aprovada e abre a Builder da issue. Mudança da prioridade combinada vai à pessoa.
   - **Antes de entregar**, a Lead completa a issue como numa tarefa: arquivos permitidos e proibidos, plano e passo (ou "sem plano" e o motivo). Com isso a Builder trabalha sem deduzir permissões, e uma passagem por cota encontra tudo na issue.
   - **Não é bug** (é pedido novo): vira tarefa, e mudar o que será construído é da pessoa.
3. **Dono.** A Lead abre a Builder, com o nome de sempre (`Builder #31 · login-expira`) e a branch `fix/31-login-expira`.
4. **Correção**: reproduzir; achar a **causa raiz**, não o sintoma; escrever um teste que **falha por causa do bug**; a correção mínima; a suíte inteira. O teste fica para sempre, e o mesmo bug não volta.
5. **Bug achado no meio de outra tarefa:** dentro do escopo da tarefa, a Builder corrige ali; **fora do escopo**, abre uma **issue nova** de bug e segue a tarefa dela, sem crescer.
6. **Validação e merge:** a Lead confere o comportamento combinado e repete os passos que reproduziam o bug. A revisão independente segue a trilha. Sem gatilho, a Lead integra sozinha. Ela espera a pessoa quando a correção está na [lista do aprovo](01-fluxo-de-ponta-a-ponta.md#o-que-pede-o-aprovo-da-pessoa) (segurança, pagamentos, dados, contrato da API, o que não se desfaz, as regras), que espera o `aprovo #N`. A publicação em produção também espera a pessoa.
7. **Aprendizado (Fases 8 e 9):** se a causa foi o processo (uma regra que faltou, uma verificação que não existia), registre a causa na memória do projeto e proponha a verificação que previne a regressão.

**Correção urgente** (incidente em produção): a pessoa decide entre **reverter** a última publicação, quase sempre o mais rápido e seguro, e corrigir à frente. A correção à frente segue o mesmo ciclo, só com prioridade: o teste que reproduz o bug continua vindo antes da correção, e a publicação continua sendo um portão da pessoa. Depois, a retrospectiva do incidente vai para a memória do projeto.

## Comunicação

- **Issues** são a fila de tarefas e o registro; **etiquetas** mostram o estado (`tarefa`, `precisa-validação`, `bloqueada`, e uma por área).
- A Builder comenta na issue ao terminar uma fase e quando precisa de decisão; a Lead responde ali.
- **Pontos de controle:** se a tarefa tem fases (por exemplo, auditoria e depois refatoração), a Builder **para** ao fim de cada fase e espera a aprovação.
- A pessoa conversa só com a Lead.

## Propriedade de arquivos e conflitos

- Regra: duas tarefas abertas **não tocam o mesmo arquivo**. Cada issue lista o que **pode** e o que **não pode** ser tocado; se as listas se cruzam, as tarefas rodam em sequência.
- Mantenha uma lista dos **pontos quentes** do projeto (arquivos que mudam o tempo todo: layout principal, arquivos de configuração e de textos, testes-guarda).
- Antes do PR, a Builder traz a `main` para a branch e roda tudo de novo. Branch velha é a causa número um de conflito.

## Worktrees e portas

Uma **worktree** é uma segunda pasta do mesmo repositório, em outra branch, sem clonar de novo. Cada tarefa tem a sua, fora da pasta do projeto, com o seu próprio `node_modules` (ou equivalente) e a sua própria pasta de build. Atribua portas por faixa (por exemplo, a Lead na 3000, o preview na 3001 e as tarefas de 3010 a 3099) para os servidores não colidirem. Os scripts em [modelos](../modelos/) automatizam a criação e a remoção.

## Limites e custo

- **Sem limite fixo de sessões** ([decisão 039](../decisoes/039-sessoes-em-paralelo.md)). A Lead abre, ao mesmo tempo, uma Builder para cada **issue pronta**: as dependências já foram integradas, o contrato está fechado quando há um, e a tarefa **não colide** com nenhuma tarefa aberta. Cada Builder constrói a sua issue com `/agent-skills:build`, num PR, com o contexto limpo, e termina quando a Lead integra o PR.
- **O que é colidir:** as listas de arquivos permitidos se cruzam; as duas tarefas tocam um **ponto quente** (dependências da raiz e o lockfile, migração, configuração de CI e os pontos quentes da lista do projeto); ou dividem estado (o mesmo banco de teste, a mesma conta externa). A tarefa que colide espera a outra ser integrada. O Designer, a Auditoria e os guias em sessão própria seguem a mesma regra; as personas não contam, porque são subagentes da Lead.
- **O limite é a cota, não um número.** No primeiro aviso de limite de uso ou de taxa, a Lead para de abrir sessões. As abertas terminam ou passam a tarefa como na passagem por cota.
- **A revisão acompanha:** a Lead revisa cada PR quando ele chega, na ordem das dependências, com as personas em paralelo. Depois de cada merge, as Builders abertas trazem a `main` antes de pedir a revisão.
- A Lead fica **enxuta**: não relê o projeto inteiro, valida o que mudou e o que pode ter quebrado.
- Tarefa pequena não precisa de sessão própria.
- Dentro de **uma** sessão também dá para paralelizar com subagentes; isso é outra coisa: os subagentes não têm memória da conversa e devolvem um relatório.

## Modos de falha

| Falha | Causa | Como evitar |
|---|---|---|
| Duas tarefas mexeram no mesmo arquivo | Listas de arquivos não conferidas | A Lead confere as listas ao abrir cada issue; tarefas que se cruzam vão em sequência |
| A cota acabou com várias sessões abertas | A Lead seguiu abrindo sessões | No primeiro aviso de limite, a Lead para de abrir sessões; as abertas passam a tarefa como na passagem por cota |
| Branch desatualizada gerou conflito | A Builder não trouxe a `main` | Regra do passo 6 do Builder ("Confira antes do PR"); com a proteção da `main` ativa, o GitHub também exige a branch em dia |
| A Builder perguntou à pessoa | Prompt sem a regra | O [prompt](../modelos/prompt-builder.md) manda subir a dúvida para a Lead |
| "CI verde" aceito como prova | Validação superficial | O checklist da Lead exige abrir o navegador e comparar com os critérios |
| A Lead virou gargalo | Valida demais, relê tudo | Foco no que mudou; critérios de aceite objetivos desde a issue |
| A construção começou sem o alvo aprovado | Faltou o ponto de controle | A Lead só abre a Builder de uma issue que está no plano aprovado |
| Sessão apagada com trabalho dentro | Limpeza sem listar antes | Listar, mostrar o que será apagado e só então confirmar |

## Com o Orca

O [Orca](https://github.com/stablyai/orca) coordena vários agentes de código, cada um na sua worktree, e faz por comando a orquestração que antes era manual. O mapa é direto: **a Lead coordena no Orca e cada agente supervisionado é uma Builder** ([decisão 006](../decisoes/006-desenvolvimento-orquestrado-com-o-orca.md)). Este modo entrou aprovado pela pessoa, **sem caso real**; o primeiro projeto feito com ele confirma ou corrige esta seção.

| Sessões abertas à mão | Com o Orca |
|---|---|
| A pessoa abre uma sessão por tarefa e cola o [prompt da Builder](../modelos/prompt-builder.md) | A Lead abre o agente na worktree com `orca orchestration worker-start --agent claude`, com o modelo e o esforço da tabela do harness da Lead pela trilha, passando a especificação da tarefa |
| `nova-tarefa.sh` cria a worktree | O Orca cria a worktree (`worker-start --worktree new-child`, ou `orca worktree create`) |
| A Builder comenta na issue, e a Lead acompanha pelo `gh issue view --comments` ([decisão 049](../decisoes/049-papeis-e-sessoes.md)) | O agente pergunta com `orca orchestration ask` e espera; a Lead responde com `orca orchestration reply` |
| A pessoa acompanha cada terminal | A Lead espera com `orca orchestration check --wait` e o painel do Orca avisa quando um agente termina |
| Portão humano: a sessão para e espera no chat | A Lead cria um portão (`orca orchestration gate-create`) e só o resolve (`gate-resolve`) com a resposta da pessoa |
| `remover-tarefa.sh` remove a worktree | A Lead libera o agente (`worker-release`) e o Orca remove a worktree (`orca worktree rm`) |

**Responsabilidades no Orca:** a Lead classifica o impacto, delega quando necessário, valida a entrega e integra. Builders terminam com PR e CI verde. Uma tarefa delegada tem issue e worktree próprias. Deploy, ação irreversível e merge com gatilho exigem a autorização da pessoa.

**Todo agente é uma sessão do Claude Code** (seção "Claude Code e passagens", abaixo). O Orca também abre outros agentes, mas eles não leem o `CLAUDE.md` do projeto e ficam fora do método.

**Ciclo de uma tarefa:**

1. Para delegar, a Lead abre a issue e cria a tarefa no Orca com a especificação padrão do [prompt da Lead](../modelos/prompt-lead-orca.md) (trilha e motivo, objetivo, requisitos (R-xx), telas em `processo/telas/` quando aplicáveis, aceite, arquivos permitidos e proibidos e verificações, `Closes #N`).
2. O agente constrói, atualiza a branch com a `main`, roda as verificações da trilha, envia a branch, abre o PR e avisa o fim (`worker_done`). Dúvidas ou mudança de alcance vão para a Lead com `ask`.
3. A Lead aplica os critérios de integração direta e verifica os gatilhos. Cria portão para autorização aplicável pendente. Registra decisões diretas no resumo por marco.
4. Com a evidência completa e os portões resolvidos, integra o SHA verificado, confere a `main` e o CI e libera o agente.

**Limite de sessões:** o mesmo de [Limites e custo](#limites-e-custo): uma Builder por issue pronta, sem colisão, até o aviso de cota.

**Na Fase 9:** as conversas dos agentes ficam pesquisáveis com `orca search`; a sessão do método pode consultá-las (só leitura, com a autorização da pessoa) para recuperar correções feitas durante o trabalho.

**O que observar no primeiro projeto:** se algum agente perguntou direto à pessoa em vez de usar `ask`; se os portões seguraram de fato o merge e o deploy; quantos agentes deu para acompanhar; se os scripts de worktree ainda fazem falta.

### Claude Code e passagens

**Todas as sessões rodam no Claude Code** ([decisão 024](../decisoes/024-so-claude-code.md)): a Lead, o Designer, as Builders e os revisores. A Lead usa sempre o `claude-opus-5-6`. As outras sessões e os subagentes usam o modelo da tabela de sessões do harness da Lead, escolhido pela trilha da tarefa ([decisão 037](../decisoes/037-modelo-pela-complexidade.md)). No Orca, toda sessão abre com `--agent claude --model <modelo>`, e cada uma lê o `CLAUDE.md` do projeto no início.

- **Revisão independente:** no Padrão e no Profundo, o PR recebe a revisão de uma persona do Agent Skills (`code-reviewer`, `test-engineer` e as outras, conforme o risco) ou de outra sessão com contexto limpo. Nunca da sessão que construiu. No Básico, a revisão focada da Lead basta.
- **Passagem quando a cota acaba no meio da tarefa:** a Builder faz commit, envia a branch e **comenta na issue onde parou** e qual é o próximo passo. Quando a cota volta, a Lead abre outra sessão na **mesma branch**, e ela continua a partir do comentário e do campo "Plano e passo" da issue. O estado vive no Git e na issue, nunca só na conversa.
- **Contrato primeiro, quando back e front correm em paralelo.** Antes da primeira tarefa de construção, uma tarefa fecha o **contrato da API** num arquivo do repositório (`processo/contrato-api.md`, ou o formato que a stack pedir, como OpenAPI), e a pessoa aprova num portão. Depois, o contrato só muda por uma tarefa própria: a mudança que quebra quem usa passa por um portão da pessoa; a aditiva (um campo novo opcional), pela Lead. Cada lado tem a sua pasta (por exemplo, `back/` e `front/`, decididas na Fase 2), e os **arquivos comuns** (CI, dependências da raiz, contrato, memória do projeto) têm um dono só, nunca duas tarefas ao mesmo tempo.
- **Medição.** A memória do projeto anota, por tarefa, o modelo de cada sessão, quantas sessões em paralelo havia, as colisões que escaparam da conferência, as passagens, se houve retrabalho e por quê, e o consumo.

**O que observar no primeiro projeto:** quantas passagens houve e se alguma perdeu trabalho; se a revisão independente achou o que a Builder não achou; quantas sessões em paralelo a cota aguentou.

### Sessões e harnesses

Cada papel tem um harness, e o harness é a fonte de regras do papel: os prompts só apontam para ele ([decisão 029](../decisoes/029-alinhamento-dos-agentes.md)). O gerador instala os harnesses em todo projeto. [Decisão sobre os harnesses](../decisoes/020-harnesses-agent-skills.md)

**Orquestração de um nível** ([decisão 023](../decisoes/023-addy-e-cloudflare-como-fontes.md)), como no Agent Skills: a Lead é a sessão principal. Ela abre cada sessão e junta os pareceres. Nenhuma sessão abaixo dela abre outras, e ninguém só repassa trabalho. Quem constrói uma tarefa é uma Builder, com um harness único que tem uma seção por tipo de tarefa (API e dados, interface, CI e publicação). O Designer entrega as telas. Product e Architect são guias que a Lead aplica na própria sessão, por padrão ([decisão 028](../decisoes/028-agentes-enxutos-e-penpot.md)). As personas do Addy (`code-reviewer`, `test-engineer`, `security-auditor`, `accessibility-auditor`, `web-performance-auditor`) são pareceristas que a Lead chama.

| Agente | Tema | Como entra | Presença |
|---|---|---|---|
| Lead | coordenação, descoberta, spec, plano, validação final (QA) e integração | a pessoa abre | sempre |
| Designer | UI e UX: identidade, design system e todas as telas no FigCraft (Fases 1 e 2, antes do código), registro em `processo/telas/`; não escreve código do produto | sessão que a Lead abre | com interface (Fases 1 e 2, tela nova) |
| Builder | constrói uma issue: API e dados, interface ou CI e publicação | sessão que a Lead abre, uma sessão por issue; várias ao mesmo tempo quando as issues não colidem | em tarefa de construção |
| Product | necessidade, requisitos R-xx com o peso, riscos e aceite | guia que a Lead aplica na própria sessão; sessão própria só quando o volume pede | Fases 0 a 2 e requisito novo |
| Architect | estrutura, contrato da API, decisões técnicas e mapa de riscos de segurança | guia que a Lead aplica na própria sessão; sessão própria só quando o volume pede | decisão técnica, contrato, desenho inicial, mudança de exposição |
| Auditoria | a `security-audit` da Cloudflare, sem harness, sob as regras do núcleo 03 | sessão que a Lead abre, com a aprovação da pessoa | antes da primeira publicação e em mudança relevante de exposição |

- **Harnesses:** ficam em [`modelos/agentes/`](../modelos/agentes/), na cópia do método instalada pelo plugin, e não são copiados para o projeto ([decisão 040](../decisoes/040-repo-limpo.md)). A Lead passa o caminho completo do harness no `--spec` de cada sessão. Cada harness segue a anatomia das personas do Agent Skills ([decisão 025](../decisoes/025-agentes-como-personas.md)): frontmatter com `name` e `description`, um parágrafo de identidade, a abordagem em passos com perguntas verificáveis, um modelo de resposta em markdown, regras numeradas e o bloco de composição (chame diretamente quando, chame por, não chame de outra sessão). Modelo, esforço e worktree ficam na tabela de sessões do harness da Lead.
- **Composição:** a Lead aciona as revisões especializadas e reúne os pareceres. Um parecerista recomenda outra revisão à Lead; não a chama. O escopo e os portões do projeto governam o uso de skills e personas.
- **Modelo e esforço:** a Lead usa o `claude-opus-5-6` com esforço `high`. As outras sessões e os subagentes seguem a tabela de modelos do harness da Lead, que dá o modelo (Sonnet 5.6, Opus 5.6 ou Haiku 5.5; o método não usa o Fable) e o esforço (`low`, `medium` ou `high`) pela trilha. Os dois vão em todo `worker-start` (`--agent claude --model <modelo> --effort <esforço>`).
- **No Orca:** mantenha o padrão **Settings → Orchestration → Nested worker depth = 1**. A Lead abre todas as sessões com `worker-start --worktree new-child`, da pasta principal. A dúvida de qualquer sessão (`ask`) chega direto à Lead, que leva à pessoa só o que é dela decidir.
- **Worktrees e visibilidade:** a pessoa vê cada agente no Orca, na sua worktree, sempre **filha da worktree principal**. O Designer, a Auditoria ou um guia em sessão própria fica na worktree do papel (`worker-start --worktree new-child --name <papel>`). Cada Builder fica numa worktree por issue (`builder-12-login`, branch `builder/12-login`: o Orca tira a branch do `--name`). **Nome da Builder:** `Builder #<issue> · <resumo>` no `--display-name` (por exemplo, `Builder #12 · login`). A issue é a identidade única (leva à issue, à branch e ao PR), e o resumo dá o assunto. O mesmo nome vai no título do PR e nos comentários da issue. As outras sessões aparecem só com o nome do papel (`--display-name Designer`). Sem o Orca, a branch segue o `nova-tarefa.sh` (`feat/12-login`) e o nome vai na issue e no PR. Quem só revisa lê a worktree do trabalho; numa worktree, só a dona da tarefa escreve. Testado no Orca 1.4.241.
- **Limite de sessões:** o mesmo de [Limites e custo](#limites-e-custo): sem número fixo, uma Builder por issue pronta que não colide, até o primeiro aviso de cota.
- **Arquivos comuns têm dono:** a Lead escreve, com os guias do Product e do Architect, o `SPEC.md`, o contrato da API, o `processo/seguranca.md`, o `tasks/` e o `CONSTRAINTS.md`, que a pessoa aprova. Uma Builder de CI e publicação põe as metas no CI. A Lead fica também com as dependências da raiz e a memória do projeto. As outras sessões mandam as notas da memória e das referências à Lead (`orca orchestration send --type status`), e ela grava.
- **Sem o Orca** ([decisão 049](../decisoes/049-papeis-e-sessoes.md)): a pessoa abre cada sessão com o [prompt da Builder](../modelos/prompt-builder.md), e a worktree vem do `nova-tarefa.sh`. As sessões falam com a Lead por comentários na issue da tarefa, e a Lead acompanha as issues e os PRs pelo `gh`.
- **Comando que apaga trabalho não roda** ([decisão 049](../decisoes/049-papeis-e-sessoes.md)): a guarda do projeto (`guardar-integracao.mjs`) recusa, em qualquer sessão e nas personas, `git reset --hard`, `git clean -f`, `git checkout --` e `git restore` sem `--staged`. Quando for mesmo preciso, a pessoa roda o comando com `!`.
- **Integração:** só a Lead integra, fala com a pessoa e resolve portões. Padrão e Profundo têm revisão independente. O Básico tem verificação focada.

**O que observar no primeiro projeto:** quantas sessões a cota aguentou; se a Lead virou gargalo aplicando os guias do Product e do Architect na própria sessão; se Builders em paralelo cruzaram arquivos; se o `security-auditor` e a auditoria da Cloudflare acharam o que a Lead não acharia; se o MCP do FigCraft ficou estável; se cada agente leu e seguiu o harness; o consumo por tarefa.

## Como iniciar

Os prompts ([Lead](../modelos/prompt-lead.md), [Lead no Orca](../modelos/prompt-lead-orca.md) e [Builder](../modelos/prompt-builder.md)) só dizem qual harness ler: a regra mora num lugar só, o [harness](../modelos/agentes/lead.md) do papel. Quando duas instruções divergem, vale a ordem do `CLAUDE.md` do projeto, que também diz o que fazer quando uma skill do Addy contradiz o método. Um bom primeiro passo é um **piloto pequeno**: 1 Lead e 1 Builder numa tarefa quase só de estilo ou de conteúdo, enquanto a Lead não muda código.
