# Decisões importantes

Cada decisão do método está em [`decisoes/`](../../decisoes/), no formato que Michael Nygard propôs: contexto, decisão, status e consequências. Esta página lista as que mais explicam o método hoje, uma linha cada, com a alternativa que ficou de fora. O texto completo está no link.

| Decisão | O que se escolheu | O que ficou de fora |
|---|---|---|
| [023](../../decisoes/023-addy-e-cloudflare-como-fontes.md) | Duas fontes de skills, o Agent Skills e a `security-audit` | Mais fontes de skills, cada uma com as próprias regras |
| [024](../../decisoes/024-so-claude-code.md) | Só o Claude Code | Duas ferramentas de agente no mesmo projeto, com dois arquivos de regras |
| [027](../../decisoes/027-politica-de-integracao.md) | A política de integração vale sempre: script, CI e hooks | A regra só escrita, que dependia de a Lead seguir o texto |
| [030](../../decisoes/030-metodo-como-plugin.md) | O método chega como plugin do Claude Code | Clonar o repositório e instalar as duas fontes à mão |
| [031](../../decisoes/031-builder-por-issue-e-issues-como-lista.md) | Uma sessão de Builder por issue, e as issues como lista de tarefas | A mesma Builder seguindo o plano em sequência |
| [033](../../decisoes/033-skills-carregadas-de-fato.md) | As skills são carregadas pela ferramenta Skill, e um hook prova | A lista de skills escrita pela própria sessão |
| [034](../../decisoes/034-aprovacao-so-no-que-e-maior.md) | O `aprovo #N` só no que é maior, e o PR diz se espera a pessoa | A pessoa aprovando toda mudança do Profundo |
| [040](../../decisoes/040-repo-limpo.md) | O produto guarda só o código, o CI e o conhecimento dele | Harnesses e referências copiados para o produto |
| [041](../../decisoes/041-aprovacao-pelo-plano.md) | O que segue o plano aprovado é automático | Uma aprovação por PR, mesmo dentro do plano |
| [042](../../decisoes/042-roteiro-da-tarefa.md) | Um roteiro de 8 passos para toda tarefa; a trilha muda a profundidade | Uma tabela diferente por trilha |
| [048](../../decisoes/048-clean-code-e-clean-architecture.md) | Clean Code como princípio principal e Clean Architecture como base | Hexagonal e camadas como estilos à parte |
| [049](../../decisoes/049-papeis-e-sessoes.md) | O Orca é opcional, e a guarda recusa comando destrutivo | O Orca obrigatório para abrir sessões |
| [050](../../decisoes/050-showcase-tres-documentos.md) | Três documentos na identidade do projeto, numa issue do plano | O README e cinco arquivos técnicos soltos |

## Decisões substituídas

Uma decisão substituída continua em [`decisoes/`](../../decisoes/) como histórico. O status, no topo dela, aponta para a decisão que vale. A [decisão 037](../../decisoes/037-modelo-pela-complexidade.md), por exemplo, substituiu a parte da 024 sobre o modelo de cada sessão.
