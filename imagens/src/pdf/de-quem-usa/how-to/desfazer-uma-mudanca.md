# Desfazer uma mudança integrada

Tudo o que a Lead integra sozinha você pode desfazer. O caminho é o `git revert`, o comando que cria uma mudança nova com o efeito contrário de outra já integrada. Nada se apaga do histórico: a mudança original continua registrada, e a reversão entra por cima dela.

1. **Ache o PR que você quer desfazer.** O resumo por marco traz os links de tudo o que a Lead integrou. Na lista de PRs do GitHub, os integrados aparecem como fechados com merge.

2. **Peça à Lead, na sessão dela.** Por exemplo:

   ```text
   reverta o PR #10, o filtro da agenda
   ```

3. **A Lead cria a reversão numa branch nova.** Ela desfaz o PR com `git revert` e abre um PR com a reversão. Nada vai direto para a `main`, nem uma reversão.

4. **O PR da reversão segue as mesmas regras** de qualquer PR. Se ele toca uma parte sensível que espera você (o login, os pagamentos, os dados, os segredos, o contrato da API ou as regras do método), espera o seu `aprovo #N`. Se o projeto publica a cada merge, integrar a reversão muda o produto no ar, e reverter a produção é decisão sua.

5. **A Lead integra e confere.** Depois do merge, ela confere a `main` e o CI e registra a reversão no resumo do marco.

## Num incidente em produção

Quando o produto no ar quebra, perde dados de quem usa ou tem uma falha de segurança, a Lead traz o caso a você na hora, com o impacto e a contenção. Você escolhe:

- **reverter** a última publicação, quase sempre o caminho mais rápido e seguro;
- **corrigir à frente**, com uma tarefa nova de correção, em prioridade. O teste que reproduz o problema continua vindo antes da correção, e a nova publicação continua sendo decisão sua.

Depois, a Lead escreve na memória do projeto um postmortem sem culpa: o que aconteceu, quando foi descoberto, a causa principal, o impacto e as ações para não repetir.

## Bom saber

- **O `git revert` não desfaz tudo.** Dados apagados, histórico reescrito, uma mudança na configuração de uma conta ou uma migração que transformou dados não voltam com ele. Por isso essas ações esperam você antes de acontecer.
- **A branch original fica no GitHub.** O método nunca apaga uma branch integrada, e ela continua como histórico.
- **A `main` quebrou depois de um merge.** A Builder que fez a mudança avisa a Lead na hora. Reverter é a correção preferida, e quem decide é a Lead, sem precisar de você, a não ser que a reversão mexa na produção.
- **Reverter não é apagar.** Para apagar trabalho que ainda não foi integrado, veja [Rodar um comando que a guarda recusou](rodar-comando-recusado.md).
