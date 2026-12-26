# Consulta

As tabelas completas do método. A explicação de como as peças se encaixam está no [README](../README.md).

## Skills

As skills de execução vêm de duas fontes externas, e a `metodo:project-showcase` é do próprio método ([decisão 035](../decisoes/035-project-showcase-no-metodo.md)). A [referência de cada papel](../modelos/referencias/) diz quando ele usa cada uma.

| Fase | Skill | Quem usa |
|---|---|---|
| Meta | `using-agent-skills` | Ninguém pré-carrega |
| Definir | `interview-me`, `idea-refine`, `spec-driven-development` | Lead, com o guia do Product |
| Definir | `constraint-driven-development` | Lead e Builder |
| Planejar | `planning-and-task-breakdown` | Lead |
| Construir | `incremental-implementation`, `test-driven-development` | Builder (a Lead no Básico) |
| Construir | `context-engineering` | Lead e Builder |
| Construir | `source-driven-development`, `api-and-interface-design` | Architect e Builder |
| Construir | `doubt-driven-development` | Lead, Architect e Builder |
| Construir | `frontend-ui-engineering` | Designer e Builder |
| Verificar | `browser-testing-with-devtools`, `debugging-and-error-recovery` | Builder e Lead |
| Revisar | `code-review-and-quality` | Lead (revisão) e Builder (autorrevisão) |
| Revisar | `code-simplification`, `performance-optimization` | Builder |
| Revisar | `security-and-hardening` | Architect (mapa de riscos) e Builder |
| Revisar | `accessibility-engineering` | Designer e Builder |
| Entregar | `git-workflow-and-versioning`, `shipping-and-launch` | Lead e Builder |
| Entregar | `ci-cd-and-automation` | Builder |
| Entregar | `deprecation-and-migration`, `observability-and-instrumentation` | Architect e Builder |
| Entregar | `documentation-and-adrs` | Lead, Architect e Builder |
| Entregar | `metodo:project-showcase` (do método) | Lead e Builder |
| Auditar | `security-audit` (Cloudflare) | Sessão Auditoria, na Fase 7 |

## Personas e comandos

A Lead chama cada persona com contexto limpo ([detalhes](https://github.com/addyosmani/agent-skills/blob/57d90c8b288b6d87787e6451f24af6e095ef4488/docs/agents.md)):

| Persona | Quando |
|---|---|
| `code-reviewer` | Padrão e Profundo; sozinha no Padrão com até 2 arquivos e menos de 50 linhas |
| `test-engineer` | Padrão e Profundo |
| `security-auditor` | Profundo e todo PR que toca área sensível |
| `accessibility-auditor` | Quando a mudança mexe em interação, formulário ou navegação (`/agent-skills:a11y`) |
| `web-performance-auditor` | Quando uma meta de desempenho está em risco (`/agent-skills:webperf`) |

**Comandos do Addy** (com o prefixo `/agent-skills:`): `spec`, `plan`, `build` (uma tarefa por vez, nunca `build auto`), `test`, `review`, `constraints`, `code-simplify`, `ship`, `a11y` e `webperf`. A `security-audit` não tem comando: a Lead a pede em linguagem natural, com o escopo que você aprovou.

## Papéis e fundamentos

| Papel | Tipo | Harness e referência | Fundamentos |
|---|---|---|---|
| **Lead** | Sessão principal | [harness](../modelos/agentes/lead.md) · [referência](../modelos/referencias/lead.md) | *Software Engineering at Google* (cap. 2, 5, 6 e 24), eng-practices do Google, DORA |
| **Product** | Guia que a Lead aplica | [harness](../modelos/agentes/product.md) · [referência](../modelos/referencias/product.md) | `interview-me`, `idea-refine`, `spec-driven-development`, cap. 4 e 7 do livro |
| **Architect** | Guia que a Lead aplica | [harness](../modelos/agentes/architect.md) · [referência](../modelos/referencias/architect.md) | Lei de Hyrum, regra da versão única, ADR da `documentation-and-adrs`, STRIDE; system design, Clean Architecture como base, estilos e escolha da stack ([decisões 047](../decisoes/047-system-design-e-stack.md) e [048](../decisoes/048-clean-code-e-clean-architecture.md)) |
| **Designer** | Sessão | [harness](../modelos/agentes/designer.md) · [referência](../modelos/referencias/designer.md) | WCAG 2.2 AA, padrões ARIA (APG) do W3C, tokens em DTCG e componentes do FigCraft |
| **Builder** | Sessão, uma por issue, aberta pela Lead; várias ao mesmo tempo quando as issues não colidem ([decisões 031](../decisoes/031-builder-por-issue-e-issues-como-lista.md) e [039](../decisoes/039-sessoes-em-paralelo.md)) | [harness](../modelos/agentes/builder.md) · [referência](../modelos/referencias/builder.md) | Cap. 9, 11, 12, 13 e 23 do livro: testes, dublês, CI e revisão; Clean Code como princípio principal, SOLID e padrões de projeto ([decisões 046](../decisoes/046-principios-de-codigo.md) e [048](../decisoes/048-clean-code-e-clean-architecture.md)) |
| **Auditoria** | Sessão, antes de publicar | [núcleo 03](../nucleo/03-skills-e-testes.md#revisão-de-segurança) | `security-audit` da Cloudflare |

Cada harness tem identidade, abordagem em passos, modelo de resposta, regras e composição, como as personas do Addy ([decisão 025](../decisoes/025-agentes-como-personas.md)).

## O que o gerador cria

O `/metodo:novo-projeto` roda o [`scripts/novo-projeto.sh`](../scripts/novo-projeto.sh), que nunca sobrescreve um arquivo existente.

| Arquivo | Para quê |
|---|---|
| `CLAUDE.md` | A seção Este projeto (publicação, Jira, stack, telas, comandos e ajustes de aprovação), as regras das sessões, a ordem de precedência e a tabela "Quando uma skill do Addy diz outra coisa" ([decisão 038](../decisoes/038-um-claude-md-por-projeto.md)) |
| `processo/memoria-do-projeto.md`, `processo/requisitos.md`, `processo/telas/` | Memória, requisitos e o registro das telas |
| `processo/aprovacoes.json`, `.github/scripts/politica-de-integracao.mjs`, `.github/scripts/papeis.json` | A política de integração, que o CI e os hooks do plugin fazem valer ([decisão 027](../decisoes/027-politica-de-integracao.md)) |
| `.github/workflows/ci.yml`, `.github/workflows/politica.yml`, `.github/ISSUE_TEMPLATE/`, `.github/pull_request_template.md` | CI, o check "Política de integração", os formulários de tarefa e de bug e o modelo de PR |

O que é do método não vem para o projeto ([decisão 040](../decisoes/040-repo-limpo.md)). As sessões leem os harnesses e as referências de cada papel em [`modelos/agentes/`](../modelos/agentes/) e [`modelos/referencias/`](../modelos/referencias/), na cópia instalada pelo plugin ([decisão 029](../decisoes/029-alinhamento-dos-agentes.md)). Os hooks da política vêm do plugin, em [`modelos/hooks/hooks.json`](../modelos/hooks/hooks.json), e só agem num projeto com `processo/aprovacoes.json`. Os scripts de worktree rodam da mesma cópia: `modelos/nova-tarefa.sh` e `modelos/remover-tarefa.sh`.
