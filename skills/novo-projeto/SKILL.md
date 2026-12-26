---
description: Prepara um projeto para o método IvyAIDevelopment (CLAUDE.md, política de integração e CI; os harnesses e os hooks vêm do plugin). Use quando a pessoa pedir para começar um projeto com o método.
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
4. Diga os próximos passos, na ordem em que o gerador os mostra:
   - fazer o primeiro commit e o push da `main` só com a autorização dela, com o repositório do GitHub ainda vazio (é o único push direto na `main` que a guarda deixa passar), esperar o CI verde e só depois ativar a proteção da `main`;
   - preencher a seção Este projeto do `CLAUDE.md` (com interface, o arquivo `.figcraft` do FigCraft na linha `Telas:`; os comandos) e `processo/memoria-do-projeto.md`;
   - ajustar os caminhos das áreas sensíveis em `processo/aprovacoes.json` à stack do projeto e tornar obrigatório o check Política de integração;
   - abrir a Lead com `/metodo:lead`.
