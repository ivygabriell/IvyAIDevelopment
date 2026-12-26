# Abrir as sessões sem o Orca

Com o [Orca](https://github.com/stablyai/orca), um gerenciador de sessões, a Lead abre as outras sessões sozinha. Sem ele, ela pede que você abra cada uma, e as sessões conversam com a Lead por comentários na issue da tarefa.

1. **Espere o pedido da Lead.** Ela diz qual sessão abrir (por exemplo, a Builder da issue #7), em que pasta de trabalho e com que modelo. A pasta é uma worktree, uma segunda pasta do mesmo repositório em outra branch, criada pelo script `nova-tarefa.sh` da cópia do método:

   ```text
   <cópia do método>/modelos/nova-tarefa.sh feat agenda
   ```

   A Lead diz o caminho exato. A linha "Worktree sem o Orca" da seção Este projeto do `CLAUDE.md` também traz o comando.

2. **Abra uma janela nova do Claude Code** dentro da pasta que a Lead indicar, com o modelo que ela pedir.

3. **Cole o prompt da Builder**, trocando `N` pelo número da issue. O modelo está em [`modelos/prompt-builder.md`](../../../../../modelos/prompt-builder.md):

   ```text
   Você é a Builder da issue #7 deste projeto (leia com `gh issue view 7`).
   Leia <cópia do método>/modelos/agentes/builder.md e siga esse harness: ele é a fonte de regras do seu papel.
   Dúvidas vão para a Lead, comentadas na issue. Responda em português.
   ```

4. **Deixe a sessão trabalhar.** Ela comenta na issue a dúvida, o pedido de decisão, o aviso de PR pronto e as notas de andamento, e espera a resposta da Lead ali. A Lead acompanha as issues e os PRs pelo `gh`.

5. **Feche a sessão quando a Lead disser.** A Builder fica aberta para responder à revisão e ao CI até a Lead integrar o PR. Depois, a pasta sai com o `remover-tarefa.sh`, da cópia do método, que recusa apagar uma pasta com mudanças não salvas.

## Bom saber

- **Cada tarefa tem a sua sessão.** Não use a mesma janela para duas issues. A próxima issue ganha uma sessão nova, numa pasta própria.
- **Só a Lead fala com você.** Se a sessão nova perguntar algo a você, peça que ela pergunte à Lead na issue.
- **A cota acabou no meio.** A sessão faz commit, envia a branch e escreve na issue onde parou. Quando a cota voltar, a Lead pede que você abra outra sessão na mesma branch.
- **A branch integrada fica no GitHub.** Remover a pasta de trabalho não apaga a branch.
- **No Orca**, mantenha **Nested worker depth = 1**: só a Lead abre sessões.

Para acompanhar o que cada sessão faz, veja [Acompanhar o trabalho](acompanhar-o-trabalho.md).
