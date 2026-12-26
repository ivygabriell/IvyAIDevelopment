# Linguagem

Neutra, direta e consistente. O texto informa o que o projeto faz e deixa o julgamento para quem lê. Vale para README, documentação, legendas, diagramas, slides e textos alternativos, em qualquer idioma.

## Como escrever

**Fato no lugar do adjetivo.** "Responde em 40 ms" informa. "É rápido" pede confiança. Sem número medido, descreva o comportamento.

**Sujeito e verbo concretos.** "O servidor recusa a segunda reserva", em vez de "é realizada a validação da reserva".

**Cada frase acrescenta algo.** Se ela repete a anterior com outras palavras, fica a melhor das duas. O texto termina na última informação, sem recapitular.

**Um nome para cada coisa.** Se é "reserva" no código e no diagrama, não vira "agendamento" no parágrafo seguinte para variar.

**O mesmo registro do começo ao fim.** Presente do indicativo e terceira pessoa para o que o projeto faz. "Você" só em instrução de uso. Sem exclamação, piada ou conversa com quem lê.

**O ritmo segue o conteúdo.** Uma decisão difícil ocupa um parágrafo, uma consequência cabe em cinco palavras. Seções não precisam ter o mesmo tamanho nem a mesma estrutura.

**Exemplo com nome, valor e lugar.** "Uma busca por Praia do Forte devolve 04:12, 10:31 e 16:40" pode ser conferida no código. "O usuário realiza uma busca" não mostra nada.

## O que cortar

| Vício | O que fazer |
|---|---|
| Travessão para encaixar comentário | Vírgula, parêntese ou outra frase |
| Parágrafo que anuncia e abre lista, repetidas vezes | Texto corrido. Lista serve para itens paralelos que alguém vai consultar ou seguir em ordem |
| "Não se trata de X, mas de Y", "mais do que X, é Y", "não apenas X, mas também Y" | Afirmar Y |
| Três itens por ritmo | Quantos itens existirem, mesmo que seja um |
| "Além disso", "nesse sentido", "em outras palavras", "em resumo" | Cortar. Se a ligação importa, dizer qual é: causa, condição, ordem |
| "É importante entender que", "no mundo atual" | Começar pelo fato |
| Conclusão que recapitula | Cortar a seção |
| "Depende do contexto", "cada caso é único" | Dizer de que depende e o que muda, ou cortar |
| Ideia reapresentada | Uma vez, no lugar onde faz falta |
| Todo parágrafo com a mesma forma, como abertura em negrito e duas frases | Deixar o conteúdo definir a forma |
| Exemplo sem dado verificável | Trocar por um caso que existe no projeto |
| Frase que serviria para outro projeto | Reescrever com o que só este tem, ou cortar |

**Antes:** "O Maré não é apenas um site, mas uma solução robusta que traz agilidade, clareza e confiança. Além disso, utiliza cache para garantir a melhor performance."

**Depois:** "O Maré mostra as próximas marés de uma praia. A tábua muda uma vez por dia, então a primeira busca guarda o resultado e as seguintes não consultam o serviço externo."

## Conferir

```bash
node scripts/prose.mjs README.md $(find docs -name '*.md')
```

`erro` precisa ser corrigido. `aviso` pede releitura: um trio pode ter mesmo três itens. O script não percebe repetição de ideia, exemplo vago nem frase genérica. Para esses, leia cada parágrafo e verifique o que se perde sem ele. Se nada se perde, corte. Ao corrigir um vício, reescreva a frase inteira, porque trocar só o travessão por vírgula mantém o problema.

Nome de produto, citação e texto da própria interface ficam como são.
