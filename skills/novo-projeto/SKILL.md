---
description: Prepara um projeto para o método IvyAIDevelopment (CLAUDE.md, harnesses em processo/agentes/, política de integração, hooks do Claude Code e CI). Use quando a pessoa pedir para começar um projeto com o método.
argument-hint: "[pasta-do-projeto]"
disable-model-invocation: true
---

# Preparar um projeto com o método

Pasta pedida: $ARGUMENTS (se vier vazia, use a pasta atual).

1. Confira que a pasta existe e é um repositório Git. Se não for, pergunte à pessoa antes de rodar `git init`.
2. Rode o gerador do método instalado pelo plugin. Ele nunca sobrescreve um arquivo que já existe:

   ```bash
   "${CLAUDE_PLUGIN_ROOT}/scripts/novo-projeto.sh" "<pasta>"
   ```

3. Mostre à pessoa o que foi criado e o que o gerador avisou.
4. Diga os próximos passos:
   - ajustar os caminhos das áreas sensíveis em `processo/aprovacoes.json` à stack do projeto;
   - com interface, anotar o arquivo do Penpot na linha `Telas:` da seção Este projeto do `CLAUDE.md`;
   - fazer o primeiro commit e o push só com a autorização dela;
   - abrir a Lead com `/metodo:lead`.
