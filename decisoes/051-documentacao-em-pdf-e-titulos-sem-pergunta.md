# 051 · A documentação sai também em PDF, e o README não mostra as perguntas nem nos títulos

**Data:** 2026-12-26
**Status:** aceita pela pessoa, no primeiro uso da skill no próprio método. Amplia a [decisão 050](050-showcase-tres-documentos.md).

## Contexto

O primeiro uso da `project-showcase` foi neste repositório (versão 33.1.0). A pessoa leu o resultado e apontou quatro coisas:

- o README ainda mostrava as perguntas do roteiro nos títulos: "Como funciona", "Quem faz o quê", "Quem aprova o quê", "Como usar". A decisão 050 já dizia que as perguntas guiam quem escreve e nunca aparecem, mas nada conferia os títulos;
- a ordem do README não seguia a da `readme.md` da skill: faltavam as peças antes dos fluxos, os conceitos, as decisões técnicas, a ajuda e quem mantém;
- o texto não falava do que entrou nas decisões 043 a 049, como os princípios do código, a arquitetura por projeto e a guarda contra comando destrutivo;
- as duas documentações deviam existir também em PDF, numa pasta para cada uma, com o PDF de cada página.

O banner também não seguia a linguagem do portfólio. A prévia de compartilhamento e a seção "Quem constrói", no FigCraft, usam o nome enorme em caixa alta, letras nas cores dos papéis e os bots grandes.

## Decisão

1. **Cada página da documentação técnica e da de quem usa ganha o seu PDF**, com o mesmo nome, em `docs/technical/pdf/` e `docs/user/pdf/`. Um script do projeto gera todos com o `pdf.mjs` da skill, para que uma mudança no texto se refaça de uma vez. Neste repositório, o script é `imagens/src/pdfs.mjs`.
2. **No README, nenhum título é pergunta.** O título diz o assunto ou a resposta: "Os papéis", não "Quem faz o quê". O `prose.mjs` recusa título do README que começa por palavra de pergunta ou termina em `?`, e um título terminado em `?` em qualquer documento. Os guias de tarefa de quem usa continuam com o título "Como agendar", que é o nome da tarefa, não uma pergunta ao leitor.
3. **Os textos das imagens seguem a mesma regra**, porque a imagem conta a história sem o texto em volta.
4. **O README deste repositório segue a ordem da skill:** o problema, os papéis, os dois fluxos, as trilhas e a aprovação, os conceitos, três decisões, os princípios, o começo, a instalação em detalhe, a documentação, as pastas e, por fim, os limites, a ajuda e quem mantém.

## Consequências

- Quem prefere ler fora do repositório, ou imprimir, tem as duas documentações em PDF, na identidade do projeto.
- Cada mudança de texto pede gerar os PDFs de novo. O verificador confere que toda página tem o seu PDF.
- Os títulos do README mudaram. O mapa `docs/showcase.json` e as verificações seguem os nomes novos.
- Arquivos: `skills/project-showcase/` (`SKILL.md`, `references/readme.md`, `technical.md`, `user.md`, `documents.md`, `scripts/prose.mjs`), `imagens/src/figuras.mjs`, `imagens/src/pdfs.mjs`, as figuras, `README.md`, `docs/`, `scripts/verificar.mjs`, `CLAUDE.md`, CHANGELOG e VERSION (33.2.0).
