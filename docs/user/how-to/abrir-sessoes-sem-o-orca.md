# Como abrir as sessões sem o Orca

Com o [Orca](https://github.com/stablyai/orca), um gerenciador de sessões, a Lead abre as outras sessões sozinha. Sem ele, ela pede que você abra cada uma.

1. **Espere o pedido da Lead.** Ela diz qual sessão abrir (por exemplo, a Builder da issue #7), em que pasta de trabalho e com que modelo. A pasta é uma worktree, criada pelo script `nova-tarefa.sh` da cópia do método.
2. **Abra uma janela nova do Claude Code** na pasta que a Lead indicar.
3. **Cole o prompt da Builder** que a Lead mandar, com o número da issue. O modelo do prompt está em [`modelos/prompt-builder.md`](../../../modelos/prompt-builder.md).
4. **Deixe a sessão trabalhar.** Ela fala com a Lead por comentários na issue, e a Lead acompanha e responde por lá.

## Bom saber

- Cada tarefa tem a sua sessão. Não use a mesma janela para duas issues.
- Se a sessão nova perguntar algo a você, peça que ela pergunte à Lead na issue. Só a Lead fala com você.
- No Orca, mantenha **Nested worker depth = 1**: só a Lead abre sessões.
