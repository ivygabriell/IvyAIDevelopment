# PDF e slides

## PDF da documentação

Cada página da documentação técnica e da de quem usa ganha o seu PDF, com o mesmo nome, numa pasta `pdf/` dentro da documentação: `docs/technical/pdf/` e `docs/user/pdf/`. Um guia de tarefa em `docs/user/how-to/` também vai para `docs/user/pdf/`. Gere todos por um script do projeto, guardado junto das outras fontes, que roda o comando abaixo para cada página. Assim, quando um texto muda, gera-se de novo.

```bash
node scripts/pdf.mjs docs/technical/architecture.md docs/technical/pdf/architecture.pdf \
  --identity docs/assets/src/identity.json --art docs/assets/cover.png \
  --base https://github.com/<dono>/<repo>/blob/main
```

O script monta capa, sumário, páginas numeradas e marcadores na identidade do projeto. GIF e vídeo viram o `-poster.png` de mesmo nome; sem ele, o script para e diz qual falta.

- `--art`: o motivo sem texto, porque a capa já traz o título. Gere a imagem com `shot.mjs`, no tema claro.
- `--base`: endereço da pasta do Markdown no repositório, para as ligações abrirem fora dele. Sem `--base`, ligação para arquivo vira texto.
- `--title` e `--subtitle` trocam os textos da capa. `--no-cover` tira capa e sumário, bom para 1 ou 2 páginas.
- O conversor de Markdown (`marked`, versão fixada no script) é baixado pelo `npx` no primeiro uso.

Para juntar vários documentos, escreva um Markdown de entrega com a ordem de leitura, em vez de colar os arquivos: transições e repetições precisam de ajuste.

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
swift scripts/pdf-preview.swift docs/technical/pdf/architecture.pdf <pasta temporária>/paginas.png 1 6   # macOS
pdftoppm -r 60 -png docs/technical/pdf/architecture.pdf <pasta temporária>/pagina                       # com poppler
```

Procure página quase vazia, título no pé da página, tabela cortada e imagem ilegível. O número de páginas que o script informa deve bater com o esperado; nos slides, com o número de `<section>`.
