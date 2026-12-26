# Comandos e frases

Esta página junta tudo o que você digita para usar o método. São os comandos do Claude Code e do plugin, os comandos de terminal e as frases que valem como decisão na conversa com a Lead. Um comando que começa com `/` vai na caixa de mensagem do Claude Code. Um comando de terminal vai num terminal comum, ou no Claude Code com `!` na frente.

## Instalar e atualizar o método

Digite um comando por vez, no Claude Code.

| Comando | Efeito | Quando usar |
|---|---|---|
| `/plugin marketplace add ivygabriell/IvyAIDevelopment` | Acrescenta o catálogo do método à lista de catálogos de plugins | Uma vez, na primeira instalação |
| `/plugin install metodo@metodo-de-desenvolvimento` | Instala o plugin `metodo` e, junto, as duas fontes de skills: o `agent-skills` e o `security-audit` | Uma vez, na primeira instalação |
| `/reload-plugins` | Recarrega os plugins na sessão aberta | Depois de instalar ou atualizar |
| `/plugin marketplace update metodo-de-desenvolvimento` | Busca a versão nova do catálogo | Quando sai uma versão nova do método |
| `/plugin update metodo@metodo-de-desenvolvimento` | Atualiza o plugin `metodo` | Logo depois do comando anterior |
| `/plugin install agent-skills@metodo-de-desenvolvimento` | Instala o Agent Skills, se faltar. Se já estiver lá, só avisa | Depois de cada atualização, porque o `update` não instala dependências novas |
| `/plugin install security-audit@metodo-de-desenvolvimento` | Instala a `security-audit`, se faltar. Se já estiver lá, só avisa | Depois de cada atualização, pelo mesmo motivo |

O passo a passo está em [Primeiros passos](getting-started.md) e em [Atualizar um projeto](how-to/atualizar-um-projeto.md).

## Comandos do método

| Comando | Efeito | Onde digitar |
|---|---|---|
| `/metodo:novo-projeto [pasta]` | Prepara o repositório do produto: o `CLAUDE.md`, a pasta `processo/`, a política de integração, o CI e os formulários de issue e de PR. Nunca sobrescreve um arquivo que já existe. Sem pasta, usa a atual. Se a pasta não for um repositório Git, pergunta antes de criar um | No Claude Code, aberto em qualquer pasta |
| `/metodo:lead [o que você quer]` | Abre a sessão como a Lead. O texto depois do comando é o seu pedido | No Claude Code, na pasta principal do produto |
| `/metodo:atualizar-projeto` | Compara a versão do método do projeto com a instalada, mostra a diferença e aplica numa branch só o que você aprovar | No Claude Code, na pasta do produto |
| `/metodo:project-showcase [frente] [pasta]` | Cria ou atualiza o README e a documentação do produto. Veja as frentes abaixo | No Claude Code, na pasta do produto |
| `metodo:consultar` | Dá o caminho da cópia do método instalada pelo plugin. As sessões usam sozinhas quando precisam ler uma regra | Você raramente precisa |

Depois de abrir a Lead, a própria documentação do método sugere renomear a sessão com `/rename Lead`, para achá-la depois.

### As frentes da documentação

O `/metodo:project-showcase` aceita uma frente. Sem frente, faz o README com as imagens que ele pede e oferece o resto no fim.

| Frente | O que entrega |
|---|---|
| `all` | Os três documentos: o README, a documentação técnica e, quando faz sentido, a de quem usa |
| `readme` | O `README.md` |
| `docs` | A documentação técnica, em `docs/technical/`, e o PDF dela, `docs/technical/documentacao-tecnica.pdf` |
| `user` | A documentação de quem usa, em `docs/user/`, e o PDF dela, `docs/user/documentacao-de-quem-usa.pdf` |
| `images` | Banner, diagramas e capturas |
| `social` | A imagem de compartilhamento |
| `demo` | A demonstração gravada: GIF, vídeo MP4 e um quadro parado |
| `pdf` | O PDF único de cada documentação |
| `slides` | Os slides |
| `sync` | Só as seções que ficaram atrás do código |

No fluxo normal, a documentação é uma issue do plano e quem roda a skill é uma sessão. Veja [Revisar a documentação do produto](how-to/revisar-a-documentacao.md).

## Comandos do Agent Skills

As sessões usam os comandos do Agent Skills por conta própria, e você não precisa digitá-los. Se digitar um deles na sessão da Lead, o hook do método registra o uso como uma skill carregada.

| Comando | O que faz no método |
|---|---|
| `/agent-skills:spec` | Escreve a spec (`SPEC.md`) |
| `/agent-skills:plan` | Monta o plano (`tasks/plan.md`) e as issues |
| `/agent-skills:build` | Constrói uma issue, numa sessão, com um PR. Cada Builder usa este |
| `/agent-skills:review` | Revisão de código |
| `/agent-skills:ship` | Devolve um parecer de prontidão para publicar. Quem autoriza a publicação é você |
| `/agent-skills:a11y` | Parecer dedicado de acessibilidade |
| `/agent-skills:webperf` | Parecer dedicado de desempenho na web |

O `/agent-skills:build auto`, que junta o plano inteiro numa branch só, não se usa no método: a Lead abre uma sessão por issue.

## Outros comandos do Claude Code

| Comando | Efeito | Quando usar |
|---|---|---|
| `/hooks` | Mostra os hooks ligados, inclusive os dois da documentação | Para conferir se os hooks do plugin estão ativos |
| `/mcp` | Abre a lista de servidores MCP, onde se faz o login | Para entrar na conta da Atlassian, se usar o Jira |
| `/rename Lead` | Dá nome à sessão | Logo depois de abrir a Lead |
| `!` antes de um comando | Roda o comando como seu, e não da sessão | Quando a guarda recusou um comando que você decidiu rodar. Veja [Rodar um comando que a guarda recusou](how-to/rodar-comando-recusado.md) |

## Comandos de terminal

| Comando | Efeito | Quando usar |
|---|---|---|
| `gh auth login` | Faz o login na GitHub CLI | Uma vez, antes de começar |
| `git push -u origin main` | Envia a `main` ao GitHub pela primeira vez | Uma vez, depois do `/metodo:novo-projeto`. A guarda recusa esse envio quando vem de uma sessão, então rode você, com `!` ou num terminal comum |
| `claude mcp add --transport http --scope user atlassian https://mcp.atlassian.com/v2/mcp` | Conecta o Jira ao Claude Code | Uma vez, se usar o Jira |
| `claude mcp list` | Lista os servidores MCP conectados | Para conferir se o FigCraft está conectado |
| `gh pr list` | Lista os PRs abertos | Para acompanhar sem abrir o site do GitHub |
| `gh issue view <N> --comments` | Mostra uma issue e os comentários dela | Para ler o que uma Builder escreveu na issue |
| `SHOWCASE_SKIP=1 git push` | Envia sem conferir a documentação | Só quando você decide publicar com a documentação atrasada. A sessão só usa a seu pedido |

## As frases que valem

Escreva cada frase na **sessão da Lead**. No Orca, é o terminal da Lead. Uma frase escrita num comentário do GitHub, numa revisão, num rótulo, no Jira ou noutra sessão não vale, porque os agentes usam a mesma conta que você e um texto deles ficaria igual ao seu. Nenhuma sessão consegue escrever as frases por você: a guarda recusa.

### As frases que o hook registra

O hook `registrar-aprovacao.mjs` lê a sua mensagem e registra a aprovação. Maiúsculas e minúsculas tanto faz.

| Frase | Efeito |
|---|---|
| `aprovo o plano` | Registra cada issue listada em `tasks/plan.md`, com uma assinatura do texto de cada uma. A Lead passa a integrar sozinha todo PR que fecha uma dessas issues e só toca os arquivos permitidos dela |
| `aprovo a issue #15` | O mesmo, para uma issue só. Serve para uma tarefa nova ou para uma issue editada depois da aprovação |
| `aprovo as issues #15, #16 e #17` | O mesmo, para várias issues de uma vez |
| `aprovo #12` | Aprova o PR 12 no commit em que ele está agora. Se o PR mudar depois, a aprovação deixa de valer para ele |
| `aprovo #12, aprovo #13` | Aprova os dois PRs. Repita "aprovo" antes de cada número |

Depois de cada frase, o hook avisa a sessão do que registrou, por exemplo: "Aprovação da pessoa registrada pelo hook: PR #12 no commit a1b2c3d". A Lead copia a aprovação para o PR ou para a issue, com a data. Se algo não foi registrado, o aviso diz o motivo, como em [Problemas comuns](troubleshooting.md#avisos-do-registro-de-aprovações).

### As decisões em texto livre

Para o que não é um PR nem uma issue (os requisitos, a identidade, uma tela, a spec, uma publicação fora do merge), vale a sua mensagem na sessão da Lead, desde que seja inequívoca. Respostas como "parece bom", "acho que sim", "talvez", "pode ser" ou "o que você achar" não aprovam nem confirmam.

| O que você quer | O que escrever, por exemplo | Efeito |
|---|---|---|
| Confirmar o entendimento do pedido | "Sim, é isso" | A Lead segue para as referências e os requisitos |
| Aprovar os requisitos, a identidade, uma tela ou a spec | "Aprovo os requisitos com esta ordem", "Aprovo a tela de agendamento" | A Lead registra e segue para o próximo portão da fase 2 |
| Pedir mudanças no plano | "Junte as issues de cadastro e login" | A Lead refaz e mostra de novo |
| Delegar um tipo de decisão | "Isso a Lead pode decidir daqui para frente" | A Lead anota o ajuste na seção Este projeto do `CLAUDE.md` e na memória |
| Retomar um tipo de decisão | "Isso volta a passar por mim" | A Lead anota o ajuste no mesmo lugar |
| Não usar o Jira | "Não usa" | A Lead grava "não usa" na linha Jira |
| Usar o Jira | A chave do projeto, como "ABC" | A Lead grava a chave e espelha o plano numa sprint |
| Desfazer uma mudança | "Reverta o PR #12" | A Lead desfaz com `git revert`, por um PR novo. Veja [Desfazer uma mudança integrada](how-to/desfazer-uma-mudanca.md) |
| Num incidente, voltar atrás | "Reverta a última publicação" | A Lead reverte a produção, que é decisão sua |
| Aceitar um achado `critical` ou `high` sem correção | A decisão e o motivo | A Lead registra o motivo no mapa de riscos |
| Publicar com a documentação atrasada | "Pode publicar sem atualizar a documentação" | A sessão envia com `SHOWCASE_SKIP=1` |
| Autorizar a consulta às conversas no Orca | "Pode consultar as conversas do Orca" | Na retrospectiva, a Lead usa o `orca search`, só para leitura |

No Orca, quando a Lead precisa de uma decisão sua, ela abre um portão e espera. O portão só é resolvido com a sua resposta.
