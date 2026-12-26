# Documentação de quem usa

Esta documentação ensina a usar o produto. Quem lê não conhece a técnica e quer terminar uma tarefa: agendar, cancelar, exportar. As capturas vêm das telas registradas em `processo/telas/` e seguem a identidade de [identity.md](identity.md), para a ajuda parecer parte do produto.

## Quando existe

O melhor produto dispensa explicação, e a ajuda vem quando ele não consegue: é a décima heurística de usabilidade da Nielsen Norman Group ([10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)). Por isso esta documentação só existe quando faz sentido:

- o produto tem alguém usando uma interface, que não é quem o desenvolveu;
- há tarefas com mais de um passo, regras que a tela não mostra (prazo, cobrança, limite) ou um primeiro uso que precisa de orientação.

Biblioteca, API sem interface e ferramenta interna de quem a escreveu ficam só com o README e a documentação técnica. A Lead decide no plano se a issue de documentação inclui este documento, e a pessoa aprova junto com o plano.

## Os arquivos

A entrega é o PDF único `docs/user/documentacao-de-quem-usa.pdf`, e a pasta `docs/user/` guarda só ele. O PDF tem capa, sumário, a apresentação do produto e um capítulo por arquivo, como em [documents.md](documents.md#pdf-da-documentação). Os arquivos abaixo são a fonte do PDF e ficam em `docs/assets/src/documentacao/de-quem-usa/`, junto da apresentação.

**A documentação de quem usa cobre todos os pontos em que a pessoa age:** cada etapa do produto, cada tela, cada comando, cada decisão que ela toma e cada mensagem de erro que ela pode ver, cada uma com o que fazer. A divisão segue o [Diátaxis](https://diataxis.fr/), que separa o que o leitor precisa naquele momento:

| Arquivo | Para quê | Base |
|---|---|---|
| `getting-started.md` | O primeiro uso, do zero a um resultado, num caminho guiado | [Tutoriais](https://diataxis.fr/tutorials/) |
| `how-to/<tarefa>.md` | Uma tarefa por página: "Como agendar", "Como cancelar" | [Guias de tarefa](https://diataxis.fr/how-to-guides/) |
| `troubleshooting.md` | Problemas comuns e perguntas frequentes, cada um com a solução | Ajuda reativa |
| `glossary.md` | Os termos que aparecem na tela, numa frase cada | Nenhuma |

A Nielsen Norman Group separa a ajuda proativa, que apresenta a interface a quem chega, da reativa, que resolve um problema ou aprofunda o uso ([Help and Documentation](https://www.nngroup.com/articles/help-and-documentation/)). `getting-started.md` é a proativa; `how-to/` e `troubleshooting.md` são a reativa.

## Como escrever

- **Pela tarefa, não pela tela.** O título é o que a pessoa quer fazer ("Como remarcar um horário"), não o nome da tela.
- **Passos concretos e numerados**, um por ação, com o nome exato do botão ou do campo, como pede o artigo da Nielsen Norman Group. A ajuda é curta e cabe na tarefa.
- **O resultado de cada etapa:** o que aparece na tela, com a captura da tela registrada quando ajuda.
- **A regra que a tela não mostra**, na hora em que importa: "Até 2 horas antes, o cancelamento não tem custo."
- **Linguagem simples**, sem termo técnico, como nas diretrizes de [plainlanguage.gov](https://www.plainlanguage.gov/guidelines/): frases curtas, voz ativa, "você". O [guia de estilo do Google](https://developers.google.com/style) e o [da Microsoft](https://learn.microsoft.com/en-us/style-guide/welcome/) servem de consulta para o tom e a forma das instruções.
- **Dados fictícios** nas capturas, de uma conta de teste.
- **Ajuda dentro do produto**, quando cabe: uma dica na própria tela pode substituir uma página. Aponte para a pessoa onde uma dica resolveria melhor, sem mudar o produto por conta própria.

## Conferir

- [ ] Alguém que nunca usou o produto termina `getting-started.md` com um resultado.
- [ ] Cada tarefa principal das telas registradas tem a sua página em `how-to/`.
- [ ] Os nomes de botões e campos são os da tela, e as capturas batem com as telas registradas.
- [ ] Nenhum termo técnico ficou no texto sem estar no glossário.
- [ ] As capturas e o visual seguem a identidade do projeto.
