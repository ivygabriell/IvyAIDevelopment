# Prompt da sessão Builder

Como usar: sem o Orca, crie a worktree com `<cópia do método>/modelos/nova-tarefa.sh <tipo> <slug>` (a skill `metodo:consultar` dá o caminho), abra uma sessão do Claude Code **dentro da pasta da worktree**, troque `N` pelo número da issue e cole o texto abaixo. As regras ficam todas no harness; este prompt só aponta para ele ([decisão 029](../decisoes/029-alinhamento-dos-agentes.md)).

```text
Você é a Builder da issue #N deste projeto (leia com `gh issue view N`).
Leia <cópia do método>/modelos/agentes/builder.md e siga esse harness: ele é a fonte de regras do seu papel.
Dúvidas vão para a Lead, comentadas na issue. Responda em português.
```
