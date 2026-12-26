# 052 · O README mostra como foi feito e como usar, sem história, e cada documentação sai num PDF único

**Data:** 2026-12-26
**Status:** aceita pela pessoa. Substitui o PDF por página da [decisão 051](051-documentacao-em-pdf-e-titulos-sem-pergunta.md); o resto da 051 continua valendo.

## Contexto

Depois da versão 33.2.0, a pessoa pediu dois ajustes na construção da skill `project-showcase`:

- o README é construído em cima das perguntas do GitHub, sem mostrá-las e sem criar uma história. Ele foca em como o produto foi feito, com todo o lado técnico, e em como usar. O README deste repositório abria com a cena de uma barbearia ("O dono de uma barbearia pede..."), contava como o método era antes ("Os harnesses citavam as skills...") e trazia três decisões com a alternativa e o que se perdeu;
- a documentação sai num PDF só, no estilo de documentação, que apresenta o produto. Ela escolheu um PDF único para cada documentação, a técnica e a de quem usa, no lugar dos 16 PDFs por página.

## Decisão

1. **O README não tem história nem passado.** Saem a cena do problema e o personagem, como o projeto era antes e por que mudou, as decisões com as alternativas e os links para elas. Ficam as peças, os fluxos, as tecnologias e os conceitos, o começo e o uso. O exemplo concreto continua, contado como fato do sistema ("o PR #12 cria o login"). O porquê de uma escolha cabe numa frase no presente, junto da peça. A história das decisões fica na documentação técnica.
2. **A nova ordem do README** na `readme.md` da skill: banner, demonstração, peças, fluxos, tecnologias e conceitos, começo, uso, documentação, pastas e, por fim, testes, limites, ajuda, contribuição e licença.
3. **Cada documentação sai num PDF único**, `docs/technical/documentacao-tecnica.pdf` e `docs/user/documentacao-de-quem-usa.pdf`. Ele é escrito como documento sobre o produto: capa, sumário, um capítulo "Apresentação do produto" e um capítulo por página, cada um numa página nova. Um script do projeto monta o documento a partir das páginas, converte as ligações e roda o `pdf.mjs`. Neste repositório, o script é `imagens/src/pdfs.mjs`, e as apresentações ficam em `imagens/src/pdf/`.

## Consequências

- Quem chega pelo README lê só o sistema como ele é. Quem quer o porquê de uma escolha vai à documentação técnica.
- Quem prefere ler fora do repositório recebe dois documentos completos, com sumário e ligações internas, em vez de páginas soltas.
- A apresentação do produto é um texto a mais para manter em cada documentação.
- Arquivos: `skills/project-showcase/` (`SKILL.md`, `README.md`, `references/readme.md`, `writing.md`, `technical.md`, `user.md`, `documents.md`, `motion.md`), `imagens/src/pdfs.mjs`, `imagens/src/pdf/`, `imagens/caminho-do-pr.svg`, `README.md`, `docs/`, `scripts/verificar.mjs`, `CLAUDE.md`, CHANGELOG e VERSION (33.3.0).
