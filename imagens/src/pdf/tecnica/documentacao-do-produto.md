# A documentação do produto

A skill `project-showcase` é a única skill de execução própria do método. Ela faz três documentos de um projeto, todos na identidade visual dele. O **README** explica o projeto. A **documentação técnica** traz as regras de negócio, a arquitetura e as decisões. Quando faz sentido, a **documentação de quem usa** ensina a usar o produto. A skill mora no plugin, em [`skills/project-showcase/`](../../../../skills/project-showcase), com o próprio conteúdo, os scripts, os testes e os hooks que mantêm a documentação em dia com o código ([decisões 035](../../../../decisoes/035-project-showcase-no-metodo.md), [050](../../../../decisoes/050-showcase-tres-documentos.md), [051](../../../../decisoes/051-documentacao-em-pdf-e-titulos-sem-pergunta.md), [052](../../../../decisoes/052-readme-sem-historia-e-pdf-unico.md) e [053](../../../../decisoes/053-documentacao-so-em-pdf-e-completa.md)).

## O lugar da skill no fluxo

A documentação entra no plano como uma issue na trilha Básico, depois da primeira entrega que ela explica e antes da primeira publicação ([núcleo 01, "Documentação do produto"](../../../../nucleo/01-fluxo-de-ponta-a-ponta.md#documentação-do-produto)). A Lead diz no plano quais documentos o projeto terá: o README e a documentação técnica sempre, a de quem usa só quando o produto tem alguém usando uma interface ([harness da Lead](../../../../modelos/agentes/lead.md)). Aprovar o plano autoriza a issue. O PR traz os documentos, os diagramas, as demonstrações e o mapa `docs/showcase.json`, que liga cada seção ao código que ela explica. Com interface, a identidade e as capturas vêm de `processo/telas/`.

Depois da primeira versão, os hooks do plugin leem o mapa. No início da sessão, informam as seções atrasadas. No `git push` e no `gh pr create`, recusam o comando até a seção ser conferida. Quem mudou o código atualiza a seção no mesmo PR, com a skill no modo `sync`. A [Builder](../../../../modelos/agentes/builder.md) trata essas seções, as imagens delas e o `docs/showcase.json` como arquivos permitidos da tarefa, e nunca usa `SHOWCASE_SKIP=1` por conta própria: pergunta à Lead. A Lead só põe `SHOWCASE_SKIP=1` num comando a pedido da pessoa e, no fechamento de cada marco, confere se a documentação ainda descreve o produto.

O hook sabe que o código mudou, e não se o texto está certo. A revisão do PR confere o texto, e publicar com a documentação atrasada é decisão da pessoa.

## O `SKILL.md`

### O cabeçalho

O [`SKILL.md`](../../../../skills/project-showcase/SKILL.md) abre com três campos. O `name` é `project-showcase`. A `description` lista os pedidos que a acionam: README, documentação técnica, manual de quem usa, portfólio, banner, demonstração em GIF ou vídeo, PDF, slides e imagem de compartilhamento. Ela vale também para atualizar esse material, inclusive quando um hook recusa um `git push` ou um `gh pr create` por documentação atrasada. O `argument-hint` é `[all | sync | readme | docs | user | images | demo | pdf | slides | social] [pasta do projeto]`. A skill não tem `disable-model-invocation`, então qualquer sessão pode carregá-la sozinha.

### O que o leitor deve saber ao terminar

Para a skill, o README é a peça central, e as outras frentes partem dele. Quem nunca viu o projeto e não conhece as tecnologias termina a leitura sabendo dizer o que o projeto faz e que problema resolve. Sabe também explicar cada termo técnico importante (o que é, o que faz ali e por que foi usado) e cada fluxo principal (o que acontece, em que ordem e por quê).

As respostas vêm embutidas na explicação: as perguntas guiam quem escreve e nunca aparecem no README. Tudo sai em duas linguagens, a verbal (texto) e a não verbal (diagrama, captura, GIF, vídeo). Cada uma se sustenta sozinha, as duas mostram o mesmo, com a cara do projeto, e o que afirmam está no código.

Os scripts precisam de Node 22 ou mais novo, de Chrome e, só para GIF e vídeo, de `ffmpeg`. Se faltar algum, a sessão diz qual e pede o aval da pessoa antes de instalar.

### As frentes

Sem argumento, a skill faz o `readme` com as imagens e a demonstração que ele pedir e oferece o resto no fim. `all` faz os três documentos, o de quem usa só quando [`user.md`](../../../../skills/project-showcase/references/user.md) diz que faz sentido. Com argumento, faz só aquela frente. Os passos 1 e 2 valem para todas, menos `sync`, que segue a própria referência.

| Frente | Entrega | Referências que a sessão lê antes |
|---|---|---|
| `readme` | `README.md` | `readme.md`, `writing.md` e `style.md` |
| `docs` | O PDF `docs/technical/documentacao-tecnica.pdf`, gerado da fonte em `docs/assets/src/documentacao/tecnica/` | `technical.md`, `writing.md` e `style.md` |
| `user` | O PDF `docs/user/documentacao-de-quem-usa.pdf`, gerado da fonte em `docs/assets/src/documentacao/de-quem-usa/` | `user.md` e `style.md` |
| `images`, `social` | Banner, diagramas, capturas, imagem de compartilhamento | `images.md` |
| `demo` | GIF, MP4 e quadro parado | `motion.md` |
| `pdf`, `slides` | O PDF único de cada documentação e os slides | `documents.md` |
| `sync` | Só as seções que ficaram atrás do código | `sync.md` |

### Os nove passos

1. **Conhecer o projeto.** A sessão lê as regras dele (`CLAUDE.md`, `CONTRIBUTING`), o código, a configuração, os testes, as decisões e a documentação atual, e roda o projeto. Anota o problema que ele resolve, para quem, as peças, os fluxos, os comandos executados, as decisões e os limites. Faz o inventário de termos: cada tecnologia, padrão e conceito, com o uso no código e o motivo comprovado. O que não está em arquivo nem foi visto rodando vira pergunta para a pessoa, nunca texto. *Pronto quando cada afirmação planejada tem um arquivo ou uma execução por trás.*
2. **Fixar a identidade.** Segue `identity.md`: tira cores, fontes, logo, tom e motivo do próprio projeto, escreve `docs/assets/src/identity.json` e roda `identity.mjs`. *Pronto quando o script aceita e toda escolha diz de onde veio.*
3. **Planejar as seções.** Lista as seções, os termos que cada uma apresenta e os fluxos. Todo fluxo principal leva o par diagrama numerado e texto com os mesmos números. Para o resto, escolhe o formato pela tabela abaixo. Uma mídia que não responde a nenhuma pergunta sai do plano. Com README ou documentação já existentes, mostra o plano e o que vai mudar antes de reescrever, e preserva o que continua verdadeiro.
4. **Produzir.** Primeiro as imagens e gravações, depois o texto em volta delas, por fim o PDF e os slides, que reaproveitam os dois. Todo texto, legenda e rótulo segue `style.md`.
5. **Olhar.** Abre cada PNG, quadros do começo, do meio e do fim de cada GIF e vídeo, e as páginas do PDF. Procura texto cortado, sobreposição, seta solta, fonte trocada, dado pessoal e imagem que serviria para qualquer projeto. Achou, corrige a fonte e gera de novo.
6. **Ler como quem chega.** Relê cada documento como o leitor dele (quem chega ao repositório, quem mantém, quem usa o produto), sem usar o que sabe do código. Faz a conferência da referência de cada um e, no README e na documentação técnica, a de `writing.md`. Pergunta do roteiro à mostra, termo sem explicação, motivo sem prova ou fluxo numa linguagem só mandam de volta ao passo 4.
7. **Conferir.** Executa os comandos do README na ordem, numa cópia limpa quando der, e roda `node scripts/check.mjs README.md $(find docs -name '*.md')` e `node scripts/prose.mjs README.md $(find docs -name '*.md')`, com o caminho da pasta da skill. *Pronto quando os comandos funcionam, os dois scripts passam e cada aviso foi relido.*
8. **Ligar ao código.** Cria ou atualiza `docs/showcase.json` como em `sync.md`. *Pronto quando `drift.mjs status` responde `ok`.*
9. **Entregar.** Diz o que foi criado, o que ficou de fora e por quê, e o que depende da pessoa. Commit, push, publicação e envio de vídeo só com pedido dela.

| O que mostrar | Formato |
|---|---|
| Peças, relações, caminho de um dado | Diagrama |
| Um estado de tela ou resultado | Captura |
| Uma interação em que o movimento é a informação, até 15 s | GIF |
| Uma demonstração com várias etapas | Vídeo, com o quadro parado apontando para ele |
| Comando e saída curta | Bloco de código |
| Motivo, condição, limite, comparação | Texto ou tabela |

### As regras

| Regra | O que exige |
|---|---|
| Nada inventado | Nenhum motivo técnico suposto, métrica, usuário, depoimento, selo ou funcionalidade que o projeto não tem; recurso planejado aparece como planejado |
| Gravação de verdade | A demonstração mostra o projeto rodando, sem tela montada nem saída de comando editada |
| Nada sensível | Dados fictícios e conta de teste; nenhuma chave, e-mail, nome de terceiro ou caminho da máquina em imagem, vídeo ou texto |
| Fonte junto do resultado | HTML, roteiros e `identity.json` em `docs/assets/src/`, o resultado em `docs/assets/`, ou no lugar que o projeto já usa; quando o projeto muda, muda-se a fonte e gera-se de novo |
| Linguagem neutra e direta | Fatos do projeto, sem propaganda nem frase de efeito, também nas mensagens à pessoa |
| Idioma do projeto | A língua da documentação existente; sem ela, a da pessoa |

## As referências

A pasta [`references/`](../../../../skills/project-showcase/references) tem dez arquivos. Três dizem o que vai em cada documento, dois valem para todos os textos, três cuidam das mídias e dos documentos impressos, um fixa a identidade e um cuida da atualização.

### `identity.md`, a identidade do projeto

O [`identity.md`](../../../../skills/project-showcase/references/identity.md) parte de uma regra: o material deve parecer feito por quem fez o projeto, e a skill não tem paleta nem estilo próprios. A sessão procura a identidade nesta ordem:

1. Guia de marca, design tokens, registro de telas ou arquivo de design citado no projeto.
2. Código da interface: variáveis CSS, tema do Tailwind, arquivo de tema, `manifest.json`, `theme-color`.
3. Logo, favicon, ícone do app e as fontes que o projeto carrega.
4. A interface rodando, capturada e comparada com o código.
5. README, textos da interface e mensagens de erro, para o tom.

Projeto sem identidade visual (biblioteca, CLI, API) recebe uma proposta tirada do mundo em que ele vive, marcada como `proposta`, e a pessoa vê o banner antes do resto. O **motivo** é a ideia visual que só aquele projeto teria, como a curva da maré num app de marés. Ele aparece no banner, na capa e nos slides. Se trocar o nome no banner e ele servir para outro projeto, o motivo está fraco.

O arquivo `docs/assets/src/identity.json` tem estes campos:

| Campo | Conteúdo |
|---|---|
| `name`, `tagline`, `lang`, `tone`, `motif` | Nome, frase, idioma, tom e motivo, todos obrigatórios |
| `logo` | Caminho do logo, opcional |
| `colors` | O tema claro, sempre, porque vai também para o PDF: `bg`, `surface`, `ink`, `muted`, `line`, `accent`, `onAccent`; cores extras viram variáveis (`"alta"` vira `--alta`) |
| `dark` | O tema escuro, opcional, com as mesmas chaves |
| `fonts` | `heading`, `body` e `mono`, obrigatórias; `files` com `{ family, weight, path }`; `import` com endereços que o projeto já usa |
| `radius` | O raio dos cantos |
| `sources` | De onde vieram `colors`, `fonts` e `motif`: um arquivo do projeto ou `proposta` |

Projeto só escuro põe as cores em `dark`, usa `--theme dark` nas mídias e deriva um claro para impressão. Toda página de mídia usa `<link rel="stylesheet" href="identity.css">` e só as variáveis `--bg`, `--surface`, `--ink`, `--muted`, `--line`, `--accent`, `--on-accent`, `--font-heading`, `--font-body`, `--font-mono` e `--radius`. Se a cor da marca não passa no contraste, ela fica em áreas grandes, e o texto usa um tom mais escuro dela.

### `readme.md`, o README

O [`readme.md`](../../../../skills/project-showcase/references/readme.md) define o README como a porta do projeto, que mostra como ele foi feito e como usar. Ele se constrói sobre as cinco perguntas do [About READMEs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes), do GitHub: o que o projeto faz, por que é útil, como começar, onde pedir ajuda e quem mantém e contribui. As perguntas nunca aparecem: nada de pergunta como título, rótulo em negrito, coluna de tabela, texto de imagem ou pergunta ao leitor. O título diz o assunto ou a resposta ("Os papéis", e não a pergunta sobre quem faz o quê). O `prose.mjs` recusa título do README que começa por palavra de pergunta ou termina em `?`.

O README não tem história nem passado ([decisão 052](../../../../decisoes/052-readme-sem-historia-e-pdf-unico.md)). Sai a cena que encena o problema, com o personagem e a seção "O problema". Sai como o projeto era antes, o que foi tentado e por que mudou. Saem as decisões com as alternativas e os links para elas. Cada peça aparece no exemplo concreto, contado como fato do sistema ("o PR #12 cria o login"). O porquê de uma escolha cabe numa frase no presente, junto da peça. A história das decisões vai para a documentação técnica, e a das versões para as notas de versão.

Nas mídias, o README mantém o banner com o nome e a frase, o diagrama geral e um diagrama numerado por fluxo principal. Mantém a captura de cada estado de tela que a explicação cita, o GIF da ação principal logo no começo e o vídeo da demonstração completa, com o quadro parado. Toda mídia responde a uma pergunta da seção onde está.

A ordem parte do [Standard Readme](https://github.com/RichardLitt/standard-readme) e do [Make a README](https://www.makeareadme.com/), com título afirmativo em cada seção:

1. Banner, nome e uma frase que diz o que o projeto faz e para quem, sem termo técnico.
2. A demonstração: o GIF ou a captura do fluxo principal.
3. As peças: o diagrama geral e uma frase por peça.
4. Os fluxos, um por um, no formato de `writing.md`.
5. Tecnologias e conceitos que as peças e os fluxos não cobriram.
6. O começo: requisitos com versão, comandos testados e o que deve aparecer na tela.
7. O uso: as ações do dia a dia, com comando e resultado.
8. A documentação: uma linha para cada PDF, com o link direto para ele.
9. As pastas comentadas.
10. Testes, limites, ajuda, contribuição e licença, conforme existirem.

README longo ganha um índice depois do GIF e uma ligação direta para o começo. A lista completa de regras, rotas, opções e erros vai para a documentação técnica. O passo a passo de quem usa vai para a documentação de quem usa, e a história e as versões ficam fora.

| Conferência do README | O que se confere |
|---|---|
| Perguntas | As cinco têm resposta, e nenhuma aparece no texto, nos títulos ou nas imagens |
| História | Nenhuma cena, nenhum "antes", nenhuma decisão com alternativa, nenhum link para decisão |
| Mídias | O GIF ou a captura do fluxo principal, o diagrama geral, um diagrama por fluxo e o vídeo quando há demonstração completa |
| Identidade | O banner, os diagramas e as capturas seguem a do projeto |
| Documentação | A seção leva a cada documento que existe, sem link quebrado |
| Explicação | A conferência de `writing.md` passou |

### `technical.md`, a documentação técnica

O [`technical.md`](../../../../skills/project-showcase/references/technical.md) escreve para quem vai manter, revisar ou integrar o projeto. A estrutura parte do [arc42](https://arc42.org/overview), enxugado, e os diagramas seguem os níveis do [C4 model](https://c4model.com/): contexto, contêineres e, quando ajuda, componentes. Quase tudo já existe em outro arquivo do projeto, e a documentação organiza sem copiar:

| Seção | Fonte no projeto |
|---|---|
| Regras de negócio | `processo/requisitos.md` (os R-xx), a spec e os testes que provam cada regra |
| Visão e qualidade | Os requisitos não funcionais e o `CONSTRAINTS.md` |
| Arquitetura | `SPEC.md`, o ADR da forma de distribuir e da stack, e o código |
| Decisões importantes | `processo/decisoes/` |
| Referência | `processo/contrato-api.md`, a configuração e os comandos |
| Operação | O CI, a linha Publicação do `CLAUDE.md` e a issue de publicação do plano |

A entrega é o PDF único `docs/technical/documentacao-tecnica.pdf`, e a pasta `docs/technical/` guarda só ele. As páginas em Markdown são a fonte do PDF e ficam em `docs/assets/src/documentacao/tecnica/`, junto da apresentação. A documentação técnica cobre todos os pontos do sistema, sem omitir nenhum: cada peça, papel, fluxo, regra, configuração, comando e decisão tem a sua seção, com os passos, entradas, saídas, exceções e mensagens da fonte. Quando o sistema tem mais assuntos que os arquivos de base, cada assunto ganha o seu arquivo, e toda afirmação cita o arquivo de origem ([decisão 053](../../../../decisoes/053-documentacao-so-em-pdf-e-completa.md)).

| Arquivo de base | O que responde | Mídia |
|---|---|---|
| `overview.md` | Para que o sistema existe, quem o usa, os requisitos de qualidade em números e as restrições | Diagrama de contexto (C4 nível 1) |
| `business-rules.md` | As regras de negócio, uma a uma | Tabela de exemplos por regra |
| `architecture.md` | As peças, por que estão separadas assim e cada fluxo | Diagrama de contêineres (C4 nível 2) e um por fluxo |
| `decisions.md` | As decisões importantes, cada uma com o link para o ADR | Nenhuma |
| `reference.md` | Rotas, comandos, opções, configuração e erros | Tabelas |
| `operations.md` | Como publicar, observar e recuperar | Diagrama do caminho até produção |
| `glossary.md` | Os termos do domínio e os técnicos, numa frase cada | Nenhuma |

Cada regra de negócio usa os termos do domínio, os mesmos do código e das telas, a [Ubiquitous Language](https://martinfowler.com/bliki/UbiquitousLanguage.html) de Eric Evans. Cada regra leva um exemplo com valores, como na [Specification by Example](https://martinfowler.com/bliki/SpecificationByExample.html), cita o R-xx e o teste que a prova. Regra sem teste fica marcada como não verificada, e a pessoa fica sabendo na entrega. O exemplo da referência é a regra de cancelamento R-04: para o horário das 15:00, quem cancela às 12:30 não paga nada, e quem cancela às 13:10 paga 50% do serviço.

A arquitetura tem quatro partes. A visão geral mostra a Clean Architecture do projeto e onde cada pasta entra nela. As peças vêm no diagrama de contêineres, com uma frase por peça. Os fluxos incluem os secundários. Os conceitos transversais (autenticação, tratamento de erro, registro de eventos, testes) entram quando o projeto tem solução própria para eles. As decisões seguem o ADR de Michael Nygard ([Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)), e `decisions.md` lista as que mais explicam o projeto, uma linha cada, sem repetir o ADR. Na conferência, toda regra tem exemplo, R-xx e teste, e os termos são os mesmos no código, nas telas e no glossário. Os diagramas batem com o código, cada linha de `decisions.md` aponta um ADR, e os comandos e rotas de `reference.md` foram executados.

### `user.md`, a documentação de quem usa

O [`user.md`](../../../../skills/project-showcase/references/user.md) ensina a usar o produto a quem não conhece a técnica e quer terminar uma tarefa. Pela décima heurística da Nielsen Norman Group ([10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)), o melhor produto dispensa explicação, e a ajuda vem quando ele não consegue. Por isso ela só existe com duas condições. O produto tem alguém usando uma interface, que não é quem o desenvolveu. E há tarefas com mais de um passo, regras que a tela não mostra ou um primeiro uso que precisa de orientação. Biblioteca, API sem interface e ferramenta interna ficam só com o README e a documentação técnica. A Lead decide no plano, e a pessoa aprova com o plano.

A entrega é o PDF único `docs/user/documentacao-de-quem-usa.pdf`, e a pasta `docs/user/` guarda só ele. A fonte fica em `docs/assets/src/documentacao/de-quem-usa/` e cobre todos os pontos em que a pessoa age: cada etapa, tela, comando, decisão e mensagem de erro, com o que fazer. A divisão segue o [Diátaxis](https://diataxis.fr/):

| Arquivo | Para quê | Base |
|---|---|---|
| `getting-started.md` | O primeiro uso, do zero a um resultado | [Tutoriais](https://diataxis.fr/tutorials/), a ajuda proativa |
| `how-to/<tarefa>.md` | Uma tarefa por página, como "Como agendar" | [Guias de tarefa](https://diataxis.fr/how-to-guides/), a ajuda reativa |
| `troubleshooting.md` | Problemas comuns e perguntas frequentes, com a solução | Ajuda reativa |
| `glossary.md` | Os termos da tela, numa frase cada | Nenhuma |

A separação entre ajuda proativa e reativa vem da Nielsen Norman Group ([Help and Documentation](https://www.nngroup.com/articles/help-and-documentation/)). A escrita segue sete regras:

| Regra | Exemplo ou base |
|---|---|
| Pela tarefa, não pela tela | "Como remarcar um horário", e não o nome da tela |
| Passos concretos e numerados | Um por ação, com o nome exato do botão ou do campo |
| O resultado de cada etapa | O que aparece na tela, com a captura da tela registrada quando ajuda |
| A regra que a tela não mostra | "Até 2 horas antes, o cancelamento não tem custo", na hora em que importa |
| Linguagem simples | Frases curtas, voz ativa e "você", como em [plainlanguage.gov](https://www.plainlanguage.gov/guidelines/); os guias do [Google](https://developers.google.com/style) e da [Microsoft](https://learn.microsoft.com/en-us/style-guide/welcome/) servem de consulta |
| Dados fictícios | Capturas de uma conta de teste |
| Ajuda dentro do produto | A sessão aponta à pessoa onde uma dica na tela resolveria melhor, sem mudar o produto por conta própria |

Na conferência, alguém que nunca usou o produto termina `getting-started.md` com um resultado, e cada tarefa principal tem a sua página. Os nomes e as capturas batem com as telas registradas, nenhum termo técnico fica fora do glossário, e o visual segue a identidade.

### `writing.md`, o que vale nos três documentos

O [`writing.md`](../../../../skills/project-showcase/references/writing.md) reúne as regras comuns. A documentação de quem usa troca o termo técnico pela linguagem simples, e o resto vale igual. No README e na documentação técnica, o mesmo texto serve a dois leitores. Quem aprende precisa da necessidade antes do nome, de um exemplo e do termo explicado. Quem avalia procura os termos certos, os motivos e os limites. O termo técnico fica, explicado. O [README da skill](../../../../skills/project-showcase/README.md) serve de modelo de forma.

O inventário de termos é anotação da sessão e não vai para o projeto. Nele, cada termo recebe quatro respostas: o que é (provado pela documentação oficial), o que faz ali (pelo arquivo), por que foi usado (por decisão, comentário, commit, teste ou a pessoa) e qual o preço. O motivo precisa de prova: vantagem genérica não conta. Sem prova, a sessão junta as dúvidas numa mensagem só à pessoa e, até a resposta, escreve o papel sem o motivo e avisa na entrega. Se o termo não cumpre papel nenhum, avisa em vez de justificar.

No README, o termo é explicado na hora em que aparece, com a necessidade antes do nome, e definição, papel, motivo e limite se costuram em duas ou três frases. A seção de tecnologias e conceitos reúne só o que as peças e os fluxos não cobriram, um parágrafo por termo, e não existe se a explicação já cobriu todos. Ferramenta de formatação e dependência secundária ficam fora. Comparação com o dia a dia só quando não ensina algo errado, e sempre seguida do termo real.

Cada um dos 1 a 3 fluxos principais tem quatro partes, em ordem. Primeiro, a situação numa frase. Depois, o diagrama com os passos numerados, e o GIF se o movimento importa. Em seguida, os mesmos números em texto, cada passo com o que acontece, o termo, o motivo e o arquivo. Por fim, a falha mais provável, contada como continuação do fluxo. Números, nomes e ordem são iguais no diagrama, no texto e no código. Os fluxos secundários vão para o capítulo de arquitetura.

A conferência da explicação tem sete itens:

1. Todo termo técnico é explicado no primeiro uso, ou antes.
2. Nenhuma pergunta do roteiro aparece, nem como título, coluna ou rótulo.
3. Todo termo tem arquivo e motivo com prova, e o papel é do projeto: com outro nome de projeto, a frase deixaria de servir.
4. Todo fluxo principal existe nas duas linguagens, com os mesmos números e nomes.
5. Olhando só as mídias em ordem, dá para dizer o que o projeto faz e o caminho principal.
6. Sem as mídias, nada se perde.
7. Para cada peça do diagrama geral, o texto já respondeu o que ela é, por que ela e não outra, e o que acontece se falhar.

As regras de texto pedem um exemplo só, do começo ao fim, e um título que diz o conteúdo. Antes de cada imagem, uma frase diz o que observar, e quem não vê as imagens recebe a mesma informação. Na mídia em Markdown, o banner usa `<picture>`, com a versão escura em `prefers-color-scheme: dark`, e o GIF anima direto no README. O vídeo do repositório entra como quadro parado com link para o MP4. Para ter o player no GitHub, a pessoa arrasta o MP4 para o editor e cola o endereço gerado, com limite de 10 MB no plano gratuito e 100 MB no pago. Essa ação é dela, porque o arquivo sobe na hora.

### `style.md`, a linguagem

O [`style.md`](../../../../skills/project-showcase/references/style.md) quer o texto neutro, direto e consistente, em qualquer idioma, inclusive em legendas, diagramas, slides e textos alternativos. São sete princípios:

1. Fato no lugar do adjetivo.
2. Sujeito e verbo concretos.
3. Cada frase acrescenta algo.
4. Um nome para cada coisa.
5. O mesmo registro do começo ao fim: presente, terceira pessoa e "você" só em instrução.
6. O ritmo segue o conteúdo.
7. Exemplo com nome, valor e lugar.

A tabela "O que cortar" tem doze vícios, cada um com o conserto:

| Vício | Conserto |
|---|---|
| Travessão para encaixar comentário | Vírgula, parêntese ou outra frase |
| Parágrafo que anuncia e abre lista, repetidas vezes | Texto corrido |
| O contraste pronto entre o que algo não é e o que é | Afirmar o que é |
| Três itens por ritmo | Quantos itens existirem |
| Conectivos de enchimento | Cortar, ou dizer a ligação (causa, condição, ordem) |
| Abertura que anuncia importância | Começar pelo fato |
| Conclusão que recapitula | Cortar a seção |
| Ressalva vazia | Dizer de que depende, ou cortar |
| Ideia reapresentada | Uma vez, onde faz falta |
| Todo parágrafo com a mesma forma | Deixar o conteúdo definir a forma |
| Exemplo sem dado verificável | Um caso que existe no projeto |
| Frase que serviria para outro projeto | Reescrever com o que só ele tem, ou cortar | O `prose.mjs` confere parte disso, e a releitura confere o resto: repetição de ideia, exemplo vago e frase genérica. Nome de produto, citação e texto da própria interface ficam como são.

### `images.md`, as imagens

O [`images.md`](../../../../skills/project-showcase/references/images.md) faz toda imagem nascer de um HTML em `docs/assets/src/`, ligado ao `identity.css`, e virar PNG em 2x com `shot.mjs`. As medidas e regras:

| Imagem | Regras |
|---|---|
| Banner | 1280×400; nome, frase e o motivo ocupando a cena, desenhado em SVG para o projeto; sem lista de tecnologias nem captura reduzida |
| Diagrama | Responde uma pergunta. Mapa geral de 4 a 7 peças; um fluxo por imagem, setas numeradas; mapa completo só no capítulo de arquitetura. A forma segue o assunto (linha do tempo, camadas, ciclo, estados, antes e depois). Os números são os do texto. Cada peça mostra o nome técnico e o papel em palavras comuns. Nomes iguais aos do código, rótulo na seta. `accent` marca o que olhar, e a cor nunca é a única pista. Grade, seta que encosta só nas pontas, texto de 20 px ou mais numa página de 1280 |
| Captura | Projeto rodando, dados fictícios, sem janela do navegador, enquadrada com `--selector`; marca na tela só se o texto citar o ponto |
| Compartilhamento (`social`) | `docs/assets/social.png`, 1280×640, com o que importa a 80 px das bordas; quem envia ao GitHub é a pessoa, em Settings → Social preview |
| Texto alternativo | Diz o que a imagem informa, nunca "captura de tela" |

Se a skill `arch-maps` estiver instalada, as regras dela para mapas grandes servem, com as cores e fontes do `identity.css`.

### `motion.md`, GIF e vídeo

O [`motion.md`](../../../../skills/project-showcase/references/motion.md) grava o projeto rodando localmente, com dados fictícios, a partir de um roteiro JSON ao lado do `identity.json`. O roteiro tem `url`, `size`, `waitFor` e `steps`. Os passos aceitos são `caption` (vazio apaga), `wait` (ms), `waitFor`, `hover`, `click`, `type`, `press` (Enter, Escape, Tab e as setas), `scroll` (px), `goto` e `poster`. As opções do roteiro são `theme` (`light` ou `dark`) e `gif` (`width`, `fps`, `colors`). Espera-se o resultado com `waitFor`; `wait` é tempo de leitura.

| Peça | Regra |
|---|---|
| GIF | Uma ação e o resultado, de 4 a 15 s, com 1,5 s parado no fim e menos de 5 MB |
| Vídeo | A demonstração completa, de 30 a 90 s, sem som, com as legendas contando tudo |
| Legenda | Até 7 palavras, uma ideia, tempo de ler duas vezes, sem cobrir o que se mostra |
| `poster` | O quadro que explica a cena sozinho; substitui o movimento no PDF, nos slides e para quem não vê animação |

Para CLI, biblioteca ou script, `terminal.mjs` roda os comandos de verdade e gera uma página de terminal, que depois se grava com um roteiro que espera `#done`. Comando que deve falhar leva `"expect": 1`, e `fontSize` e `pause` ajustam a leitura. Pasta pessoal, usuário e nome da máquina saem mascarados. Aplicativo nativo, celular, jogo fora do navegador ou site com login externo ficam fora do gravador: a pessoa grava a tela, e a sessão converte com `ffmpeg` e cria o `-poster.png`. Endereço que não é local exige `--allow-remote` e o aval dela. A conferência monta, com `ffmpeg`, uma folha de quadros do GIF.

### `documents.md`, o PDF e os slides

O [`documents.md`](../../../../skills/project-showcase/references/documents.md) faz de cada documentação um PDF único, escrito como documento sobre o produto. As pastas `docs/technical/` e `docs/user/` guardam só o PDF, e as páginas em Markdown, a fonte, ficam em `docs/assets/src/documentacao/`, cada pasta com a sua `apresentacao.md`. O documento tem, nesta ordem:

1. A capa, com o nome do produto, o título do documento, a frase do produto e a arte do motivo, sem texto.
2. O sumário, com um item por capítulo.
3. A apresentação do produto, o primeiro capítulo: o que o produto é, para quem, o que faz e o que o documento cobre, em dois ou três parágrafos.
4. Um capítulo por página da fonte, cada um numa página nova, na ordem de leitura.

Um script do projeto monta o Markdown de entrega a partir das páginas, sem colar à mão. O título de cada página vira capítulo, e os títulos internos descem um nível. As ligações mudam conforme o destino. Para outra página do mesmo documento, viram ligação interna para o capítulo. Para a outra documentação, viram o PDF dela. Para outro arquivo, viram o endereço completo no repositório. A imagem vira o caminho do arquivo. Depois, o script roda o `pdf.mjs`. As transições se releem: "nesta página" vira "neste capítulo".

As opções do `pdf.mjs` para a documentação:

| Opção | Uso |
|---|---|
| `--identity` | O `identity.json`, obrigatório para Markdown |
| `--art` | O motivo sem texto, gerado com `shot.mjs` no tema claro |
| `--base` | O endereço da pasta do Markdown no repositório, para as ligações que sobrarem abrirem fora dele; sem ela, a ligação para arquivo vira texto |
| `--title` e `--subtitle` | Os textos da capa |
| `--no-cover` | Tira capa e sumário; não se usa nos dois PDFs da documentação |
 Documento de uma página, pôster ou layout próprio sai de um HTML com `identity.css` e `@page`.

Os slides são um HTML com uma `<section>` por slide, em 13,333 × 7,5 polegadas, gerado com `--slides`. A sequência tem de 8 a 12 slides: capa, problema, demonstração, como funciona, uma decisão difícil e o seu preço, qualidade, limites, próximos passos. O título é a conclusão do slide, com uma ideia e uma imagem por slide e texto de 24 px ou mais. A demonstração entra como quadro parado com o endereço do vídeo. Para editar no PowerPoint, a skill `pptx`, se disponível. Página do projeto, portfólio, notas de versão e post partem da mesma identidade e das mesmas mídias, escritos de novo para aquele leitor; publicar é decisão da pessoa.

Na conferência, as páginas viram imagem, de 6 em 6, com `pdf-preview.swift` no macOS ou com `pdftoppm`. Procura-se página quase vazia, título no pé da página, tabela cortada, imagem ilegível e ligação interna que não leva ao capítulo. O número de páginas que o script informa deve bater com o esperado e, nos slides, com o número de `<section>`.

### `sync.md`, a documentação que acompanha o projeto

O [`sync.md`](../../../../skills/project-showcase/references/sync.md) descreve o mapa, os hooks e o modo `sync`, detalhados nas seções [O mapa `docs/showcase.json`](#o-mapa-docsshowcasejson) e [Os hooks](#os-hooks) deste capítulo. Para criar o mapa no fim da primeira documentação, a sessão o monta a partir do inventário do passo 1, roda `drift.mjs seen --all` e `drift.mjs status` e faz o commit do mapa com a documentação. Num projeto que já tinha documentação, confere cada seção com o código antes de marcar, porque `seen --all` declara que tudo foi conferido.

O modo `sync` tem cinco passos:

1. Rodar `drift.mjs status` e ver a mudança com `git log -p` dos arquivos apontados, desde o último commit que alterou a seção.
2. Decidir cada item pelo que mudou para quem lê. Comportamento, fluxo, comando ou termo mudou: reescrever o trecho, descrevendo o projeto como ele é agora. A tela ou a ordem dos passos mudou: atualizar a origem em `media` e gerar de novo (GIF e vídeo só se a cena ficou diferente). Arquivo novo sem seção: explicar, incluir no `covers` de uma seção ou pôr em `ignore`. O visual mudou: atualizar o `identity.json`, rodar `identity.mjs` e gerar todas as imagens. Código removido: tirar o que o texto dizia dele, inclusive dos diagramas. Nada mudou para quem lê: marcar com `--same` e o motivo concreto.
3. Motivo técnico novo precisa de prova ou de resposta da pessoa.
4. Reler o documento inteiro: o trecho novo usa os mesmos nomes, exemplo e tom, e nenhuma outra seção o contradiz. Reestruturar é outra tarefa, proposta à pessoa fora do push.
5. Marcar cada seção conferida, rodar `check.mjs` e `prose.mjs` e fazer o commit na mesma branch do código.

PDF e slides não entram no hook: geram-se de novo quando a pessoa pede ou numa versão nova.

## Os scripts

Os scripts ficam em [`scripts/`](../../../../skills/project-showcase/scripts), em JavaScript para Node 22 ou mais novo, sem dependência instalada. Os que abrem o navegador usam o módulo comum `chrome.mjs`.

| Script | Uso | O que faz |
|---|---|---|
| `chrome.mjs` | Importado pelos outros | Abre o Chrome headless e conversa com ele pelo protocolo CDP |
| `identity.mjs` | `node identity.mjs docs/assets/src/identity.json` | Valida a identidade e gera `identity.css` ao lado |
| `shot.mjs` | `node shot.mjs <url\|arquivo.html> <saida.png> [opções]` | Página ou HTML para PNG em 2x |
| `record.mjs` | `node record.mjs <roteiro.json> <saida-sem-extensao> [--only gif\|mp4] [--allow-remote]` | Roteiro para MP4, GIF e quadro parado |
| `terminal.mjs` | `node terminal.mjs <sessao.json> <saida.html>` | Roda comandos de verdade e gera a página de terminal que os reproduz |
| `pdf.mjs` | `node pdf.mjs <doc.md\|doc.html> <saida.pdf> --identity <identity.json> [opções]` | Markdown ou HTML para PDF na identidade do projeto |
| `pdf-preview.swift` | `swift pdf-preview.swift <arquivo.pdf> <saida.png> [primeira] [quantas]` | Páginas do PDF lado a lado num PNG, no macOS |
| `check.mjs` | `node check.mjs README.md docs/*.md` | Confere mídias e links locais |
| `prose.mjs` | `node prose.mjs README.md docs/*.md` | Acusa vícios de texto |
| `drift.mjs` | `node drift.mjs status \| seen \| hook` | Liga as seções ao código e acusa a que ficou para trás |

### `chrome.mjs`

O módulo procura o Chrome na variável `CHROME` e nos caminhos comuns do macOS e do Linux (Google Chrome, Chromium). Sem nenhum, para com "Chrome não encontrado". Abre o navegador em modo headless, com a densidade de pontos real (`--force-device-scale-factor`), uma pasta de perfil temporária, sem extensões e sem barras de rolagem. A densidade é real, e não emulada, porque a emulada desloca os cliques depois de uma captura ou navegação. Das funções do módulo, `goto` espera a página, as fontes e as imagens carregarem e recusa imagem que não carregou. `waitFor` espera um seletor por até 15 s, e `theme` emula `prefers-color-scheme`. Fecha o Chrome mesmo quando a tarefa é interrompida. O `isLocal` considera local só `file:`, `data:` e `localhost`, `127.0.0.1` e `[::1]`.

### `identity.mjs`

O script recusa a identidade, com a lista dos motivos, em sete casos:

1. Falta `name`, `tagline`, `lang`, `tone` ou `motif`.
2. Falta uma das três fontes.
3. `sources` não diz de onde vieram `colors`, `fonts` e `motif`.
4. O logo ou um arquivo de fonte não existe.
5. Uma cor não está em `#RRGGBB`.
6. `colors` tem fundo escuro, e esse é o tema claro, usado no PDF.
7. O contraste fica abaixo do mínimo, em cada tema.



| Texto | Fundo | Mínimo |
|---|---|---|
| `ink` | `bg` e `surface` | 4,5 |
| `muted` | `bg` e `surface` | 4,5 |
| `onAccent` | `accent` | 4,5 |
| `accent` | `bg` | 3 |

Aceita, gera `identity.css` com o aviso "Gerado por identity.mjs a partir de identity.json. Não edite aqui.", os `@import`, os `@font-face`, as variáveis em `:root` e, havendo `dark`, as mesmas variáveis dentro de `@media screen and (prefers-color-scheme: dark)`.

### `shot.mjs`

Captura uma página (`http://localhost:3000/painel`) ou um HTML local. As opções são `--size` (padrão `1280x640`), `--theme light|dark|both` (`both` gera `-light.png` e `-dark.png`), `--selector` (recorta o elemento), `--wait` (espera um seletor), `--full` (a página inteira) e `--scale` (padrão 2). Num HTML maior que o tamanho pedido, avisa que o conteúdo foi cortado.

### `record.mjs`

O gravador põe na página um cursor desenhado, uma legenda e um anel no clique, nas cores do `identity.json` ao lado do roteiro. Sem ele, avisa e usa preto e branco. Recusa endereço que não é local sem `--allow-remote`. Captura quadros JPEG em laço, perto de 30 por segundo, cada um com a hora real, para que o tempo do vídeo seja o da tela. Captura, mouse e troca de página se revezam, porque trocar de página no meio de uma captura deixa o Chrome sem responder. Um passo com chave desconhecida para com a lista das aceitas. No fim, o `ffmpeg` gera o MP4 (H.264, `crf 20`, sem áudio) e o GIF (padrão de 960 px, 12 quadros por segundo e 128 cores, com paleta própria). O `-poster.png` sai do quadro marcado, ou do último. O script informa a duração, os quadros por segundo e o tamanho de cada arquivo. Marca o GIF acima de 5 MB como pesado e avisa quando o GIF passa de 15 s.

### `terminal.mjs`

Roda cada comando da sessão com `bash`, na pasta `cwd` do JSON, com até 120 s por comando. Se o código de saída difere de `expect` (padrão 0), para e mostra a saída. Limpa os códigos de cor e troca a pasta, a pasta pessoal, o nome da máquina e o usuário por `~/<pasta>`, `~`, `host` e `user`. Gera um HTML com `identity.css` que digita cada comando, mostra a saída linha a linha e termina com um prompt de id `done`, para o roteiro de gravação esperar.

### `pdf.mjs`

Para Markdown, exige `--identity` e o `identity.css` já gerado, e converte com o `marked` na versão fixada `18.4.2`, baixado pelo `npx` no primeiro uso. Antes de imprimir:

- troca cada GIF ou vídeo pelo `-poster.png` de mesmo nome e para, dizendo qual falta, se algum não existe;
- abre todo `<details>`, porque no papel não dá para clicar, e reduz `<picture>` à imagem;
- tira o que vem antes do primeiro título (banner, selos), que dá lugar à capa;
- dá a cada título a âncora do GitHub e monta o sumário com os títulos de nível 2, quando há mais de dois;
- troca a ligação para arquivo do repositório pelo endereço completo, com `--base`, ou pelo texto, sem ela.

O resultado entra no modelo [`assets/document.html`](../../../../skills/project-showcase/assets/document.html), em página A4 com margens de 20, 18 e 18 mm. A capa (logo, nome, título, frase e arte) e o sumário ocupam uma página cada. Os títulos não ficam sozinhos no pé da página, e as tabelas repetem o cabeçalho. O Chrome imprime com o rodapé (o nome do produto e "página / total"), PDF marcado e marcadores navegáveis. Com `--slides`, o tamanho vem do `@page` da página, sem rodapé. O script informa o tamanho em MB e o número de páginas.

### `check.mjs`

O script ignora código e comentários. Falha, com a lista dos problemas, em cinco casos:

- o arquivo contém o caminho da pasta pessoal de quem roda;
- uma imagem tem texto alternativo com menos de 8 caracteres ou igual ao nome do arquivo;
- um link ou uma mídia local não existe;
- uma mídia passa de 10 MB;
- um GIF não tem o `-poster.png`.

Mídia entre 5 e 10 MB gera só aviso.

### `prose.mjs`

Ignora o cabeçalho, os blocos de código, o código em linha, os comentários, os endereços e o HTML. Conta como erro, com saída 1:

| Erro | Exemplos que acusa |
|---|---|
| Travessão | `—`, ` – `, ` -- ` |
| Contraste pronto | A frase que nega uma coisa para afirmar outra, em português e em inglês |
| Abertura genérica | `é importante entender`, `vale ressaltar`, `no mundo atual` |
| Conectivo de enchimento | `em outras palavras`, `em resumo`, `nesse sentido` |
| Ressalva vazia | `depende do contexto`, `de certa forma` |
| Adjetivo de propaganda | `robusto`, `simplesmente`, `de ponta` |
| Fecho que só repete | Título "Conclusão", "Considerações finais", "Resumo" |
| Título em forma de pergunta | Todo título que termina em `?`; no README de um projeto (fora de `docs/`), também o que começa por palavra de pergunta |

Os avisos pedem releitura: conectivo repetido acima de um por 500 palavras; trios acima de um por 250 palavras; dois-pontos seguido de lista mais de duas vezes; dois-pontos ou negrito na abertura de mais de 30% dos parágrafos; três parágrafos seguidos com a mesma abertura; ritmo uniforme das frases; frase com mais de 35 palavras.

### `drift.mjs`

| Comando | O que faz |
|---|---|
| `status` | Lista o que falta, na pasta atual; `ok: N seção(ões) em dia` e saída 0, ou a lista e saída 1 |
| `seen <doc#secao> [...]` | Marca as seções como atualizadas |
| `seen <doc#secao> --same "motivo"` | Marca a seção cujo código mudou e cujo texto continua certo |
| `seen --all` | Marca só as seções nunca marcadas |
| `hook` | Lê o evento do Claude Code na entrada padrão |

Para cada seção, o script compara o estado guardado no mapa com o projeto. Ele acusa cinco situações:

| Situação | Mensagem |
|---|---|
| A seção não existe mais no documento | "a seção não existe mais; corrija o mapa ou escreva a seção" |
| Nenhum arquivo do `covers` existe | "o código que ela explica saiu do projeto" |
| A seção nunca foi marcada | "nunca conferida" |
| Arquivos cobertos mudaram, entraram ou saíram | "mudou" e a lista, com as imagens ligadas em `media` |
| Arquivo em `watch`, fora de `ignore`, que nenhum `covers` explica | "sem seção que explique" |
 Cada arquivo é identificado pelo hash do Git, e cada texto de seção pelo SHA-1 do conteúdo. A seção vai do título até o próximo título do mesmo nível ou de nível acima, com a mesma âncora que o GitHub gera. Os padrões aceitam `**`, `*`, `?` e chaves (`src/{busca,cache}.js`).

O `seen` recusa a seção que não está no mapa ou não existe no documento, e a seção cujo `covers` não encontra arquivo. Recusa também a seção cujo texto não mudou desde a última marcação, a menos que venha `--same` com o motivo. Ao marcar, grava em cada seção os campos `seen` (o hash de cada arquivo coberto), `text` (o hash do texto) e `note` (o motivo do `--same`), e lembra de incluir o mapa no commit.

No `hook`, o evento `SessionStart` lê o projeto. Com pendências, devolve um contexto adicional com "A documentação deste projeto ficou atrás do código" e a lista. O texto pede para não interromper o pedido da pessoa e atualizar com o modo `sync` antes do próximo push. No `PreToolUse`, o script procura um `git push` ou `gh pr create` de verdade no comando, fora de aspas e de heredoc. Ele segue `cd` e `git -C` até a pasta certa, e não reage a `--dry-run`, `-n`, `--delete`, `-d` nem a um comando precedido de `SHOWCASE_SKIP=1`. Se o próprio comando faz um commit antes do push, lê a pasta; se não, lê o último commit. Com pendência, nega o comando (`permissionDecision: deny`) e explica: a lista, o modo `sync`, o comando `seen` e quando usar `SHOWCASE_SKIP=1`. Se a documentação já foi atualizada na pasta e só falta o commit, a recusa diz isso. Um mapa com defeito vira uma mensagem de sistema e não impede o push.

## Os hooks

O arquivo [`hooks.json`](../../../../skills/project-showcase/hooks.json) é declarado no `plugin.json` e vale em todo projeto enquanto o plugin está ligado, sem nada copiado para o projeto nem para `~/.claude/settings.json`. O comando `/hooks` do Claude Code mostra os dois.

| Evento | Filtro | Comando | Limite |
|---|---|---|---|
| `SessionStart` | Nenhum | `node "${CLAUDE_PLUGIN_ROOT}/skills/project-showcase/scripts/drift.mjs" hook; exit 0` | 20 s |
| `PreToolUse` | `Bash` | Lê a entrada e, se ela contém `push` ou `pr create`, passa para `drift.mjs hook`; termina com `exit 0` | 20 s, com a mensagem "Conferindo a documentação" |

Com o `exit 0`, o hook nunca falha por erro próprio: a recusa vem só pela resposta JSON do `drift.mjs`. O hook só age num projeto que tem `docs/showcase.json`. Ele vê só os comandos dados pelo Claude Code: um push feito em outro terminal passa, e a pendência aparece na sessão seguinte. Duas branches que mexem na mesma seção podem dar conflito no mapa; resolve-se o texto, roda-se `seen` de novo e segue-se.

## O mapa `docs/showcase.json`

Cada seção da documentação fica ligada, no mapa, ao código que ela explica. Ele vai no commit, junto da documentação, e o script acrescenta os campos que ninguém edita à mão.

| Campo | Conteúdo |
|---|---|
| `watch` | O código que merece explicação; arquivo novo aqui, fora de todo `covers`, é acusado |
| `ignore` | Testes, arquivos gerados e o que não muda nada para quem lê |
| `sections[].doc` | Arquivo e âncora, iguais aos do GitHub (`README.md#da-busca-ao-resultado`); sem âncora, vale o arquivo inteiro |
| `sections[].covers` | Só os arquivos que provam o que a seção afirma; um `src/**` em toda seção faz qualquer mudança parar tudo |
| `sections[].media` | As origens das imagens que dependem desse código |
| `seen`, `text`, `note` | Escritos pelo `drift.mjs seen` |

Todo mapa inclui um item com `"doc": "docs/assets/src/identity.json"`, cujo `covers` são os arquivos de onde vieram as cores, as fontes e o logo. Se o visual do projeto muda, o hook acusa. Identidade só `proposta` dispensa o item.

Neste repositório, o [mapa](../../../../docs/showcase.json) vigia `modelos/**`, `nucleo/**`, `scripts/**`, `skills/**` e `.claude-plugin/**`. Ignora o verificador, o `plugin.json`, o modelo de harness e o conteúdo interno da `project-showcase`. Liga as seções do README, as tabelas de `docs/reference.md`, a identidade das figuras e as páginas das duas documentações aos arquivos que elas explicam. O verificador confere que toda seção do mapa aponta para um arquivo que existe e já foi conferida.

## Os testes

Os testes ficam em [`tests/drift.test.mjs`](../../../../skills/project-showcase/tests/drift.test.mjs) e rodam com `node --test`. Cada teste monta um repositório temporário com `src/busca.js`, `src/cache.js`, um teste ignorado, um README com duas seções e o mapa já marcado. São treze casos:

1. Em dia: o `status` passa, o push segue e a sessão começa sem aviso.
2. O código mudou: o push e o `gh pr create` são recusados, a razão cita só a seção certa e o arquivo, e a sessão começa com o aviso.
3. O texto atualizado e marcado libera depois do commit; antes dele, a recusa pede o commit, e um comando que faz o commit e o push passa.
4. Marcar sem mudar o texto exige `--same` com motivo.
5. Mudar outra seção não vale como atualização.
6. Arquivo novo sem seção é acusado, e o teste ignorado não.
7. Código apagado e seção apagada são acusados.
8. Mudança sem commit não segura o push, mas um comando que faz o commit e o push sim.
9. Só o comando de verdade conta: texto entre aspas, `echo`, `git status`, `--dry-run`, `--delete`, `git stash push`, heredoc e `SHOWCASE_SKIP=1` passam; `npm test && git push`, `git -c a=b push`, `git push --force-with-lease`, `gh pr create` com variável, subshell e pipe são recusados.
10. O hook segue a pasta do comando (`cd` e `git -C`).
11. Projeto sem mapa não é afetado, e mapa quebrado avisa sem travar.
12. Uma worktree usa a própria branch.
13. Os filtros aceitam chaves, curingas e nome com ponto.

Além de rodar esses testes, o verificador do método executa os comandos do `hooks.json`, como o Claude Code os roda, num projeto temporário. Sem mapa, nada acontece, e com a documentação em dia o push passa. Com código novo e texto velho, o push é recusado, e a sessão começa sabendo o que ficou para trás. Outro comando passa sem conferência.

## O exemplo e o README da skill

Esse [README](../../../../skills/project-showcase/README.md) segue as regras da própria skill e serve de modelo de forma, com as imagens em `docs/assets/` e as origens em `docs/assets/src/`. A pasta [`examples/mare/`](../../../../skills/project-showcase/examples/mare) traz o Maré, um site de exemplo que mostra os horários de maré de uma praia. Ela tem a página `web/index.html` e a CLI `mare.mjs`, que imprime 04:12, 10:31 e 16:40 para a Praia do Forte. Tem também a identidade e o roteiro `consulta.json`, que digita "Praia do Forte", clica em "Ver marés" e marca o quadro parado. O GIF, o MP4 e o `-poster.png` gravados ficam em `examples/mare/docs/assets/`.

## As decisões da skill

| Decisão | O que decidiu |
|---|---|
| [035](../../../../decisoes/035-project-showcase-no-metodo.md) | A skill entra no plugin como `metodo:project-showcase`, com os hooks dela no plugin, agindo só em projeto com `docs/showcase.json`; a Builder atualiza a seção no mesmo PR do código |
| [050](../../../../decisoes/050-showcase-tres-documentos.md) | Três documentos, uma referência por documento, todos na identidade do projeto; a documentação técnica começa pelas regras de negócio; a de quem usa só quando faz sentido; a primeira versão vira uma issue do plano |
| [051](../../../../decisoes/051-documentacao-em-pdf-e-titulos-sem-pergunta.md) | Nenhum título do README em forma de pergunta, também nos textos das imagens, com o `prose.mjs` conferindo; o PDF por página que ela criou foi substituído pela 052 |
| [052](../../../../decisoes/052-readme-sem-historia-e-pdf-unico.md) | O README sem história nem passado, na ordem nova da `readme.md`; cada documentação num PDF único com capa, sumário, apresentação do produto e um capítulo por página |
| [053](../../../../decisoes/053-documentacao-so-em-pdf-e-completa.md) | As pastas da documentação guardam só o PDF, com a fonte em Markdown junto das outras fontes; a documentação técnica cobre cada ponto do sistema, e a de quem usa cada ponto em que a pessoa age |
