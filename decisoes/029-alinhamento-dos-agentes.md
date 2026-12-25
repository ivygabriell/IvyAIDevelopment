# 029 · Os agentes alinhados: uma fonte de regra por papel e a precedência sobre as skills

**Data:** 2026-11-28
**Status:** aceita pela pessoa, sem caso real. A cópia dos harnesses e das referências para o projeto foi substituída pela [decisão 040](040-repo-limpo.md) em 2026-12-25: as sessões leem os harnesses na cópia do método. Encerra o modo opcional com especialistas da [decisão 008](008-agentes-especialistas.md): os harnesses valem sempre.

## Contexto

A pessoa disse que o mais importante é que os agentes não se confundam e fiquem alinhados. Uma checagem de alinhamento achou cinco conflitos:

1. O núcleo, o `CLAUDE.md` do projeto e o `DESENVOLVIMENTO.md` gerado recomendavam o `/agent-skills:build auto`, que roda o plano inteiro numa branch, contra a regra de uma tarefa, uma branch e um PR.
2. A skill `git-workflow-and-versioning` manda apagar a branch depois do merge, e a decisão 003 manda manter.
3. A skill `constraint-driven-development` escreve no `AGENTS.md`, que saiu com a decisão 024.
4. As skills `doubt-driven-development` e `code-review-and-quality` oferecem a segunda opinião de outro modelo, mas o projeto usa só o Claude Code.
5. O mesmo papel tinha duas fontes de regra: o harness e o prompt manual. Os prompts não acompanharam as mudanças, e sem `--especialistas` o projeto nem recebia os harnesses.

## Decisão

1. **Uma fonte de regra por papel.** O gerador instala os harnesses em todo projeto, e a opção `--especialistas` deixa de existir. Os prompts manuais passam a dizer só qual harness ler.
2. **Ordem de precedência no `CLAUDE.md` do projeto**, que toda sessão lê sozinha:
   1. a pessoa;
   2. o `CLAUDE.md` e o `DESENVOLVIMENTO.md`;
   3. o núcleo;
   4. o harness do papel;
   5. a skill.
   
   O harness manda, e a skill diz como fazer dentro dele. O que não estiver resolvido vai à Lead.
3. **Tabela "Quando uma skill do Addy diz outra coisa"** no mesmo `CLAUDE.md`:
   - a branch integrada não se apaga;
   - não se usa o `build auto`: a Builder roda `/agent-skills:build`, uma tarefa por vez, e a Lead entrega a próxima;
   - nada de `AGENTS.md`;
   - nada de segundo modelo;
   - só a Lead fala com a pessoa e abre sessões; um subagente de revisão, pesquisa ou reprodução de bug pode, porque não é uma sessão;
   - a aprovação de um PR é a frase `aprovo #N`;
   - o harness prevalece sobre um passo da skill.
4. **O verificador cobra o alinhamento:**
   - a tabela precisa ter cada item;
   - nenhum arquivo pode recomendar o `build auto`;
   - cada prompt aponta para o harness e não repete regras;
   - todo projeto recebe os harnesses.

## Consequências

- Uma regra mora num lugar só, e uma sessão sabe o que vale quando duas fontes divergem.
- Todo projeto recebe os harnesses, mesmo pequeno. Quem não usa o Designer simplesmente não abre essa sessão.
- A automação do plano deixa de vir do `build auto` e passa a vir do ciclo da Lead, que entrega uma tarefa por vez à Builder, com a política de aprovação por PR.
- Arquivos alterados: `modelos/CLAUDE-projeto.md`, os três prompts, o harness da Lead, o núcleo 01 e 02, o README, `novo-projeto.sh`, `verificar.mjs`, o CHANGELOG e o VERSION (17.0.0).
