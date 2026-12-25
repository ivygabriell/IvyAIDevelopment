# 038 · Um CLAUDE.md por projeto, só com o que é dele

**Data:** 2026-12-25
**Status:** aceita pela pessoa, sem caso real. Ajusta a [decisão 016](016-processo-fora-da-raiz.md): o processo continua em `processo/`, mas o documento do projeto deixa de existir à parte.

## Contexto

Na revisão do método (ponto 1), a pessoa perguntou se o projeto ainda precisa do `processo/DESENVOLVIMENTO.md`, agora que só o Claude Code é usado. Ela também pediu menos contexto fixo em cada sessão.

O `CLAUDE.md` do projeto importava o `DESENVOLVIMENTO.md` com `@processo/DESENVOLVIMENTO.md`, então toda sessão carregava os dois. Num projeto gerado, eram cerca de 1.300 palavras num e 1.500 no outro. Das 11 seções do `DESENVOLVIMENTO.md`, a maioria repetia o que já estava em outro lugar:
- regras, sessões, integração direta e skills repetiam o próprio `CLAUDE.md`;
- impacto da tarefa, quanto verificar e as áreas sensíveis copiavam o núcleo 01, que a Lead já segue pelo harness.

Só três coisas eram do projeto: a linha `Telas:`, os comandos e os ajustes de aprovação.

## Decisão

1. **O gerador não cria mais o `processo/DESENVOLVIMENTO.md`.** O `CLAUDE.md` do projeto importa só a memória.
2. **O `CLAUDE.md` ganha a seção Este projeto,** antes das regras de trabalho: telas, comandos, ajustes de aprovação e a higiene antes do primeiro push público.
3. **As tabelas do núcleo não são copiadas para o projeto.** A Lead as segue pelo harness e pelo núcleo 01. A política de cada projeto continua garantida pelo `processo/aprovacoes.json`, pelo CI e pelos hooks.
4. **Projetos existentes migram pela `/metodo:atualizar-projeto`.** Ela leva para a seção Este projeto o que era só do projeto, mostra à pessoa, apaga o arquivo e tira o import, no mesmo PR.

## Alternativas consideradas

- **Manter os dois arquivos:** não muda nada e mantém a repetição carregada em toda sessão.
- **Juntar sem cortar:** um arquivo a menos, com o mesmo tamanho. Não resolve o contexto.

## Consequências

- O contexto fixo de cada sessão cai para o `CLAUDE.md` enxuto e a memória.
- Uma regra do método muda num lugar só (núcleo ou harness), sem cópia desatualizada dentro dos projetos.
- O verificador recusa o `DESENVOLVIMENTO.md` em arquivo ativo, exceto na migração da `atualizar-projeto`. Ele confere a seção Este projeto e que o gerador não cria mais o arquivo.
- Arquivos alterados:
  - `CLAUDE-projeto.md`, o gerador e a política (`aprovacoes.json`);
  - os cinco harnesses e o modelo de harness;
  - núcleos 01 e 05;
  - as skills `atualizar-projeto`, `consultar` e `novo-projeto`;
  - README e `docs/reference.md`.
- Versão maior (25.0.0): muda a estrutura do que o projeto recebe.
