# Documentação técnica

Esta pasta é para quem vai manter o método, revisar uma mudança nele ou entender por que uma regra existe. Para adotar o método num projeto, comece pela [documentação de quem usa](../user/README.md).

| Arquivo | O que responde |
|---|---|
| [Visão geral](overview.md) | Para que o método existe, quem o usa, o que ele exige de qualidade e as restrições |
| [Regras de negócio](business-rules.md) | As regras que a política, os hooks e o CI fazem valer, cada uma com exemplo e prova |
| [Arquitetura](architecture.md) | As peças, por que estão separadas assim e o que acontece em cada fluxo |
| [Decisões importantes](decisions.md) | As decisões que mais explicam o método, com o link para cada uma |
| [Operação](operations.md) | Como uma mudança entra, como sai uma versão e como as fontes são atualizadas |
| [Referência](../reference.md) | As tabelas de skills, personas, papéis e o que o gerador cria |
| [Glossário](glossary.md) | Os termos do método, cada um numa frase |

As figuras seguem a identidade visual do portfólio da pessoa. Elas são geradas por [`imagens/src/figuras.mjs`](../../imagens/src/figuras.mjs), a partir de [`imagens/src/identity.json`](../../imagens/src/identity.json). A documentação inteira também está num PDF único, [`documentacao-tecnica.pdf`](documentacao-tecnica.pdf), gerado por [`imagens/src/pdfs.mjs`](../../imagens/src/pdfs.mjs).
