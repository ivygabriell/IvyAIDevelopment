# 027 · A política de integração vale sempre

**Data:** 2026-11-28
**Status:** aceita pela pessoa, sem caso real. Os hooks no `.claude/settings.json` do projeto e o script em `processo/scripts/` foram substituídos pela [decisão 040](040-repo-limpo.md) em 2026-12-25: os hooks vêm do plugin e o script fica em `.github/scripts/`. Faz valer a [decisão 026](026-matriz-de-verificacao-e-aprovacao.md) e realiza parte do escopo futuro de hooks no método.

## Contexto

A decisão 026 deixou a regra objetiva: quais áreas são sensíveis, quanto verificar e o que vale como aprovação. Mesmo assim, o cumprimento ainda dependia de a Lead seguir o texto. A pessoa pediu que a regra fosse seguida sempre. A limitação descoberta na 026 continua: os agentes usam a conta da pessoa no GitHub, então nada escrito no GitHub prova que a aprovação veio dela.

## Decisão

Todo projeto ganha três camadas, instaladas pelo `novo-projeto.sh`:

1. **A política escrita.** `processo/aprovacoes.json` lista, por área sensível, os caminhos do projeto e diz se o merge publica. O script `processo/scripts/politica-de-integracao.mjs` avalia um PR e responde duas perguntas: a trilha declarada é coerente com os arquivos tocados? O PR precisa da aprovação da pessoa (Profundo, área sensível ou merge que publica)?
2. **O check "Política de integração".** Um workflow roda o script em todo PR, a partir da **base** do PR, com permissão só de leitura, para que um PR não afrouxe a própria checagem. Ele fica obrigatório na proteção da `main` quando ela está disponível.
3. **Os hooks do Claude Code** no `.claude/settings.json` do projeto. Quem os executa é o próprio Claude Code, não o agente.
   - `registrar-aprovacao.mjs` (UserPromptSubmit) registra `aprovo #N` quando a pessoa escreve a frase. O registro fica no diretório comum do Git, fora do que é versionado, ligado ao commit atual do PR.
   - `guardar-integracao.mjs` (PreToolUse) só deixa passar `gh pr merge N --merge --match-head-commit <SHA>` com a política aceita, o SHA atual e a aprovação daquele commit, quando ela for necessária. Ele também bloqueia:
     - o merge pela API;
     - o `--delete-branch`;
     - o push direto na `main` e o `push --force`;
     - a escrita no registro de aprovações;
     - qualquer comando que tente escrever a frase de aprovação, como um `--spec` do Orca.

## Consequências

- O que precisa da pessoa não passa sem ela, e um commit novo depois da aprovação pede aprovação de novo.
- O que não precisa dela integra sozinho, sem pedir nada, como a 026 definiu.
- **Limites:**
  - As camadas evitam erro e excesso de uma sessão, mas não impedem quem contorne de propósito (uma chamada direta à API, por exemplo).
  - Áreas que não aparecem no caminho do arquivo dependem da trilha declarada e da revisão.
  - O `gh pr view` lista até 100 arquivos por PR, o que reforça PRs pequenos.
- Projetos existentes recebem os arquivos ao comparar os modelos. O gerador não sobrescreve um `.claude/settings.json` que já exista: só avisa.
- Arquivos novos: `modelos/aprovacoes.json`, `modelos/politica-de-integracao.mjs`, `modelos/hooks/` (três arquivos), `modelos/claude-settings.json` e `modelos/ci-politica.yml`.
- Arquivos alterados: o núcleo 01 e 05, o harness da Lead, `CLAUDE-projeto.md`, `novo-projeto.sh`, `verificar.mjs`, o README, o CHANGELOG e o VERSION (15.0.0).
