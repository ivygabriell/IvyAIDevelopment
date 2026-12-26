# Acompanhar as tarefas no Jira

O Jira é opcional e serve para você acompanhar o andamento. O plano continua nas issues do GitHub, e a Lead copia para o Jira as tarefas e a sprint, atualizando cada uma conforme o trabalho anda.

1. **Crie no Jira um projeto Scrum** para o produto. Um projeto Kanban não tem sprints.

2. **Conecte o Jira ao Claude Code** com o [servidor MCP oficial da Atlassian](https://github.com/atlassian/atlassian-mcp-server). No terminal:

   ```bash
   claude mcp add --transport http --scope user atlassian https://mcp.atlassian.com/v2/mcp
   ```

3. **Faça o login** pelo comando `/mcp`, no Claude Code, e escolha `atlassian`.

4. **Informe a chave do projeto** (por exemplo, `ABC`) quando a Lead perguntar, no começo do projeto. Ela a anota na linha Jira da seção Este projeto do `CLAUDE.md`.

5. **Veja os tickets nascerem.** Quando a Lead abre as issues do plano, cria um ticket para cada uma, com o título e o link da issue. A chave do ticket vai no título da issue, como `[ABC-12] Agendar um horário`.

6. **Veja a sprint abrir** no seu `aprovo o plano`, já com os tickets.

7. **Acompanhe o quadro.** A Lead move cada ticket conforme a tarefa anda:

   | Quando | O ticket vai para |
   |---|---|
   | A Builder da issue abre | Em andamento |
   | O PR abre | Em revisão, se o quadro tiver essa coluna |
   | O PR é integrado | Concluído, com o link do PR num comentário |

8. **Veja a sprint fechar** quando o plano fecha.

## Bom saber

- **Para não usar o Jira**, responda "não usa" quando a Lead perguntar.
- **Mudar um ticket no Jira não muda o plano.** Para mudar o plano, fale com a Lead.
- **Nada escrito no Jira vale como aprovação.** As frases de aprovação só valem na sessão da Lead.
- **Uma falha no Jira não para o trabalho.** A Lead a lista como pendência no resumo do marco.
- **A chave fica só no título da issue.** A assinatura que guarda a sua aprovação cobre o corpo da issue, então pôr a chave no título não tira a aprovação.

Os outros lugares para acompanhar estão em [Acompanhar o trabalho](acompanhar-o-trabalho.md).
