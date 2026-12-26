# Entender a trilha de uma tarefa

Cada tarefa recebe uma **trilha**, que diz quanto cuidado ela leva: Básico, Padrão ou Profundo. A Lead escolhe pela consequência da mudança (o que pode quebrar, quem sente o efeito e como voltar atrás), nunca pelo tamanho. A trilha muda quanto se verifica e quanto custa. Quem aprova é outra decisão, e só muda quando a tarefa toca uma parte que espera você.

![Três trilhas: Básico para ajuste local que volta com git revert, Padrão para comportamento novo sem área sensível e Profundo para área sensível ou o que é difícil de desfazer.](../../../../trilhas.svg)

## As três trilhas

| Trilha | Quando a Lead usa | Exemplo no site da barbearia |
|---|---|---|
| **Básico** | Ajuste localizado, que volta com `git revert`, dentro do que já foi aprovado, sem mudar um comportamento combinado e sem tocar parte sensível: visual, texto, documentação | Trocar a cor de um botão, dentro da identidade aprovada |
| **Padrão** | Comportamento novo ou corrigido, mudança compartilhada ou campo novo opcional na API, com alcance conhecido, volta com `git revert` e nenhuma parte sensível | Criar um filtro na lista de horários, ou mudar uma cor usada em várias telas |
| **Profundo** | Toca uma parte sensível, não se desfaz com `git revert`, atinge quem usa ou a disponibilidade, é incidente ou possível falha de segurança. Produto novo e mudança grande na arquitetura também | O login dos clientes, a exportação dos dados de clientes, uma migração que apaga dados |

`git revert` é o comando que desfaz uma mudança já integrada, criando uma mudança nova que volta ao estado anterior.

## O roteiro de cada tarefa

Toda tarefa percorre os mesmos oito passos, na mesma ordem. A trilha muda só a profundidade de cada um.

| Passo | Básico | Padrão | Profundo |
|---|---|---|---|
| 1. Entender | O objetivo e um aceite verificável, no PR | A issue, com aceite, requisitos e escopo | Spec ou plano com quem pode ser afetado, o pior efeito possível e como conter ou recuperar |
| 2. Planejar | Dentro de um escopo já aprovado | A issue completa no plano aprovado | Também a sequência, as dependências e como parar ou recuperar |
| 3. Construir | A Lead, direto numa branch | Uma Builder, com o teste antes do código | A Builder, com o teste antes do código e os guias do risco |
| 4. Verificar | O antes e o depois no ponto alterado, e o CI verde | O teste do comportamento, a suíte, o build e as metas de qualidade | Também os caminhos de falha, a repetição e o ensaio da recuperação |
| 5. Revisar | A Lead, numa passagem separada | A persona de código e a de testes (só a de código numa mudança de até 2 arquivos e menos de 50 linhas) | As de código, testes e segurança, mais uma revisão adversária nas decisões que não se desfazem |
| 6. Integrar | A Lead integra | Automático, quando o PR segue a issue aprovada | Como no Padrão, depois da revisão completa |
| 7. Publicar | Como o projeto publica: no merge ou numa release | Como no Básico | Também a recuperação ensaiada e o que observar depois de publicar |
| 8. Pronto quando | O aceite conferido, o CI verde e a tarefa no resumo do marco | Também o teste novo passa e a revisão não deixou achado grave | Também a recuperação conferida e o que observar combinado |

Uma persona é uma revisora especializada que a Lead chama: `code-reviewer` (código), `test-engineer` (testes), `security-auditor` (segurança), `accessibility-auditor` (acessibilidade) e `web-performance-auditor` (desempenho). A de acessibilidade entra quando a mudança mexe em interação, formulário ou navegação. A de desempenho, quando uma meta de desempenho está em risco.

## Passos

1. **Veja a trilha da tarefa.** Ela está na linha "Impacto e motivo" da issue e do PR, sempre com a razão: "Padrão: comportamento novo no filtro, sem parte sensível".

2. **Confira o motivo.** Se a tarefa mexe numa parte que você considera sensível e está no Básico ou no Padrão, diga à Lead. Ela reclassifica antes de seguir.

3. **Saiba o custo.** No Básico, uma sessão e nenhuma persona. No Padrão, uma Builder e uma ou duas personas. No Profundo, várias sessões e três ou mais personas. O modelo de cada sessão também segue a trilha: o Sonnet 5.6 no trabalho simples, o Opus 5.6 no que pede mais. A Lead usa sempre o Opus 5.6.

4. **Saiba o que muda para você.**
   - **Básico:** o seu pedido explícito basta. Não há plano formal nem divisão em tarefas.
   - **Padrão:** a aprovação do plano cobre a tarefa. Você não é chamado.
   - **Profundo:** mais verificação e mais custo. Você só é chamado se o PR sai do plano e toca uma parte que espera você, se a ação não se desfaz ou se há publicação fora do plano.

## Bom saber

- **A trilha não diz quem aprova.** Uma tarefa Profunda de infraestrutura, como mudar o workflow do CI, a Lead integra sozinha depois da revisão completa. Uma correção de permissão fora do plano espera o seu `aprovo #N`.
- **O tamanho não reduz a trilha.** Uma linha no login continua no Profundo. O tamanho só reduz o número de personas no Padrão.
- **A trilha sobe no meio do caminho** se a tarefa passa a tocar uma parte sensível. Economizar não é motivo para ficar na trilha mais rasa.
- **O CI confere a trilha.** Um PR que toca uma parte sensível e declara Básico ou Padrão fica vermelho no check "Política de integração".
- **O que não se gasta.** No Básico, nada de spec, plano, Builder, personas ou auditoria. No Padrão, nada de revisão de segurança nem de auditoria completa, porque nenhuma parte sensível está em jogo. Em qualquer trilha, nada de repetir uma verificação que já passou no mesmo commit.

A lista das partes sensíveis está em [Ajustar as áreas sensíveis](ajustar-areas-sensiveis.md). A regra completa está no [roteiro da tarefa](../../../../../nucleo/01-fluxo-de-ponta-a-ponta.md#roteiro-da-tarefa).
