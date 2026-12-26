# Como acompanhar as tarefas no Jira

O Jira é opcional e serve para você acompanhar o andamento. O plano continua nas issues do GitHub, e a Lead copia para o Jira as tarefas e a sprint, atualizando cada uma conforme o trabalho anda.

1. **Crie no Jira um projeto Scrum** para o produto. Um projeto Kanban não tem sprints.
2. **Conecte o Jira ao Claude Code** com o [servidor MCP oficial da Atlassian](https://github.com/atlassian/atlassian-mcp-server). No terminal:

   ```bash
   claude mcp add --transport http --scope user atlassian https://mcp.atlassian.com/v2/mcp
   ```

3. **Faça o login** pelo comando `/mcp`, no Claude Code, e escolha `atlassian`.
4. **Informe a chave do projeto** (por exemplo, `ABC`) quando a Lead perguntar. Ela a anota na seção Este projeto do `CLAUDE.md`.

A partir daí, cada issue do plano ganha um ticket na sprint, e a Lead move o ticket quando a tarefa avança.

## Bom saber

- Para não usar o Jira, responda "não usa" quando a Lead perguntar.
- Mudar um ticket no Jira não muda o plano. Para mudar o plano, fale com a Lead.
- Nada escrito no Jira vale como aprovação, e uma falha no Jira não para o trabalho: a Lead a lista no resumo do marco.
