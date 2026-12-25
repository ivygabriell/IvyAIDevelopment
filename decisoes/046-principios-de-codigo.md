# 046 · Os princípios de escrita de código

**Data:** 2026-12-25
**Status:** aceita pela pessoa.

## Contexto

A pessoa quer que o código siga SOLID, design patterns, Clean Code e POO, este último conforme o cenário. As duas fontes de skills do método não tratam disso: o Agent Skills do Addy cobre clareza, nomes, abstração só no terceiro uso e camadas (`code-simplification` e `code-review-and-quality`), mas não fala de SOLID, de padrões de projeto nem de POO. A `security-audit` é só segurança. Pela [decisão 023](023-addy-e-cloudflare-como-fontes.md), o método não acrescenta uma terceira fonte de skills, então os princípios vão escritos no harness da Builder, com as fontes primárias na referência.

## Decisão

1. **Sempre, em todo código:** Clean Code e os cinco princípios do SOLID. A Builder confere o próprio diff por eles e diz no relatório o que aplicou.
2. **Conforme o cenário:**
   - POO quando há entidades com estado e regras que variam por tipo, com composição antes de herança;
   - funções puras quando o trecho é transformação de dados;
   - design patterns quando o problema já tem a forma do padrão, nunca por antecipação.
3. **SOLID e simplicidade andam juntos.** Uma interface com uma implementação só existe para isolar algo de fora ou para o teste. O padrão entra por refatoração quando a repetição aparece. Assim os princípios não contradizem a regra do Addy de generalizar só no terceiro uso.
4. **Na revisão,** a Lead pede ao `code-reviewer` que confira os princípios. O que dá para checar sozinho (formatador e lint da linguagem) vira meta do `CONSTRAINTS.md`.

## Alternativas consideradas

- **Padrões e POO sempre:** abstração para casos que ainda não existem deixa o código maior e mais difícil de mudar, o oposto do que Clean Code e YAGNI pedem.
- **Uma skill própria de princípios:** a decisão 023 limita as fontes de skills, e a regra de execução fica no harness.

## Consequências

- O harness da Builder ganha o passo 4, "Escreva pelos princípios", e os passos seguintes mudam de número.
- A referência da Builder cita Robert C. Martin, o livro *Design Patterns* e Martin Fowler. Os domínios entraram em `fontes.json`.
- Versão menor (31.1.0): conteúdo novo no harness, sem mudar o núcleo.
