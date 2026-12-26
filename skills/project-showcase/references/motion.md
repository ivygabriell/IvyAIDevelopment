# GIF e vídeo

Suba o projeto localmente, com dados fictícios, e descreva a cena em um roteiro ao lado do `identity.json`. A gravação inclui cursor, marca de clique e legenda nas cores do projeto.

```json
{
  "url": "http://localhost:3000",
  "size": "1280x720",
  "waitFor": "#praia",
  "steps": [
    { "caption": "Digite a praia", "wait": 700 },
    { "type": { "into": "#praia", "text": "Praia do Forte" } },
    { "caption": "Peça as marés" },
    { "click": "#ver" },
    { "waitFor": ".mare" },
    { "caption": "Três horários, um por linha", "wait": 700 },
    { "poster": true },
    { "wait": 1500 }
  ]
}
```

```bash
node scripts/record.mjs docs/assets/src/busca.json docs/assets/busca            # busca.mp4, busca.gif, busca-poster.png
node scripts/record.mjs docs/assets/src/tour.json docs/assets/tour --only mp4   # vídeo longo
```

- **Passos:** `caption` (vazio apaga), `wait` (ms), `waitFor`, `hover`, `click`, `type`, `press` (Enter, Escape, Tab, setas), `scroll` (px), `goto`, `poster`. Um `url` relativo parte da pasta do roteiro.
- **Opções do roteiro:** `theme` (`light` ou `dark`) e `gif` (`{ "width": 960, "fps": 12, "colors": 128 }`).
- **Espere pelo resultado** com `waitFor`, não com `wait`. `wait` é tempo de leitura.

## A cena

- **GIF:** uma ação e seu resultado, 4 a 15 s. Termine com 1,5 s parado no resultado. Mire em menos de 5 MB.
- **Vídeo:** a demonstração completa, 30 a 90 s: o ponto de partida, o caminho e o resultado. Não tem som, então as legendas contam tudo.
- **Legenda:** até 7 palavras, uma ideia, na tela tempo suficiente para ler duas vezes. Ela não pode cobrir o que está sendo mostrado.
- **`poster`:** marque o quadro que explica a cena sozinho. Ele substitui o movimento no PDF, nos slides e para quem não vê animação.
- O README precisa fazer sentido sem o GIF. Nada que pisque.

## Terminal

Para CLI, biblioteca ou script. Os comandos são executados de verdade, na sua máquina, então só use os seguros de repetir:

```json
{ "title": "Maré no terminal", "cwd": "../../..", "commands": [{ "run": "node mare.mjs 'Praia do Forte'" }] }
```

```bash
node scripts/terminal.mjs docs/assets/src/cli.json docs/assets/src/terminal.html
```

Depois grave `terminal.html` com um roteiro que faz `{ "waitFor": "#done" }`, `{ "poster": true }`, `{ "wait": 1200 }`. Pasta pessoal, usuário e nome da máquina saem mascarados; confira mesmo assim. Comando que deve falhar leva `"expect": 1`. `fontSize` e `pause` ajustam a leitura.

## O que o gravador não alcança

Aplicativo nativo, celular, jogo fora do navegador ou site com login externo: peça à pessoa a gravação da tela e converta com `ffmpeg`, criando também o `-poster.png`. Endereço que não é local exige `--allow-remote` e o aval dela.

## Conferir

```bash
ffmpeg -v error -y -i docs/assets/busca.gif -vf "fps=1,scale=480:-1,tile=3x4" -frames:v 1 <pasta temporária>/quadros.png
```
