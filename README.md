# IvyAIDevelopment

![IVYAI em laranja e DEVELOPMENT em preto, em letras enormes, com o V, o P e o T nas cores da Designer, da Builder e da Revisão. Ao lado, os quatro bots do método. Embaixo, a frase do método e o comando aprovo #12, que a pessoa escreve para o PR do login entrar na main.](imagens/banner.svg)

Um método para construir software com agentes no Claude Code. Você conta o que quer, os agentes constroem em tarefas pequenas, cada uma com o seu teste, e só o que tem impacto espera a sua aprovação.

[Os papéis](#os-papéis) · [Do pedido ao produto](#do-pedido-ao-produto-no-ar) · [O caminho de um PR](#o-caminho-de-um-pr) · [Comece aqui](#comece-aqui) · [Documentação](#documentação) · [Consulta](docs/reference.md)

Na gravação, a política do método avalia duas mudanças num projeto de teste. Ela lê os arquivos de cada uma e decide quem autoriza.

![No terminal, a política avalia duas mudanças. O arquivo src/agenda/filtro.js não toca área sensível, e a Lead integra. O arquivo src/auth/login.js toca autenticação, e a saída diz que a aprovação da pessoa é necessária.](imagens/demonstracao.gif)

## Os papéis

![A Lead fala com você e abre as sessões: Designer, Builder e Auditoria, e chama as personas de revisão. Nenhuma sessão abre outra.](imagens/equipe.svg)

Uma **sessão** é uma conversa com o agente no Claude Code, com memória própria. Cada papel segue um **harness**, o documento que diz o que ele faz, em que ordem e onde para. Os harnesses ficam em [`modelos/agentes/`](modelos/agentes/), e as sessões os leem na cópia instalada pelo plugin, sem copiar nada para o projeto.

| Papel | Quando existe | Harness |
|---|---|---|
| **Lead** | Sessão principal, do pedido à publicação. É a única que fala com você | [lead](modelos/agentes/lead.md) |
| **Designer** | Sessão, quando o produto tem tela | [designer](modelos/agentes/designer.md) |
| **Builder** | Sessão, uma por issue | [builder](modelos/agentes/builder.md) |
| **Product** e **Architect** | Guias que a Lead aplica na conversa com você | [product](modelos/agentes/product.md), [architect](modelos/agentes/architect.md) |
| **Personas** | Revisoras de código, testes e segurança, chamadas pela Lead | [consulta](docs/reference.md#skills) |

Não há número fixo de sessões. A Lead abre ao mesmo tempo uma Builder para cada issue pronta que não toca os arquivos de outra tarefa aberta e para no primeiro aviso de limite de uso. A Lead usa o Opus 5.6. As outras sessões escolhem o modelo pela trilha: o Sonnet 5.6 no trabalho simples, o Opus 5.6 no que pede mais e o Haiku 5.5 na busca.

Com o [Orca](https://github.com/stablyai/orca), um gerenciador de sessões, a Lead abre as outras sozinha. Sem ele, você abre cada sessão com o [prompt da Builder](modelos/prompt-builder.md), e as sessões falam com a Lead por comentários na issue. [Sessões e papéis](nucleo/02-sessoes-e-papeis.md)

## Do pedido ao produto no ar

Um pedido percorre oito passos, e os selos amarelos marcam onde você decide. No exemplo, o pedido é um site de agendamento com login dos clientes.

![Oito passos: você pede, a Lead entende, o desenho sai no FigCraft, a Lead monta o plano, a Builder constrói, as personas revisam, a Lead integra e o produto é publicado. Você aprova o desenho e o plano, que já traz a publicação. Só o PR que sai do plano espera o seu aprovo #N.](imagens/fluxo.svg)

1. **Você pede.** O pedido é escrito na sessão da Lead.
2. **A Lead entende.** Ela faz uma pergunta por vez, por exemplo se o cliente pode remarcar, e escreve os requisitos com os **critérios de aceite**, as condições que dizem quando cada um está pronto. Num projeto novo, ela compara duas ou três formas de montar o sistema e a stack e mostra a escolha junto da especificação.
3. **Desenho.** O Designer pede as suas referências e desenha as telas no FigCraft, um app de desenho instalado na máquina. As telas aprovadas ficam em `processo/telas/` antes de existir código, para que você decida cada tela antes de alguém programá-la.
4. **Plano.** A Lead divide o site em tarefas. Cada uma vira uma **issue**, um item na lista de tarefas do GitHub, com os arquivos permitidos e o resultado esperado. O plano já traz a publicação, a documentação e, antes da primeira publicação, uma auditoria completa de segurança com a estimativa de custo.
5. **Builder constrói.** Cada issue ganha uma Builder, que trabalha numa **worktree**, uma pasta separada do mesmo repositório, para não pisar nos arquivos de outra sessão. O teste vem primeiro e precisa falhar antes do código, porque um teste que já passava não mostra que o código novo funciona.
6. **Revisão.** As personas revisam sem ter visto a conversa de quem construiu.
7. **Integra.** A Lead junta os pareceres e leva a mudança para a `main`, a versão oficial do projeto.
8. **Publica.** O site vai ao ar pela issue de publicação do plano que você aprovou. Um achado de gravidade `critical` ou `high` na auditoria segura a publicação.

Se a tarefa revela algo que o plano não cobre, a Builder para e pergunta à Lead. [Fases e portões](nucleo/01-fluxo-de-ponta-a-ponta.md)

## O caminho de um PR

Um **pull request** (PR) é uma mudança proposta, que pode ser lida e testada antes de entrar na `main`. No exemplo, o PR #10 cria o filtro da agenda e o #12 cria o login dos clientes.

![Cinco passos. A Builder abre o PR, o CI confere a política e as personas revisam. Depois os caminhos se separam: o #10 filtro recebe a etiqueta lead-integra e segue; o #12 login recebe precisa-da-sua-aprovacao e espera a frase aprovo #12. No fim, o hook confere e o merge leva o PR para a main.](imagens/caminho-do-pr.svg)

1. **A Builder abre o PR** e declara a trilha, o nível de cuidado que a tarefa pede.
2. **O CI confere a política.** CI é o conjunto de verificações que o GitHub roda a cada PR. Uma delas compara os arquivos tocados com [`processo/aprovacoes.json`](modelos/aprovacoes.json), a lista de caminhos sensíveis do projeto. O login em `src/auth/` está nela, e declarar uma trilha mais leve deixa a verificação vermelha.
3. **As personas revisam.** O filtro passa por código e testes. O login passa também por segurança.
4. **Os caminhos se separam.** A Lead integra o #10. O #12 espera até você escrever `aprovo #12` na sessão dela. A aprovação vale para aquele commit, e uma alteração posterior pede outra. Se o #12 fechar uma issue que você já aprovou no plano e só tocar os arquivos dela, segue direto.
5. **O hook confere e o merge acontece.** Um **hook** é um comando que o próprio Claude Code executa num momento fixo, aqui antes do merge. O [`guardar-integracao.mjs`](modelos/hooks/guardar-integracao.mjs) compara o commit, as skills usadas, as revisões e a aprovação. Faltando qualquer um, ele recusa o merge e diz o motivo.

Um comentário no GitHub não serve como aprovação. Os agentes usam a conta da pessoa, e o texto deles ficaria igual ao dela. O mesmo hook recusa, em qualquer sessão, o comando que apaga trabalho ainda fora de um commit, como `git reset --hard`. Quando for mesmo preciso, você o roda com `!` na frente.

## As três trilhas

Trocar a cor de um botão e mexer no login não pedem o mesmo trabalho. A Lead escolhe uma de três **trilhas** pelo que pode quebrar e pela facilidade de voltar atrás com `git revert`, o comando que desfaz uma mudança já integrada.

![Três trilhas: Básico para ajuste local que volta com git revert, Padrão para comportamento novo sem área sensível e Profundo para área sensível ou o que é difícil de desfazer.](imagens/trilhas.svg)

Toda tarefa segue o mesmo roteiro de 8 passos: entender, planejar, construir, verificar, revisar, integrar, publicar e a definição de pronto. A trilha muda só a profundidade de cada passo. O tamanho da mudança não reduz a trilha: uma linha no login continua no Profundo. [Roteiro da tarefa](nucleo/01-fluxo-de-ponta-a-ponta.md#roteiro-da-tarefa)

## A sua aprovação

![Três colunas. Você aprova uma vez, na sessão da Lead: os requisitos e a especificação, a identidade e cada tela, o plano com aprovo o plano ou uma issue nova com aprovo a issue #N, o plano que já traz a publicação e a auditoria de segurança, e toda mudança de escopo. Espera o seu aprovo #N, com a etiqueta precisa-da-sua-aprovacao, o PR que sai do plano e toca segurança, pagamentos, dados, contrato da API, publicação em produção, o que não se desfaz com git revert ou as regras do método. A Lead integra sozinha, com a etiqueta lead-integra, o PR que segue uma issue aprovada, até nas áreas da lista, e bug, refatoração, teste, documentação, CI e infraestrutura, mesmo fora do plano.](imagens/aprovacao.svg)

A integração é automática enquanto o plano não muda. Você aprova uma vez, na sessão da Lead, os requisitos e a especificação, a identidade e cada tela, e o plano, escrevendo `aprovo o plano`. Uma issue nova no meio do caminho se aprova com `aprovo a issue #N`. O plano já traz a publicação e a auditoria completa de segurança, com o custo estimado, e por isso aprová-lo autoriza as duas.

Daí em diante, a Lead integra em loop todo PR que fecha uma issue aprovada (`Closes #N`) e só toca os arquivos que ela permite, até em login, pagamentos ou dados. O guarda confere esse encaixe antes do merge. A trilha não muda: no Profundo, o PR passa por todas as personas.

O loop para e chama você em três casos:

- **Desvio do plano:** o PR toca um arquivo fora da issue, traz um critério de aceite novo, faz uma tarefa que não está no plano ou segue uma issue editada depois da sua aprovação. Se esse PR toca segurança, pagamentos, dados, contrato da API (o que outros sistemas esperam dele), publicação em produção, o que não volta com `git revert` ou as regras do método, ele recebe a etiqueta `precisa-da-sua-aprovacao` e espera o seu `aprovo #N`. As regras ficam na lista para que um agente não afrouxe o guarda que o vigia.
- **Descoberta:** uma ambiguidade que a especificação não resolve, uma falha sem correção óbvia ou um caminho melhor, que muda o plano.
- **Telas:** cada tela nova passa por você.

Fora da lista, a Lead integra sozinha, com a etiqueta `lead-integra`, mesmo o que não estava no plano: um bug, uma refatoração, um teste, a documentação, CI e infraestrutura. Tudo depois do CI verde e da revisão da trilha, e tudo entra no resumo por marco, que você lê quando quiser. Você pode reverter qualquer item.

Também ficam com você: custo fora do plano, aceitar um risco ou deixar aberto um achado `critical` ou `high`, publicar ou auditar fora do plano, apagar dados ou branches, reescrever o histórico, `push --force` e incidentes. Na dúvida, a Lead pergunta.

Só vale a frase escrita por você na sessão da Lead, e ela precisa ser inequívoca: "parece bom" não aprova. Comentário, etiqueta ou review no GitHub não valem, porque os agentes usam a sua conta. O `aprovo #N` vale para o commit em que o PR está, e um commit novo pede outra aprovação. [Portões de aprovação](nucleo/01-fluxo-de-ponta-a-ponta.md#portões-de-aprovação)

## Tecnologias e conceitos

### O registro das skills

Uma **skill** é um guia de trabalho que o agente carrega na hora, como o de escrever o teste antes do código. O método usa as do [Agent Skills](https://github.com/addyosmani/agent-skills), do Addy Osmani, e a [`security-audit`](https://github.com/cloudflare/security-audit-skill), da Cloudflare.

A sessão carrega cada skill pela ferramenta Skill, um hook anota a carga, e o PR mostra o registro com `skills-carregadas.mjs --pr N`, um script do plugin. Sem ele, o merge não passa. [Todas as skills e personas](docs/reference.md#skills)

### O código e a arquitetura

A Builder escreve pelo *Clean Code*, de Robert C. Martin, com nomes que dizem a intenção, funções pequenas, nenhum efeito escondido, erro explícito e nada de código morto. Depois vêm o SOLID, a orientação a objetos quando há entidades com regras que variam por tipo e os padrões de projeto só quando o problema já tem a forma deles. Ela confere o próprio diff por essa lista antes do PR.

Todo projeto parte da **Clean Architecture**. A regra de negócio fica no centro e não importa framework, banco nem tela, e o que é de fora entra por um adaptador. Como distribuir o sistema (monolito modular, microsserviços, fila e worker) e a stack, cada projeto decide num ADR, o registro curto de uma decisão de arquitetura.

### A documentação do produto

A `metodo:project-showcase` faz três documentos do produto, na identidade visual dele: o README, a documentação técnica e, quando há alguém usando uma interface, a documentação de quem usa, cada uma num PDF único. A pasta da documentação guarda só o PDF, e as páginas em Markdown ficam como fonte. A documentação técnica cobre cada peça, papel, fluxo e regra, com todos os pontos. Eles nascem numa issue do plano, antes da primeira publicação. O arquivo `docs/showcase.json` liga cada seção ao código que ela explica, e um hook recusa o `git push` quando o código muda e o texto não. Este README segue a mesma regra.

### Jira, opcional

Se você quiser, a Lead espelha o plano no Jira, com um ticket por issue e uma sprint aberta no `aprovo o plano`. O Jira nunca vale como aprovação, e uma falha nele não para o trabalho.

## Os 7 princípios

1. **Alvo claro.** Defina o resultado e o aceite antes de construir.
2. **Impacto proporcional.** Use a trilha que cobre as consequências possíveis.
3. **Teste primeiro.** Para comportamento ou bug, veja o teste falhar antes da alteração.
4. **Uma mudança por branch e PR.** Integre depois de validar e conferir o CI.
5. **Revisão independente.** Aplique no Padrão e no Profundo e registre as evidências.
6. **Evidência antes do veredito.** Declare o que verificou e o que ainda está pendente.
7. **Portões explícitos.** A pessoa decide ações de produção, irreversíveis e demais gatilhos.

## Comece aqui

São necessários Claude Code, Git, Node.js e GitHub CLI (`gh`) autenticado. O método chega como **plugin**, um pacote que o Claude Code instala e atualiza. Instale-o e prepare o repositório do produto:

```text
/plugin marketplace add ivygabriell/IvyAIDevelopment
/plugin install metodo@metodo-de-desenvolvimento
/reload-plugins
/metodo:novo-projeto .
```

O último comando cria o `CLAUDE.md`, a política e o CI e termina com a lista dos próximos passos. Daí em diante, a conversa inteira acontece na sessão da Lead:

| Você | A Lead |
|---|---|
| Roda `/metodo:lead quero um site de agendamento para a minha barbearia, com login dos clientes` | Pergunta até fechar os requisitos |
| Manda referências e aprova as telas | Abre o Designer |
| Responde "aprovo o plano", que já traz a publicação e a auditoria | Cria uma issue por tarefa, abre as Builders e integra o que segue o plano |
| Escreve `aprovo #N` só nos PRs que saíram do plano | Integra os outros e envia o resumo por marco |
| Acompanha pelo resumo por marco | Publica quando chega a issue de publicação e confere o site no ar |

O passo a passo completo, com a saída de cada comando, está na [documentação de quem usa](docs/user/documentacao-de-quem-usa.pdf).

## Instalação em detalhe

A instalação traz três plugins. As duas fontes externas vêm numa versão fixa, para que uma mudança delas só chegue depois de lida. Toda segunda-feira uma rotina abre um PR se houver versão nova ([plugins no Claude Code](https://code.claude.com/docs/en/plugins)).

| Plugin | Repositório | Versão fixada | O que traz |
|---|---|---|---|
| `metodo` | [ivygabriell/IvyAIDevelopment](https://github.com/ivygabriell/IvyAIDevelopment) | a do [VERSION](VERSION) | As skills do método, os hooks da política e a cópia do núcleo, dos modelos e do gerador |
| `agent-skills` | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `57d90c8` (0.6.19) | 26 skills, 5 personas e os comandos `/agent-skills:*` |
| `security-audit` | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | `15939b9` | A skill `security-audit`, da auditoria completa de segurança |

Depois do `/metodo:novo-projeto`, preencha a seção Este projeto do `CLAUDE.md` (telas e comandos) e ajuste os caminhos sensíveis em `processo/aprovacoes.json` à sua stack. Se houver tela, instale o FigCraft e conecte ao Claude Code o servidor MCP que vem com ele (`figcraft-cli mcp`). Para o Jira, conecte o [servidor MCP oficial da Atlassian](https://github.com/atlassian/atlassian-mcp-server) e informe a chave do projeto quando a Lead perguntar. No [Orca](https://github.com/stablyai/orca), mantenha **Nested worker depth = 1**, porque só a Lead abre sessões. [O que o gerador cria](docs/reference.md#o-que-o-gerador-cria)

### Atualizar um projeto que já usa o método

```text
/plugin marketplace update metodo-de-desenvolvimento
/plugin update metodo@metodo-de-desenvolvimento
/plugin install agent-skills@metodo-de-desenvolvimento
/plugin install security-audit@metodo-de-desenvolvimento
/reload-plugins
/metodo:atualizar-projeto
```

O `update` não instala dependências novas, e sem elas o `metodo` não carrega. Os dois `install` cobrem isso e só avisam quando já está tudo lá. O último comando mostra o diff preparado entre as versões e aplica numa branch o que você aprovar.

### Sem o plugin

Clone este repositório para desenvolver ou testar o método. Um projeto preparado assim não tem os comandos do plugin, os harnesses nem os hooks da política. As sessões dele não acham o método, porque `metodo:consultar` e `/metodo:lead` vêm do plugin.

```bash
git clone https://github.com/ivygabriell/IvyAIDevelopment.git
IvyAIDevelopment/scripts/novo-projeto.sh /caminho/do/projeto
claude --plugin-dir ./IvyAIDevelopment   # testa o plugin local, sem instalar
```

## Documentação

- [Documentação técnica (PDF)](docs/technical/documentacao-tecnica.pdf): o método por dentro, ponto por ponto. Traz o fluxo de cada fase, cada papel e cada sessão, as skills e os testes, a política e os hooks, Git e CI, o plugin e o gerador, a documentação do produto, as regras de negócio com exemplo e prova e todas as decisões.
- [Documentação de quem usa (PDF)](docs/user/documentacao-de-quem-usa.pdf): cada etapa do método vista por você, os comandos e as frases que valem, um guia por tarefa e os problemas comuns.
- [Consulta](docs/reference.md): as tabelas de skills, personas e papéis e o que o gerador cria.

## Por dentro

| Onde | O que tem |
|---|---|
| [`.claude-plugin/`](.claude-plugin/) e [`skills/`](skills/) | O plugin `metodo`, o marketplace, as cinco skills e os hooks da documentação (os da política ficam em `modelos/hooks/`) |
| [`nucleo/`](nucleo/) | [Fluxo](nucleo/01-fluxo-de-ponta-a-ponta.md), [sessões](nucleo/02-sessoes-e-papeis.md), [testes](nucleo/03-skills-e-testes.md), [referências](nucleo/04-referencias-e-engenharia-reversa.md) e [Git e CI](nucleo/05-git-github-e-ci.md) |
| [`modelos/`](modelos/) | Os harnesses, as referências e os hooks, que as sessões usam da cópia do método, e os arquivos que o gerador copia para o projeto |
| [`decisoes/`](decisoes/) | Por que cada regra mudou |
| [`planos/`](planos/), [`scripts/`](scripts/) e [`imagens/`](imagens/) | Planos de mudança, gerador, verificador e atualizador das fontes, e as figuras e os PDFs, gerados por `imagens/src/figuras.mjs` e `imagens/src/pdfs.mjs` na identidade visual do portfólio |
| [`docs/`](docs/) | Os dois PDFs da documentação, as tabelas de consulta e o mapa que liga a documentação ao código. A fonte dos PDFs fica em `imagens/src/pdf/` |

## Limites, ajuda e contribuição

O método roda só no Claude Code. Os hooks enxergam os comandos dados por ele, e um merge feito pelo site do GitHub não passa pelo guarda. A política reconhece uma área sensível pelo caminho do arquivo, e os caminhos diferenciam maiúsculas de minúsculas. Um dado pessoal num arquivo comum depende de a Lead declarar isso no PR e da revisão.

Dúvidas e problemas vão para as [issues do repositório](https://github.com/ivygabriell/IvyAIDevelopment/issues). O método é mantido pela conta `ivygabriell`, dona deste repositório. Toda mudança entra por PR, com `node scripts/verificar.mjs` e `claude plugin validate .` verdes. [Instruções da sessão do método](CLAUDE.md)
