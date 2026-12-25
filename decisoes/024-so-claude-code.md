# 024 · Só o Claude Code

**Data:** 2026-11-28
**Status:** aceita pela pessoa, sem caso real. A parte de modelo foi substituída pela [decisão 037](037-modelo-pela-complexidade.md) em 2026-12-25: a Lead usa o `claude-opus-5-6`, e as outras sessões escolhem o modelo pela trilha. Substitui a parte de ferramentas da [decisão 013](013-lead-e-builders-com-codex-e-claude.md): a divisão entre Claude Code e Codex, a tabela Ferramenta por papel, a opção `--agente` e a revisão cruzada entre ferramentas.

## Contexto

A decisão 013 dividia os papéis entre o Claude Code e o Codex para repartir o consumo entre duas assinaturas. Isso trazia vários custos: um `AGENTS.md` paralelo ao `CLAUDE.md`, passagens entre ferramentas, revisão cruzada, dois modelos para manter e duas formas de chamar as skills. As personas e os comandos do Agent Skills também só existem no Claude Code. Em 2026-11-28, a pessoa pediu para tirar o Codex do método e manter só o Claude Code.

## Decisão

Todas as sessões do método rodam no Claude Code, com o modelo `claude-opus-5-5`: a Lead, os especialistas, as Builders e os revisores. No Orca, toda sessão abre com `--agent claude --model claude-opus-5-5`.

- O gerador deixa de criar o `AGENTS.md` e de aceitar `--agente`.
- A tabela Ferramenta por papel sai do `processo/DESENVOLVIMENTO.md`.
- A revisão independente é feita por uma persona do Agent Skills ou por outra sessão do Claude Code, com contexto limpo.
- Quando a cota acaba no meio de uma tarefa, a passagem continua do mesmo jeito: commit, branch enviada e um comentário na issue dizendo onde parou. A Lead abre outra sessão na mesma branch.

## Consequências

- Fica uma ferramenta só para instalar, configurar e verificar. O Agent Skills entra pelo plugin, com as personas e os comandos `/agent-skills:`, e a Cloudflare pela instalação no Claude Code.
- Todo o consumo cai numa assinatura. A cota vira o limite principal de sessões em paralelo.
- A revisão perde a segunda ferramenta como olhar diferente. A independência passa a vir do contexto limpo da persona ou da sessão.
- Arquivos alterados:
  - núcleo 01, 02, 03 e 05;
  - os oito harnesses, o modelo de harness e a referência do Security;
  - os prompts da Lead e da Builder;
  - `CLAUDE-projeto.md`, a memória do projeto e os formulários de issue;
  - `novo-projeto.sh` e `verificar.mjs`;
  - README, `CLAUDE.md`, CHANGELOG e VERSION (12.0.0);
  - sai `modelos/AGENTS-projeto.md`.
