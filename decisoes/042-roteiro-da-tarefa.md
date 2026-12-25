# 042 · Um roteiro de 8 passos para toda tarefa; a trilha muda só a profundidade

**Data:** 2026-12-25
**Status:** aceita pela pessoa, sem caso real. Substitui a tabela "Quanto verificar" da [decisão 026](026-matriz-de-verificacao-e-aprovacao.md) e as colunas "Como executar" e "Como validar" da tabela das trilhas. As áreas sensíveis, os portões e o que vale como aprovação continuam.

## Contexto

No ponto 2 da revisão do método (trilhas), a pessoa pediu: "temos que padronizar o processo ainda mais, porque quero me acostumar a um fluxo de desenvolvimento correto". Os nomes Básico, Padrão e Profundo ficam.

Para saber o que fazer numa tarefa, era preciso cruzar três lugares do núcleo 01:
- a tabela das trilhas, com as colunas de execução e validação;
- a tabela "Quanto verificar";
- as fases 0 a 9.

O item ad-dod da revisão pedia também uma definição de pronto que valesse em qualquer projeto.

Sobre a publicação, a pessoa perguntou o que significa ir para produção e o que significa integrar na `main`. Ela decidiu que cada projeto escolhe se o merge publica ou se a produção sai por release.

## Decisão

1. **Toda tarefa percorre os mesmos 8 passos, na mesma ordem:** Entender, Planejar, Construir, Verificar, Revisar, Integrar, Publicar e Pronto quando. O roteiro fica no núcleo 01, numa tabela com uma coluna por trilha. A trilha muda só a profundidade de cada passo.
2. **"Pronto quando" é a definição de pronto de cada trilha.** No Básico: o aceite conferido, o CI verde e a tarefa no resumo do marco. O Padrão acrescenta o teste novo passando e a revisão sem Critical. O Profundo acrescenta a recuperação conferida e o que observar depois de publicar.
3. **O roteiro guarda tudo o que a tabela "Quanto verificar" dizia:** as sessões, os testes, o navegador, as personas (as de domínio também), o corte do `/agent-skills:ship`, a auditoria e o custo esperado.
4. **A tabela das trilhas só diz quando usar cada uma.**
5. **Como o projeto publica:** a Lead pergunta no começo do projeto se o merge na `main` publica ou se a produção sai por uma release do plano. A resposta vai para `merge_publica` e para a linha Publicação da seção Este projeto.
6. **Os harnesses citam os passos.** A Builder faz os passos 3 e 4. A Lead chama as personas do passo 5.

## Alternativas consideradas

- **Manter as três tabelas:** a pessoa quer um fluxo único, para se acostumar com ele.
- **Um roteiro diferente por trilha:** os passos mudariam de nome e de ordem conforme a trilha, e o objetivo é um fluxo só.
- **O método recomendar a `main` separada da produção:** a pessoa preferiu que cada projeto decida, porque depende da hospedagem.

## Consequências

- Uma tarefa se acompanha pelos 8 passos em qualquer projeto. Isso também facilita o espelho no Jira, que fica para uma decisão à parte.
- Os links para `#quanto-verificar` passam a apontar para `#roteiro-da-tarefa`.
- Versão maior (29.0.0): muda a estrutura de uma regra do núcleo.
