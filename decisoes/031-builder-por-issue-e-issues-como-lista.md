# 031 · Uma sessão de Builder por issue, e as issues como lista de tarefas

**Data:** 2026-11-28
**Status:** aceita pela pessoa, a partir da revisão independente da 18.0.0, sem caso real. A [decisão 039](039-sessoes-em-paralelo.md) tirou o limite de uma Builder por vez: as Builders correm em paralelo quando as issues estão prontas.

## Contexto

Uma revisão independente do método achou duas regras que se contradiziam.

1. **Como a Builder continua.** Parte dos arquivos dizia "uma sessão por issue", com worktree e nome pela issue (`builder-<N>-<slug>`, `Builder #<N>`). Outra parte dizia que a mesma Builder segue o plano e pega a próxima tarefa numa branch nova. Nenhum arquivo dizia em que worktree nem com que nome ela continuava.
2. **Quem atualiza o `tasks/todo.md`.** O harness do Builder dizia que é a Lead, depois de integrar. Isso exige um commit na `main`, que o núcleo 05 proíbe e o hook bloqueia. A própria `planning-and-task-breakdown` diz que, quando o projeto usa um rastreador como o GitHub Issues, cria-se uma issue por tarefa em vez do `tasks/todo.md`.

## Decisão

- **Uma sessão de Builder por issue.** A Lead abre as sessões em sequência. Cada sessão constrói uma issue, num PR, com o contexto limpo. Ela fica aberta para a revisão e o CI até a Lead integrar o PR. Por padrão há uma Builder por vez; a segunda só abre com fatias independentes, como antes.
- **As issues são a lista de tarefas.** O plano fica em `tasks/plan.md` e cita as issues. Não se usa `tasks/todo.md`. O `Closes #N` do PR fecha a tarefa. A tabela "Quando uma skill do Addy diz outra coisa" do `CLAUDE.md` do projeto registra essa escolha.

## Consequências

- Os nomes e as worktrees por issue passam a valer para todo o trabalho da Builder. Cada tarefa começa com o contexto limpo, como pede a `context-engineering`.
- Some a escrita na `main` para atualizar a lista de tarefas.
- Abrir uma sessão por issue custa uma inicialização a mais por tarefa.
- Arquivos: harnesses da Lead e do Builder, a referência da Lead, núcleos 01, 02 e 05, `modelos/CLAUDE-projeto.md`, o gerador, o README e o verificador.
