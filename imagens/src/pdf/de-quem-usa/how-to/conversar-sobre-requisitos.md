# Conversar com a Lead sobre os requisitos

Um requisito é um comportamento que alguém usa no produto, como "o cliente agenda um horário". Antes de qualquer tela ou código, a Lead escreve cada requisito com você e só segue quando você aprova a lista. Ela aplica o guia do Product, que funciona como uma engenharia de requisitos, e, num produto novo, o guia do Architect, para os números do sistema e a stack. Os dois guias estão em [`product.md`](../../../../../modelos/agentes/product.md) e [`architect.md`](../../../../../modelos/agentes/architect.md).

1. **Faça o pedido na sessão da Lead.** Por exemplo:

   ```text
   /metodo:lead quero um site de agendamento para a minha barbearia, com login dos clientes
   ```

2. **Responda uma pergunta por vez.** A Lead pergunta só o que falta, sempre com um palpite junto. Antes, ela escreve uma hipótese do que você quer, com a confiança que tem nela (de 0 a 100%) e o que ainda falta. As perguntas buscam quem usa, por que agora, o que é sucesso e qual é a restrição. Se uma resposta sua soar convencional ("um painel", "escalável", "moderno"), ela pode perguntar: "Se não tivesse que justificar a ninguém, o que você queria de verdade?".

3. **Confirme o entendimento.** A Lead devolve, nas suas palavras, o resultado, quem usa, por que agora, o que é sucesso, a restrição e o que fica fora. Ela separa o que você confirmou do que é hipótese e diz como confirmar cada hipótese. Responda com um "sim" claro ou corrija. "Pode ser" faz a Lead perguntar de novo.

4. **Escolha uma direção, quando houver mais de uma.** Se existe mais de um caminho de verdade, a Lead reescreve a ideia como "Como poderíamos...?", abre variações e converge em duas ou três direções. Cada direção vem com o valor para quem usa, a viabilidade, a diferença e as apostas: o que pode derrubar a ideia e o que ela está ignorando. Ela recomenda uma, e você escolhe.

5. **Leia a tabela de requisitos.** Ela fica em `processo/requisitos.md`, uma linha por requisito:

   | ID | Requisito | Valor | Esforço | Risco | Prioridade proposta |
   |---|---|---|---|---|---|
   | R-01 | Agendar um horário | alto | M | médio | 1 |
   | R-02 | Entrar com e-mail e senha | alto | M | alto | 2 |

   O valor diz o quanto importa para quem usa e para o negócio. O esforço (P, M, G) diz o tamanho da construção e a cota que deve consumir. O risco liga o requisito à segurança, aos dados pessoais ou a uma incerteza técnica. Valor alto com esforço pequeno vem primeiro, e risco alto vem cedo, para aprender antes de construir o resto.

6. **Leia a ficha de cada requisito.** Cada R-xx traz:
   - a **necessidade**, nas palavras de quem usa, e se veio de quem usa ou é hipótese;
   - a **história**: "como cliente, quero remarcar um horário, para não perder a vaga";
   - as **regras de negócio**, uma por linha: quem pode, limites, prazos, cálculos;
   - os **casos de erro**, cada um com o que a pessoa vê: dado inválido, sem permissão, serviço fora do ar, lista vazia;
   - os **critérios de aceite**, o que precisa ser verdade quando terminar;
   - as **dependências**, as **telas** ligadas, as **premissas** e o que fica **fora do escopo**.

7. **Confira se cada critério dá para testar.** Dois avaliadores precisam chegar ao mesmo "sim" ou "não". "Ficar bonito no celular" não serve; "sem rolagem horizontal em 360, 390 e 430 px" serve. "Rápido" vira um número, como "a agenda abre em menos de 2 segundos". Cada erro é um critério próprio. O gabarito está em [`modelos/modelo-criterios-de-aceite.md`](../../../../../modelos/modelo-criterios-de-aceite.md).

8. **Dê os números do sistema, num produto novo.** A Lead pergunta os requisitos não funcionais, que vão para a seção "Requisitos não funcionais" do mesmo arquivo:
   - quantas pessoas e quantos pedidos por segundo, hoje e daqui a 12 meses;
   - o tempo aceitável nas ações principais;
   - quanto tempo o sistema pode ficar fora do ar no mês, e o que acontece quando fica;
   - quais operações precisam estar sempre exatas (um horário que não pode ser marcado duas vezes) e quais podem atrasar um pouco (um contador);
   - o volume de dados, por quanto tempo guardar e quais são dados pessoais;
   - o custo máximo por mês.

   Se você não sabe um número, diga. "Escalável" e "rápido" não são requisitos, e a Lead pergunta de novo até ter um valor.

9. **Veja a escolha de estilo e de stack.** Com os números, a Lead compara duas ou três formas de montar o sistema e escolhe a mais simples que atende. As formas são o monolito modular (um sistema só, dividido por assunto), os microsserviços, o sistema orientado a eventos, o CQRS e o par web, fila e worker. A **stack** (linguagem, framework, banco e hospedagem) é escolhida pelos números, pela maturidade e pelo suporte de longo prazo, pela documentação, pelo custo de hospedagem e pelo que você domina ou quer aprender. A escolha fica num ADR, com o motivo e o sinal que faria mudar, e vai para a linha Stack do `CLAUDE.md`.

10. **Aprove a lista, os pesos e a ordem.** Escreva a aprovação na sessão da Lead, de forma inequívoca. A escolha de estilo e de stack você aprova junto com a spec, depois das telas.

## Bom saber

- **A ordem final é sua.** A Lead propõe a prioridade com o motivo, mas quem decide é você.
- **Requisito novo no meio do projeto** passa por você, porque muda o que será construído.
- **Requisito grande demais se divide.** O que gera uma tarefa grande, tem mais de três critérios ou tem "e" no título vira dois requisitos.
- **Quem fica de fora.** A Lead começa pelo caso mais difícil ou menos representado e pode perguntar quem o produto deixa de atender.
- **Objetivo antes da métrica.** A Lead define o objetivo, depois os sinais de que deu certo e só então as métricas, antes de ver qualquer resultado.
- **A spec vem depois das telas.** Com interface, a ordem é requisitos, identidade, telas e spec. A spec traz as fronteiras em três níveis (Sempre, Perguntar antes, Nunca) e as perguntas em aberto. Veja [Aprovar as telas](aprovar-as-telas.md) e [As etapas do método](../etapas.md#fase-2--desenho-e-spec).
