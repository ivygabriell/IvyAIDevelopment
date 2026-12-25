# 041 · Aprovação pelo plano: o que segue o escopo aprovado é automático

**Data:** 2026-12-25
**Status:** aceita pela pessoa, sem caso real. Amplia a [decisão 034](034-aprovacao-so-no-que-e-maior.md): a lista do aprovo continua dizendo o que espera a pessoa, e a aprovação do plano passa a valer para os PRs que seguem o plano.

## Contexto

Na revisão do método (ponto 1, itens i-cenarios, ad-dod e ad-aprov), a pessoa disse: "quero confiar mais nos agentes". Desde a decisão 034, um PR de segurança, dados, pagamentos, contrato, publicação ou regras espera o `aprovo #N` dela. Isso vale mesmo quando a issue já dizia exatamente o que fazer.

O exemplo dela: a V1 de um SaaS está toda mapeada no plano. Daí em diante, os agentes deveriam rodar em loop e integrar sozinhos. Ela só quer ser chamada quando o plano mudar, quando faltar descoberta ou para aprovar as telas.

A primeira versão desta decisão tinha um perfil de projeto (pago, interno ou pessoal) e um modo de aprovação escolhido por projeto. A pessoa recusou as duas coisas antes do PR: "temos que padronizar o processo ainda mais, porque quero me acostumar a um fluxo de desenvolvimento correto". O que varia de uma tarefa para outra é só a trilha.

O método também tinha três listas que se sobrepunham: as 8 áreas sensíveis, os 7 itens da lista do aprovo e os 6 gatilhos.

## Decisão

1. **Um processo só,** igual em todo projeto, sem perfil nem modo. O que varia é a trilha (Básico, Padrão ou Profundo), que diz quanto verificar.
2. **O que segue o escopo aprovado é automático:**
   - a pessoa escreve `aprovo o plano` (ou `aprovo a issue #N`), e o hook guarda cada issue de `tasks/plan.md` com uma assinatura do texto dela;
   - a política dá a cobertura ao PR que fecha a issue (`Closes #N`) e só toca os arquivos permitidos dela, em globs;
   - se o merge publica, a issue precisa declarar a publicação;
   - o guarda confere que a issue foi aprovada com o mesmo texto;
   - a Lead integra esse PR em loop, inclusive nas áreas da lista do aprovo;
   - a trilha não muda: no Profundo, o PR passa pelo leque completo de personas.
3. **O loop para só em três casos:**
   - o desvio do escopo: arquivo fora da issue, aceite novo, tarefa fora do plano ou issue editada;
   - a descoberta: uma ambiguidade, uma falha sem correção óbvia ou um caminho melhor;
   - as telas.

   No desvio, aquele PR espera o `aprovo #N`.
4. **Sem piso fixo,** por escolha da pessoa. Publicação e ações sem volta também seguem o plano, desde que a issue aprovada as declare.
5. **Duas listas, não três.** As áreas sensíveis dizem quanto verificar, e os gatilhos dizem o que espera a pessoa. A lista do aprovo passa a ser a forma que os gatilhos tomam num PR.

## Alternativas consideradas

- **Perfil de projeto e modo de aprovação escolhidos por projeto:** recusados pela pessoa. Ela prefere um fluxo padrão a um processo que muda de projeto para projeto.
- **Um piso fixo** (publicação, o que não se desfaz, custo, regras do método): a pessoa preferiu não ter. Uma issue que não declara a ação continua não a cobrindo.
- **Confiar na Lead para dizer se o PR segue a issue:** sem conferência mecânica, a regra dependeria de disciplina. Os arquivos permitidos dão uma conferência que o guarda faz sozinho.

## Consequências

- A pessoa aprova o escopo uma vez e acompanha pelo resumo por marco. Ela pode reverter qualquer integração.
- A qualidade do plano passa a valer mais. Uma issue com arquivos largos demais (`src/**`) cobre mais do que devia, e a Lead escreve os globs justos.
- O CI da política lê a issue (`issues: read`). O formulário de tarefa ganha o campo "O merge publica ou faz algo sem volta?".
- O `aprovacoes.json` vai à versão 3, e a `/metodo:atualizar-projeto` migra os projetos existentes.
- Limite: a assinatura confere o texto da issue, não o que o código faz. A revisão da trilha continua sendo o que diz se o PR cumpre o aceite.
- A padronização das trilhas em si segue no ponto 2 da revisão do método.
- Versão maior (28.0.0): muda a regra de aprovação do núcleo.
