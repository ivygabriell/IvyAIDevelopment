# 041 · Aprovação pelo plano: a pessoa aprova o plano uma vez, e a Lead integra em loop

**Data:** 2026-12-25
**Status:** aceita pela pessoa, sem caso real. Amplia a [decisão 034](034-aprovacao-so-no-que-e-maior.md): a lista do aprovo continua valendo no modo por PR, e o modo pelo plano a cobre de uma vez.

## Contexto

Na revisão do método (ponto 1, itens i-cenarios, ad-dod e ad-aprov), a pessoa disse: "quero confiar mais nos agentes". Desde a decisão 034, um PR de segurança, dados, pagamentos, contrato, publicação ou regras espera o `aprovo #N` dela. Isso vale mesmo quando a issue já dizia exatamente o que fazer.

O exemplo dela: a V1 de um SaaS está toda mapeada no plano. Daí em diante, os agentes deveriam rodar em loop e integrar sozinhos. Ela só quer ser chamada quando o plano mudar, quando faltar descoberta ou para aprovar as telas.

Ela também separou os projetos pagos, que precisam passar pelo fluxo completo de engenharia, dos outros. O método tinha três listas que se sobrepunham:
- as 8 áreas sensíveis;
- os 7 itens da lista do aprovo;
- os 6 gatilhos.

## Decisão

1. **Perfil do projeto** (`"perfil"` em `processo/aprovacoes.json`): pago, interno ou pessoal. O projeto **pago** passa por todas as fases, não usa o Básico (o mínimo é o Padrão) e roda a auditoria completa antes da primeira publicação. Os outros seguem as trilhas pelo risco.
2. **Modo de aprovação** (`"modo"`): por PR ou pelo plano. A Lead pergunta o perfil e o modo na Fase 0. Até ela perguntar, vale o modo por PR, o comportamento de antes.
3. **No modo pelo plano:**
   - a pessoa escreve `aprovo o plano` (ou `aprovo a issue #N`), e o hook guarda cada issue de `tasks/plan.md` com uma assinatura do texto dela;
   - a política dá a cobertura ao PR que fecha a issue (`Closes #N`) e só toca os arquivos permitidos dela, em globs;
   - se o merge publica, a issue precisa declarar a publicação;
   - o guarda confere que a issue foi aprovada com o mesmo texto;
   - a trilha não muda: no Profundo, o PR passa pelo leque completo de personas.
4. **O loop para só em três casos:**
   - o desvio do plano: arquivo fora da issue, aceite novo, tarefa fora do plano ou issue editada;
   - a descoberta: uma ambiguidade, uma falha sem correção óbvia ou um caminho melhor;
   - as telas.

   O desvio volta a pedir o `aprovo #N` para aquele PR.
5. **Sem piso fixo,** por escolha da pessoa. Publicação e ações sem volta também seguem o plano, desde que a issue aprovada as declare.
6. **Duas listas, não três.** As áreas sensíveis dizem quanto verificar, e os gatilhos dizem o que espera a pessoa. A lista do aprovo passa a ser a forma que os gatilhos tomam num PR.

## Alternativas consideradas

- **Um piso fixo mesmo no modo pelo plano** (publicação, o que não se desfaz, custo, regras do método): a pessoa preferiu não ter. Uma issue que não declara a ação continua não a cobrindo.
- **Confiar na Lead para dizer se o PR segue a issue:** sem conferência mecânica, a regra dependeria de disciplina. Os arquivos permitidos dão uma conferência que o guarda faz sozinho.
- **Profundo em toda tarefa do projeto pago:** custaria personas e cota num ajuste de texto. As fases completas e o mínimo Padrão dão o cuidado pedido.

## Consequências

- No modo pelo plano, a pessoa aprova uma vez e acompanha pelo resumo por marco. Ela pode reverter qualquer integração.
- A qualidade do plano passa a valer mais. Uma issue com arquivos largos demais (`src/**`) cobre mais do que devia, e a Lead escreve os globs justos.
- O CI da política lê a issue (`issues: read`). O formulário de tarefa ganha o campo "O merge publica ou faz algo sem volta?".
- O `aprovacoes.json` vai à versão 3, e a `/metodo:atualizar-projeto` migra os projetos existentes para o modo por PR, até a pessoa escolher.
- Limite: a assinatura confere o texto da issue, não o que o código faz. A revisão da trilha continua sendo o que diz se o PR cumpre o aceite.
- Versão maior (28.0.0): muda a regra de aprovação do núcleo.
