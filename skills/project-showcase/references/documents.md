# PDF e slides

## PDF da documentação

Cada documentação sai num **PDF único**, escrito como documento sobre o produto: `docs/technical/documentacao-tecnica.pdf` e, quando existe, `docs/user/documentacao-de-quem-usa.pdf`. As pastas `docs/technical/` e `docs/user/` guardam só o PDF. As páginas em Markdown são a fonte e ficam em `docs/assets/src/documentacao/tecnica/` e `docs/assets/src/documentacao/de-quem-usa/`, cada pasta com a sua `apresentacao.md`. Ninguém recebe uma pilha de páginas soltas.

O documento tem, nesta ordem:

1. **Capa**, com o nome do produto, o título do documento ("Documentação técnica", "Documentação de quem usa"), a frase do produto e a arte do motivo, sem texto.
2. **Sumário**, com um item por capítulo.
3. **Apresentação do produto**, o primeiro capítulo: o que o produto é, para quem, o que faz e o que este documento cobre, em dois ou três parágrafos. É um texto próprio do PDF, a `apresentacao.md` da pasta de fonte.
4. **Um capítulo por página** da documentação, cada um começando numa página nova, na ordem de leitura. Na técnica: visão geral, regras de negócio, arquitetura, decisões, operação, referência e glossário. Na de quem usa: primeiros passos, um capítulo por tarefa, problemas comuns e glossário.

Um script do projeto monta o Markdown de entrega a partir das páginas da fonte, sem colar à mão: o título de cada página vira capítulo, os títulos internos descem um nível, a ligação para outra página do mesmo documento vira ligação interna para o capítulo, a ligação para a outra documentação vira o PDF dela, a ligação para outro arquivo vira o endereço completo no repositório e a imagem vira o caminho do arquivo. Depois roda o `pdf.mjs`. Assim, quando uma página muda, gera-se de novo o PDF inteiro. Releia as transições: uma frase como "nesta página" ou "veja a página X" vira "neste capítulo" ou "veja o capítulo X".

```bash
node scripts/pdf.mjs <entrega>.md docs/technical/documentacao-tecnica.pdf \
  --identity docs/assets/src/identity.json --art docs/assets/cover.png \
  --title "Documentação técnica" --subtitle "<a frase do produto>"
```

O script monta capa, sumário, páginas numeradas e marcadores na identidade do projeto. GIF e vídeo viram o `-poster.png` de mesmo nome; sem ele, o script para e diz qual falta.

- `--art`: o motivo sem texto, porque a capa já traz o título. Gere a imagem com `shot.mjs`, no tema claro.
- `--base`: endereço da pasta do Markdown no repositório, para as ligações que sobrarem abrirem fora dele. Sem `--base`, ligação para arquivo vira texto.
- `--title` e `--subtitle` trocam os textos da capa. `--no-cover` tira capa e sumário; não use nos dois PDFs da documentação.
- O conversor de Markdown (`marked`, versão fixada no script) é baixado pelo `npx` no primeiro uso.

Documento de uma página, pôster ou layout próprio: faça o HTML com `identity.css` e `@page`, e passe o `.html` ao mesmo script.

## Slides

Um HTML com uma `<section>` por slide:

```css
@page { size: 13.333in 7.5in; margin: 0 }
section { width: 13.333in; height: 7.5in; padding: .8in; background: var(--bg); break-after: page; overflow: hidden }
section:last-child { break-after: auto }
```

```bash
node scripts/pdf.mjs docs/assets/src/slides.html docs/slides.pdf --slides
```

- Sequência: capa, problema, demonstração, como funciona, uma decisão difícil e seu preço, qualidade, limites, próximos passos. De 8 a 12 slides.
- O título é a conclusão do slide. Uma ideia e uma imagem por slide, texto de 24 px ou mais.
- Varie a composição conforme o conteúdo, mantendo a margem e a posição do título.
- A demonstração entra como quadro parado com o endereço do vídeo.

Se a pessoa precisar editar no PowerPoint, use a skill `pptx`, se estiver disponível, com as cores, fontes e imagens daqui.

## Outras frentes

Página do projeto, texto de portfólio, notas de versão, post: partem da mesma identidade, do mesmo exemplo e das mesmas mídias. Escreva de novo para aquele leitor, sem colar o README. Publicar é sempre decisão da pessoa.

## Conferir

Transforme as páginas em imagem e olhe todas, de 6 em 6:

```bash
swift scripts/pdf-preview.swift docs/technical/documentacao-tecnica.pdf <pasta temporária>/paginas.png 1 6   # macOS
pdftoppm -r 60 -png docs/technical/documentacao-tecnica.pdf <pasta temporária>/pagina                       # com poppler
```

Procure página quase vazia, título no pé da página, tabela cortada, imagem ilegível e ligação interna que não leva ao capítulo. O número de páginas que o script informa deve bater com o esperado; nos slides, com o número de `<section>`.
