---
description: Dá o caminho da cópia do método IvyAIDevelopment instalada pelo plugin (núcleo, modelos, referências dos papéis, decisões). Use quando uma sessão precisar das regras do método ou o harness mandar ler algo "da cópia do método".
---

# Consultar o método

A cópia do método instalada pelo plugin está em `${CLAUDE_PLUGIN_ROOT}`. É só leitura: nunca altere esses arquivos.

| O que | Onde |
|---|---|
| Fluxo, trilhas, fases e portões | `${CLAUDE_PLUGIN_ROOT}/nucleo/01-fluxo-de-ponta-a-ponta.md` |
| Sessões e papéis | `${CLAUDE_PLUGIN_ROOT}/nucleo/02-sessoes-e-papeis.md` |
| Testes e auditoria de segurança | `${CLAUDE_PLUGIN_ROOT}/nucleo/03-skills-e-testes.md` |
| Referências e engenharia reversa | `${CLAUDE_PLUGIN_ROOT}/nucleo/04-referencias-e-engenharia-reversa.md` |
| Git, GitHub e CI | `${CLAUDE_PLUGIN_ROOT}/nucleo/05-git-github-e-ci.md` |
| Referência de cada papel | `${CLAUDE_PLUGIN_ROOT}/modelos/referencias/<papel>.md` |
| README e documentação do produto | a skill `metodo:project-showcase` |
| Modelos (requisitos, critérios de aceite) | `${CLAUDE_PLUGIN_ROOT}/modelos/` |
| Por que cada regra mudou | `${CLAUDE_PLUGIN_ROOT}/decisoes/` |
| Versão e mudanças | `${CLAUDE_PLUGIN_ROOT}/VERSION` e `${CLAUDE_PLUGIN_ROOT}/CHANGELOG.md` |

Vale a ordem do `CLAUDE.md` do projeto: a pessoa, o `CLAUDE.md`, o núcleo, o harness do papel e, por último, a skill.
