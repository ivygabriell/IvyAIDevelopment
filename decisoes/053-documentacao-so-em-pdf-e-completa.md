# 053 · A documentação é só o PDF, e ela cobre cada ponto do sistema

**Data:** 2026-12-26
**Status:** aceita pela pessoa. Amplia a [decisão 052](052-readme-sem-historia-e-pdf-unico.md).

## Contexto

Com a versão 33.3.0, cada documentação saía num PDF único, e as páginas em Markdown continuavam em `docs/technical/` e `docs/user/`. A pessoa leu os dois PDFs e disse:

- a documentação técnica estava enxuta: ela quer cada ponto do método, cada agente, cada fluxo e cada skill, com todos os pontos;
- a documentação de quem usa precisava ser mais completa, com cada etapa e cada ponto em que a pessoa participa;
- as páginas na pasta da documentação não são necessárias, só o PDF.

## Decisão

1. **As pastas `docs/technical/` e `docs/user/` guardam só o PDF** da sua documentação. As páginas em Markdown são a fonte do PDF e ficam junto das outras fontes do projeto: na skill, `docs/assets/src/documentacao/tecnica/` e `docs/assets/src/documentacao/de-quem-usa/`; neste repositório, `imagens/src/pdf/tecnica/` e `imagens/src/pdf/de-quem-usa/`. O README leva direto aos PDFs.
2. **A documentação técnica cobre todos os pontos do sistema.** Cada peça, papel, fluxo, regra, configuração, comando e decisão tem a sua seção, com todos os passos, entradas, saídas, exceções e mensagens da fonte, e cita o arquivo de origem. Quando o sistema tem mais assuntos que os arquivos de base, cada assunto ganha o seu capítulo.
3. **A documentação de quem usa cobre todos os pontos em que a pessoa age:** cada etapa, comando, decisão e mensagem de erro, com o que fazer.
4. **Neste repositório**, a documentação técnica ganha capítulos para o fluxo, os papéis, as sessões, as skills e os testes, a política e os hooks, Git e CI, as referências, o plugin e o gerador e a documentação do produto, e a tabela de todas as decisões. O verificador confere que ela cita cada papel, cada fase, cada skill, cada hook e cada decisão. A de quem usa ganha as etapas, os comandos e as frases e um guia por tarefa.

## Consequências

- O GitHub deixa de mostrar a documentação página a página. Quem lê abre o PDF.
- Os PDFs ficam bem maiores, e cada mudança no método pede gerá-los de novo.
- O mapa `docs/showcase.json` passa a apontar para as fontes em `imagens/src/pdf/`.
- Arquivos: `skills/project-showcase/` (`SKILL.md`, `references/technical.md`, `user.md`, `documents.md`, `readme.md`, `writing.md`, `images.md`), `imagens/src/pdfs.mjs`, `imagens/src/pdf/`, `docs/`, `README.md`, `scripts/verificar.mjs`, `CLAUDE.md`, CHANGELOG e VERSION (33.4.0).
