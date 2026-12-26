# 054 · A issue de bug cobre o PR, e o primeiro push de um repositório vazio passa

**Data:** 2026-12-26
**Status:** aceita pela pessoa ("1. siga"), a partir das contradições achadas ao escrever a documentação completa ([decisão 053](053-documentacao-so-em-pdf-e-completa.md)).

## Contexto

Ao escrever a documentação completa, os agentes acharam pontos em que o método dizia uma coisa e o código fazia outra:

- O formulário de bug chama a lista de arquivos de "Arquivos que a correção PODE tocar", e a política só lia "Arquivos que a tarefa PODE tocar". Uma issue de bug nunca cobria um PR pelo plano, mesmo aprovada.
- O gerador manda fazer o primeiro push da `main`, com a autorização da pessoa. A guarda recusava todo push para a `main` assim que `processo/aprovacoes.json` existia, inclusive esse.
- O núcleo 02 ainda dava um modelo fixo para a Builder no Orca e dizia que a pessoa avisa a Lead do comentário na issue, contra as decisões 037 e 049.
- O núcleo 05 listava `agentes/`, `referencias/` e `scripts/` dentro de `processo/`, contra a decisão 040.
- Os status das decisões 031, 034 e 035, a referência do Product, o gabarito dos harnesses, a lista de próximos passos da skill `novo-projeto` e um comentário da política ficaram atrás das decisões mais novas.

## Decisão

1. **A política lê as duas listas.** A issue de bug, com "Arquivos que a correção PODE tocar", cobre o PR pelo plano como a issue de tarefa.
2. **O primeiro push de um repositório vazio passa na guarda.** Antes de recusar um push para a `main`, a guarda pergunta ao remoto (`git ls-remote --heads <remoto> main master`). Ela deixa passar só quando o remoto ainda não tem a `main`, e recusa quando tem ou quando não consegue perguntar. É a mesma exceção que o `CLAUDE.md` deste repositório já fazia para o primeiro commit.
3. **Os textos acompanham as decisões vigentes:**
   - os núcleos 02 e 05, com o modelo pela trilha, o acompanhamento pelo `gh` sem o Orca, o passo 6 da Builder, as Fases 1 e 2 do Designer, o `processo/` da decisão 040 e a etiqueta `bug`;
   - os status das decisões 031, 034 e 035;
   - a referência do Product, em que a `planning-and-task-breakdown` é dos dois papéis;
   - o parágrafo sem o Orca no gabarito dos harnesses;
   - a mesma ordem de próximos passos na skill `novo-projeto` e no gerador.

4. **O CI confere a documentação em dia.** O verificador roda `drift.mjs status`. Antes, ele só conferia que toda seção do mapa tinha uma marcação, e o atraso só aparecia no hook do `git push`.

## Consequências

- Um projeto já preparado recebe a política nova pelo `/metodo:atualizar-projeto`, que copia `.github/scripts/politica-de-integracao.mjs`. A guarda vem do plugin e muda com a atualização dele.
- A guarda passa a falar com o remoto quando a sessão tenta um push para a `main`. Sem rede, o push continua recusado.
- Arquivos: `modelos/politica-de-integracao.mjs`, `modelos/hooks/guardar-integracao.mjs`, `nucleo/02-sessoes-e-papeis.md`, `nucleo/05-git-github-e-ci.md`, `modelos/referencias/product.md`, `modelos/agentes/_modelo-harness.md`, `skills/novo-projeto/SKILL.md`, `scripts/novo-projeto.sh`, as decisões 031, 034 e 035, a fonte dos PDFs, `scripts/verificar.mjs`, CHANGELOG e VERSION (33.5.0).
