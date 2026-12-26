# Problemas comuns

Cada recusa do método diz o motivo e o que fazer. Esta página junta todas, com a mensagem que aparece e quem resolve. Muitas são para a sessão que fez o trabalho, e você não precisa agir: elas estão aqui para você entender o que a Lead está corrigindo.

As recusas vêm de três lugares:

- **a guarda**, o hook [`guardar-integracao.mjs`](../../../../modelos/hooks/guardar-integracao.mjs), que o Claude Code executa antes de cada comando de uma sessão;
- **o check "Política de integração"**, que o GitHub roda em cada PR;
- **o hook da documentação**, que confere se a documentação acompanha o código.

## Recusas da guarda

Toda recusa da guarda começa com `Política de integração:`. A guarda só age num projeto preparado pelo método, com `processo/aprovacoes.json`.

### O PR precisa da sua aprovação

```text
Política de integração: o PR #12 precisa da aprovação da pessoa (área que pede a pessoa (autenticacao), sem "Closes #N", o PR não está coberto pelo plano) para o commit a1b2c3d. Mostre a ela o impacto e a evidência e peça que escreva, nesta sessão: aprovo #12
```

O PR toca uma parte sensível e não segue uma tarefa que você aprovou. Os motivos entre parênteses dizem por quê:

| Motivo | O que quer dizer |
|---|---|
| `área que pede a pessoa (autenticacao)` | O PR toca uma área da lista `pedem_aprovacao` |
| `o merge publica` | O projeto publica a cada merge |
| `sem "Closes #N", o PR não está coberto pelo plano` | O PR não fecha nenhuma issue |
| `arquivos fora da issue #7 (desvio do plano): ...` | O PR toca arquivos que a issue não permite |
| `a issue #7 não lista os arquivos que a tarefa pode tocar` | A issue está sem a lista de arquivos permitidos |
| `o merge publica e a issue #7 não declara a publicação` | A issue não diz que publica |
| `não consegui ler a issue #7` | A guarda não conseguiu ler a issue no GitHub |
| `a Lead declara no PR que precisa` | A Lead marcou o PR como "precisa", por um risco que o caminho do arquivo não mostra |

**O que fazer:** leia o que a Lead mostrar (o impacto e a evidência) e, se concordar, escreva `aprovo #12` na sessão dela. Veja [Aprovar um PR que saiu do plano](how-to/aprovar-um-pr.md).

### A issue mudou depois da aprovação

```text
Política de integração: a issue #7 mudou depois que a pessoa a aprovou, e o PR #12 toca área que pede aprovação. Mostre a ela o que mudou e peça: aprovo a issue #7 (ou aprovo #12)
```

O texto da issue foi editado depois do `aprovo o plano`, e a assinatura não confere mais. **O que fazer:** veja o que mudou e, se concordar, escreva `aprovo a issue #7` (vale para a issue toda) ou `aprovo #12` (vale só para aquele PR).

### A issue não está num plano aprovado

```text
Política de integração: o PR #12 segue a issue #7, mas ela não está num plano aprovado pela pessoa. Mostre o plano e peça: aprovo o plano (ou aprovo a issue #7)
```

**O que fazer:** leia o plano ou a issue e escreva `aprovo o plano` ou `aprovo a issue #7`.

### O commit mudou

```text
Política de integração: o --match-head-commit (a1b2c3d) não é o commit atual do PR #12 (e4f5a6b). Verifique de novo antes de integrar.
```

O PR recebeu um commit novo depois da verificação. **Quem resolve:** a Lead, que verifica de novo. Se o PR esperava a sua aprovação, ela pede outra, porque a aprovação vale para o commit em que foi escrita.

### Faltam skills ou revisões no registro

```text
Política de integração: o registro não mostra o que o PR #12 exige:
- agent-skills:test-driven-development (papel builder)
- agent-skills:security-auditor (trilha Profundo)
```

A sessão não carregou uma skill exigida, ou a Lead não chamou uma persona citando o número do PR. **Quem resolve:** a sessão que fez o trabalho carrega a skill, e a Lead chama a persona. Você não age.

### O PR não segue a política

```text
Política de integração: o PR #12 não segue a política:
- O PR toca autenticacao e declara Padrão. Área sensível pede Profundo.
```

A lista abaixo da primeira linha usa as mesmas mensagens do check do CI, explicadas em [O check "Política de integração" ficou vermelho](#o-check-política-de-integração-ficou-vermelho). **Quem resolve:** a sessão que abriu o PR.

### Uma sessão tentou escrever a frase de aprovação

```text
Política de integração: só a pessoa escreve "aprovo #N". Nenhuma sessão passa essa frase adiante.
Política de integração: só a pessoa aprova o plano ou uma issue. Nenhuma sessão passa essa frase adiante.
```

Uma sessão tentou passar a frase adiante num comando. **O que fazer:** escreva você a frase, na sessão da Lead, se for o caso.

### Uma sessão tentou mexer nos registros

```text
Política de integração: o registro de aprovações só é escrito pelo hook, a partir da mensagem da pessoa.
Política de integração: o registro de skills só é escrito pelo hook, quando a skill é carregada pela ferramenta Skill.
```

Os registros de aprovações e de skills ficam na pasta interna do Git, fora dos arquivos versionados, e só os hooks escrevem neles. **Quem resolve:** ninguém precisa resolver. A recusa protege a regra.

### Um comando que apaga trabalho

```text
Política de integração: comando que apaga trabalho não commitado (git reset --hard, git clean -f, git checkout -- e git restore sem --staged). Pergunte à Lead; se for mesmo preciso, a pessoa roda com "!".
```

Nenhuma sessão apaga trabalho que ainda não está num commit. **O que fazer:** se for mesmo preciso, rode você, com `!` na frente. Veja [Rodar um comando que a guarda recusou](how-to/rodar-comando-recusado.md).

### Um envio forçado ou direto na main

```text
Política de integração: push --force só com a confirmação explícita da pessoa, e quem roda é ela.
Política de integração: nada vai direto para a main. Abra um PR.
```

O envio forçado reescreve o histórico e é decisão sua. O envio direto na `main` não se faz: toda mudança entra por PR. A exceção é o primeiro envio, logo depois do `/metodo:novo-projeto`, quando o GitHub ainda não tem a `main`: esse a guarda deixa passar. Se a recusa apareceu no primeiro envio, o GitHub já tem uma `main` (por exemplo, um README criado junto com o repositório) ou a guarda não conseguiu falar com ele. Veja [Primeiros passos](getting-started.md#faça-o-primeiro-envio).

### Um merge fora do jeito combinado

```text
Política de integração: integre com gh pr merge N --merge --match-head-commit <SHA>, para a política conferir o PR.
Política de integração: informe o número do PR: gh pr merge N --merge --match-head-commit <SHA>.
Política de integração: integre com commit de merge (--merge).
Política de integração: a branch integrada fica no GitHub. Tire --delete-branch.
Política de integração: informe o SHA verificado: --match-head-commit <SHA>.
Política de integração: não consegui avaliar o PR #12: ...
```

A Lead tentou integrar pela API, sem o número do PR, sem commit de merge, apagando a branch ou sem o commit verificado. **Quem resolve:** a Lead, que integra do jeito certo. A última mensagem aparece quando a guarda não consegue ler o PR, por exemplo sem conexão com o GitHub.

## Avisos do registro de aprovações

Depois de cada frase de aprovação, o hook `registrar-aprovacao.mjs` avisa a sessão do que registrou.

| Aviso | O que fazer |
|---|---|
| `Aprovação da pessoa registrada pelo hook: PR #12 no commit a1b2c3d. Copie a aprovação para o PR, com a data.` | Nada. A Lead copia a aprovação para o PR |
| `Aprovação da pessoa registrada pelo hook: issue #7 (assinatura ...). Se o texto da issue mudar, a aprovação deixa de valer.` | Nada |
| `Não registrei a aprovação do PR #12: ...` | Confira o número do PR. Se o PR não existe ou não tem commit, a aprovação não vale |
| `Não achei tasks/plan.md, e nenhuma issue foi registrada. Para uma issue só, escreva: aprovo a issue #N` | O plano ainda não está no repositório. Peça à Lead, ou aprove issue por issue |
| `O tasks/plan.md não lista nenhuma issue (#N), e nada foi registrado.` | O plano não cita as issues. Peça à Lead para corrigir e aprove de novo |
| `Não registrei a aprovação da issue #7: ...` | Confira o número da issue |

## A aprovação não valeu

- **O PR mudou depois da sua frase.** A aprovação vale para a versão em que você a escreveu. Escreva de novo.
- **A issue foi editada depois do `aprovo o plano`.** Aprove a issue de novo com `aprovo a issue #N`.
- **A frase foi escrita fora da sessão da Lead**, num comentário do GitHub, no Jira ou noutra janela. Só vale na sessão da Lead.
- **A frase não foi inequívoca.** "Parece bom", "acho que sim" e "talvez" não aprovam.
- **Um agente escreveu a frase.** A guarda recusa.

## O check "Política de integração" ficou vermelho

O CI compara o PR com `processo/aprovacoes.json` e com o modelo de PR. A mensagem diz o que corrigir. **Quem corrige** é a sessão que abriu o PR, não você. Se ela não corrigir, avise a Lead.

| Mensagem | O que falta |
|---|---|
| `O PR não declara a trilha. Preencha "Impacto e motivo:" com Básico, Padrão ou Profundo.` | A trilha no corpo do PR |
| `O PR toca autenticacao e declara Padrão. Área sensível pede Profundo.` | A trilha certa: parte sensível pede Profundo |
| `O PR não diz se precisa da sua aprovação. Comece a descrição com "**Sua aprovação:** precisa" ou "**Sua aprovação:** não precisa", com o motivo.` | A primeira linha do PR |
| `O PR diz "Sua aprovação: não precisa", mas ... Corrija para "precisa".` | A linha certa: o PR espera você |
| `A etiqueta do PR precisa ser "precisa-da-sua-aprovacao", sem "lead-integra": ...` | A etiqueta que confere com a linha |
| `O PR não declara o papel. Preencha "Papel:" com o harness de quem fez o trabalho: ...` | Quem fez o trabalho: lead, product, architect, designer ou builder |
| `O papel "..." não é um papel do método (.github/scripts/papeis.json). Use: ...` | Um papel que existe |
| `O PR não declara o cenário. Preencha "Cenários:" com os nomes do mapa de cenários da Builder: ...` | O tipo de trabalho, como "Funcionalidade nova" ou "Correção de bug" |
| `O cenário "..." não está no mapa de cenários da Builder. Use: ...` | Um tipo de trabalho que existe no mapa |

Se o check falha antes de avaliar, com `Não consegui ler o PR #12` ou `Não consegui ler processo/aprovacoes.json`, o problema é de acesso ao GitHub ou um arquivo de política com defeito. Peça à Lead para conferir.

## Recusas do hook da documentação

O hook só age num projeto com `docs/showcase.json`, o mapa que liga cada seção da documentação ao código que ela explica.

### O envio foi recusado por causa da documentação

```text
A documentação ficou atrás do código que vai ser publicado:
- README.md#da-agenda-ao-horario-marcado: mudou src/agenda/filtro.js
- sem seção que explique: src/agenda/lembrete.js
```

O código que uma seção explica mudou, e a seção não foi conferida. Um arquivo novo sem nenhuma seção que o cubra também aparece na lista. **Quem resolve:** a sessão, com a skill `metodo:project-showcase` no modo `sync`. Ela atualiza só as seções da lista, marca cada uma como conferida, faz o commit e repete o envio. Publicar sem atualizar a documentação é decisão sua: se for o caso, diga à Lead.

### Falta o commit da documentação

```text
A documentação já foi atualizada na pasta, mas falta o commit dela e de docs/showcase.json. Faça o commit e repita o comando.
```

**Quem resolve:** a sessão, que faz o commit e repete.

### O aviso no início da sessão

```text
A documentação deste projeto ficou atrás do código:
- ...
Não interrompa o pedido da pessoa por isso. Antes do próximo push, atualize com a skill project-showcase, modo sync.
```

É só um aviso para a sessão, e o seu pedido segue normalmente.

### O mapa com defeito

```text
project-showcase: a documentação não foi conferida. ...
```

O `docs/showcase.json` tem um erro. O hook avisa e deixa o envio passar. Peça à Lead para corrigir o mapa.

## Instalação e preparo do projeto

### O plugin não carrega depois de atualizar

O `/plugin update` não instala as dependências novas, e sem elas o `metodo` não carrega. Rode os dois `install` de [Atualizar um projeto](how-to/atualizar-um-projeto.md) e depois `/reload-plugins`.

### A sessão não acha o método

Os comandos `/metodo:lead` e `metodo:consultar` vêm do plugin. Um projeto preparado só com o script, sem o plugin, não tem esses comandos, nem os harnesses, nem os hooks. Instale o plugin como em [Primeiros passos](getting-started.md).

### A Lead diz que o projeto não foi preparado

Sem `processo/aprovacoes.json`, a Lead avisa que o projeto ainda não foi preparado e sugere `/metodo:novo-projeto`. Rode o comando na pasta do produto.

### O preparo parou sem alterar nada

```text
Nada foi alterado. Estes arquivos já existem em /caminho/da/barbearia:
  - .github/workflows/ci.yml
```

O `/metodo:novo-projeto` nunca sobrescreve. Se o projeto já usa o método, use `/metodo:atualizar-projeto`. Se os arquivos são seus, de outro uso, decida com a Lead o que fazer com eles antes de rodar de novo.

```text
A pasta /caminho/da/barbearia não existe. Crie o repositório do projeto primeiro.
```

Crie a pasta e o repositório Git, e rode de novo.

```text
AVISO: o CLAUDE.md já existe e não foi alterado; acrescente a ele a linha @processo/memoria-do-projeto.md e a seção Este projeto de modelos/CLAUDE-projeto.md do método.
```

O seu `CLAUDE.md` foi preservado. Peça à Lead para acrescentar a linha e a seção que o aviso cita.

### A atualização diz que está em dia

O `/metodo:atualizar-projeto` compara a linha `Versão do método:` do `CLAUDE.md` com a versão instalada. Se forem iguais, ele avisa e para. Se você esperava uma versão nova, atualize o plugin antes, como em [Atualizar um projeto](how-to/atualizar-um-projeto.md).

### A proteção da main foi recusada

```text
Upgrade to GitHub Pro or make this repository public to enable this feature.
```

Num repositório privado de uma conta gratuita, o GitHub não oferece a proteção. Você escolhe entre plano pago, repositório público ou seguir sem proteção. Veja [Primeiros passos](getting-started.md#ative-a-proteção-da-main).

## Outros casos

### Uma parte sensível não pediu aprovação

A política reconhece as partes sensíveis pelo caminho do arquivo, e os caminhos diferenciam maiúsculas de minúsculas. Se o login está em `src/Auth/`, o caminho `**/auth/**` não o pega. Peça à Lead para acrescentar o caminho em `processo/aprovacoes.json`. A mudança nesse arquivo espera a sua aprovação. Veja [Ajustar as áreas sensíveis](how-to/ajustar-areas-sensiveis.md).

Lembre também que um PR que segue sem desvio uma issue aprovada no plano não espera você, mesmo numa parte sensível. É a aprovação pelo plano.

### Um merge feito pelo site do GitHub

Os hooks só enxergam os comandos dados pelo Claude Code. Um merge feito pelo site do GitHub, ou um envio feito noutro terminal, não passa pela guarda. Integre sempre pela Lead.

### Uma Builder perguntou algo a você

As sessões perguntam à Lead, não a você. Peça que a pergunta vá para a Lead, num comentário da issue ou pelo Orca.

### O Designer parou porque o FigCraft não está conectado

O Designer não desenha fora do FigCraft. Conecte o servidor MCP do FigCraft (`figcraft-cli mcp`) e confira com `claude mcp list`. Veja [Aprovar as telas](how-to/aprovar-as-telas.md).

### O Jira falhou

Uma falha no Jira não para o trabalho. A Lead a lista como pendência no resumo do marco. O plano continua no GitHub.

### A Lead parou de abrir sessões

No primeiro aviso de limite de uso, a Lead para de abrir sessões novas. As abertas terminam, ou passam a tarefa: fazem commit, enviam a branch e escrevem na issue onde pararam. Quando a cota volta, a Lead retoma na mesma branch.
