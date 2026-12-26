# Aprovar um PR que saiu do plano

Um PR espera você quando toca uma parte sensível e não segue uma tarefa aprovada. As partes sensíveis que esperam você são o login e as permissões, os pagamentos, os dados, os segredos, o contrato da API e as regras do método. Um PR também espera você quando o projeto publica a cada merge e a issue dele não declara a publicação, ou quando a Lead declara um risco que o nome do arquivo não mostra. A Lead avisa, e o PR leva a etiqueta `precisa-da-sua-aprovacao`.

![Cinco passos. A Builder abre o PR, o CI confere a política e as personas revisam. Depois os caminhos se separam: o #10 filtro recebe a etiqueta lead-integra e segue; o #12 login recebe precisa-da-sua-aprovacao e espera a frase aprovo #12. No fim, o hook confere e o merge leva o PR para a main.](../../../../caminho-do-pr.svg)

1. **Veja quais PRs esperam você.** Na lista de PRs do GitHub, filtre pela etiqueta `precisa-da-sua-aprovacao`, ou pergunte à Lead. A primeira linha do PR diz o motivo: `**Sua aprovação:** precisa (toca autenticação, fora do plano)`.

2. **Leia o que a Lead mostrar:**
   - o que muda e por quê;
   - por que saiu do plano (um arquivo fora da issue, uma tarefa nova, uma issue editada);
   - a evidência de que funciona: os testes, a revisão das personas e o CI verde no commit verificado.

3. **Escreva, na sessão da Lead**, com o número do PR:

   ```text
   aprovo #12
   ```

   O hook registra a aprovação no commit em que o PR está naquele momento e avisa a sessão.

4. **Pronto.** A Lead integra o PR e confirma no resumo.

## Bom saber

- **A aprovação vale para aquela versão do PR.** Se o PR receber um commit depois, a Lead pede outra.
- **Comentário ou review no GitHub não vale.** Os agentes usam a sua conta, e um comentário deles ficaria igual ao seu. Só a frase na sessão da Lead conta.
- **Se a issue mudou depois do plano**, você pode aprovar a issue de novo (`aprovo a issue #7`), o que cobre o PR e os próximos dela, ou só o PR (`aprovo #12`).
- **A trilha não decide quem aprova.** Um PR Profundo de infraestrutura, fora da lista, a Lead integra sozinha depois da revisão completa.
- **Você pode desfazer o que a Lead integrou sozinha.** Veja [Desfazer uma mudança integrada](desfazer-uma-mudanca.md).
- **A mensagem da guarda** que aparece quando falta a sua aprovação, com cada motivo, está em [Problemas comuns](../troubleshooting.md#o-pr-precisa-da-sua-aprovação).
