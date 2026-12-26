# IvyAIDevelopment

![Os quatro agentes do método, Lead, Designer, Builder e Revisão, desenhados como bots redondos, ficam sobre o chão. À direita, quatro PRs seguem por linhas até o disco laranja da main. O filtro, o teste e o texto chegam direto. O login para no selo amarelo aprovo #12, à espera da pessoa.](imagens/banner.svg)

Um método para construir software com agentes no Claude Code. Você conta o que quer, os agentes constroem em tarefas pequenas, cada uma com o seu teste, e só o que tem impacto espera a sua aprovação.

[O problema](#o-problema) · [Como funciona](#como-funciona) · [O caminho de um PR](#o-caminho-de-um-pr) · [Como usar](#como-usar) · [Instalar](#adotar-em-um-projeto-novo) · [Documentação](#documentação) · [Consulta](docs/reference.md)

Na gravação, o projeto de uma barbearia recebe duas mudanças. A regra do método lê os arquivos de cada uma e decide quem autoriza.

![No terminal, a política avalia duas mudanças. O arquivo src/agenda/filtro.js não toca área sensível, e a Lead integra. O arquivo src/auth/login.js toca autenticação, e a saída diz que a aprovação da pessoa é necessária.](imagens/demonstracao.gif)

## O problema

Antes do método, uma sessão só construía e conferia a própria obra. Os testes automáticos passavam, e isso não provava que a coisa certa tinha sido feita. Várias tarefas ao mesmo tempo corriam o risco de se atropelar ([decisão 001](decisoes/001-sessoes-divididas-integradora-e-trabalhadoras.md)).

Depois, pedir a aprovação da pessoa para mudanças demais criou uma fila. Uma mudança na configuração dos testes automáticos, por exemplo, ficava parada à espera dela, mesmo já revisada ([decisão 034](decisoes/034-aprovacao-so-no-que-e-maior.md)). O método separa quem constrói de quem confere e reserva a pessoa para o que é caro errar.

## Como funciona

O dono de uma barbearia pede um site de agendamento com login dos clientes. O pedido percorre oito passos, e os selos amarelos marcam onde ele decide.

![Oito passos: você pede, a Lead entende, o desenho sai no FigCraft, a Lead monta o plano, a Builder constrói, as personas revisam, a Lead integra e o produto é publicado. Você aprova o desenho e o plano, que já traz a publicação. Só o PR que sai do plano espera o seu aprovo #N.](imagens/fluxo.svg)

1. **Você pede.** O pedido é escrito na **Lead**, a sessão principal do Claude Code. Uma sessão é uma conversa com o agente, com memória própria. A Lead é a única que fala com você.
2. **A Lead entende.** Ela faz uma pergunta por vez, por exemplo se o cliente pode remarcar, e escreve os requisitos com os **critérios de aceite**, as condições que dizem quando cada um está pronto.
3. **Desenho.** O **Designer**, outra sessão, pede as suas referências e desenha as telas no FigCraft, um app de desenho instalado na máquina. As telas aprovadas ficam em `processo/telas/` antes de existir código. Deixá-las crescer junto com o código tirava da pessoa a decisão sobre quase todas ([decisão 015](decisoes/015-requisitos-e-telas-antes-do-codigo.md)).
4. **Plano.** A Lead divide o site em tarefas. Cada uma vira uma **issue**, um item na lista de tarefas do GitHub, com os arquivos permitidos e o resultado esperado.
5. **Builder constrói.** Cada issue ganha uma sessão nova, a **Builder**. Ela trabalha numa **worktree**, uma pasta separada do mesmo repositório, para não pisar nos arquivos de outra sessão. O teste vem primeiro e precisa falhar antes do código, porque um teste que já passava não mostra que o código novo funciona.
6. **Revisão.** Quem revisa são as **personas**, especialistas em código, testes ou segurança que começam sem ter visto a conversa de quem construiu.
7. **Integra.** A Lead junta os pareceres e leva a mudança para a `main`, a versão oficial do projeto.
8. **Publica.** O site vai ao ar pela issue de publicação que estava no plano que você aprovou. Antes da primeira publicação, o plano traz também uma auditoria completa de segurança, feita com a `security-audit` da Cloudflare, com a estimativa de custo. Um achado de gravidade `critical` ou `high` segura a publicação.

Se a tarefa revela algo que o plano não cobre, a Builder para e pergunta à Lead. [Fases e portões](nucleo/01-fluxo-de-ponta-a-ponta.md)

## O caminho de um PR

Um **pull request** (PR) é uma mudança proposta, que pode ser lida e testada antes de entrar na `main`. Na barbearia, o PR #10 cria o filtro da agenda e o #12 cria o login dos clientes.

![Cinco passos. A Builder abre o PR, o CI confere a política e as personas revisam. Depois os caminhos se separam: o #10 filtro recebe a etiqueta lead-integra e segue; o #12 login recebe precisa-da-sua-aprovacao e espera a frase aprovo #12. No fim, o hook confere e o merge leva o PR para a main.](imagens/caminho-do-pr.svg)

1. **A Builder abre o PR** e declara a trilha, o nível de cuidado que a tarefa pede.
2. **O CI confere a política.** CI é o conjunto de verificações que o GitHub roda a cada PR. Uma delas compara os arquivos tocados com [`processo/aprovacoes.json`](modelos/aprovacoes.json), a lista de caminhos sensíveis do projeto. O login em `src/auth/` está nela, e declarar uma trilha mais leve deixa a verificação vermelha.
3. **As personas revisam.** O filtro passa por código e testes. O login passa também por segurança.
4. **Os caminhos se separam.** A Lead integra o #10. O #12 espera até você escrever `aprovo #12` na sessão dela. A aprovação vale para aquele commit, e uma alteração posterior pede outra. Se o #12 fechar uma issue que você já aprovou no plano e só tocar os arquivos dela, segue direto.
5. **O hook confere e o merge acontece.** Um **hook** é um comando que o próprio Claude Code executa num momento fixo, aqui antes do merge. O [`guardar-integracao.mjs`](modelos/hooks/guardar-integracao.mjs) compara o commit, as skills usadas, as revisões e a aprovação. Faltando qualquer um, ele recusa o merge e diz o motivo.

Um comentário no GitHub não serve como aprovação. Os agentes usam a conta da pessoa, e o texto deles ficaria igual ao dela ([decisão 027](decisoes/027-politica-de-integracao.md)).

## Quanto cuidado cada tarefa recebe

Trocar a cor de um botão e mexer no login não pedem o mesmo trabalho. A Lead escolhe uma de três **trilhas** pelo que pode quebrar e pela facilidade de voltar atrás com `git revert`, o comando que desfaz uma mudança já integrada.

![Três trilhas: Básico para ajuste local que volta com git revert, Padrão para comportamento novo sem área sensível e Profundo para área sensível ou o que é difícil de desfazer.](imagens/trilhas.svg)

Toda tarefa segue o mesmo roteiro de 8 passos: entender, planejar, construir, verificar, revisar, integrar, publicar e a definição de pronto. A trilha muda só a profundidade de cada passo. O tamanho da mudança não reduz a trilha: uma linha no login continua no Profundo. [Roteiro da tarefa](nucleo/01-fluxo-de-ponta-a-ponta.md#roteiro-da-tarefa)

## Quem faz o quê

![A Lead fala com você e abre as sessões: Designer, Builder e Auditoria, e chama as personas de revisão. Nenhuma sessão abre outra.](imagens/equipe.svg)

Cada papel segue um **harness**, o documento que diz o que ele faz, em que ordem e onde para. Eles ficam em [`modelos/agentes/`](modelos/agentes/), e as sessões os leem na cópia instalada pelo plugin, sem copiar nada para o projeto.

| Papel | Quando existe | Harness |
|---|---|---|
| **Lead** | Sessão principal, do pedido à publicação | [lead](modelos/agentes/lead.md) |
| **Designer** | Sessão, quando o produto tem tela | [designer](modelos/agentes/designer.md) |
| **Builder** | Sessão, uma por issue ([decisão 031](decisoes/031-builder-por-issue-e-issues-como-lista.md)) | [builder](modelos/agentes/builder.md) |
| **Product** e **Architect** | Guias que a Lead aplica na conversa com você | [product](modelos/agentes/product.md), [architect](modelos/agentes/architect.md) |

Não há número fixo de sessões. A Lead abre ao mesmo tempo uma Builder para cada issue pronta que não toca os arquivos de outra tarefa aberta, e para de abrir no primeiro aviso de limite de uso ([decisão 039](decisoes/039-sessoes-em-paralelo.md)). A Lead usa o Opus 5.6. As outras sessões e os subagentes escolhem o modelo e o esforço pela trilha da tarefa: o Sonnet 5.6 no trabalho simples, o Opus 5.6 no que pede mais e o Haiku 5.5 na busca ([decisão 037](decisoes/037-modelo-pela-complexidade.md)). [Sessões e papéis](nucleo/02-sessoes-e-papeis.md)

### Como saber que as skills foram usadas

Uma **skill** é um guia de trabalho que o agente carrega na hora, como o de escrever o teste antes do código. O método usa as do [Agent Skills](https://github.com/addyosmani/agent-skills), do Addy Osmani, e a [`security-audit`](https://github.com/cloudflare/security-audit-skill), da Cloudflare ([decisão 023](decisoes/023-addy-e-cloudflare-como-fontes.md)).

Os harnesses citavam as skills sem mandar carregá-las, e a lista de skills usadas era escrita pela própria sessão. Uma contagem em 165 conversas não achou nenhuma skill do Agent Skills carregada ([decisão 033](decisoes/033-skills-carregadas-de-fato.md)). Hoje a sessão carrega cada uma pela ferramenta Skill, um hook anota a carga, e o PR mostra o registro com `skills-carregadas.mjs --pr N`, um script do plugin. Sem ele, o merge não passa. [Todas as skills e personas](docs/reference.md#skills)

### Como a documentação acompanha o código

A `metodo:project-showcase` faz três documentos do produto, todos com a identidade visual dele: o README, a documentação técnica (regras de negócio, arquitetura e decisões) e, quando há alguém usando uma interface, a documentação de quem usa. Eles nascem numa issue do plano, antes da primeira publicação ([decisão 050](decisoes/050-showcase-tres-documentos.md)). O arquivo `docs/showcase.json` liga cada seção ao código que ela explica. Quando o código muda e o texto não, um hook recusa o `git push` até a seção ser conferida. Este README segue a mesma regra.

## Quem aprova o quê

![Quem aprova o quê. Precisa da sua aprovação, com a etiqueta precisa-da-sua-aprovacao: segurança (login, permissões, segredos, vulnerabilidade), pagamentos, dados (pessoais, migração, exclusão), contrato da API, publicação em produção, o que não se desfaz com git revert e as regras do método. A Lead integra sozinha todo o resto, com a etiqueta lead-integra, mesmo fora do plano: bug, refatoração, teste, documentação, CI e infraestrutura e o resto do Profundo, depois da revisão da trilha.](imagens/aprovacao.svg)

Esperam o seu `aprovo #N` os PRs de segurança, pagamentos, dados, contrato da API (o que outros sistemas esperam dele), publicação em produção, o que não volta com `git revert` e as regras do método. As regras ficam na lista para que um agente não afrouxe o guarda que o vigia.

O resto a Lead integra depois da revisão da trilha, inclusive CI e infraestrutura, e lista no resumo por marco. Você pode reverter qualquer item. Na lista de PRs do GitHub, a etiqueta `precisa-da-sua-aprovacao` mostra quais esperam por você, e `lead-integra` marca os outros.

O que segue o escopo aprovado é automático. Você escreve `aprovo o plano` uma vez, e a Lead integra em loop todo PR que segue uma issue aprovada, até nas áreas da lista. O guarda confere que o PR só toca os arquivos que a issue permite. Ela só chama você quando o plano muda, quando falta descoberta ou para aprovar as telas ([decisão 041](decisoes/041-aprovacao-pelo-plano.md)). [Portões de aprovação](nucleo/01-fluxo-de-ponta-a-ponta.md#portões-de-aprovação)

## Como usar

Com o plugin instalado, a conversa inteira acontece na sessão da Lead.

| O que você faz | O que a Lead faz |
|---|---|
| Roda `/metodo:novo-projeto .` uma vez, no repositório do produto | Nada ainda: o comando cria o `CLAUDE.md`, a política e o CI. Os harnesses e os hooks vêm do plugin |
| Roda `/metodo:lead quero um site de agendamento para a minha barbearia, com login dos clientes` | Pergunta até fechar os requisitos |
| Manda referências e aprova as telas | Abre o Designer |
| Responde "aprovo o plano", que já traz a publicação e a auditoria | Cria uma issue por tarefa, abre as Builders e integra o que segue o plano |
| Escreve `aprovo #N` só nos PRs que saíram do plano | Integra os outros e envia o resumo por marco |
| Acompanha pelo resumo por marco | Publica quando chega a issue de publicação e confere o site no ar |

Com o [Orca](https://github.com/stablyai/orca), um gerenciador de sessões, a Lead abre as outras sozinha. Sem ele, ela pede que você abra a sessão e cole o [prompt da Builder](modelos/prompt-builder.md).

## Adotar em um projeto novo

São necessários Claude Code, Git, Node.js e GitHub CLI (`gh`) autenticado. O método chega como **plugin**, um pacote que o Claude Code instala e atualiza:

```text
/plugin marketplace add ivygabriell/IvyAIDevelopment
/plugin install metodo@metodo-de-desenvolvimento
/reload-plugins
```

A instalação traz três plugins. As duas fontes externas vêm numa versão fixa, para que uma mudança delas só chegue depois de lida. Toda segunda-feira uma rotina abre um PR se houver versão nova ([decisão 030](decisoes/030-metodo-como-plugin.md), [plugins no Claude Code](https://code.claude.com/docs/en/plugins)).

| Plugin | Repositório | Versão fixada | O que traz |
|---|---|---|---|
| `metodo` | [ivygabriell/IvyAIDevelopment](https://github.com/ivygabriell/IvyAIDevelopment) | a do [VERSION](VERSION) | As skills do método, os hooks da política e a cópia do núcleo, dos modelos e do gerador |
| `agent-skills` | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `57d90c8` (0.6.19) | 26 skills, 5 personas e os comandos `/agent-skills:*` |
| `security-audit` | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | `15939b9` | A skill `security-audit`, da auditoria completa de segurança |

Depois do `/metodo:novo-projeto`, preencha a seção Este projeto do `CLAUDE.md` (telas e comandos) e ajuste os caminhos sensíveis em `processo/aprovacoes.json` à sua stack. Se houver tela, instale o FigCraft e conecte ao Claude Code o servidor MCP que vem com ele (`figcraft-cli mcp`). Para acompanhar as tarefas e as sprints no Jira, conecte o [servidor MCP oficial da Atlassian](https://github.com/atlassian/atlassian-mcp-server) e informe a chave do projeto quando a Lead perguntar. No [Orca](https://github.com/stablyai/orca), mantenha **Nested worker depth = 1**, porque só a Lead abre sessões. [O que o gerador cria](docs/reference.md#o-que-o-gerador-cria)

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

- [Como usar o método](docs/user/README.md): os primeiros passos, do plugin ao plano aprovado, e uma página por tarefa, como aprovar um PR ou atualizar um projeto.
- [Documentação técnica](docs/technical/README.md): as regras de negócio com exemplo e prova, a arquitetura, as decisões importantes e a operação.
- [Consulta](docs/reference.md): as tabelas de skills, personas e papéis e o que o gerador cria.

## Os 7 princípios

1. **Alvo claro.** Defina o resultado e o aceite antes de construir.
2. **Impacto proporcional.** Use a trilha que cobre as consequências possíveis.
3. **Teste primeiro.** Para comportamento ou bug, veja o teste falhar antes da alteração.
4. **Uma mudança por branch e PR.** Integre depois de validar e conferir o CI.
5. **Revisão independente.** Aplique no Padrão e no Profundo e registre as evidências.
6. **Evidência antes do veredito.** Declare o que verificou e o que ainda está pendente.
7. **Portões explícitos.** A pessoa decide ações de produção, irreversíveis e demais gatilhos.

## Limites

O método roda só no Claude Code ([decisão 024](decisoes/024-so-claude-code.md)). Os hooks enxergam os comandos dados por ele, e um merge feito pelo site do GitHub não passa pelo guarda. A política reconhece uma área sensível pelo caminho do arquivo. Um dado pessoal num arquivo comum depende de a Lead declarar isso no PR e da revisão.

## Como este repositório cresce

| Onde | O que tem |
|---|---|
| [`.claude-plugin/`](.claude-plugin/) e [`skills/`](skills/) | O plugin `metodo`, o marketplace, as cinco skills e os hooks da documentação (os da política ficam em `modelos/hooks/`) |
| [`nucleo/`](nucleo/) | [Fluxo](nucleo/01-fluxo-de-ponta-a-ponta.md), [sessões](nucleo/02-sessoes-e-papeis.md), [testes](nucleo/03-skills-e-testes.md), [referências](nucleo/04-referencias-e-engenharia-reversa.md) e [Git e CI](nucleo/05-git-github-e-ci.md) |
| [`modelos/`](modelos/) | Os harnesses, as referências e os hooks, que as sessões usam da cópia do método, e os arquivos que o gerador copia para o projeto |
| [`decisoes/`](decisoes/) | Por que cada regra mudou |
| [`planos/`](planos/), [`scripts/`](scripts/) e [`imagens/`](imagens/) | Planos de mudança, gerador, verificador e atualizador das fontes, e as figuras, geradas por `imagens/src/figuras.mjs` na identidade visual do portfólio |
| [`docs/`](docs/) | A [documentação de quem usa](docs/user/README.md), a [técnica](docs/technical/README.md), as [tabelas de consulta](docs/reference.md) e o mapa que liga a documentação ao código |

Uma mudança no método entra por PR, com `node scripts/verificar.mjs` e `claude plugin validate .` verdes. [Instruções da sessão do método](CLAUDE.md)
