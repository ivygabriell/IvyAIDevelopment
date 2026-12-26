# Primeiros passos

Ao fim desta página, você terá o método instalado, um repositório de produto preparado e o primeiro plano aprovado, com a Lead já trabalhando nele. O exemplo é um site de agendamento para uma barbearia.

![Oito passos, do pedido ao produto no ar: você pede, a Lead entende, o desenho sai no FigCraft, a Lead monta o plano, a Builder constrói, as personas revisam, a Lead integra e o produto é publicado. Os selos amarelos marcam onde você aprova.](../../imagens/fluxo.svg)

## Antes de começar

Você precisa de:

- o Claude Code instalado;
- o Git e o Node.js 22 ou mais novo;
- a GitHub CLI (`gh`) com login feito;
- um repositório Git para o produto, mesmo vazio.

Se o produto tem telas, instale também o FigCraft, o app de desenho que o Designer usa.

## 1. Instale o plugin

No Claude Code, digite os três comandos, um de cada vez:

```text
/plugin marketplace add ivygabriell/IvyAIDevelopment
/plugin install metodo@metodo-de-desenvolvimento
/reload-plugins
```

O `install` traz também o Agent Skills e a `security-audit`, as duas fontes de skills do método.

## 2. Prepare o repositório do produto

Abra o Claude Code na pasta do produto e digite:

```text
/metodo:novo-projeto .
```

O comando cria o `CLAUDE.md`, a pasta `processo/`, a política de integração e o CI, sem sobrescrever nada que já exista. No fim, ele mostra os próximos passos:

```text
Projeto preparado em: /caminho/da/barbearia (método 33.0.0, Claude Code)
Próximos passos:
  1. Faça o primeiro push da main, deixe o CI rodar e só depois ative a proteção da main.
  2. Preencha a seção Este projeto do CLAUDE.md (telas e comandos) e processo/memoria-do-projeto.md.
  3. Ajuste os caminhos das áreas sensíveis em processo/aprovacoes.json à stack, e torne obrigatório o check Política de integração.
  4. Abra a Lead com /metodo:lead (plugin metodo) e defina com ela o alvo da primeira entrega. Os hooks da política vêm do plugin.
```

## 3. Diga onde ficam as partes sensíveis

Abra `processo/aprovacoes.json`. Cada área tem os caminhos de arquivo que a representam, como `**/auth/**` para o login. Ajuste os caminhos ao jeito como o seu código vai se organizar.

> Os caminhos diferenciam maiúsculas de minúsculas. Se o login vai ficar em `src/Auth/`, acrescente esse caminho.

Quando o PR toca um desses caminhos, ele espera a sua aprovação, a não ser que siga uma tarefa do plano que você já aprovou.

## 4. Abra a Lead e faça o pedido

```text
/metodo:lead quero um site de agendamento para a minha barbearia, com login dos clientes
```

A Lead faz uma pergunta por vez, por exemplo se o cliente pode remarcar. Responda até ela fechar os requisitos. Ela também pergunta pela stack (linguagem, banco e hospedagem) e registra a escolha.

## 5. Aprove as telas

Se o produto tem telas, a Lead abre o Designer, que pede as suas referências e desenha no FigCraft. Ele mostra as telas e espera o seu aval. Só as telas aprovadas viram código.

## 6. Aprove o plano

A Lead divide o trabalho em tarefas, cada uma numa issue do GitHub, com os arquivos que ela pode tocar. O plano já traz a documentação, a auditoria de segurança e a publicação. Leia e responda, na sessão da Lead:

```text
aprovo o plano
```

A partir daí, a Lead abre uma Builder para cada tarefa pronta e integra sozinha todo PR que segue uma tarefa aprovada. Ela só volta a chamar você quando o plano muda ou quando um PR sai dele. O passo a passo está em [Aprovar o plano](how-to/aprovar-o-plano.md).

## O que esperar depois

- A Lead manda um resumo a cada marco, com o que entrou e o que espera você.
- Na lista de PRs do GitHub, a etiqueta `precisa-da-sua-aprovacao` mostra o que espera você, e `lead-integra` marca o resto.
- O produto vai ao ar quando chega a issue de publicação do plano.
