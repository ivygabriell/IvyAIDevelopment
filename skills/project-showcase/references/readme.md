# README

O README é a porta do projeto e explica o projeto da melhor maneira possível. Quem chega pelo repositório decide por ele se entende, se confia e se consegue rodar. Os termos técnicos e os fluxos seguem [writing.md](writing.md). O visual segue a identidade fixada em [identity.md](identity.md): o banner, os diagramas e as capturas têm as cores, as fontes e o tom do próprio projeto.

## O que o README responde

O GitHub define o README pelas perguntas que ele responde ([About READMEs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)):

- o que o projeto faz;
- por que ele é útil;
- como começar a usar;
- onde pedir ajuda;
- quem mantém e contribui.

O README responde todas, mas as perguntas guiam só quem escreve e nunca aparecem no README: nada de pergunta como título, rótulo em negrito, coluna de tabela, texto de imagem ou pergunta ao leitor. O título diz o assunto ou a resposta: "Os papéis", não "Quem faz o quê"; "Do pedido ao produto no ar", não "Como funciona". O `prose.mjs` recusa título do README que começa por palavra de pergunta ou termina em `?`. Quem lê recebe uma explicação corrida e, ao terminar, já sabe as respostas, como em [writing.md](writing.md#termos-técnicos). A resposta usa o que o projeto tem: se não há canal de ajuda, é a issue do repositório.

## Imagens, GIFs e vídeos

O README conta a história em duas linguagens, o texto e a mídia, e cada uma se sustenta sozinha. Ele mantém:

- o **banner**, com o nome e a frase do projeto;
- o **diagrama** geral e um diagrama numerado por fluxo principal ([images.md](images.md));
- a **captura** de cada estado de tela que a explicação cita;
- o **GIF** da ação principal, logo no começo, e o **vídeo** da demonstração completa, com o quadro parado apontando para ele ([motion.md](motion.md)).

Toda mídia responde a uma pergunta da seção onde está e segue a identidade do projeto. Uma mídia que não responde a nada sai, e uma seção que pede mídia não fica só no texto.

## Ordem do README

A ordem parte do [Standard Readme](https://github.com/RichardLitt/standard-readme), que põe a descrição antes da instalação e da instalação antes do uso, e do [Make a README](https://www.makeareadme.com/). Use as seções que o projeto sustenta. Os nomes desta lista guiam a ordem; no README, cada título é afirmativo e fala do projeto:

1. **Banner**, nome e uma frase que diz o que faz e para quem, sem termo técnico.
2. **Veja funcionando.** O GIF ou a captura do fluxo principal.
3. **O problema.** Uma situação real, com nomes e valores, e o que dá errado sem o projeto.
4. **As peças.** O diagrama geral e o papel de cada peça, uma frase para cada.
5. **Os fluxos**, um por um, no formato de [writing.md](writing.md#fluxos).
6. **Tecnologias e conceitos.** Os termos que a história não cobriu, em parágrafos curtos.
7. **Decisões técnicas.** As duas ou três escolhas que mais explicam o projeto, cada uma num parágrafo que passa pela alternativa e pelo que se perdeu. O resto fica na documentação técnica.
8. **Comece aqui.** Requisitos com versão, comandos testados e o que deve aparecer na tela.
9. **Documentação.** Uma linha para cada documento: a documentação técnica (regras de negócio, arquitetura e decisões) e, quando existir, a de quem usa o produto.
10. **Por dentro.** Pastas comentadas.
11. **Testes, limites, ajuda, contribuição e licença**, conforme existirem.

Se o README for longo, ponha um índice depois do GIF e uma ligação direta para "Comece aqui". Corte repetição e detalhe de referência, que vão para a documentação técnica, nunca a explicação de um termo ou de um fluxo principal.

## O que fica fora do README

- A lista completa de regras de negócio, rotas, opções e erros: vai para a documentação técnica ([technical.md](technical.md)).
- O passo a passo de quem usa o produto: vai para a documentação de quem usa ([user.md](user.md)).
- O histórico de versões: vai para as notas de versão, quando o projeto as tem.

## Conferir

- [ ] As cinco perguntas do GitHub têm resposta, e nenhuma aparece no texto, nos títulos ou nas imagens.
- [ ] O README tem o GIF ou a captura do fluxo principal, o diagrama geral e um diagrama por fluxo, e o vídeo quando há demonstração completa.
- [ ] O banner, os diagramas e as capturas seguem a identidade do projeto.
- [ ] A seção Documentação leva a cada documento que existe, e nenhum link está quebrado.
- [ ] A conferência de [writing.md](writing.md#conferir-a-explicação) passou.
