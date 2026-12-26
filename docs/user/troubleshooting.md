# Problemas comuns

Cada recusa do método diz o motivo e o que fazer. Esta página junta as mais comuns, com a mensagem que aparece na sessão.

## O `git push` foi recusado por causa da documentação

A mensagem começa assim:

```text
A documentação ficou atrás do código que vai ser publicado:
- README.md#do-pedido-ao-produto-no-ar: mudou src/agenda/filtro.js
```

O código que uma seção explica mudou, e a seção não foi conferida. Peça à sessão que atualize a documentação com a skill `metodo:project-showcase`, no modo `sync`. Ela atualiza só as seções da lista, faz o commit e repete o push.

Publicar sem atualizar a documentação é decisão sua. Se for o caso, diga isso à Lead.

## A Lead diz que o merge precisa da sua aprovação

```text
Política de integração: o PR #12 precisa da aprovação da pessoa (área que pede a pessoa (autenticacao), sem "Closes #N", o PR não está coberto pelo plano) para o commit a1b2c3d. Mostre a ela o impacto e a evidência e peça que escreva, nesta sessão: aprovo #12
```

O PR toca uma parte sensível e não segue uma tarefa aprovada. Leia o que a Lead mostrar e, se concordar, escreva `aprovo #12`. Veja [Aprovar um PR que saiu do plano](how-to/aprovar-um-pr.md).

## A aprovação não valeu

Três motivos comuns:

- **O PR mudou depois da sua frase.** A aprovação vale para a versão em que você a escreveu. Escreva de novo.
- **A frase foi escrita fora da sessão da Lead**, num comentário do GitHub ou noutra janela. Só vale na sessão da Lead.
- **Um agente escreveu a frase.** A guarda recusa e diz: "só a pessoa escreve "aprovo #N"".

## O check "Política de integração" ficou vermelho

O CI compara o PR com `processo/aprovacoes.json`. A mensagem diz o que corrigir, por exemplo:

```text
O PR toca autenticacao e declara Padrão. Área sensível pede Profundo.
```

Quem corrige é a sessão que abriu o PR, não você. Se ela não corrigir, avise a Lead.

## Um comando foi recusado como destrutivo

```text
Política de integração: comando que apaga trabalho não commitado (git reset --hard, git clean -f, git checkout -- e git restore sem --staged). Pergunte à Lead; se for mesmo preciso, a pessoa roda com "!".
```

Nenhuma sessão apaga trabalho que ainda não está num commit. Se for mesmo preciso, rode você o comando no Claude Code, com `!` na frente.

## O plugin não carrega depois de atualizar

O `/plugin update` não instala as dependências novas, e sem elas o `metodo` não carrega. Rode os dois `install` de [Atualizar um projeto](how-to/atualizar-um-projeto.md) e depois `/reload-plugins`.

## A sessão não acha o método

Os comandos `/metodo:lead` e `metodo:consultar` vêm do plugin. Um projeto preparado só com o script, sem o plugin, não tem esses comandos. Instale o plugin como em [Primeiros passos](getting-started.md).

## Uma parte sensível não pediu aprovação

A política reconhece as partes sensíveis pelo caminho do arquivo, e os caminhos diferenciam maiúsculas de minúsculas. Se o login está em `src/Auth/`, o caminho `**/auth/**` não o pega. Peça à Lead para acrescentar o caminho em `processo/aprovacoes.json`. A mudança nesse arquivo espera a sua aprovação.
