---
name: project-showcase
description: Cria o README, a documentação técnica (regras de negócio, arquitetura e decisões) e, quando faz sentido, a documentação de quem usa o produto, com imagens, diagramas, capturas, GIFs, vídeos, PDF e slides, tudo na identidade visual do próprio projeto, para ensinar quem chega e apresentar o projeto a nível técnico. Use sempre que pedirem README, documentação técnica, manual ou ajuda de quem usa, apresentação ou portfólio de um projeto, banner, GIF ou vídeo de demonstração, PDF ou slides da documentação, imagem de compartilhamento, ou para deixar um repositório mais visual e autoexplicativo. Use também para atualizar esse material quando o projeto mudar, inclusive quando um hook recusar um git push ou gh pr create por documentação atrasada (modo sync). Triggers - README, docs, showcase, demo GIF, demo video, project presentation.
argument-hint: "[all | sync | readme | docs | user | images | demo | pdf | slides | social] [pasta do projeto]"
---

# Project showcase

A skill faz três documentos, todos na identidade visual do próprio projeto: o **README**, que explica o projeto; a **documentação técnica**, com as regras de negócio, a arquitetura e as decisões importantes; e, quando faz sentido, a **documentação de quem usa**, que ensina a usar o produto. O README **explica**. Ele é a peça central, e as outras frentes partem dele. Quem nunca viu o projeto, e não conhece as tecnologias, deve terminar a leitura sabendo dizer:

- o que o projeto faz e que problema resolve;
- **cada termo técnico** importante: o que é, o que faz aqui e por que foi usado;
- **cada fluxo** principal: o que acontece, em que ordem e por quê.

Essas respostas vêm **embutidas na explicação**: as perguntas guiam quem escreve e nunca aparecem no README.

Tudo isso em duas linguagens, a **verbal** (texto) e a **não verbal** (diagrama, captura, GIF, vídeo). Cada uma se sustenta sozinha, as duas mostram o mesmo, com a cara do projeto, e o que afirmam está no código.

Os scripts ficam em `scripts/`, nesta pasta, e precisam de Node 22+, Chrome e `ffmpeg` (só para GIF e vídeo). Se faltar algum, diga qual e peça o aval antes de instalar.

## Escopo

Sem argumento, faça `readme` com as imagens e a demonstração que ele pedir, e ofereça o resto no fim. `all` faz os três documentos (o de quem usa só quando [user.md](references/user.md#quando-existe) diz que faz sentido). Com argumento, faça só aquela frente. Os passos 1 e 2 valem para todas, menos `sync`, que segue a própria página.

| Frente | Entrega | Leia antes |
|---|---|---|
| `readme` | `README.md` | [readme.md](references/readme.md), [writing.md](references/writing.md) e [style.md](references/style.md) |
| `docs` | A documentação técnica: o PDF `docs/technical/documentacao-tecnica.pdf`, gerado da fonte em `docs/assets/src/documentacao/tecnica/` | [technical.md](references/technical.md), [writing.md](references/writing.md) e [style.md](references/style.md) |
| `user` | A documentação de quem usa: o PDF `docs/user/documentacao-de-quem-usa.pdf`, gerado da fonte em `docs/assets/src/documentacao/de-quem-usa/` | [user.md](references/user.md) e [style.md](references/style.md) |
| `images`, `social` | banner, diagramas, capturas, imagem de compartilhamento | [images.md](references/images.md) |
| `demo` | GIF, MP4 e quadro parado | [motion.md](references/motion.md) |
| `pdf`, `slides` | O PDF único de cada documentação e os slides | [documents.md](references/documents.md) |
| `sync` | Só as seções que ficaram atrás do código | [sync.md](references/sync.md) |

## Passos

1. **Conhecer o projeto.** Leia as regras dele (`CLAUDE.md`, `CONTRIBUTING`), o código, a configuração, os testes, as decisões e a documentação atual. Rode o projeto. Anote o problema que resolve, para quem, as peças, os fluxos, os comandos que você executou, as decisões e os limites. Faça também o **inventário de termos** (tecnologias, padrões e conceitos que a pessoa precisa para entender o projeto), com o uso no código e o motivo comprovado de cada um, como em [writing.md](references/writing.md#termos-técnicos). O que não achar em arquivo nem vir rodando é pergunta para a pessoa, nunca texto. *Pronto quando cada afirmação planejada tem um arquivo ou uma execução por trás.*

2. **Fixar a identidade.** Siga [identity.md](references/identity.md): tire cores, fontes, logo, tom e motivo do próprio projeto, escreva `docs/assets/src/identity.json` e rode `identity.mjs`. *Pronto quando o script aceita e toda escolha diz de onde veio.*

3. **Planejar as seções.** Liste as seções, os termos que cada uma apresenta e os fluxos. Todo fluxo principal leva o par: diagrama numerado e texto com os mesmos números. Para o resto, escolha o formato que responde melhor à pergunta da seção:

   | O que mostrar | Formato |
   |---|---|
   | Peças, relações, caminho de um dado | Diagrama |
   | Um estado de tela ou resultado | Captura |
   | Uma interação em que o movimento é a informação, até 15 s | GIF |
   | Uma demonstração com várias etapas | Vídeo, com o quadro parado apontando para ele |
   | Comando e saída curta | Bloco de código |
   | Motivo, condição, limite, comparação | Texto ou tabela |

   Uma mídia que não responde a pergunta nenhuma sai do plano. Se já existe README ou documentação, mostre o plano e o que vai mudar antes de reescrever, e preserve o que continua verdadeiro.

4. **Produzir.** Primeiro as imagens e gravações, depois o texto em volta delas, por fim o PDF e os slides, que reaproveitam os dois. Todo texto, inclusive legenda e rótulo, segue [style.md](references/style.md).

5. **Olhar.** Abra cada PNG, quadros do começo, do meio e do fim de cada GIF e vídeo, e as páginas do PDF. Procure texto cortado, sobreposição, seta solta, fonte trocada, dado pessoal e imagem que serviria para qualquer projeto. Achou, corrija a fonte e gere de novo.

6. **Ler como quem chega.** Releia cada documento do início, como o leitor dele (quem chega ao repositório, quem mantém, quem usa o produto), sem usar nada do que você sabe do código. Faça a conferência da referência de cada um e, no README e na documentação técnica, a de [writing.md](references/writing.md#conferir-a-explicação). Pergunta do roteiro à mostra, termo sem explicação, motivo sem prova ou fluxo em uma linguagem só: volte ao passo 4.

7. **Conferir.** Execute os comandos do README na ordem em que aparecem, em uma cópia limpa quando der, e rode `node scripts/check.mjs README.md $(find docs -name '*.md')` e `node scripts/prose.mjs README.md $(find docs -name '*.md')` (com o caminho desta pasta). *Pronto quando os comandos funcionam, os dois scripts passam e cada aviso foi relido.*

8. **Ligar ao código.** Crie ou atualize `docs/showcase.json`, como em [sync.md](references/sync.md#criar-no-fim-da-primeira-documentação). Com ele, os hooks avisam quando o código muda e a documentação não. *Pronto quando `drift.mjs status` responde `ok`.*

9. **Entregar.** Diga o que foi criado, o que ficou de fora e por quê, e o que depende da pessoa. Commit, push, publicação e envio de vídeo só com pedido dela.

## Regras

- **Nada inventado.** Sem motivo técnico suposto, métrica, usuário, depoimento, selo ou funcionalidade que o projeto não tenha. Recurso planejado aparece como planejado.
- **Gravação de verdade.** A demonstração mostra o projeto rodando. Não monte tela falsa nem edite a saída de um comando.
- **Nada sensível.** Use dados fictícios e uma conta de teste. Nenhuma chave, e-mail, nome de terceiros ou caminho da máquina em imagem, vídeo ou texto.
- **Fonte junto do resultado.** HTML, roteiros e `identity.json` ficam em `docs/assets/src/`; o resultado, em `docs/assets/`. Se o projeto já tem outro lugar, use o dele. Assim, quando o projeto muda, muda-se a fonte e gera-se de novo.
- **Linguagem neutra e direta.** Fatos do projeto, sem propaganda nem frase de efeito. Vale também para as mensagens à pessoa durante o trabalho.
- **Idioma do projeto.** Escreva na língua da documentação existente; sem ela, na língua da pessoa.
