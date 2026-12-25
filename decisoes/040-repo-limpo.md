# 040 · O repositório do projeto guarda só o código, o CI e o conhecimento dele

**Data:** 2026-12-25
**Status:** aceita pela pessoa, sem caso real. Substitui a cópia dos harnesses e das referências para o projeto ([decisão 029](029-alinhamento-dos-agentes.md)) e a instalação dos hooks no `.claude/settings.json` do projeto ([decisões 027](027-politica-de-integracao.md) e [033](033-skills-carregadas-de-fato.md)). O resto delas continua.

## Contexto

Na revisão do método (ponto 1), a pessoa pediu que o GitHub do projeto ficasse só com o código-fonte, para deixar o repositório limpo para quem chega.

O gerador copiava para cada projeto cerca de 20 arquivos iguais aos que o plugin `metodo` já instala na máquina:
- os 5 harnesses e as 5 referências;
- os 4 arquivos dos hooks e o `.claude/settings.json`;
- os scripts da política, do registro de skills e das worktrees.

Quem abria o repositório via essas pastas antes do código. A cada versão do método, a cópia ficava velha.

## Decisão

1. **O que é do método vem da cópia instalada pelo plugin.** Harnesses, referências, hooks e scripts de worktree não são copiados. A skill `metodo:consultar` dá o caminho, que os arquivos chamam de `<cópia do método>`. A Lead passa o caminho completo do harness no `--spec` de cada sessão.
2. **Os hooks da política passam para o plugin**, em `modelos/hooks/hooks.json`, ao lado dos da documentação. Eles rodam em toda sessão, mas só agem num projeto com `processo/aprovacoes.json`.
3. **A política fica em `.github/scripts/`,** porque o CI precisa dela no repositório. O gerador exporta dos harnesses o `.github/scripts/papeis.json`, com os papéis, as skills de cada um e o mapa de cenários da Builder. É o que a política confere.
4. **O `processo/` fica só com o conhecimento do projeto:** memória, requisitos, telas, decisões, segurança, contrato da API e `aprovacoes.json`.
5. **Projetos existentes migram pela `/metodo:atualizar-projeto`,** no mesmo PR da atualização. Um ajuste local num harness vira uma linha na seção Este projeto do `CLAUDE.md`.

## Alternativas consideradas

- **Tirar também o conhecimento do repositório** (um repositório privado separado, ou a wiki): as Builders trabalham em worktrees criadas a partir do GitHub e não veriam esses arquivos. A pessoa quer o repositório limpo, não esconder o processo.
- **Esconder a pasta com um ponto no nome:** o GitHub mostra as pastas ocultas do mesmo jeito.

## Consequências

- Um projeto novo tem na raiz só `.github/`, `CLAUDE.md` e `processo/`, além do código. O `processo/` traz quatro itens.
- A guarda dentro da sessão depende do plugin. Uma sessão aberta sem ele não tem os hooks, mas o check "Política de integração" no GitHub continua barrando o merge fora da regra.
- Um projeto não adapta mais o próprio harness. O ajuste vai para a seção Este projeto.
- O verificador recusa as cópias antigas em arquivo ativo, exceto na migração. Ele roda os hooks e o relatório a partir de `modelos/`, contra um projeto gerado.
- A gravação do README foi refeita com o caminho novo da política.
- Versão maior (27.0.0): muda a estrutura do que o projeto recebe.
