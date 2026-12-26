# Revisar a documentação do produto

O método entrega até três documentos do seu produto, todos na identidade visual dele. Quem os faz é a skill `metodo:project-showcase`, numa issue do plano. Você revisa o que ela escreveu, como revisaria um texto de alguém da equipe.

| Documento | Onde fica | Para quem | O que traz |
|---|---|---|---|
| README | `README.md` | Quem chega ao repositório | O que o produto faz, cada termo técnico, cada fluxo principal e como começar |
| Documentação técnica | `docs/technical/` e o PDF `docs/technical/documentacao-tecnica.pdf` | Quem mantém o código | As regras de negócio com exemplos, a arquitetura, a operação e as decisões importantes |
| Documentação de quem usa | `docs/user/` e o PDF `docs/user/documentacao-de-quem-usa.pdf` | Quem usa o produto | Os primeiros passos, uma página por tarefa, os problemas comuns e o glossário |

A documentação de quem usa só existe quando o produto tem alguém usando uma interface, que não é quem o desenvolveu, e tarefas com mais de um passo ou regras que a tela não mostra. Uma biblioteca ou uma ferramenta interna fica só com o README e a técnica.

## Passos

1. **Confira a issue de documentação no plano.** Ela vem na trilha Básico, depois da primeira entrega que explica e antes da primeira publicação. A issue diz quais documentos o projeto terá. Se discordar, diga à Lead antes de `aprovo o plano`.

2. **Leia o README como quem chega.** Ao terminar, você precisa saber dizer o que o produto faz e que problema resolve, o que é cada termo técnico importante e o que acontece em cada fluxo principal. As respostas vêm dentro do texto, e o README não mostra perguntas nem conta história. Cada fluxo principal tem um diagrama numerado e um texto com os mesmos números.

3. **Leia a documentação técnica.** Confira se as regras de negócio batem com o que você aprovou nos requisitos e se os exemplos usam dados fictícios.

4. **Leia a documentação de quem usa**, quando existir. Cada tarefa principal das telas aprovadas tem a sua página, com passos numerados e os nomes exatos dos botões. As capturas vêm das telas registradas em `processo/telas/`, com dados de uma conta de teste.

5. **Abra os PDFs.** Cada documentação sai num PDF único, com capa, sumário, um capítulo de apresentação do produto e um capítulo por página.

6. **Peça as mudanças à Lead.** Diga o que está errado, faltando ou confuso. A sessão corrige no mesmo PR.

7. **Confira de novo a cada marco.** Ao fechar um marco, a Lead confere se a documentação ainda descreve o produto como ele é.

## A documentação em dia

O PR da documentação traz o arquivo `docs/showcase.json`, um mapa que liga cada seção ao código que ela explica. A partir dele, dois hooks do plugin vigiam o projeto. Um hook é um comando que o próprio Claude Code executa num momento fixo.

| Momento | O que o hook faz |
|---|---|
| Quando uma sessão abre | Avisa a sessão das seções que ficaram atrás do código, sem interromper o seu pedido |
| No `git push` e no `gh pr create` | Recusa o envio até a seção ligada ao código alterado ser conferida |

Quem mudou o código atualiza a seção no mesmo PR, com a skill no modo `sync`. O comando `/hooks` do Claude Code mostra os dois hooks.

## Bom saber

- **O hook sabe que o código mudou, não se o texto está certo.** A leitura do texto é da revisão do PR.
- **Publicar com a documentação atrasada é decisão sua.** Se for o caso, diga à Lead. Só a seu pedido a sessão envia com `SHOWCASE_SKIP=1`, que pula a conferência.
- **Os PDFs e os slides não entram no hook.** Eles são gerados de novo quando você pede ou numa versão nova.
- **Um envio feito fora do Claude Code passa** sem conferência, e a pendência aparece na sessão seguinte.
- **Você pode pedir uma frente só.** `/metodo:project-showcase readme`, por exemplo, refaz só o README. As frentes estão em [Comandos e frases](../comandos-e-frases.md#as-frentes-da-documentação).
- **Rodando a skill você mesmo**, fora de uma issue, ela entrega e pergunta antes de fazer commit, enviar, publicar ou subir um vídeo. Ela precisa de Node 22 ou mais novo, do Chrome e, para GIF e vídeo, do `ffmpeg`. Se faltar algum, diz qual e pede o seu aval antes de instalar.
- **Nada inventado.** A skill não escreve motivo, métrica, usuário ou funcionalidade que o produto não tenha. O que ela não acha no código vira pergunta para você.

Quando o hook recusa um envio, a mensagem está em [Problemas comuns](../troubleshooting.md#recusas-do-hook-da-documentação).
