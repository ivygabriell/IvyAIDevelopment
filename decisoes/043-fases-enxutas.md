# 043 · Fases enxutas: 4 a 6 seguem o roteiro, e a publicação entra no plano

**Data:** 2026-12-25
**Status:** aceita pela pessoa, sem caso real. Ajusta o núcleo 01 às decisões [041](041-aprovacao-pelo-plano.md) e [042](042-roteiro-da-tarefa.md).

## Contexto

No ponto 3 da revisão do método (as fases 0 a 9), a leitura das fases contra as decisões 041 e 042 achou quatro problemas:

1. **Repetição.** As Fases 4 (Construir), 5 (Validar) e 6 (Integrar) repetiam os passos 3 a 6 do roteiro da tarefa, inclusive a lista de personas. A "Profundidade" das Fases 2 e 3 repetia os passos 1 e 2.
2. **Contradição.** A Fase 7 dizia "a pessoa autoriza a publicação", mas a decisão 041 faz a publicação declarada numa issue aprovada seguir o plano. O mesmo conflito aparecia em "Trilha e autorização", na integração direta, na tabela dos portões e no passo 7 da Lead.
3. **Sobreposição.** As Fases 8 e 9 tinham, as duas, uma "retrospectiva".
4. **Peso no núcleo.** A Fase 2 trazia um parágrafo longo sobre como o Designer trabalha (do token à tela), que o harness dele já cobre e que toda sessão lia no núcleo.

## Decisão

1. **A numeração 0 a 9 continua.** As Fases 0 a 3 acontecem uma vez por plano. As Fases 7 a 9 fecham a entrega.
2. **As Fases 4 a 6 viram uma seção só, "Executar cada tarefa".** Ela aponta para os passos 3 a 6 do roteiro e guarda só o que o roteiro não diz: o teste que falha pelo motivo certo, os rótulos dos achados e como integrar. As Fases 2 e 3 dimensionam pelo roteiro.
3. **A publicação e a auditoria completa entram no plano como issues.** A issue de auditoria traz o escopo, a estimativa e as perguntas do `advise.cjs`. Aprovar o plano autoriza as duas. Publicar ou auditar fora do plano espera a pessoa. Um achado `critical` ou `high` continua segurando a publicação.
4. **A Fase 8 cuida do que é contínuo** (bugs, dívida, documentação), e a Fase 9 é a retrospectiva do marco.
5. **O detalhe do Designer fica no harness dele.** A Fase 2 guarda a ordem, as referências, o mobile-first, o registro e os portões.

## Alternativas consideradas

- **Renumerar as fases de 0 a 6:** ficaria mais curto, mas mudaria todas as referências do método ("portão da Fase 7", "Fase 9"). A pessoa preferiu manter os números.
- **A auditoria à parte, com aprovação na hora:** a pessoa preferiu tudo pelo plano. A estimativa vai na issue de auditoria, para ela ver o custo ao aprovar.

## Consequências

- O núcleo 01 ficou mais curto (19 linhas a mais, 34 a menos), e a Fase 2 caiu de cerca de 3.900 para cerca de 3.100 caracteres.
- Uma entrega se lê em três blocos: planejar uma vez, executar cada tarefa pelo roteiro e fechar.
- Versão maior (30.0.0): muda a estrutura das fases do núcleo.
