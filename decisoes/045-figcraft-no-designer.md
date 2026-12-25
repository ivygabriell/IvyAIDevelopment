# 045 · O Designer desenha no FigCraft

**Data:** 2026-12-25
**Status:** aceita pela pessoa. Substitui o Penpot da [decisão 028](028-agentes-enxutos-e-penpot.md).

## Contexto

Desde a decisão 028, o Designer desenhava no Penpot, pelo servidor MCP oficial dele. A pessoa passou a usar o FigCraft, um app de desenho de interface instalado na máquina, com um servidor MCP próprio, e pediu a troca.

O servidor do FigCraft cobre o que o Designer fazia no Penpot e acrescenta três coisas:

- os tokens são variáveis exportadas no formato DTCG e também como CSS e Tailwind, então viram código sem conversão manual;
- `design.audit` confere espaçamento, cantos, tipografia, cor, contraste, texto e nomes antes da aprovação;
- `file.exportPrototypeHtml` exporta o fluxo navegável como uma página, que a pessoa pode abrir no celular.

Ele também trabalha sem janela, sem depender de uma aba de navegador aberta como o Penpot, e abre arquivos `.penpot`, `.fig` e `.sketch`.

## Decisão

1. **O Designer desenha no FigCraft**, pelo servidor MCP `figcraft`. A linha `Telas:` da seção Este projeto traz o caminho do arquivo `.figcraft`.
2. **O registro em `processo/telas/` continua sendo a fonte** e passa a guardar:
   - as capturas;
   - o `tokens.json` em DTCG e o `tokens.css`;
   - o `prototipo.html`;
   - o catálogo `design-system.md`.
3. **Antes de cada aprovação**, o Designer roda `design.audit` e resolve os comentários do arquivo.
4. **Sem link:** o FigCraft é instalado localmente e não tem endereço público. O método o cita pelo nome e pelo servidor MCP. O formato dos tokens é citado pela fonte oficial, o Design Tokens Community Group do W3C.

## Alternativas consideradas

- **Manter o Penpot ao lado, como opção:** dois caminhos para o mesmo papel dobrariam o harness e a referência. A pessoa pediu a troca.

## Consequências

- O harness e a referência do Designer usam as ferramentas do FigCraft. O núcleo 01, o núcleo 02, o modelo do `CLAUDE.md`, o gerador, o README e as figuras citam o FigCraft.
- Um projeto que já tem telas no Penpot abre o arquivo `.penpot` no FigCraft e segue dali. O registro em `processo/telas/` não muda.
- Versão maior (31.0.0): muda a ferramenta de uma sessão do núcleo.
