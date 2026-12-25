# 028 · Menos agentes, uma Builder por padrão e o Penpot no Designer

**Data:** 2026-11-28
**Status:** aceita pela pessoa, sem caso real. O limite de sessões (no máximo 4 e uma Builder por padrão) foi substituído pela [decisão 039](039-sessoes-em-paralelo.md) em 2026-12-25: uma Builder por issue pronta, sem colisão, até a cota. Revê a [decisão 008](008-agentes-especialistas.md) (especialistas), a [020](020-harnesses-agent-skills.md) (oito harnesses) e, na ferramenta de desenho, a [023](023-addy-e-cloudflare-como-fontes.md). O Penpot foi substituído pelo FigCraft na [decisão 045](045-figcraft-no-designer.md).

## Contexto

A pessoa perguntou se todos os oito agentes precisavam existir. A revisão olhou o que cada um entrega que nenhuma outra peça cobre, à luz do Agent Skills.

- Backend, Frontend e Ops tinham o mesmo ciclo e mudavam num passo só. O conhecimento de cada área já vem das skills, que o Claude Code escolhe pela tarefa.
- O Security repetia a persona `security-auditor` e a `security-audit` da Cloudflare. Só o mapa de riscos era dele.
- O Product e o Architect produziam a spec e o contrato longe da pessoa, com a Lead repassando perguntas e respostas. No Addy, a spec e o plano se fazem na sessão principal, com a pessoa.
- O Designer tinha ficado sem ferramenta desde que o Figma saiu.
- Sobre o número de Builders, o padrão do Addy é sequencial (`/agent-skills:build`, uma tarefa de cada vez), e o paralelo é só para fatias independentes. A revisão é o gargalo, e cada sessão a mais relê o contexto.

## Decisão

1. **Três sessões:** a Lead, o Designer e o Builder.
2. **O Builder é um harness só**, com uma seção por tipo de tarefa: API e dados, interface, CI e publicação. Saem `backend.md`, `frontend.md` e `ops.md`.
3. **O Security sai.**
   - O mapa de riscos vai para o guia do Architect, com `security-and-hardening` e STRIDE nas fronteiras.
   - A revisão de segurança de cada PR é da persona `security-auditor`.
   - A auditoria completa é uma sessão "Auditoria" que a Lead abre com a `security-audit` da Cloudflare, sem harness, sob as regras do núcleo 03.
4. **Product e Architect viram guias que a Lead aplica na própria sessão**, por padrão, na conversa com a pessoa. Uma sessão própria só abre quando o volume pede: projeto novo grande, contrato extenso ou várias decisões transversais.
5. **Uma Builder por padrão.** Ela segue as tarefas do plano em sequência, um PR por tarefa, e pega a próxima depois de entregar. A segunda Builder só abre quando o plano marca fatias independentes (sem arquivos em comum, sem migração, com o contrato fechado). O limite é de **4 sessões** ao mesmo tempo, em qualquer modo: a Lead, o Designer e até duas Builders. As personas não contam.
6. **Um Builder bem definido.** Com uma Builder só para todo tipo de código, o harness traz um mapa de cenários: para cada tipo de trabalho, quais skills do Agent Skills usar, em que ordem e o que precisa estar provado. A auditoria leu as 26 skills e classificou cada uma.
7. **O Designer desenha no Penpot**, pelo servidor MCP oficial. Tokens nativos em W3C DTCG viram o `processo/telas/tokens.json`, e boards exportados em PNG viram as capturas. O registro em `processo/telas/` continua sendo a fonte que a Builder segue. O código que roda no Penpot pelo MCP é desenho, não produto.

## Consequências

- Há menos sessões para manter e coordenar, e menos cota gasta. O fluxo fica mais simples de automatizar.
- A Lead carrega mais contexto nas Fases 0 a 2. Os artefatos em arquivo e uma sessão nova da Lead por fase, como o Addy sugere, compensam isso.
- A construção fica mais lenta em relógio quando o plano tem muitas fatias independentes, mas a fila de revisão não cresce.
- O Penpot traz limites que o projeto precisa conhecer:
  - a aba do arquivo fica aberta e ativa, com o plugin conectado;
  - só uma aba controla o MCP por vez;
  - um navegador baseado em Chromium pode bloquear o `localhost`.
- Arquivos alterados:
  - saem `modelos/agentes/{backend,frontend,ops,security}.md` e as referências deles; entram `modelos/agentes/builder.md` e `modelos/referencias/builder.md`;
  - mudam os harnesses da Lead, do Architect, do Designer e do Product, as referências da Lead, do Architect, do Designer e do Product, o núcleo 01, 02 e 03, o prompt da Lead no Orca, os formulários de issue, a memória do projeto, o `novo-projeto.sh`, o `verificar.mjs` e o README;
  - o CHANGELOG e o VERSION vão para 16.0.0.
