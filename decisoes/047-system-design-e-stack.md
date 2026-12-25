# 047 · System design, estilos de arquitetura e escolha da stack

**Data:** 2026-12-25
**Status:** aceita pela pessoa.

## Contexto

O guia do Architect cobria contrato, riscos de segurança e ADR, mas não o system design. Faltavam:

- requisitos não funcionais em números;
- estimativa de capacidade;
- escolha do banco, de cache e de filas;
- metas de disponibilidade;
- uma comparação entre estilos de arquitetura.

A escolha da stack também não tinha critérios: acabava sendo o que a primeira sessão decidisse. As duas fontes de skills do método não tratam desses temas. A busca no Agent Skills 0.6.19 não achou monolito, hexagonal, microsserviços nem system design. Pela [decisão 023](023-addy-e-cloudflare-como-fontes.md), o conteúdo vai escrito no harness, com as fontes primárias na referência.

## Decisão

1. **System design** no passo 3 do harness do Architect, no projeto novo e na mudança arquitetural. Os números vão para a seção "Requisitos não funcionais" de `processo/requisitos.md`, e as escolhas para a seção de estrutura do `SPEC.md`. No Padrão, só o que a mudança toca; no Básico, nada.
2. **Um catálogo de estilos** (monolito modular, camadas, hexagonal, microsserviços, orientado a eventos, CQRS e web, fila e worker), cada um com quando usar e quando evitar, e os padrões de nuvem para resiliência.
3. **Cada projeto decide** o estilo e a stack, como a pessoa escolheu. Duas ou três opções comparadas, a mais simples que atende, um ADR com quando revisitar e o portão da pessoa junto da spec.
4. **A stack se escolhe por critérios:** requisitos, suporte de longo prazo, ecossistema, documentação oficial, custo e o que a pessoa domina. Ela vai para a linha `Stack:` da seção Este projeto, e a primeira tarefa do plano ajusta o CI a ela.

## Alternativas consideradas

- **Um estilo padrão de partida** (monolito modular ou hexagonal): a pessoa preferiu que cada projeto decida.
- **Uma stack padrão:** a pessoa preferiu decidir em cada projeto.
- **Um modelo de CI por stack desde já:** só vale para as stacks que forem usadas. A primeira tarefa de cada projeto ajusta o CI.

## Consequências

- O harness do Architect ganha os passos 3 e 4, e os seguintes mudam de número. O formato da resposta ganha os requisitos não funcionais, o estilo e a stack.
- A verificação que limitava o Architect às fontes do Addy passou a aceitar também as fontes de system design, que entraram em `fontes.json`.
- Versão menor (31.2.0): conteúdo novo no harness, nos modelos e na Fase 2.
