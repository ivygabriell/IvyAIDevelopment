# 044 · O Jira como espelho do plano

**Data:** 2026-12-25
**Status:** aceita pela pessoa, sem caso real. Complementa a [decisão 041](041-aprovacao-pelo-plano.md).

## Contexto

A pessoa quer acompanhar as tarefas e as sprints no Jira, atualizado conforme o trabalho anda. O acompanhamento é dela: as issues do GitHub continuam sendo a lista de tarefas, e o guarda da integração confere a assinatura do plano nelas (decisão 041).

O servidor MCP oficial da Atlassian (`https://mcp.atlassian.com/v2/mcp`, login por OAuth no `/mcp`) dá à sessão as operações necessárias: criar ticket (`createJiraIssue`), criar, popular, iniciar e fechar sprint (`manageJiraSprint`) e mover ticket (`transitionJiraIssue`). Ele não cria o projeto do Jira, e um quadro Kanban não tem sprints.

## Decisão

1. **O espelho é opcional, por projeto.** No começo do projeto, a Lead pergunta se a pessoa quer acompanhar pelo Jira. A resposta vai para a linha Jira da seção Este projeto: a chave de um projeto Scrum, criado pela pessoa no Jira, ou "não usa".
2. **A Lead mantém o espelho pelo MCP.** Ela cria um ticket por issue do plano, e a chave do ticket vai no título da issue, que fica fora da assinatura do plano. Com o `aprovo o plano`, ela cria e inicia a sprint com os tickets. No loop, move cada ticket (em andamento, em revisão e concluído, com o link do PR) e fecha a sprint quando o plano fecha.
3. **O Jira nunca é portão nem fonte.** Uma falha no Jira não para o loop e vira pendência no resumo por marco. Nada escrito no Jira vale como aprovação.

## Alternativas consideradas

- **O app GitHub for Jira com automações do Jira** (a chave na branch e no PR move o ticket sozinha): exige instalar o app e montar as regras em cada projeto. A Lead já sabe quando cada passo acontece e move o ticket pelo MCP, sem configuração extra. O app continua possível como complemento, para ver branches e PRs dentro do ticket.
- **O Jira como fonte das tarefas:** criaria duas listas a manter em sincronia e tiraria do GitHub a assinatura que o guarda confere. A pessoa quis o Jira só para acompanhar.

## Consequências

- A pessoa acompanha a sprint no Jira sem mudar como aprova: continua aprovando o plano na sessão da Lead.
- Cada sessão que atualiza o Jira precisa do servidor `atlassian` conectado. Ele fica na configuração do usuário, para valer em todos os projetos.
- Versão menor (30.1.0): conteúdo novo e opcional.
