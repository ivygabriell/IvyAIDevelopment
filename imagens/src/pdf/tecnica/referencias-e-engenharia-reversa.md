# Referências e engenharia reversa

Muitos pedidos chegam com uma referência: "a seção de depoimentos igual à do site X", "o menu que abre como no app Y". O [núcleo 04](../../../../nucleo/04-referencias-e-engenharia-reversa.md) diz como estudar essa referência sem copiar nada dela e como transformar o estudo em critérios de aceite que a pessoa aprova antes da construção.

Duas skills do Agent Skills sustentam o núcleo:

| Skill | Quando |
|---|---|
| `source-driven-development` | Para fundamentar cada decisão em documentação oficial |
| `browser-testing-with-devtools` | Para medir no navegador, quando há medição pertinente e o MCP dela está configurado |

Para uma referência visual ou de comportamento, a sessão registra o que observou e deriva dali critérios verificáveis para o produto.

## O princípio

O projeto replica **comportamento e estrutura**, com código, textos, imagens e dados próprios. O estudo da referência produz um registro de achados (o que anima, como dispara, com que valores), e esse registro vira critério de aceite.

> **Não copie** código, imagens, vídeos, fontes, logos ou textos da referência. Estude, meça e reescreva.

## Os limites legais e éticos

| Tema | Regra |
|---|---|
| Direitos autorais | Código, marcas, logos, fontes comerciais, fotos e textos pertencem a quem os fez. O projeto usa fontes livres, ilustrações e dados **fictícios**: nomes de empresas inventados, nunca logos reais de terceiros |
| Termos de uso e licenças (EULA) | Muitos proíbem engenharia reversa de software. Analisar software próprio, licenciado para quem analisa ou, onde a lei permitir, para interoperar é permitido. Contornar proteção, licença ou autenticação não se faz |
| Páginas públicas | Ler o HTML, o CSS e o JavaScript que o navegador recebe de qualquer visitante é estudo. Raspar em massa, burlar limites ou ignorar `robots.txt` e termos não é |
| Dados pessoais de terceiros | O que aparecer durante a análise não entra em nenhum arquivo do projeto |
| Uso comercial | Para algo muito parecido com um produto alheio, consulte um profissional de propriedade intelectual do seu país |

## O passo a passo para um site público

Para um site aberto, `curl` e um navegador automatizado bastam. Os oito passos abaixo seguem a ordem do núcleo, do primeiro ao último.

### Achar o alvo pelo título exato

O alvo é a seção com o título que a pessoa citou, palavra por palavra. Se a pessoa citou "Trusted by our clients", a busca é por **essa frase**. Uma frase parecida ("Trusted by remarkable global brands") indica **outra seção**: a sessão não implementa, mostra o que encontrou e pergunta.

```bash
curl -sL -A "Mozilla/5.0" https://exemplo.com/ -o home.html
python3 - <<'EOF'
html = open('home.html', encoding='utf8').read()
i = html.find('Trusted by our clients')            # o título exato
inicio = html.rfind('<section', 0, i)
print(html[inicio:inicio + 400])                    # a marcação em volta
EOF
```

### Isolar a marcação da seção

A marcação é recortada do `<section>` até o fechamento. Para ler, cada `<svg>` vira um marcador. O registro conta os itens (a quantidade faz parte da estrutura) e anota as classes, os atributos de dados e o texto.

### Achar o CSS

O CSS pode estar num `<style>` da própria página e em arquivos `link rel="stylesheet"` separados por componente. Todos são baixados e a busca é pelo nome da classe da seção.

Expressões regulares complexas sobre CSS grande ficam de fora, porque podem travar por retrocesso. O caminho é percorrer o texto contando `{` e `}` e separar as regras uma a uma.

### Achar o JavaScript

A lista das tags `<script src>` mostra o que baixar. A busca é pelo nome da classe ou do componente. Em bundles modernos o código é minificado, mas as **primitivas de animação** aparecem:

| Primitiva | O que é |
|---|---|
| Duração | Quanto tempo a animação leva |
| Atraso entre itens (*stagger*) | O intervalo entre um item e o seguinte |
| Curva (*ease*) | Como a velocidade muda ao longo da animação |
| Gatilhos de rolagem | `scrub`, `start`, `once` |

Os **ajudantes compartilhados**, como a função de revelar texto, também entram: a sessão lê a definição deles, não só a chamada.

### Medir no navegador

O que o código diz e o que o navegador mostra podem divergir. Com um navegador automatizado, a sessão mede três coisas:

| Medição | Para quê |
|---|---|
| Estilos calculados dos elementos nos vários estados (repouso, hover, rolagem) | Os valores reais de cada estado |
| Amostragem no tempo, um valor a cada 200 ms | Provar a duração e a curva de uma animação |
| Largura do celular, por exemplo 390 por 844, com toque | A estrutura e as animações mudam. O que é desligado em toque (cursor, rolagem suave, hover) precisa estar no registro |

### Registrar os achados

O registro é uma tabela por seção, com a fonte de cada linha. O exemplo do núcleo:

| Item | Como funciona | Valor | Fonte |
|---|---|---|---|
| Entrada do título | Palavra por palavra, de baixo para cima, uma vez | 1,7 s, curva exponencial de saída | Script do componente |
| Leque dos cartões | Cartões sobrepostos e inclinados; com o mouse na área, alinham | 5 cartões, giros de −9° a 20°, 1 s | CSS do componente |
| Largura do cartão | Fixa no desktop | 40rem | CSS do componente |

### Mapear para o projeto

Cores, espaçamentos e tipografia viram os tokens do projeto. A estrutura, a quantidade e o comportamento ficam como na referência. Cada decisão vai para o registro, por exemplo "usei o tom X porque a paleta do projeto é Y".

### Fechar o ciclo

A sessão compara capturas lado a lado e **confirma com a pessoa** que a seção é a certa, mostrando uma captura da referência. Só então implementa.

## A engenharia reversa de um artefato fechado

A engenharia reversa entra quando uma conclusão depende de um artefato fechado e o código-fonte não está disponível. O estudo fica restrito ao que a autorização e os termos de uso permitem. Num site público com HTML, CSS e JavaScript legíveis, ela não é necessária: anotações, `curl` e o navegador bastam.

O núcleo 04 dá cinco regras para trabalhar com ela:

1. **Rotear pelo alvo.** A primeira ferramenta depende do que está em mãos: binário, pacote ou aplicação aberta. Se a pessoa diz só "meu app", a sessão **pergunta qual**.
2. **Começar pelo resumo.** A sessão pede a visão geral e usa as referências de evidência para ir aos detalhes, em vez de repetir a análise inteira.
3. **Separar observação, inferência e incógnita.** Observação é o que a ferramenta mostrou. Inferência é o que a sessão concluiu. Incógnita é o que ficou sem resposta. Cada conclusão cita a evidência, e a análise estática nunca é descrita como se tivesse "observado a execução".
4. **Manter um registro dos achados** que liga cada conclusão à evidência, ao limite da busca e ao que sobrou em aberto.
5. **Quebrar investigações grandes em perguntas.** O pedido vira uma lista de perguntas, respondidas uma de cada vez. Antes de encerrar, a sessão revisita a lista e marca cada pergunta como respondida, parcial ou em aberto.

## O registro final

O resultado é um documento de auditoria com quatro partes:

| Parte | Conteúdo |
|---|---|
| Tabela de achados | Uma por seção, com a fonte de cada linha |
| Inventário de animações | O que anima, como dispara e o que desliga em toque |
| Diferenças em relação ao projeto | Priorizadas |
| Critérios de aceite propostos | Mensuráveis, para a fase de construção |

A pessoa aprova os critérios **antes** de qualquer construção.

## O prompt de auditoria de referência

O modelo [`prompt-auditoria-de-referencia.md`](../../../../modelos/prompt-auditoria-de-referencia.md) é o pedido que produz esse documento. A auditoria é a **Fase A** de uma tarefa. A construção só começa depois que a pessoa aprova os critérios que a auditoria propõe.

O prompt pede uma **auditoria só de leitura** da referência para uma tarefa (#N), sem alterar o código do projeto, em sete instruções:

| Instrução | O que pede |
|---|---|
| 1 | Achar cada seção pelo título exato que consta na issue. Se o título não bate, **parar** e perguntar, mostrando o que achou, sem implementar nada |
| 2 | Para cada seção que o projeto tem, registrar estrutura, quantidade de itens, ordem, espaçamentos, tamanhos de fonte e comportamento, medidos no navegador (estilos calculados e amostras no tempo), não de memória |
| 3 | Fazer o inventário das animações: o que anima, como dispara (entrada na tela, rolagem, hover, toque), duração, atraso entre itens e curva, e o que é **desligado** em dispositivos de toque |
| 4 | Repetir em tela de celular (390 por 844, com toque), porque a estrutura e as animações mudam |
| 5 | Comparar com o projeto na mesma largura e listar as diferenças priorizadas (alta, média, baixa), cada uma com a evidência |
| 6 | Propor os critérios de aceite da fase seguinte, mensuráveis, em checklist |
| 7 | Não copiar código, imagens, fontes, logos nem textos da referência: estudar, medir e descrever |

A entrega é um documento com a tabela por seção, o inventário de animações, as diferenças e os critérios propostos. A sessão envia o documento na branch, comenta na issue e **para**. A resposta é em português.

As ferramentas seguem o alvo. Para um site público, `curl` e um navegador automatizado. Para um artefato fechado, os limites de autorização e de análise do núcleo 04.

### Um exemplo

Num site de agendamento de barbearia, a issue #7 pede a seção "O que nossos clientes dizem" no estilo de uma referência. A sessão recebe o prompt com a URL e o número da issue. Ela acha a seção pelo título exato, mede o carrossel em 1440 px e em 390 por 844 e anota que o arrastar com o mouse some no toque. O documento volta com três diferenças priorizadas e cinco critérios, e a pessoa aprova os critérios antes de a construção começar.
