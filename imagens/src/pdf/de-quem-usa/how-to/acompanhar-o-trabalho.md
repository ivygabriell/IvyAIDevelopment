# Acompanhar o trabalho

Depois de `aprovo o plano`, a Lead roda as tarefas em loop e só chama você quando precisa. Você acompanha quando quiser, em quatro lugares: o resumo por marco, a lista de PRs, as issues e, se usar, o Jira. Nada disso pede resposta sua, a não ser um PR com a etiqueta `precisa-da-sua-aprovacao`.

![A aprovação de cada mudança. Precisa da sua aprovação, com a etiqueta precisa-da-sua-aprovacao: segurança, pagamentos, dados, contrato da API, publicação em produção, o que não se desfaz com git revert e as regras do método. A Lead integra sozinha todo o resto, com a etiqueta lead-integra.](../../../../aprovacao.svg)

1. **Leia o resumo por marco.** Um marco é um conjunto de tarefas que forma uma entrega. Ao fechar um marco ou uma fase, a Lead manda um resumo na sessão dela, com:
   - o que entrou na `main`, com os links das issues e dos PRs;
   - o que ela aprovou e integrou sozinha, sem gatilho;
   - o que espera você;
   - as falhas do Jira, se houver, como pendências.

2. **Veja a lista de PRs no GitHub.** Filtre pela etiqueta:
   - `precisa-da-sua-aprovacao`: o PR espera o seu `aprovo #N`. Veja [Aprovar um PR que saiu do plano](aprovar-um-pr.md);
   - `lead-integra`: a Lead integra sozinha.

   A primeira linha de cada PR diz o mesmo, com o motivo: `**Sua aprovação:** precisa` ou `**Sua aprovação:** não precisa (segue a issue #7 do plano aprovado)`.

3. **Abra um PR para ver o que mudou.** O corpo segue sempre o mesmo modelo:

   | Seção | O que diz |
   |---|---|
   | O que mudou | O que a branch entrega, em uma ou duas frases |
   | Por quê | O pedido ou o problema, com `Closes #N` quando fecha uma issue |
   | Requisitos atendidos | Os R-xx de `processo/requisitos.md` |
   | Impacto e motivo | A trilha (Básico, Padrão ou Profundo) e a razão |
   | Papel e Cenários | Quem fez o trabalho e o tipo de trabalho |
   | Aceite e evidências | Como se sabe que está certo: testes, capturas de antes e depois, riscos |
   | Skills usadas | O registro das skills que a sessão carregou, gerado por um script do método |
   | Validação da Lead | O commit verificado, os gatilhos de aprovação e a decisão de integração |

4. **Veja as verificações do PR.** Na aba de checks, o "Política de integração" mostra um resumo: a trilha, as áreas sensíveis tocadas, se precisa da sua aprovação, a issue do plano que cobre o PR e as skills e personas exigidas. Verde quer dizer que o PR segue a política. Vermelho tem a explicação em [Problemas comuns](../troubleshooting.md#o-check-política-de-integração-ficou-vermelho).

5. **Veja as issues.** As issues são a lista de tarefas do projeto. As etiquetas mostram o estado:
   - `tarefa`: uma tarefa para uma Builder;
   - `bug`: um comportamento errado;
   - `precisa-validação`: espera a validação da Lead;
   - `bloqueada`: parada por uma dependência ou uma decisão;
   - uma por área, como `mobile`, `desempenho`, `conteúdo` ou `deploy`.

   O campo "Sessão e worktree" diz quem está na tarefa, com o nome `Builder #7 · agenda`. Sem o Orca, as Builders conversam com a Lead nos comentários da issue.

6. **Acompanhe pelo terminal, se preferir.** `gh pr list` lista os PRs abertos, e `gh issue view 7 --comments` mostra a issue 7 com os comentários.

7. **No Orca, olhe o painel.** Cada sessão aparece na sua pasta de trabalho, com o nome do papel (`Designer`, `Auditoria`) ou da tarefa (`Builder #12 · login`). O painel avisa quando uma sessão termina.

8. **No Jira, olhe a sprint.** Cada issue tem um ticket, que anda de Em andamento para Em revisão e Concluído. Veja [Acompanhar as tarefas no Jira](acompanhar-no-jira.md).

9. **Leia a memória do projeto**, em `processo/memoria-do-projeto.md`, para o estado geral: o que está integrado, as decisões, as pendências e, por tarefa, as passagens de sessão, o retrabalho e o consumo.

## Bom saber

- **Você pode reverter qualquer coisa** que a Lead integrou sozinha. Veja [Desfazer uma mudança integrada](desfazer-uma-mudanca.md).
- **A Lead para e chama você** só no desvio do plano, numa descoberta que muda o plano e nas telas. O resto segue sem você.
- **O Jira é só espelho.** Mudar um ticket não muda o plano, e nada escrito no Jira vale como aprovação.
- **Uma Builder não fala com você.** Se uma sessão perguntar algo direto, peça que pergunte à Lead na issue.
- **O nome das sessões** segue a issue: `Builder #12 · login` leva à issue 12, à branch dela e ao PR dela.
- **O CI verde não basta para integrar.** A Lead confere também o aceite, os testes, as revisões e o commit verificado.
