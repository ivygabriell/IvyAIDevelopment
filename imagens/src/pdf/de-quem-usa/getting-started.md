# Primeiros passos

Ao fim desta página, você terá o método instalado, um repositório de produto preparado e o primeiro plano aprovado, com a Lead já trabalhando nele. O exemplo é um site de agendamento para uma barbearia, com login dos clientes.

![Oito passos, do pedido ao produto no ar: você pede, a Lead entende, o desenho sai no FigCraft, a Lead monta o plano, a Builder constrói, as personas revisam, a Lead integra e o produto é publicado. Os selos amarelos marcam onde você aprova.](../../../fluxo.svg)

Cada etapa, do seu lado da conversa, está em [As etapas do método](etapas.md). Os comandos e as frases estão reunidos em [Comandos e frases](comandos-e-frases.md).

## Antes de começar

Você precisa de:

- o Claude Code instalado;
- o Git e o Node.js 22 ou mais novo;
- a GitHub CLI (`gh`) com login feito, pelo comando `gh auth login`;
- um repositório Git para o produto, mesmo vazio, ligado a um repositório no GitHub.

Conforme o produto, você precisa também de:

- o **FigCraft**, o app de desenho que o Designer usa, se o produto tem telas;
- uma conta no **Jira**, se você quiser acompanhar o plano por lá;
- o **Orca**, um gerenciador de sessões, se você quiser que a Lead abra as outras sessões sozinha. Sem ele, você abre cada sessão quando a Lead pedir.

## Instale o plugin

No Claude Code, digite os três comandos, um de cada vez:

```text
/plugin marketplace add ivygabriell/IvyAIDevelopment
/plugin install metodo@metodo-de-desenvolvimento
/reload-plugins
```

O primeiro acrescenta o catálogo do método, o segundo instala o plugin `metodo` e o terceiro recarrega os plugins na sessão. O `install` traz também as duas fontes de skills do método: o Agent Skills, com os guias de trabalho e as revisoras, e a `security-audit`, da auditoria de segurança. Uma skill é um guia que o agente carrega na hora de fazer um tipo de trabalho.

## Prepare o repositório do produto

Abra o Claude Code na pasta do produto e digite:

```text
/metodo:novo-projeto .
```

Se a pasta não for um repositório Git, o comando pergunta antes de criar um. Ele nunca sobrescreve um arquivo que já existe: se algum dos arquivos já estiver lá, ele para sem alterar nada e lista o que encontrou.

| O que ele cria | Para quê |
|---|---|
| `CLAUDE.md` | As instruções que toda sessão lê, com a versão do método e a seção Este projeto |
| `processo/memoria-do-projeto.md` | A memória do projeto, o que a próxima sessão precisa saber |
| `processo/requisitos.md` | O modelo dos requisitos |
| `processo/aprovacoes.json` | As partes sensíveis do código e se o merge publica |
| `processo/telas/README.md` | O registro das telas aprovadas |
| `.github/ISSUE_TEMPLATE/` | Os formulários de tarefa e de bug, sem issue em branco |
| `.github/pull_request_template.md` | O modelo de PR |
| `.github/workflows/ci.yml` | O CI, as verificações que o GitHub roda a cada envio |
| `.github/workflows/politica.yml` e `.github/scripts/` | O check "Política de integração", que confere cada PR |

No fim, o comando mostra os próximos passos:

```text
Projeto preparado em: /caminho/da/barbearia (método <versão>, Claude Code)
Próximos passos:
  1. Faça o primeiro push da main com o repositório do GitHub ainda vazio (a guarda só deixa passar esse), deixe o CI rodar e só depois ative a proteção da main.
  2. Preencha a seção Este projeto do CLAUDE.md (telas e comandos) e processo/memoria-do-projeto.md.
  3. Ajuste os caminhos das áreas sensíveis em processo/aprovacoes.json à stack, e torne obrigatório o check Política de integração.
  4. Abra a Lead com /metodo:lead (plugin metodo) e defina com ela o alvo da primeira entrega. Os hooks da política vêm do plugin.
```

Os harnesses (os documentos que dizem o que cada papel faz), os hooks e os scripts de apoio não são copiados para o projeto. Eles vêm do plugin, e o repositório guarda só o código e o conhecimento do produto.

## Faça o primeiro envio

Antes do primeiro envio de um repositório público, confira que nenhum e-mail pessoal, telefone, token ou chave está nos arquivos.

Autorize a Lead a fazer o primeiro commit com os arquivos criados e a enviar a `main` ao GitHub (`git push -u origin main`). É o único envio direto na `main`: a guarda do método deixa passar porque o repositório do GitHub ainda está vazio. Crie o repositório vazio, sem README nem licença, para que esse envio seja de fato o primeiro.

O CI roda sozinho no GitHub. Espere ele terminar verde. Daí em diante, toda mudança entra por uma branch e um PR.

## Ative a proteção da main

A proteção da `main` é uma regra do GitHub que exige PR, os checks verdes e a branch em dia antes do merge, e bloqueia o envio forçado e a exclusão da `main`. Ela só pode ser ativada depois do primeiro CI verde, porque o check precisa existir para ser exigido. Peça à Lead que a ative: mexer na proteção é decisão sua, e ela mostra o comando antes. Os dois checks exigidos são o do CI e o "Política de integração".

A proteção depende do plano do GitHub. Num repositório privado de uma conta gratuita, o GitHub recusa com a mensagem "Upgrade to GitHub Pro or make this repository public to enable this feature.". Nesse caso, você escolhe entre um plano pago, tornar o repositório público ou seguir sem proteção. Sem proteção, a Lead registra na seção Este projeto que a regra "nunca commit direto na `main`" vale só pela disciplina das sessões.

## Preencha a seção Este projeto

Abra o `CLAUDE.md` e preencha o que já sabe: a linha Telas (o arquivo do FigCraft, ou "sem interface") e os comandos de teste, tipos, build e servidor local. A stack, a publicação e o Jira a Lead preenche com você. Preencha também a memória, em `processo/memoria-do-projeto.md`. O passo a passo, linha por linha, está em [Preencher a seção Este projeto](how-to/preencher-este-projeto.md).

## Diga onde ficam as partes sensíveis

Abra `processo/aprovacoes.json`. Cada área sensível (autenticação, pagamentos, dados, segredos, infraestrutura, contrato da API e as regras do método) tem os caminhos de arquivo que a representam, como `**/auth/**` para o login. Ajuste os caminhos ao jeito como o seu código vai se organizar.

> Os caminhos diferenciam maiúsculas de minúsculas. Se o login vai ficar em `src/Auth/`, acrescente esse caminho.

Quando um PR toca um desses caminhos sem seguir uma tarefa que você aprovou, ele espera a sua aprovação. O passo a passo está em [Ajustar as áreas sensíveis](how-to/ajustar-areas-sensiveis.md).

## Prepare o desenho e o Jira, se for usar

- **Com telas:** instale o FigCraft e conecte ao Claude Code o servidor MCP que vem com ele (`figcraft-cli mcp`). Um servidor MCP é o canal pelo qual uma sessão usa outro programa. Veja [Aprovar as telas](how-to/aprovar-as-telas.md).
- **Com Jira:** conecte o servidor MCP oficial da Atlassian e tenha um projeto Scrum pronto. Veja [Acompanhar as tarefas no Jira](how-to/acompanhar-no-jira.md).
- **Com Orca:** mantenha **Nested worker depth = 1** nas configurações, porque só a Lead abre sessões. Sem o Orca, veja [Abrir as sessões sem o Orca](how-to/abrir-sessoes-sem-o-orca.md).

## Abra a Lead e faça o pedido

Na pasta do produto, digite o comando com o seu pedido:

```text
/metodo:lead quero um site de agendamento para a minha barbearia, com login dos clientes
```

Renomeie a sessão com `/rename Lead`, para achá-la depois. Toda a conversa acontece aqui: as outras sessões falam com a Lead, nunca com você.

Logo no começo, a Lead pergunta duas coisas. A primeira é como o projeto publica: cada merge na `main` já põe o site no ar, ou a versão para os clientes sai numa release. A segunda é se você quer acompanhar pelo Jira. Depois, ela faz uma pergunta por vez sobre o pedido, por exemplo se o cliente pode remarcar, até fechar o entendimento. O passo a passo está em [Conversar com a Lead sobre os requisitos](how-to/conversar-sobre-requisitos.md).

## Aprove os requisitos

A Lead escreve cada requisito em `processo/requisitos.md`, com os critérios de aceite, os casos de erro e um peso (valor, esforço e risco), e propõe uma ordem. Num produto novo, ela pergunta também os números do sistema (quantos clientes, quanto tempo uma tela pode levar, o custo máximo por mês) e escolhe a stack com você. Leia e aprove a lista, os pesos e a ordem.

## Aprove as telas

Se o produto tem telas, a Lead abre o Designer, que pede as suas referências e desenha no FigCraft. Primeiro ele mostra a identidade visual, depois cada tela, com os seus estados. Só as telas aprovadas viram código. Veja [Aprovar as telas](how-to/aprovar-as-telas.md).

## Aprove a spec

A Lead escreve o `SPEC.md`, a especificação do que será construído, com a escolha de estilo e de stack. Ela para e espera a sua aprovação.

## Aprove o plano

A Lead divide o trabalho em tarefas, cada uma numa issue do GitHub, com os arquivos que ela pode tocar. O plano já traz a documentação, a auditoria de segurança (com a estimativa de custo e as perguntas para você) e a publicação. Leia, responda às perguntas da auditoria e escreva, na sessão da Lead:

```text
aprovo o plano
```

A partir daí, a Lead abre uma Builder para cada tarefa pronta e integra sozinha todo PR que segue uma tarefa aprovada. Ela só volta a chamar você quando o plano muda, quando descobre algo que muda o plano ou para aprovar uma tela. O passo a passo está em [Aprovar o plano](how-to/aprovar-o-plano.md).

## Depois do plano aprovado

- A Lead manda um resumo a cada marco, com o que entrou e o que espera você. Veja [Acompanhar o trabalho](how-to/acompanhar-o-trabalho.md).
- Na lista de PRs do GitHub, a etiqueta `precisa-da-sua-aprovacao` mostra o que espera você, e `lead-integra` marca o resto. Veja [Aprovar um PR que saiu do plano](how-to/aprovar-um-pr.md).
- O produto vai ao ar quando chega a issue de publicação do plano, depois da auditoria. Veja [Aprovar a publicação e a auditoria de segurança](how-to/aprovar-publicacao-e-auditoria.md).
- Um comportamento errado vira uma issue de bug. Veja [Relatar um bug](how-to/relatar-um-bug.md).
- Quando sai uma versão nova do método, veja [Atualizar um projeto](how-to/atualizar-um-projeto.md).
