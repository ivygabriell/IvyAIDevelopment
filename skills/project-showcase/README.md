<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.png">
  <img src="docs/assets/banner-light.png" alt="project-showcase: linhas de texto que, da esquerda para a direita, viram um desenho">
</picture>

# project-showcase

Skill do Claude Code que escreve o README e a documentação técnica de um projeto. O texto explica os termos e os fluxos, e as imagens mostram o mesmo.

## Uma busca gravada pela skill

O Maré é um site de exemplo que mostra os horários de maré de uma praia. O cursor e a legenda do GIF foram acrescentados pela skill, com as cores do site.

![Uma pessoa digita Praia do Forte, clica em Ver marés e recebe três horários; a legenda acompanha cada ação](examples/mare/docs/assets/consulta.gif)

A instalação e os comandos estão em [Comece aqui](#comece-aqui).

## Do projeto ao README

O pedido é "faça o README do Maré".

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/flow-readme-dark.png">
  <img src="docs/assets/flow-readme-light.png" alt="Cinco passos numerados: lê o projeto, fixa o visual, mostra, explica e confere. Uma seta volta do passo 5 ao 3 quando há falha">
</picture>

1. **Lê o projeto.** O Claude percorre o código, roda o site e monta um **inventário** com os termos técnicos, o arquivo que usa cada um e a prova do motivo. Um termo sem motivo comprovado vira pergunta para quem fez o projeto.
2. **Fixa o visual.** As cores e as fontes do Maré vão para o arquivo `identity.json`, que alimenta todas as imagens. O [identity.mjs](scripts/identity.mjs) mede o **contraste**, a diferença de brilho entre a letra e o fundo, e recusa texto abaixo de 4,5. Esse é o mínimo da [WCAG](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), a norma de acessibilidade da web.
3. **Mostra.** Os diagramas e o GIF são gerados a partir de arquivos de origem, guardados em `docs/assets/src/`. Quando a tela do Maré mudar, basta gerar de novo.
4. **Explica.** O texto usa os números dos diagramas e apresenta cada termo no ponto em que ele faz falta.
5. **Confere.** O [check.mjs](scripts/check.mjs) acusa link quebrado e imagem sem **texto alternativo**, a descrição que os leitores de tela leem no lugar dela. O [prose.mjs](scripts/prose.mjs) acusa vícios de linguagem. O Claude abre cada imagem e executa os comandos do README.

Uma falha encontrada no passo 5 é corrigida no arquivo de origem. Retocar a imagem pronta faria o erro voltar na geração seguinte.

## Da cena ao GIF

O GIF do Maré tem 6 segundos e foi gravado sem ninguém tocar no mouse.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/flow-recording-dark.png">
  <img src="docs/assets/flow-recording-light.png" alt="Quatro passos numerados: o roteiro JSON, o Chrome headless, o CDP que age e fotografa, e o ffmpeg que gera GIF, MP4 e quadro parado">
</picture>

1. **Lê a cena.** O [roteiro](examples/mare/docs/assets/src/consulta.json) é um arquivo **JSON**, texto com campos nomeados, que manda digitar "Praia do Forte" e clicar em "Ver marés". A mesma cena pode ser repetida meses depois.
2. **Abre a página.** O Chrome roda em modo **headless**, sem janela. A página é desenhada como no uso normal e o computador continua livre durante a gravação.
3. **Age e fotografa.** Os cliques chegam ao Chrome pelo **CDP** (Chrome DevTools Protocol), o canal que o navegador oferece para ser controlado por outro programa. As fotos da tela voltam pelo mesmo caminho, cada uma com a hora em que foi tirada. O Node já fala com esse canal, o que dispensa uma biblioteca de automação.
4. **Junta os quadros.** O **ffmpeg**, conversor de vídeo, monta a sequência no ritmo marcado pelas horas. Um GIF comporta no máximo 256 cores por quadro, e o ffmpeg calcula quais usar em cada cena. Ele gera também um MP4 em **H.264**, a compressão que o GitHub [recomenda](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/attaching-files) por abrir em mais navegadores, e um quadro parado para o PDF.

Se o botão "Ver marés" não aparecer em 15 segundos, o [record.mjs](scripts/record.mjs) encerra a gravação, informa o número do passo e não grava nenhum arquivo.

## Do código novo à documentação em dia

O comando `node mare.mjs "Praia do Forte"` responde "Marés em Praia do Forte". Alguém muda a resposta para "Próximas marés em Praia do Forte", e o README do Maré continua mostrando a antiga.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/flow-sync-dark.png">
  <img src="docs/assets/flow-sync-light.png" alt="Quatro passos numerados: o código muda, o push espera, a seção é refeita e os dois seguem juntos">
</picture>

1. **O código muda.** A alteração em `mare.mjs` recebe um commit como qualquer outra.
2. **O push espera.** Um **hook** é um comando que o Claude Code executa sozinho em um momento definido, aqui antes do `git push`. Ele lê o `docs/showcase.json`, o mapa que liga cada seção da documentação aos arquivos que ela explica, e descobre que a seção "No terminal" depende do arquivo alterado.
3. **A seção é refeita.** O Claude recebe o nome da seção, reescreve o trecho e grava o GIF de novo. O resto do README não é tocado.
4. **Seguem juntos.** Com a seção marcada como conferida, o mesmo push passa e leva o código e o texto.

O [drift.mjs](scripts/drift.mjs) compara o conteúdo dos arquivos pelo identificador que o Git calcula para cada um. Trocar de branch ou refazer o histórico não gera aviso falso. Se a mudança não afeta quem lê, o Claude registra o motivo no mapa e segue.

## Detalhes técnicos

### O Chrome abre com o dobro de pontos

O Chrome abre já com o dobro de pontos, definido em [chrome.mjs](scripts/chrome.mjs), e a resolução fica fixa durante toda a gravação. Assim, um clique mirado em 576 px chega em 576 px, mesmo depois de uma troca de página.

### A navegação espera a foto terminar

A foto da tela e a troca de página entram em fila, porque uma foto pedida no instante da troca ficaria sem resposta. O vídeo perde alguns quadros nesse instante.

### O conversor de Markdown tem versão fixa

O PDF passa pelo `marked`, baixado no primeiro uso. Com a versão 18.4.2 escrita em [pdf.mjs](scripts/pdf.mjs), uma atualização da biblioteca não altera o documento sem aviso. Subir de versão é uma edição manual.

## Comece aqui

A skill precisa do Node 22 ou mais novo, do Google Chrome e do `ffmpeg`. No Claude Code, dentro da pasta do projeto:

```text
/metodo:project-showcase          README, imagens e demonstração
/metodo:project-showcase demo     só GIF e vídeo
/metodo:project-showcase pdf      só os PDFs da documentação
/metodo:project-showcase sync     só as seções que ficaram para trás
```

As ferramentas também funcionam sem o Claude. Estes comandos, executados na pasta da skill, gravam o exemplo de novo:

```bash
node scripts/identity.mjs examples/mare/docs/assets/src/identity.json
node scripts/record.mjs examples/mare/docs/assets/src/consulta.json examples/mare/docs/assets/consulta
```

O primeiro responde `ok:` e o caminho do arquivo criado. O segundo leva cerca de 20 segundos e lista o MP4, o GIF e o quadro parado.

## Por dentro

```text
SKILL.md      as etapas de trabalho do Claude
references/   as regras de identidade, texto, linguagem, imagem, movimento e documentos
scripts/      as ferramentas que geram e conferem os arquivos
tests/        os testes do drift.mjs
assets/       o modelo de página do PDF
examples/     o Maré
docs/assets/  as imagens deste README e seus arquivos de origem
```

## Limites

A gravação cobre páginas web e terminal. Um aplicativo de celular ou de computador exige uma gravação de tela feita à parte.

O hook só enxerga comandos dados pelo Claude Code. Um push feito em outro terminal passa, e a pendência aparece no início da sessão seguinte.

O GitHub não abre como player um vídeo guardado no repositório. Para isso, o arquivo precisa ser enviado pelo site.

Os testes foram feitos no macOS.
