# Fazer a retrospectiva do marco

A retrospectiva é a fase 9 do método, o fechamento. Ao fim de um projeto ou de um marco grande, a Lead olha para trás, registra o que aprendeu e propõe mudar o que se repete. É o que faz o método melhorar de um projeto para o outro.

1. **Peça a retrospectiva à Lead**, na sessão dela, quando um projeto ou um marco grande terminar.

2. **Autorize a consulta às conversas, se usar o Orca.** No Orca, as conversas das sessões ficam pesquisáveis com `orca search`. A Lead pode consultá-las para recuperar correções feitas durante o trabalho, só para leitura e só com a sua autorização.

3. **A Lead revê as issues e os PRs** e registra na memória do projeto, em `processo/memoria-do-projeto.md`:
   - o que funcionou;
   - o que falhou, e por quê;
   - as medidas disponíveis, como o retrabalho e o consumo de cada tarefa.

4. **Leia as métricas de entrega.** A Lead olha dois grupos, chamados métricas DORA:
   - **vazão:** o tempo entre uma mudança e o produto no ar, a frequência de publicação e o tempo de recuperação depois de uma falha;
   - **instabilidade:** a taxa de falha nas publicações e a taxa de retrabalho.

   As métricas servem para entender, não são metas a bater. Uma métrica que vira meta deixa de medir o que importava.

5. **Veja o que muda no projeto.** Cada aprendizado que serve para o futuro vira uma verificação, um critério de aceite ou um ajuste no jeito de trabalhar. Um erro vira uma regra ou um teste. A Lead também ajusta a tabela de modelos de cada sessão com os dados de consumo e de retrabalho.

6. **Veja se a documentação ainda descreve o produto.** No fechamento de um marco, a Lead confere a documentação contra o produto como ele está.

7. **Aprove a mudança no método, quando houver.** Se o aprendizado vale para outros projetos, a Lead propõe um ajuste no núcleo do método. A mudança vai por um PR no repositório do método, numa sessão aberta na pasta dele, que consulta o seu projeto só para leitura. O PR traz a justificativa e a verificação do método verde, e só entra com a sua aprovação.

## Bom saber

- **Depois de um incidente**, de uma perda de dados, de uma reversão em produção ou de uma falha de monitoramento, a Lead escreve um postmortem sem culpa na memória: um resumo, a linha do tempo da descoberta à solução, a causa principal, o impacto, as ações para corrigir agora e para não repetir, cada uma com dono, e o que se aprendeu. O que se corrige é o sistema e o processo, não uma pessoa nem uma sessão.
- **A causa no processo** vira prevenção. Se um bug aconteceu porque faltava uma regra ou uma verificação, a Lead registra a causa na memória e propõe a verificação que impede a volta.
- **A memória guarda o que o código não mostra:** decisões, preferências, pendências e aprendizados. Nunca guarda e-mail, telefone, token ou senha.
- **A sessão do método tem o próprio prompt**, em [`modelos/prompt-sessao-do-metodo.md`](../../../../../modelos/prompt-sessao-do-metodo.md). Ela nunca toca no seu projeto, só lê.

A regra completa está na [Fase 9](../../../../../nucleo/01-fluxo-de-ponta-a-ponta.md#fase-9--fechamento-retrospectiva).
