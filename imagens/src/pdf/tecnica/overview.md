# Visão geral

O IvyAIDevelopment é um método para construir software com agentes no Claude Code. Ele chega a um projeto como o plugin `metodo` e decide três coisas: quem faz cada parte do trabalho, quanto cada mudança é verificada e quais mudanças esperam a aprovação da pessoa dona do produto.

![Diagrama de contexto. Você pede, responde e aprova na sessão da Lead, dentro do Claude Code com o plugin metodo. Abaixo, quatro sistemas: o GitHub, o Agent Skills, a security-audit e, por MCP, o FigCraft, o Jira e o Orca.](../../../contexto.svg)

## Para quem é

- **A pessoa dona do produto.** Conversa só com a Lead, aprova o desenho das telas e o plano, e escreve `aprovo #N` nos PRs que saíram do plano.
- **As sessões do Claude Code.** A Lead, o Designer, as Builders e a Auditoria leem os harnesses e as referências da cópia instalada do plugin. Os hooks do plugin conferem o que elas fazem.
- **Quem mantém este repositório.** Muda o método por PR, com o verificador verde, como em [operations.md](operations.md).

## Requisitos de qualidade

O verificador, `node scripts/verificar.mjs`, roda no CI a cada PR. Ele e o hook da documentação conferem estes requisitos:

| Requisito | Como se confere |
|---|---|
| A política e os hooks fazem o que as decisões dizem | O verificador roda os dois de verdade, em repositórios de teste, e confere cada recusa e cada liberação |
| Todo link relativo aponta para um arquivo que existe | Leitura de cada arquivo `.md` |
| As duas fontes de skills ficam num SHA fixo, o mesmo em todo link | `fontes.json` contra `.claude-plugin/marketplace.json` e os links fixados |
| A versão do plugin é a do `VERSION` | `.claude-plugin/plugin.json` contra `VERSION` |
| O README cabe em 230 linhas, e cada figura tem título, descrição e os temas claro e escuro | Leitura do README e de cada SVG |
| Nenhum dado pessoal e nenhuma pendência nos arquivos | Busca por e-mail, telefone e marcas de pendência em cada arquivo de texto |
| A documentação acompanha o código | `docs/showcase.json` e o hook da documentação |

## Restrições

- **Só o Claude Code.** Os hooks só enxergam comandos dados por ele ([decisão 024](../../../../decisoes/024-so-claude-code.md)). Um merge feito pelo site do GitHub não passa pela guarda.
- **Duas fontes de skills:** o Agent Skills, do Addy Osmani, e a `security-audit`, da Cloudflare ([decisão 023](../../../../decisoes/023-addy-e-cloudflare-como-fontes.md)).
- **Repositório público, com a `main` sem proteção no GitHub.** A regra de uma branch e um PR por mudança depende da sessão que mantém o método.
- **Área sensível pelo caminho.** A política reconhece uma área sensível pelo caminho do arquivo, e os caminhos diferenciam maiúsculas de minúsculas: `src/Auth/` escapa de `**/auth/**`.
- **Pouco uso real.** Boa parte das decisões foi aceita pela pessoa sem um projeto real por trás, e o status de cada uma diz isso. A [Fase 9](../../../../nucleo/01-fluxo-de-ponta-a-ponta.md) traz de volta o que um projeto ensinar.
