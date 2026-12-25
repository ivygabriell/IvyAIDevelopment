---
description: Traz um projeto que já usa o método IvyAIDevelopment para a versão instalada pelo plugin, comparando os arquivos gerados e aplicando só o que a pessoa aprovar, numa branch.
disable-model-invocation: true
---

# Atualizar o projeto para a versão atual do método

1. Leia a linha `Versão do método:` do `CLAUDE.md` do projeto e compare com `${CLAUDE_PLUGIN_ROOT}/VERSION`. Se forem iguais, diga que está em dia e pare.
2. Leia em `${CLAUDE_PLUGIN_ROOT}/CHANGELOG.md` as entradas entre as duas versões e resuma o que muda para o projeto.
3. Gere os modelos numa pasta temporária vazia, iniciada com `git init`:

   ```bash
   "${CLAUDE_PLUGIN_ROOT}/scripts/novo-projeto.sh" "<pasta-temporária>"
   ```

4. Compare cada arquivo gerado com o do projeto e mostre o diff preparado à pessoa. Os ajustes locais do projeto (CI, caminhos de `processo/aprovacoes.json`, a seção Este projeto do `CLAUDE.md`) se preservam.
5. Com a aprovação dela, aplique as mudanças numa branch nova, atualize a linha `Versão do método:` no `CLAUDE.md` e abra um PR. Se o projeto ainda tem o `processo/DESENVOLVIMENTO.md` (método anterior ao 25.0.0, decisão 038), leve para a seção Este projeto do `CLAUDE.md` o que é só dele: a linha `Telas:`, os comandos preenchidos e os ajustes de aprovação. Mostre à pessoa o que vai mover, apague o arquivo e tire do `CLAUDE.md` a linha `@processo/DESENVOLVIMENTO.md`, no mesmo PR. Nunca sobrescreva sem aprovação nem trabalhe direto na `main`.
6. Se o projeto ainda guarda as cópias do método (anterior ao 27.0.0, decisão 040), tire-as no mesmo PR, mostrando antes à pessoa o que sai:
   - `processo/agentes/` e `processo/referencias/`: compare com `${CLAUDE_PLUGIN_ROOT}/modelos/agentes/` e `${CLAUDE_PLUGIN_ROOT}/modelos/referencias/`. Um ajuste local vira uma linha na seção Este projeto do `CLAUDE.md`, com a aprovação da pessoa, e a pasta sai;
   - `processo/hooks/` e `processo/scripts/`: saem. Os hooks passam a vir do plugin, e os scripts de worktree e o `skills-carregadas.mjs` rodam da cópia do método;
   - `.claude/settings.json`: tire as entradas que chamam `processo/hooks/`. Se não sobrar nada, apague o arquivo;
   - a política vai para `.github/scripts/politica-de-integracao.mjs`, com o `.github/scripts/papeis.json` gerado, e o `.github/workflows/politica.yml` passa a rodá-la de lá;
   - em `processo/aprovacoes.json`, a área `regras` passa a listar `.github/scripts/**` no lugar dos caminhos antigos.
7. Se o `processo/aprovacoes.json` ainda é da versão 2 (anterior ao 28.0.0, decisão 041), leve-o à versão 3 no mesmo PR: acrescente `"perfil"` e `"modo"`, perguntando à pessoa o perfil (pago, interno ou pessoal) e o modo (por PR ou pelo plano). Sem resposta, use `"modo": "pr"`, que mantém o comportamento de antes. Preencha as linhas Perfil e Modo de aprovação da seção Este projeto, dê ao workflow `politica.yml` a permissão `issues: read` e traga o campo "O merge publica ou faz algo sem volta?" do formulário de tarefa.
