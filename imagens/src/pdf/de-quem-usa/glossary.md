# Glossário

As palavras que aparecem na conversa com a Lead, no GitHub e nos arquivos do projeto, cada uma com o que quer dizer para você.

## Pessoas e sessões

| Palavra | O que quer dizer para você |
|---|---|
| **Sessão** | Uma conversa com o agente no Claude Code, com memória própria |
| **Lead** | A sessão principal, a única com que você conversa. Ela entende o pedido, planeja, abre as outras sessões, revisa e integra |
| **Builder** | Uma sessão que constrói uma tarefa, uma por issue. Você não fala com ela. O nome segue a issue, como `Builder #12 · login` |
| **Designer** | A sessão que desenha a identidade e as telas no FigCraft e pede o seu aval. Nunca escreve código do produto |
| **Auditoria** | A sessão que roda a auditoria completa de segurança antes da primeira publicação |
| **Product** | O guia que a Lead aplica para descobrir o que você quer e escrever os requisitos |
| **Architect** | O guia que a Lead aplica para os números do sistema, a stack, o contrato da API e o mapa de riscos |
| **Persona** | Uma revisora especializada que a Lead chama para dar um parecer sobre um PR, sem ter visto a conversa de quem construiu |
| **`code-reviewer`** | A persona que revisa o código |
| **`test-engineer`** | A persona que revisa os testes |
| **`security-auditor`** | A persona que revisa a segurança de um PR |
| **`accessibility-auditor`** | A persona que revisa a acessibilidade, quando a mudança mexe em interação, formulário ou navegação |
| **`web-performance-auditor`** | A persona que revisa o desempenho, quando uma meta de desempenho está em risco |
| **Subagente** | Um ajudante que uma sessão chama para uma tarefa curta, como buscar um arquivo. Não tem memória da conversa e devolve um relatório |
| **Harness** | O documento que diz o que cada papel faz, em que ordem e onde para. Vem do plugin, não do projeto |
| **Modelo** | O modelo do Claude que cada sessão usa. A Lead usa sempre o Opus 5.6. As outras usam o Sonnet 5.6 no trabalho simples, o Opus 5.6 no que pede mais e o Haiku 5.5 na busca |
| **Cota** | O limite de uso do Claude. No primeiro aviso de limite, a Lead para de abrir sessões |
| **Passagem por cota** | Quando a cota acaba no meio de uma tarefa: a sessão faz commit, envia a branch e escreve na issue onde parou, para outra continuar |

## O método e as ferramentas

| Palavra | O que quer dizer para você |
|---|---|
| **Plugin** | O pacote que instala o método no Claude Code |
| **Catálogo (marketplace)** | A lista de plugins de onde o Claude Code instala o método |
| **Skill** | Um guia de trabalho que o agente carrega na hora, como o de escrever o teste antes do código |
| **Agent Skills** | O conjunto de skills e personas que o método usa em todas as fases |
| **`security-audit`** | A skill da Cloudflare que faz a auditoria completa de segurança |
| **Cópia do método** | Os arquivos do método instalados pelo plugin na sua máquina, que as sessões leem e nunca alteram |
| **Hook** | Um comando que o próprio Claude Code executa num momento fixo, como antes de um envio ou quando você escreve uma mensagem |
| **Guarda** | O hook que confere cada comando de uma sessão e recusa o que foge da política, como um merge sem aprovação ou um comando que apaga trabalho |
| **`!`** | O sinal que você põe antes de um comando no Claude Code para rodá-lo você mesmo, e não a sessão |
| **FigCraft** | O app de desenho, instalado na máquina, onde o Designer desenha as telas |
| **Servidor MCP** | O canal pelo qual uma sessão usa outro programa, como o FigCraft ou o Jira |
| **Orca** | Um gerenciador de sessões opcional. Com ele, a Lead abre as outras sessões sozinha |
| **Nested worker depth** | A configuração do Orca que diz quantos níveis de sessões podem abrir outras. No método, fica em 1: só a Lead abre sessões |
| **Portão do Orca** | Uma pausa que a Lead abre no Orca quando precisa de uma decisão sua. Só a sua resposta o resolve |
| **Jira** | Um quadro de tarefas opcional, onde a Lead espelha o plano |
| **Sprint** | O período de trabalho no Jira. A Lead abre uma sprint por plano |
| **Ticket** | Uma tarefa no Jira, espelho de uma issue |
| **Chave do projeto** | As letras que identificam um projeto no Jira, como `ABC` |

## Os arquivos do projeto

| Palavra | O que quer dizer para você |
|---|---|
| **`CLAUDE.md`** | O arquivo de instruções que toda sessão lê sozinha, na raiz do produto |
| **Seção Este projeto** | A parte do `CLAUDE.md` com o que vale só para o seu produto: publicação, Jira, stack, telas, comandos e os ajustes de aprovação |
| **Memória do projeto** | `processo/memoria-do-projeto.md`, o que a próxima sessão precisa saber para não recomeçar do zero |
| **`processo/`** | A pasta com o conhecimento do projeto: memória, requisitos, telas, decisões, segurança, contrato da API e a política |
| **`processo/aprovacoes.json`** | O arquivo que lista as partes sensíveis do código pelo caminho dos arquivos e diz se o merge publica |
| **`merge_publica`** | O campo de `processo/aprovacoes.json` que diz se cada merge na `main` põe o produto no ar |
| **`SPEC.md`** | A especificação escrita do que será construído |
| **`CONSTRAINTS.md`** | As metas de qualidade que o CI cobra |
| **`tasks/plan.md`** | O plano, com as issues em ordem |
| **`docs/showcase.json`** | O mapa que liga cada seção da documentação ao código que ela explica |
| **ADR** | O registro curto de uma decisão técnica difícil de desfazer, com as alternativas e o motivo |

## Pedido, requisitos e plano

| Palavra | O que quer dizer para você |
|---|---|
| **Fase** | Uma das dez etapas do método, de 0 a 9, da ideia ao fechamento |
| **Requisito (R-xx)** | Um comportamento que alguém usa no produto, com um número, como R-01 |
| **Critério de aceite** | Uma condição que diz quando o trabalho está certo, que dois avaliadores julgam do mesmo jeito |
| **Peso** | O valor, o esforço e o risco de um requisito, usados para propor a ordem |
| **Requisito não funcional** | Um número que diz como o sistema se comporta: quantos usam, quanto tempo uma tela leva, quanto pode ficar fora do ar, o custo |
| **Stack** | O conjunto de linguagem, framework, banco de dados e hospedagem do produto |
| **Identidade** | As cores, a tipografia e o espaçamento do produto, aprovados antes das telas |
| **Tokens** | A identidade em forma de dado, que a Builder usa direto no código |
| **Design system** | O catálogo dos componentes da interface e das suas variantes |
| **Protótipo** | As telas ligadas umas às outras, para você percorrer o fluxo no celular antes de aprovar |
| **Contrato da API** | O que outros sistemas esperam receber do seu produto. Mudar de um jeito que quebra quem usa é decisão sua |
| **Mapa de riscos** | `processo/seguranca.md`, com quem usa, os dados, onde entra dado de fora e os controles de cada ponto |
| **Spike** | Uma investigação curta que termina com uma resposta, não com código para ficar |
| **Plano** | A lista de tarefas que a Lead monta e você aprova com `aprovo o plano` |
| **Issue** | Uma tarefa do plano, ou um bug, no GitHub |
| **Marco** | Um conjunto de tarefas que forma uma entrega |
| **Resumo por marco** | A mensagem da Lead, ao fechar um marco, com o que entrou, o que ela integrou sozinha e o que espera você |

## GitHub e Git

| Palavra | O que quer dizer para você |
|---|---|
| **Repositório** | A pasta do produto com todo o histórico, guardada no GitHub |
| **Commit** | Um ponto salvo no histórico, com uma mensagem que diz o porquê |
| **SHA** | O código que identifica um commit, como `a1b2c3d`. A sua aprovação vale para um SHA |
| **Branch** | Uma linha de trabalho separada da `main`. Cada mudança tem a sua |
| **`main`** | A versão oficial do produto. Um PR integrado entrou na `main` |
| **PR (pull request)** | Uma mudança proposta, que pode ser lida e testada antes de entrar na `main` |
| **`Closes #N`** | A linha do PR que diz qual issue ele fecha. Sem ela, o PR não fica coberto pelo plano |
| **Integrar (merge)** | Juntar um PR à `main`. Só a Lead integra |
| **Publicar** | Pôr a versão da `main` no ar para quem usa. Integrar e publicar são passos diferentes, a não ser quando o merge publica |
| **Release** | Uma marca de versão, como `v1.0.0`, que põe a produção no ar quando o projeto não publica a cada merge |
| **`git revert`** | O comando que desfaz uma mudança integrada, com uma mudança nova que volta ao estado anterior |
| **Worktree** | Uma segunda pasta do mesmo repositório, em outra branch, onde uma Builder trabalha sem pisar nos arquivos de outra |
| **CI** | As verificações automáticas que o GitHub roda a cada envio. Vermelho quer dizer que algo falhou |
| **Check "Política de integração"** | A verificação do CI que compara cada PR com a política do projeto |
| **Proteção da `main`** | A regra do GitHub que exige PR e os checks verdes antes do merge |
| **Etiqueta** | A marca no PR ou na issue. Veja a tabela abaixo |

| Etiqueta | Onde | O que quer dizer |
|---|---|---|
| `precisa-da-sua-aprovacao` | PR | Espera o seu `aprovo #N` |
| `lead-integra` | PR | A Lead integra sozinha |
| `tarefa` | Issue | Uma tarefa para uma Builder |
| `bug` | Issue | Um comportamento errado |
| `precisa-validação` | Issue | Espera a validação da Lead |
| `bloqueada` | Issue | Parada por uma dependência ou uma decisão |

## Aprovação e cuidado

| Palavra | O que quer dizer para você |
|---|---|
| **Trilha** | Quanto cuidado a tarefa recebe: Básico, Padrão ou Profundo. A Lead escolhe pela consequência, não pelo tamanho |
| **Básico** | Ajuste local, que volta com `git revert`, sem parte sensível |
| **Padrão** | Comportamento novo ou corrigido, sem parte sensível |
| **Profundo** | Toca uma parte sensível, não se desfaz ou atinge quem usa |
| **Roteiro da tarefa** | Os oito passos que toda tarefa percorre, de entender a "pronto quando" |
| **Pronto quando** | A condição para uma tarefa contar como pronta, que cresce com a trilha |
| **Parte sensível (área sensível)** | Login e permissões, pagamentos, dados, segredos, infraestrutura e publicação, o contrato da API e as regras do método |
| **Gatilho** | O que faz uma decisão ser sua: mudar o que será construído, o que não se desfaz, o que atinge quem usa, o que custa, aceitar um risco, mudar as regras |
| **Portão** | Um ponto em que o trabalho para e espera uma aprovação |
| **Aprovação pelo plano** | A sua aprovação do plano cobre todos os PRs que seguem as issues dele, até nas partes sensíveis |
| **Assinatura da issue** | Uma marca do texto da issue guardada na aprovação. Se o texto muda, a aprovação deixa de valer |
| **Desvio** | Um PR que sai do plano: arquivo fora da issue, critério novo, tarefa que não estava no plano |
| **Descoberta** | Algo que aparece no trabalho e muda o plano: uma ambiguidade, uma falha sem correção óbvia, um caminho melhor |
| **`aprovo o plano`** | A frase que aprova todas as issues do plano |
| **`aprovo a issue #N`** | A frase que aprova uma issue só |
| **`aprovo #N`** | A frase que aprova o PR de número N, no commit em que ele está |
| **Registro de aprovações** | Onde o hook guarda as suas aprovações. Nenhuma sessão escreve nele |
| **Registro de skills** | Onde o hook anota cada skill carregada e cada persona chamada. Sem o registro, o merge não passa |

## Qualidade e segurança

| Palavra | O que quer dizer para você |
|---|---|
| **Teste primeiro** | O teste é escrito antes do código e precisa falhar antes, para provar que o código novo funciona |
| **Meta de qualidade** | Um número que o CI cobra, como a cobertura de testes. Ninguém afrouxa uma meta para passar, e mudar uma meta é decisão sua |
| **Teste-guarda** | Um teste que protege uma decisão, como travar a publicação enquanto houver dados fictícios |
| **Critical, Required, Optional, Nit** | A gravidade de um achado de revisão de código. Critical e Required bloqueiam o merge. Optional e Nit viram pendências |
| **`critical`, `high`** | As gravidades mais altas de um achado de segurança. Seguram a publicação até a correção |
| **Auditoria completa** | A leitura de segurança do repositório inteiro, antes da primeira publicação |
| **`FINAL-REPORT.md`** | O relatório da auditoria, guardado fora do repositório |
| **Incidente** | Produto fora do ar, dados de quem usa em risco ou falha de segurança. Vai para você na hora |
| **Postmortem sem culpa** | O registro do que aconteceu num incidente e do que muda para não repetir, sem culpar ninguém |
| **Métricas DORA** | Medidas de entrega: o tempo até o ar, a frequência de publicação, o tempo de recuperação e as taxas de falha e de retrabalho |

## Documentação

| Palavra | O que quer dizer para você |
|---|---|
| **README** | A página de entrada do repositório, que explica o produto |
| **Documentação técnica** | As páginas em `docs/technical/` para quem mantém o código |
| **Documentação de quem usa** | As páginas em `docs/user/` para quem usa o produto |
| **Modo `sync`** | O jeito da skill de documentação de atualizar só as seções que ficaram atrás do código |
| **`SHOWCASE_SKIP=1`** | O sinal que pula a conferência da documentação num envio. Só a seu pedido |
