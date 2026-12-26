# Rodar um comando que a guarda recusou

A guarda é um hook do plugin, o [`guardar-integracao.mjs`](../../../../../modelos/hooks/guardar-integracao.mjs), que o próprio Claude Code executa antes de cada comando de uma sessão. Ela recusa os comandos que apagam trabalho ainda fora de um commit e o envio forçado ao GitHub, em qualquer sessão, inclusive nas personas. Quando o comando for mesmo necessário, quem roda é você, com `!` na frente.

## Os comandos que só você roda

| Comando | O que faz | Por que a guarda recusa |
|---|---|---|
| `git reset --hard` | Volta a pasta ao último commit e descarta tudo o que mudou | Apaga trabalho não salvo |
| `git clean -f` (ou `--force`) | Apaga os arquivos que o Git ainda não acompanha | Apaga arquivos novos |
| `git checkout -- <arquivo>` ou `git checkout .` | Descarta as mudanças de um arquivo ou da pasta | Apaga trabalho não salvo |
| `git restore <arquivo>` sem `--staged` | Descarta as mudanças de um arquivo | Apaga trabalho não salvo |
| `git push --force` (ou `-f`, `--force-with-lease`) | Substitui o histórico do GitHub pelo da sua máquina | Reescreve o histórico, o que não se desfaz |
| `git push origin main` (com a `main` já no GitHub) | Envia direto para a `main` | Nada vai direto para a `main` por uma sessão |

A mensagem da recusa começa com `Política de integração:`, por exemplo:

```text
Política de integração: comando que apaga trabalho não commitado (git reset --hard, git clean -f, git checkout -- e git restore sem --staged). Pergunte à Lead; se for mesmo preciso, a pessoa roda com "!".
```

## Passos

1. **Leia a recusa e pergunte à Lead por que o comando é preciso.** Muitas vezes existe outro caminho, como guardar o trabalho num commit antes.

2. **Veja o que será perdido.** Peça à Lead para listar o que o comando apaga, ou rode você:

   ```text
   ! git status
   ```

   O `git status` mostra os arquivos alterados e os novos. Antes de apagar qualquer coisa, o método pede para listar, mostrar o que será apagado e só então confirmar.

3. **Rode o comando você mesmo**, na caixa de mensagem do Claude Code, com `!` na frente:

   ```text
   ! git restore src/agenda/filtro.js
   ```

   Com o `!`, quem roda o comando é você, e não a sessão. Um terminal comum também serve.

4. **Avise a Lead** do que você rodou, para ela seguir a partir do estado novo.

## O primeiro envio da main

Logo depois do `/metodo:novo-projeto`, a `main` precisa ir ao GitHub uma vez, para o CI rodar. A guarda deixa a Lead fazer esse envio enquanto o repositório do GitHub não tem a `main`. Se ela recusou com "nada vai direto para a main. Abra um PR.", o GitHub já tem uma `main`, criada junto com o repositório (um README ou uma licença). Nesse caso, não force: peça à Lead que ponha o primeiro commit numa branch, sobre a `main` do GitHub, e abra um PR. Depois disso, toda mudança entra por branch e PR.

## Bom saber

- **Alguns comandos ninguém roda, nem com `!`.** Integrar um PR pela API do GitHub, apagar a branch no merge (`--delete-branch`) e escrever nos registros de aprovações ou de skills ficam fora do método. A Lead integra só com `gh pr merge N --merge --match-head-commit <SHA>`.
- **`git restore --staged` passa.** Ele só tira um arquivo da lista do próximo commit, sem apagar nada.
- **O `push --force` para apagar um dado vazado** reescreve o histórico e muda o código de todos os commits. Uma chave ou um token que vazou precisa ser revogado e trocado, porque apagar do histórico não basta: cópias antigas podem continuar existindo.
- **A guarda só age num projeto preparado pelo método**, com `processo/aprovacoes.json`.

As outras recusas da guarda, com a mensagem de cada uma, estão em [Problemas comuns](../troubleshooting.md#recusas-da-guarda).
