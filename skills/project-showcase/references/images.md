# Imagens

Toda imagem nasce de um HTML em `docs/assets/src/`, ligado ao `identity.css`, e vira PNG em 2x:

```bash
node scripts/shot.mjs docs/assets/src/banner.html docs/assets/banner.png --size 1280x400 --theme both
node scripts/shot.mjs http://localhost:3000/painel docs/assets/painel.png --size 1280x800 --wait ".pronto"
node scripts/shot.mjs http://localhost:3000 docs/assets/cartao.png --selector ".cartao"
```

`--theme both` gera `-light.png` e `-dark.png`. `--full` pega a página inteira. Se o script avisar que o conteúdo foi cortado, ajuste a página ou o tamanho.

## Banner (1280×400)

Nome, uma frase e o motivo ocupando a cena. Desenhe o motivo em SVG para este projeto. Não ponha lista de tecnologias nem captura reduzida.

## Diagramas

Um diagrama responde uma pergunta. Comece listando as peças e as ligações encontradas no código, e o arquivo de cada uma.

- **Mapa geral:** 4 a 7 peças, para quem nunca viu. **Fluxo:** um por imagem, setas numeradas na ordem. **Mapa completo:** só no capítulo de arquitetura da documentação técnica.
- Use a forma do assunto: linha do tempo, camadas, ciclo, estados, antes e depois. Caixas com setas são uma opção, não o padrão.
- **Os números do fluxo são os do texto.** Cada passo leva o número, um verbo curto e o nome da peça; o texto ao lado explica o motivo.
- Cada peça mostra o nome técnico e, embaixo, o papel em palavras comuns: "Fila" e "guarda os pedidos até alguém atender".
- Nomes iguais aos do código. Rótulo na seta diz o que passa por ela.
- `accent` marca o que a pessoa deve olhar, o resto fica em `ink`, `muted` e `line`. A mesma cor tem o mesmo sentido em todas as imagens, e nunca é a única pista.
- Alinhe em uma grade. Seta encosta só nas duas pontas e não passa por cima de texto.
- O README mostra a imagem com cerca de 830 px de largura: em uma página de 1280, use texto de 20 px ou mais.

Se a skill `arch-maps` estiver instalada, as regras dela para organizar mapas grandes servem aqui. As cores e fontes continuam sendo as do `identity.css`, não as dos modelos dela.

## Capturas

Projeto rodando, dados fictícios que pareçam reais, sem janela do navegador. Enquadre o que importa com `--selector`. Marque um ponto da tela só se o texto citar esse ponto.

## Imagem de compartilhamento (`social`)

`docs/assets/social.png`, 1280×640: motivo, nome e frase, com tudo que importa a 80 px das bordas e legível em miniatura. No GitHub, quem envia é a pessoa, em Settings → Social preview.

## Texto alternativo

Diga o que a imagem informa: "Busca por Praia do Forte devolve três horários", não "captura de tela".
