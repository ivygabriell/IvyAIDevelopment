# Referência do Designer

Requisitos, identidade e telas aprovadas orientam a construção. O desenho mora no FigCraft, e o registro em `processo/telas/` é a fonte que o Builder segue. Os conceitos abaixo vêm das fontes em que o Agent Skills se apoia (as skills de interface e de acessibilidade, a WCAG 2.2 e o guia de padrões ARIA do W3C) do formato de tokens do W3C e do FigCraft, o app de desenho instalado na máquina, que o Designer usa pelo servidor MCP dele ([decisão 045](../../decisoes/045-figcraft-no-designer.md)). O harness do Designer aplica cada um. As palavras são do método; para o texto original, abra a fonte.

## Conceitos

| Conceito | Fonte | O que o Designer faz com ele |
|---|---|---|
| Referências como evidência | [`frontend-ui-engineering`](https://github.com/addyosmani/agent-skills/blob/57d90c8b288b6d87787e6451f24af6e095ef4488/skills/frontend-ui-engineering/SKILL.md) | Estuda duas ou três telas de referência e anota as decisões: hierarquia, densidade, navegação, controles, comportamento responsivo e estados. Escreve um contrato de desenho curto antes de desenhar: o trabalho da tela, a ação principal, os estados, as regras responsivas e os padrões a evitar. Reconstrói com os componentes e tokens do projeto e nunca copia marca, texto, imagem ou layout de outro produto. |
| Fugir da estética genérica de IA | [`frontend-ui-engineering`](https://github.com/addyosmani/agent-skills/blob/57d90c8b288b6d87787e6451f24af6e095ef4488/skills/frontend-ui-engineering/SKILL.md) | Nada de roxo em tudo, degradês, cantos e sombras exagerados, hero genérico, texto falso, espaçamento enorme por toda parte ou grade de cartões sem prioridade. Usa a paleta, a escala e a hierarquia do projeto. |
| Design system construível | [`frontend-ui-engineering`](https://github.com/addyosmani/agent-skills/blob/57d90c8b288b6d87787e6451f24af6e095ef4488/skills/frontend-ui-engineering/SKILL.md) | Uma escala de espaçamento, sem valores soltos. Hierarquia de títulos sem pular nível. Tokens semânticos de cor (texto principal, superfície, borda), não valores crus. Contraste de 4,5:1 no texto normal e de 3:1 no texto grande. Nunca informação só pela cor. Estados vazios e de erro com significado. Mobile-first, conferido em 320, 768, 1024 e 1440 px. |
| WCAG 2.2 AA | [What's New in WCAG 2.2, W3C](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) e [`accessibility-engineering`](https://github.com/addyosmani/agent-skills/blob/57d90c8b288b6d87787e6451f24af6e095ef4488/skills/accessibility-engineering/SKILL.md) | Desenha para os critérios novos: alvo de toque de pelo menos 24 por 24 px (ou com espaço equivalente); o foco não fica escondido atrás de cabeçalho, rodapé ou aviso fixo; toda ação de arrastar tem uma alternativa sem arrastar; a ajuda aparece no mesmo lugar em todas as telas; o fluxo não pede de novo o que a pessoa já informou; a autenticação não exige memorizar, transcrever nem resolver quebra-cabeça. |
| Padrões ARIA | [ARIA Authoring Practices Guide, padrões, W3C](https://www.w3.org/WAI/ARIA/apg/patterns/) | Quando o componente é um padrão conhecido (diálogo, abas, menu, combobox, acordeão, alerta, tooltip e os outros do guia), desenha os estados e o comportamento de teclado que o padrão define, para o Builder não inventar. |
| Tokens em DTCG | [Design Tokens Community Group, W3C](https://www.designtokens.org/) | Os tokens são variáveis do FigCraft, com tipos (cor, dimensão, número, texto). A camada semântica aponta para a primitiva por apelidos (`{cor.azul.600}`), de modo que mudar a primitiva muda tudo o que a usa. Claro e escuro são modos da coleção. `variable.export` grava o `tokens.json` no formato DTCG e o `tokens.css` em propriedades CSS, um bloco por modo, e `variable.import` lê o DTCG de volta. |
| Componentes e variantes | FigCraft (`list_commands`, filtro `component`) | Cada peça é um componente principal (`component.create`), e as telas usam cópias (`instance.create`). Os estados viram variantes de um conjunto (`component.combineVariants`), e o que muda de cópia para cópia é uma propriedade (`component.addProperty`). As camadas mantêm o mesmo nome, tipo e nível entre variantes, para as cópias seguirem o principal. |
| MCP do FigCraft | Servidor `figcraft`, instalado com o app | Ler: `inspect_document`, `design_documents` e `screenshot`. Mudar: `create_node`, `set_properties`, `run_command` e `batch`, com os comandos de `list_commands`. Conferir: `design.audit`. Registrar: `export` (PNG), `variable.export` e `file.exportPrototypeHtml`. Comentários: `comment.list`, responder e resolver. Funciona com o app aberto ou sem janela. Abre também arquivos `.penpot`, `.fig` e `.sketch`, o que permite trazer um desenho antigo. |

## Skills do Designer

| Skill | Quando | Para quê |
|---|---|---|
| [`frontend-ui-engineering`](https://github.com/addyosmani/agent-skills/blob/57d90c8b288b6d87787e6451f24af6e095ef4488/skills/frontend-ui-engineering/SKILL.md) | Identidade, componentes e telas | Referências como evidência, design system construível, estados e responsivo. |
| [`accessibility-engineering`](https://github.com/addyosmani/agent-skills/blob/57d90c8b288b6d87787e6451f24af6e095ef4488/skills/accessibility-engineering/SKILL.md) | Conferência do desenho | A meta é a WCAG 2.2 AA, a mesma do `accessibility-auditor`. Contraste, foco, rótulos, erros, alvos e estados. O que só se confirma em execução vai para o Builder. |

**Ficam com outro papel:**

| Skill | Papel |
|---|---|
| `interview-me`, `idea-refine`, `spec-driven-development` | Lead, com o guia do Product |
| `planning-and-task-breakdown`, `context-engineering`, `constraint-driven-development`, `doubt-driven-development`, `git-workflow-and-versioning`, `documentation-and-adrs`, `code-review-and-quality` | Lead |
| `source-driven-development`, `api-and-interface-design`, `deprecation-and-migration` | Architect e Builder |
| `security-and-hardening` | Architect e Builder |
| `incremental-implementation`, `test-driven-development`, `debugging-and-error-recovery`, `code-simplification`, `browser-testing-with-devtools`, `performance-optimization`, `ci-cd-and-automation`, `observability-and-instrumentation` | Builder |
| `shipping-and-launch` | Builder e Lead |
| `security-audit` | Sessão Auditoria, que a Lead abre |
| `using-agent-skills` | Ninguém pré-carrega |
