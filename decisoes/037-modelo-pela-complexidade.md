# 037 · A Lead usa o Opus 5.6, e as outras sessões escolhem o modelo pela trilha

**Data:** 2026-12-25
**Status:** aceita pela pessoa, sem caso real. Substitui a parte de modelo da [decisão 024](024-so-claude-code.md); o resto dela continua.

## Contexto

A decisão 024 fixava o `claude-opus-5-5` em todas as sessões, escrito por extenso no núcleo 02, no harness da Lead, no `CLAUDE-projeto.md` e no gerador. A pessoa já usava o `claude-opus-5-6` no próprio Claude Code. Na revisão do método (ponto 1, a base), ela pediu para trocar o modelo e para que os subagentes e as sessões abaixo da Lead usem um modelo conforme a complexidade da tarefa.

O método já mede a complexidade antes de abrir uma sessão: a Lead registra a trilha (Básico, Padrão ou Profundo) e o papel. Pela documentação da Anthropic, o Sonnet 5.6 custa metade do Opus 5.6 e é mais rápido. O Haiku 5.5 serve para tarefas de volume, como busca e extração. O Fable 5.2 custa o dobro do Opus.

## Decisão

1. **A Lead usa sempre o `claude-opus-5-6`.**
2. **As outras sessões e os subagentes seguem a tabela de modelos do harness da Lead, pela trilha.** O Builder usa o Sonnet 5.6 no Básico e o Opus 5.6 no Padrão e no Profundo (com esforço alto no Profundo). O Designer usa o Sonnet 5.6 em tela nova que segue o design system e o Opus 5.6 na identidade e no design system. A Auditoria e o `security-auditor` ficam sempre no Opus 5.6. O `code-reviewer` e o `test-engineer` usam o Sonnet 5.6 no Padrão e o Opus 5.6 no Profundo. O `accessibility-auditor` e o `web-performance-auditor` usam o Sonnet 5.6. Subagentes de busca e leitura usam o Haiku 5.5.
3. **O modelo segue a trilha.** Se a tarefa sobe de trilha, a próxima sessão abre com o modelo da trilha nova.
4. **Sobe quando trava.** Duas tentativas na mesma causa sem avanço param a sessão, que passa a tarefa como na passagem por cota. A Lead reabre com o Opus 5.6 na mesma branch.
5. **Fica registrado.** A issue anota o modelo, o esforço e o motivo de cada sessão. A memória do projeto anota o consumo e o retrabalho de cada modelo, e a Fase 9 ajusta a tabela.
6. **Um lugar só.** A tabela vive no harness da Lead. O núcleo, o `CLAUDE-projeto.md` e o gerador apontam para ela.
7. **O método não usa o Fable.**

## Complemento (2026-12-25)

Na revisão do ponto 1, a pessoa tinha pedido que o **esforço** também dependesse da complexidade. A tabela passa a dar, em cada célula, o modelo e o esforço: `low` na busca, `medium` no trabalho comum e `high` no Profundo, na Auditoria, no `security-auditor`, no Architect e na identidade do Designer. A Lead fica em `high`. A tabela de sessões deixa de ter a coluna de esforço.

## Consequências

- A próxima troca de modelo muda uma tabela, não sete arquivos.
- Tarefas simples e revisões do Padrão gastam menos cota. O risco é o modelo menor errar mais, e por isso a sessão sobe para o Opus quando trava e o retrabalho é medido.
- O verificador recusa o `claude-opus-5-5` fora do histórico, sessões abertas com outro modelo que não o da tabela e qualquer uso do Fable.
- Arquivos alterados:
  - núcleo 02;
  - os harnesses da Lead e da Builder;
  - `CLAUDE-projeto.md` e `novo-projeto.sh`;
  - `verificar.mjs`;
  - a decisão 024 (aviso de substituição), CHANGELOG, VERSION e `plugin.json` (24.0.0).
