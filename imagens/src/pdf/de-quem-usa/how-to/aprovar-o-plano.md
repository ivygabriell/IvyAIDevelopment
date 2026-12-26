# Aprovar o plano

Aprovar o plano autoriza todas as tarefas dele de uma vez. Depois disso, a Lead integra sozinha cada PR que segue uma tarefa aprovada, até no login ou nos pagamentos. O plano chega na fase 3, depois dos requisitos, das telas e da spec aprovados. Veja [As etapas do método](../etapas.md#fase-3--plano).

1. **Leia o plano que a Lead mostrar.** Ele fica em `tasks/plan.md`, com as issues em ordem, e cada tarefa é uma issue do GitHub. Em cada issue, confira:
   - o objetivo e os critérios de aceite;
   - os requisitos (R-xx) que ela atende;
   - a trilha (Básico, Padrão ou Profundo) e o motivo, como em [Entender a trilha de uma tarefa](entender-a-trilha.md);
   - os **arquivos que a tarefa pode tocar**, um caminho por linha. Um PR que sai dessa lista sai do plano;
   - os arquivos que ela não pode tocar e as dependências;
   - se o merge **publica ou faz algo sem volta**. Só a issue que declara isso cobre a ação.

2. **Confira as três issues que sempre estão lá.**
   - A **documentação do produto**, com os documentos que o projeto terá. Veja [Revisar a documentação do produto](revisar-a-documentacao.md).
   - A **auditoria completa de segurança**, com o escopo, a estimativa de custo e as perguntas para você.
   - A **publicação**, como "Publicar v1", marcada "Publica em produção".

3. **Responda às perguntas da auditoria.** Elas pedem a sua autorização para consultar as dependências numa base pública, seguir ou pular atalhos de arquivo e ler outro repositório. Veja [Aprovar a publicação e a auditoria de segurança](aprovar-publicacao-e-auditoria.md).

4. **Peça mudanças, se precisar.** Diga à Lead o que tirar, juntar ou mudar. Ela refaz o plano e mostra de novo.

5. **Escreva, na sessão da Lead:**

   ```text
   aprovo o plano
   ```

   O hook registra cada issue de `tasks/plan.md` com uma assinatura do texto dela e avisa a sessão, issue por issue.

6. **Pronto.** A Lead abre as sessões das tarefas e passa a integrar o que segue o plano. Se você usa o Jira, ela abre a sprint com um ticket por issue. O próximo contato é o resumo do primeiro marco. Veja [Acompanhar o trabalho](acompanhar-o-trabalho.md).

## Uma tarefa nova, depois

Se surgir uma tarefa que o plano não tinha, a Lead cria a issue e pede a sua aprovação só para ela:

```text
aprovo a issue #15
```

Para várias de uma vez, escreva `aprovo as issues #15, #16 e #17`.

## Os casos em que o loop para

Depois do plano aprovado, a Lead só para e chama você em três casos:

- **desvio:** um arquivo fora da issue, um critério de aceite novo, uma tarefa fora do plano, uma issue editada depois da aprovação;
- **descoberta:** uma ambiguidade que a spec não resolve, uma falha sem correção óbvia, um caminho melhor que muda o plano;
- **telas**, que você continua aprovando uma a uma.

## Bom saber

- **Só a frase que você escreve vale.** Nenhuma sessão consegue escrever "aprovo o plano" por você, e um comentário no GitHub não conta.
- **Uma resposta inequívoca.** "Parece bom" ou "acho que sim" não aprovam o plano.
- **Uma issue editada perde a aprovação.** Se o texto de uma issue mudar depois da aprovação e o PR dela tocar uma parte sensível, ele volta a esperar você. Aprove a issue de novo com `aprovo a issue #N`.
- **Um PR que sai da issue espera você** quando toca uma parte sensível. Veja [Aprovar um PR que saiu do plano](aprovar-um-pr.md).
- **Mudar o que será construído** (uma funcionalidade nova, um critério novo, outra prioridade) sempre passa por você antes, no plano ou na issue.
- **Num pedido pequeno, na trilha Básico,** não há plano: o seu pedido explícito basta.
- **Se a frase não registrou nada**, o aviso diz o motivo. Veja [Problemas comuns](../troubleshooting.md#avisos-do-registro-de-aprovações).
