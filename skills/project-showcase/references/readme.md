# README

O README é a porta do projeto e mostra **como ele foi feito e como usar**: o técnico inteiro (as peças, os fluxos, as tecnologias e os conceitos) e o caminho do primeiro uso. Quem chega pelo repositório decide por ele se entende, se confia e se consegue rodar. Os termos técnicos e os fluxos seguem [writing.md](writing.md). O visual segue a identidade fixada em [identity.md](identity.md): o banner, os diagramas e as capturas têm as cores, as fontes e o tom do próprio projeto.

## O que o README responde

O GitHub define o README pelas perguntas que ele responde ([About READMEs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)):

- o que o projeto faz;
- por que ele é útil;
- como começar a usar;
- onde pedir ajuda;
- quem mantém e contribui.

O README é construído em cima delas, mas as perguntas guiam só quem escreve e nunca aparecem no README: nada de pergunta como título, rótulo em negrito, coluna de tabela, texto de imagem ou pergunta ao leitor. O título diz o assunto ou a resposta: "Os papéis", não "Quem faz o quê"; "Do pedido ao produto no ar", não "Como funciona". O `prose.mjs` recusa título do README que começa por palavra de pergunta ou termina em `?`. Quem lê recebe uma explicação corrida e, ao terminar, já sabe as respostas, como em [writing.md](writing.md#termos-técnicos). A resposta usa o que o projeto tem: se não há canal de ajuda, é a issue do repositório.

## Sem história e sem passado

O README descreve o projeto como ele é hoje, sem história. Ficam fora:

- a cena que encena o problema ("O dono de uma barbearia pede..."), o personagem e a seção "O problema";
- como o projeto era antes, o que foi tentado e por que mudou ("antes", "a primeira versão", "passou a");
- as decisões com as alternativas e o que se perdeu, e os links para elas.

Cada peça aparece no exemplo concreto, com nomes e valores ("o PR #12 cria o login"), contado como fato do sistema, nunca como enredo. O porquê de uma escolha cabe numa frase no presente, junto da peça: "a reserva roda em uma transação, para que a segunda pessoa seja recusada". A história das decisões vai para a documentação técnica (`decisions.md` e os ADRs), e a das versões, para as notas de versão.

## Imagens, GIFs e vídeos

O README mostra o projeto em duas linguagens, o texto e a mídia, e cada uma se sustenta sozinha. Ele mantém:

- o **banner**, com o nome e a frase do projeto;
- o **diagrama** geral e um diagrama numerado por fluxo principal ([images.md](images.md));
- a **captura** de cada estado de tela que a explicação cita;
- o **GIF** da ação principal, logo no começo, e o **vídeo** da demonstração completa, com o quadro parado apontando para ele ([motion.md](motion.md)).

Toda mídia responde a uma pergunta da seção onde está e segue a identidade do projeto. Uma mídia que não responde a nada sai, e uma seção que pede mídia não fica só no texto.

## Ordem do README

A ordem parte do [Standard Readme](https://github.com/RichardLitt/standard-readme), que põe a descrição antes da instalação e da instalação antes do uso, e do [Make a README](https://www.makeareadme.com/). Use as seções que o projeto sustenta. Os nomes desta lista guiam a ordem; no README, cada título é afirmativo e fala do projeto:

1. **Banner**, nome e uma frase que diz o que faz e para quem, sem termo técnico.
2. **Veja funcionando.** O GIF ou a captura do fluxo principal, logo depois do banner.
3. **As peças.** O diagrama geral e o papel de cada peça, uma frase para cada.
4. **Os fluxos**, um por um, no formato de [writing.md](writing.md#fluxos).
5. **Tecnologias e conceitos.** Os termos que as peças e os fluxos não cobriram, em parágrafos curtos, cada um com o uso no projeto.
6. **Comece aqui.** Requisitos com versão, comandos testados e o que deve aparecer na tela.
7. **Uso.** As ações do dia a dia, com o comando e o resultado de cada uma.
8. **Documentação.** Uma linha para cada documento: a documentação técnica e, quando existir, a de quem usa o produto, com o PDF de cada uma.
9. **Por dentro.** Pastas comentadas.
10. **Testes, limites, ajuda, contribuição e licença**, conforme existirem.

Se o README for longo, ponha um índice depois do GIF e uma ligação direta para "Comece aqui". Corte repetição e detalhe de referência, que vão para a documentação técnica, nunca a explicação de um termo ou de um fluxo principal.

## O que fica fora do README

- A lista completa de regras de negócio, rotas, opções e erros: vai para a documentação técnica ([technical.md](technical.md)).
- O passo a passo de quem usa o produto: vai para a documentação de quem usa ([user.md](user.md)).
- A história do projeto, as decisões com as alternativas e o histórico de versões: vão para a documentação técnica e para as notas de versão, quando o projeto as tem.

## Conferir

- [ ] As cinco perguntas do GitHub têm resposta, e nenhuma aparece no texto, nos títulos ou nas imagens.
- [ ] O README está sem história: nenhuma cena, nenhum "antes", nenhuma decisão com alternativa, nenhum link para decisão.
- [ ] O README tem o GIF ou a captura do fluxo principal, o diagrama geral e um diagrama por fluxo, e o vídeo quando há demonstração completa.
- [ ] O banner, os diagramas e as capturas seguem a identidade do projeto.
- [ ] A seção Documentação leva a cada documento que existe, e nenhum link está quebrado.
- [ ] A conferência de [writing.md](writing.md#conferir-a-explicação) passou.
