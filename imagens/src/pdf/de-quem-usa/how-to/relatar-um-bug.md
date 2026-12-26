# Relatar um bug

Um bug é um comportamento que diverge do combinado: um critério de aceite, o contrato da API ou uma referência aprovada. Qualquer um pode relatar, inclusive você. A Lead decide o que fazer com ele e só traz de volta a você o que é seu decidir.

1. **Abra uma issue com o formulário de bug.** No GitHub, em Issues, crie uma issue nova e escolha **Bug**. O projeto não aceita issue em branco, só os formulários. Se preferir, conte o bug à Lead na sessão dela, e ela abre a issue.

2. **Preencha os campos.** Todos são obrigatórios:

   | Campo | O que escrever |
   |---|---|
   | O que aconteceu | O comportamento errado, em poucas frases |
   | Requisitos (R-xx) que o bug quebra | Os números de `processo/requisitos.md`, como "R-03", ou "nenhum" |
   | O que era esperado | O comportamento combinado, citando o critério de aceite quando houver |
   | Passos para reproduzir | Os passos exatos, com os dados usados. Se não acontece sempre, diga com que frequência |
   | Onde | Produção, ambiente de teste ou uma branch; navegador, aparelho ou endereço |
   | Evidência | Mensagem de erro, captura ou vídeo, sem dado pessoal de cliente |

3. **Espere a triagem da Lead.** Ela classifica a issue em um de três casos:
   - **Incidente** (produção fora do ar, dados de quem usa, segurança): vem para você na hora, com o impacto e a contenção;
   - **Bug comum:** a Lead encaixa na prioridade já aprovada, na trilha Padrão ou acima;
   - **Não é bug:** é um pedido novo, que vira tarefa e passa por você, porque muda o que será construído.

4. **Num incidente, decida.** Reverter a última publicação, quase sempre o mais rápido e seguro, ou corrigir à frente. Veja [Desfazer uma mudança integrada](desfazer-uma-mudanca.md).

5. **Acompanhe a correção.** A Lead completa a issue com os arquivos que a correção pode e não pode tocar, a trilha e o plano, e abre uma Builder com o nome da issue, como `Builder #31 · login-expira`, na branch `fix/31-login-expira`. A Builder reproduz o bug, acha a causa e escreve um teste que falha por causa dele. Só então corrige. O teste fica para sempre, e o mesmo bug não volta.

6. **Aprove, se for o caso.** A Lead integra a correção sozinha, a não ser que ela toque uma parte que espera você (segurança, pagamentos, dados, contrato da API, o que não se desfaz, as regras do método). Nesse caso, o PR espera o seu `aprovo #N`. A publicação da correção segue a regra de publicação do projeto.

## Bom saber

- **Bug achado no meio de outra tarefa** vira uma issue nova, se estiver fora do escopo daquela tarefa. A tarefa não cresce.
- **A mudança de prioridade é sua.** Se um bug comum precisa passar à frente do que você aprovou, a Lead pergunta.
- **A causa no processo vira prevenção.** Se o bug aconteceu porque faltava uma regra ou uma verificação, a Lead registra na memória do projeto e propõe a verificação que impede a volta.
- **Sem dado pessoal.** Use dados fictícios nos passos e na evidência.

O formulário está em [`modelos/issue-bug.yml`](../../../../../modelos/issue-bug.yml), e o ciclo completo no [núcleo 02](../../../../../nucleo/02-sessoes-e-papeis.md#ciclo-de-um-bug).
