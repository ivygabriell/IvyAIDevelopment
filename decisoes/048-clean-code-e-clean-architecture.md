# 048 · Clean Code como princípio principal e Clean Architecture como base

**Data:** 2026-12-25
**Status:** aceita pela pessoa. Ajusta as decisões [046](046-principios-de-codigo.md) e [047](047-system-design-e-stack.md).

## Contexto

A decisão 046 pôs Clean Code, SOLID, POO e padrões juntos, no mesmo nível. A pessoa quer o Clean Code como o princípio principal, numa seção separada dos demais, e os demais mais enxutos. Ela também quer a Clean Architecture, de Robert C. Martin, que a decisão 047 não citava, como base de toda arquitetura.

## Decisão

1. **Na Builder, o Clean Code tem a sua seção, "o principal",** com as regras essenciais: nomes, funções, nenhum efeito escondido, comentário só para o porquê, erro explícito, nada de código morto nem duplicado e testes limpos. Os demais princípios vêm depois, uma linha cada:
   - a Clean Architecture no código;
   - SOLID;
   - POO conforme o cenário;
   - design patterns;
   - o estilo da linguagem.
2. **No Architect, a Clean Architecture é a base de todo projeto,** em qualquer estilo:
   - os quatro círculos: entidades, casos de uso, adaptadores de interface, e frameworks e drivers;
   - a regra da dependência: as dependências só apontam para dentro;
   - a profundidade segue o domínio, mas a regra vale sempre.
3. **O catálogo de estilos passa a tratar só de como distribuir o sistema:** monolito modular, microsserviços, orientado a eventos, CQRS e web, fila e worker. Hexagonal e camadas saem, porque são formas da mesma ideia da Clean Architecture. A arquitetura hexagonal continua citada na referência, como origem das portas e dos adaptadores.
4. **Cada projeto continua decidindo** como distribuir o sistema e a stack, num ADR.

5. **O Clean Code segue o livro sem conflitar com as skills.** Cada regra é ligada ao capítulo na referência. Onde o livro e uma skill do Addy se tocam, a regra traz a conciliação:
   - a regra do escoteiro vale só no código que a tarefa já muda, como pede a disciplina de escopo de `incremental-implementation`;
   - o código que a mudança deixou sem uso é listado, e a Builder pergunta antes de apagar, como em `code-review-and-quality`;
   - nos testes, a clareza vem antes de evitar repetição (DAMP, `test-driven-development`);
   - a função se divide pela responsabilidade, não pelo número de linhas (`code-simplification`);
   - o erro segue a convenção da linguagem: exceção, `Result` ou erro retornado.

## Alternativas consideradas

- **Clean Architecture como mais um estilo do catálogo:** a pessoa preferiu que seja a base, para todo projeto ter a mesma organização interna.
- **Só Clean Code, sem os demais princípios:** a pessoa preferiu manter os demais, separados e enxutos.

## Consequências

- O passo 4 da Builder fica mais curto, e o relatório confere o Clean Code e a regra da dependência.
- O harness do Architect explica os quatro círculos, e a desculpa "o controlador fala direto com o banco" ganha resposta.
- Versão menor (31.3.0).
