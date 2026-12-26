# O que vale nos três documentos

O README ([readme.md](readme.md)), a documentação técnica ([technical.md](technical.md)) e a de quem usa ([user.md](user.md)) seguem estas regras de texto. A documentação de quem usa troca o termo técnico pela linguagem simples, e o resto vale igual.

No README e na documentação técnica, o mesmo texto serve a dois leitores. Quem **aprende** precisa da necessidade antes do nome, de um exemplo concreto e do termo explicado. Quem **avalia** procura os termos certos, os motivos e os limites. Não simplifique tirando o termo técnico: cite-o e explique-o.

O [README desta skill](../README.md) segue estas regras e serve de modelo de forma: copie a estrutura da explicação, nunca o visual nem as frases.

## Termos técnicos

**As perguntas abaixo são o seu roteiro, e nunca aparecem no texto.** Nada de "O que é?", "Por que foi usado?" ou "O que acontece se falhar?" como título, coluna, rótulo em negrito ou pergunta ao leitor. Quem lê recebe uma explicação corrida e, ao terminar, percebe que já sabe as respostas.

No inventário, que é anotação sua e não vai para o projeto, responda para cada termo:

| Pergunta | O que escrever | Prova |
|---|---|---|
| **O que é?** | Uma frase que alguém de fora entende | Documentação oficial da tecnologia |
| **O que faz aqui?** | O papel neste projeto, no exemplo do README | Arquivo e trecho que o usa |
| **Por que foi usado?** | A necessidade que ele atende e o que seria pior sem ele | Decisão registrada, comentário, commit, teste ou a própria pessoa |
| **Qual o preço?** | O limite ou custo aceito, quando houver | O mesmo registro, ou o que você observou rodando |

**O motivo precisa ser validado.** Vale o que está registrado ou o que você comprovou no projeto. Vantagem genérica ("é rápido", "é escalável", "é popular") não é motivo. Se não houver prova, pergunte à pessoa, juntando todas as dúvidas em uma mensagem só. Enquanto não houver resposta, escreva o papel e deixe o motivo de fora, avisando na entrega. Se a investigação mostrar que o termo não cumpre papel nenhum, avise a pessoa em vez de justificar.

No README:

- **Explique na hora em que ele aparece**, dentro da explicação: primeiro a necessidade, depois o nome. "Duas pessoas podem reservar a mesma vaga no mesmo instante. Para a segunda ser recusada, a reserva roda em uma **transação**: ou tudo é gravado, ou nada é."
- **Costure as respostas.** Definição, papel, motivo e limite cabem em duas ou três frases ligadas por causa e consequência.

  | Com as perguntas à mostra | Costurado |
  |---|---|
  | **O que é:** banco em memória. **O que faz aqui:** guarda as marés. **Por que:** evita consultas. | A tábua de marés só muda uma vez por dia. Por isso, depois da primeira busca, o resultado fica no **Redis**, um banco que guarda dados na memória, e as buscas seguintes nem chegam ao serviço externo. |

- **Reúna depois**, na seção de tecnologias e conceitos, só o que as peças e os fluxos não cobriram: um parágrafo curto por termo, começando pelo nome em negrito e com ligação para o arquivo. Se a explicação já cobriu todos, a seção não existe.
- Só entram os termos que ajudam a entender este projeto. Ferramenta de formatação e dependência secundária ficam fora.
- Comparação com o dia a dia só quando ela não ensina algo errado, e sempre seguida do termo real.

## Fluxos

Um fluxo é o caminho de uma ação até o resultado. Para cada um dos 1 a 3 principais:

1. **A situação**, em uma frase: quem faz o quê, no exemplo do README.
2. **O diagrama**, com os passos numerados (veja [images.md](images.md)). Se o movimento na tela importa, também o GIF.
3. **Os mesmos números em texto.** Cada passo diz o que acontece, o termo técnico envolvido, o motivo do passo e o arquivo.
4. **A falha mais provável** e o que o projeto faz, contada como continuação do fluxo ("Se a praia não existe, …"), sem rótulo.

Os números, os nomes e a ordem são iguais no diagrama, no texto e no código. Fluxos secundários vão para o capítulo de arquitetura da documentação técnica.

## Conferir a explicação

- [ ] Todo termo técnico é explicado no primeiro uso, ou antes.
- [ ] Nenhuma pergunta do roteiro aparece no texto, nem como título, coluna ou rótulo.
- [ ] Todo termo tem arquivo e motivo com prova, e o papel é deste projeto: trocando o nome do projeto, a frase deixaria de servir.
- [ ] Todo fluxo principal existe nas duas linguagens, com os mesmos números e nomes.
- [ ] **Só as imagens:** olhando apenas as mídias em ordem, dá para dizer o que o projeto faz e o caminho principal.
- [ ] **Só o texto:** sem as mídias, nada se perde.
- [ ] Faça você as perguntas "o que é?", "por que isso e não outra coisa?" e "e se falhar?" para cada peça do diagrama geral: o texto já respondeu todas.

## Texto

A linguagem segue [style.md](style.md). Nos três documentos:

- **Um exemplo só** do começo ao fim, o mesmo nas imagens, na demonstração e nos comandos.
- O título diz o conteúdo: "Uma busca devolve o dia inteiro" em vez de "Funcionalidades".
- Antes da imagem, uma frase diz o que observar. Depois dela, o texto segue adiante, sem descrever o que já foi visto.
- Quem não vê as imagens recebe a mesma informação, no texto ou no texto alternativo.

## Mídia no Markdown

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.png">
  <img src="docs/assets/banner-light.png" alt="Maré: a próxima maré da sua praia, com a curva do dia">
</picture>
```

- **GIF** no repositório anima direto no README: `![o que acontece na cena](docs/assets/busca.gif)`.
- **Vídeo** do repositório não vira player no README do GitHub. Use o quadro parado como ligação: `[![Assista: da busca ao alerta, 40 s](docs/assets/tour-poster.png)](docs/assets/tour.mp4)`. Para ter o player, a pessoa arrasta o MP4 para um comentário ou para o editor do GitHub e cola no README o endereço gerado. O limite é 10 MB no plano gratuito e 100 MB no pago. O arquivo sobe na hora, e em repositório público fica aberto a todos: é ação dela.
