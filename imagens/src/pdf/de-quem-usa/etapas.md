# As etapas do método

O método leva o seu pedido do zero até o produto no ar em dez fases, numeradas de 0 a 9. As fases 0 a 3 acontecem uma vez por plano: entender, estudar, desenhar e planejar. As fases 4 a 6 se repetem para cada tarefa do plano. As fases 7 a 9 fecham a entrega: publicar, manter e aprender com o que aconteceu. Esta página mostra cada fase do seu lado da conversa: o que a Lead faz, o que você vê, o que só você decide e o que fazer quando algo sai do esperado.

![Oito passos, do pedido ao produto no ar: você pede, a Lead entende, o desenho sai no FigCraft, a Lead monta o plano, a Builder constrói, as personas revisam, a Lead integra e o produto é publicado. Os selos amarelos marcam onde você aprova: o desenho e o plano, que já traz a publicação. Só o PR que sai do plano espera o seu aprovo #N.](../../../fluxo.svg)

Você conversa só com a Lead, a sessão principal do Claude Code. As outras sessões (o Designer, as Builders e a Auditoria) mandam as dúvidas para ela, e ela traz até você só o que é seu decidir. A regra completa está no [núcleo 01 do método](../../../../nucleo/01-fluxo-de-ponta-a-ponta.md).

| Fase | Nome | O que você faz |
|---|---|---|
| 0 | Descobrir a intenção | Faz o pedido e responde às perguntas da Lead, uma por vez |
| 1 | Referências e contexto | Mostra os sites ou apps que servem de referência e confirma o que a Lead achou |
| 2 | Desenho e spec | Aprova os requisitos, a identidade visual, as telas e a especificação |
| 3 | Plano | Responde às perguntas da auditoria e escreve `aprovo o plano` |
| 4 a 6 | Executar cada tarefa | Acompanha. Só entra quando a Lead chama |
| 7 | Publicar | Nada, se o plano já trazia a publicação. Decide o que a auditoria deixar para você |
| 8 | Manter | Relata bugs e decide em caso de incidente |
| 9 | Fechamento | Lê a retrospectiva e aprova a mudança no método, quando houver |

## Antes da primeira fase

O projeto precisa estar preparado com `/metodo:novo-projeto`, e a Lead abre com `/metodo:lead`. O caminho completo está em [Primeiros passos](getting-started.md). Se você abrir a Lead num projeto que não foi preparado, ela avisa e sugere o `/metodo:novo-projeto`.

Logo no começo do projeto, a Lead faz duas perguntas que valem para todo o trabalho:

- **Como o projeto publica.** Ou cada merge na `main` já põe o produto no ar, porque a hospedagem faz isso sozinha, ou a versão para quem usa sai numa release, uma marca de versão como `v1.0.0` criada por uma tarefa do plano. A resposta vai para `merge_publica`, em `processo/aprovacoes.json`, e para a linha Publicação do `CLAUDE.md`.
- **Se você quer acompanhar pelo Jira.** Se quiser, ela pede a chave de um projeto Scrum seu. Se não, anota "não usa". Veja [Acompanhar as tarefas no Jira](how-to/acompanhar-no-jira.md).

## Fase 0 · Descobrir a intenção

**O que a Lead faz.** Ela lê o seu pedido, quase sempre incompleto, e procura três respostas: o resultado esperado, para quem é e como saber que deu certo. Pergunta **uma coisa por vez**, de preferência com opções e com um palpite junto. Antes de perguntar, escreve uma hipótese em uma frase, com a confiança que tem nela (de 0 a 100%) e o que ainda falta saber.

**O que você vê.** Perguntas curtas, como "O cliente pode remarcar um horário, ou só cancelar?". Depois, o entendimento escrito em poucas linhas, com o resultado, quem usa, por que agora, o que é sucesso, a restrição e o que fica fora. A Lead separa o que você disse do que ela supôs.

**O que você decide.** Se o entendimento está certo. Só um "sim" claro confirma. Respostas como "pode ser" ou "o que você achar" fazem a Lead perguntar de novo.

**O que pode dar errado.** O pedido é convencional ("um painel", "deixar mais rápido") ou usa palavras que soam bem ("escalável", "moderno"). A Lead desconfia dessas respostas e pode perguntar: "Se não tivesse que justificar a ninguém, o que você queria de verdade?". Responda com o que você precisa, não com o que parece certo pedir.

Nesta fase, a Lead também classifica o pedido. Um **spike** é uma investigação que termina com uma resposta. Uma **mudança delimitada** altera algo que já existe. Uma **mudança arquitetural** reorganiza o sistema ou começa um produto. Um produto novo começa sempre como mudança arquitetural.

## Fase 1 · Referências e contexto

**O que a Lead faz.** Ela lê o que já existe: código, documentos e histórico. Se você citou uma referência externa, como um site ou um app, ela estuda a referência de verdade, com medições, e não de memória. Procura a seção pelo **título exato** que você citou. O estudo segue o [núcleo 04](../../../../nucleo/04-referencias-e-engenharia-reversa.md).

**O que você vê.** Um registro dos achados, em tabela: o que a referência faz, como funciona, com que valor (duração de uma animação, largura de um cartão) e de onde veio cada informação. No fim, uma captura da referência ao lado do que será construído e os **critérios de aceite propostos**, as condições que dizem quando o trabalho está certo.

**O que você decide.**

- Se a seção encontrada é a que você quis dizer. A Lead mostra uma captura e pergunta antes de construir.
- Os critérios de aceite propostos. Você os aprova antes de qualquer construção.

**O que pode dar errado.** A Lead acha uma seção parecida, com outro título. Nesse caso, ela não constrói: mostra o que achou e pergunta. Responda com o título exato ou com o endereço da página. Se você disser só "meu app", ela pergunta qual.

**Os limites.** O método copia o comportamento e a estrutura de uma referência, nunca o código, as imagens, os vídeos, as fontes, os logos ou os textos dela. Os dados de exemplo são fictícios. Analisar software que não é seu, contra os termos de uso dele, não se faz.

## Fase 2 · Desenho e spec

Tudo desta fase é aprovado antes do plano, e portanto antes de qualquer código. A ordem é fixa: **requisitos, identidade, telas e spec**. Num produto sem interface, a ordem é **requisitos e spec**. Num produto novo ou numa mudança arquitetural, a sequência é completa. Numa correção pequena, a Lead concentra o desenho nos riscos e em como verificar.

### Os requisitos

**O que a Lead faz.** Ela aplica o guia do Product, que funciona como uma engenharia de requisitos. Cada requisito ganha um número (R-01, R-02...) e uma ficha em `processo/requisitos.md`. A ficha traz a história, as regras de negócio, os casos de erro, os critérios de aceite, as dependências, as telas ligadas e o peso. O peso tem três partes: valor, esforço e risco. Com eles, ela propõe uma ordem.

**O que você decide.** A lista, os pesos e a ordem. A ordem final é sua. O passo a passo está em [Conversar com a Lead sobre os requisitos](how-to/conversar-sobre-requisitos.md).

### Os números do sistema, o estilo e a stack

Num produto novo ou numa mudança arquitetural, a Lead aplica o guia do Architect. Ela pergunta os **requisitos não funcionais**, que dizem como o sistema se comporta, e não o que ele faz. São números como quantas pessoas usam, quanto tempo uma tela pode levar, quanto tempo o sistema pode ficar fora do ar, o volume de dados e o custo máximo por mês. Com esses números, compara duas ou três formas de montar o sistema e escolhe a **stack**, o conjunto de linguagem, framework, banco de dados e hospedagem. A escolha fica num ADR, um registro curto de decisão, e vai para a linha Stack do `CLAUDE.md`.

**O que você decide.** Os números, quando ela pergunta, e a escolha de estilo e de stack, que você aprova junto com a spec. O que você domina ou quer aprender é um dos critérios.

### A identidade e as telas

Com interface, a Lead abre o Designer, a sessão que desenha no FigCraft, o app de desenho instalado na máquina.

**O que você decide.**

- As referências visuais e os formatos (celular, tablet, desktop). Sem referências, o Designer propõe duas ou três direções para você escolher.
- A **identidade** (cores, tipografia, espaçamento), que tem o seu portão antes das telas.
- **Cada tela**, uma a uma, com os seus estados.

O passo a passo está em [Aprovar as telas](how-to/aprovar-as-telas.md).

### A spec, as metas e os riscos

**A spec** é o `SPEC.md`, a especificação escrita do que será construído. Ela cita os requisitos e as telas aprovadas em vez de repeti-los. Traz as fronteiras em três níveis: **Sempre** (o que se faz sem perguntar), **Perguntar antes** (o que pede aprovação) e **Nunca** (o que não se faz). Traz também o que fica fora e as perguntas em aberto. Depois de escrever, a Lead para, resume e espera a sua aprovação.

**As metas de qualidade** ficam em `CONSTRAINTS.md`, escritas com você num produto novo: cobertura de testes, acessibilidade, desempenho, privacidade. O CI cobra cada meta. Nenhuma sessão afrouxa uma meta para o trabalho passar, e mudar uma meta é decisão sua.

**O mapa de riscos de segurança** fica em `processo/seguranca.md`. Ele diz quem usa, quais dados existem, onde entra dado de fora e quais controles protegem cada ponto. Cada controle vira um critério de aceite. Aceitar um risco sem mitigação é decisão sua.

**O contrato da API**, quando a parte do servidor e a parte da tela são construídas ao mesmo tempo, fica em `processo/contrato-api.md`. O contrato inicial passa pela sua aprovação. Depois, uma mudança que quebra quem usa a API volta para você, e um campo novo opcional fica com a Lead.

**O portão da fase.** Você aprova, nesta ordem, os requisitos (com os pesos e a ordem), a identidade e todas as telas (com interface) e a spec escrita.

## Fase 3 · Plano

**O que a Lead faz.** Ela divide o trabalho em tarefas que entregam um resultado verificável. O plano fica em `tasks/plan.md`, e cada tarefa vira uma **issue** do GitHub, um item da lista de tarefas. Cada issue traz o resultado esperado, os critérios de aceite, a trilha (o nível de cuidado: Básico, Padrão ou Profundo), as dependências, a verificação e a lista dos arquivos que a tarefa pode tocar. Diz também se o merge dela publica o produto ou faz algo sem volta.

O plano já traz três issues que dizem respeito a você:

- a **documentação do produto**, depois da primeira entrega e antes da primeira publicação, com os documentos que o projeto terá;
- a **auditoria completa de segurança**, antes da primeira publicação, com o escopo, a estimativa de custo e as perguntas que você responde;
- a **publicação**, por exemplo "Publicar v1", marcada "Publica em produção".

**O que você decide.** O plano inteiro, de uma vez, escrevendo `aprovo o plano` na sessão da Lead. Ao aprovar, você responde às perguntas da auditoria. Aprovar o plano autoriza todas as tarefas dele, inclusive a auditoria e a publicação. O passo a passo está em [Aprovar o plano](how-to/aprovar-o-plano.md), e a auditoria e a publicação em [Aprovar a publicação e a auditoria de segurança](how-to/aprovar-publicacao-e-auditoria.md).

**O que pode dar errado.** Você muda de ideia depois de aprovar. Diga à Lead. Ela refaz a issue e pede a sua aprovação só para ela, com `aprovo a issue #N`. Uma issue editada depois da aprovação perde a aprovação até você aprovar de novo.

Num pedido pequeno, na trilha Básico, não há plano formal. O seu pedido explícito basta como aprovação.

## Fases 4 a 6 · Executar cada tarefa

São três fases: a Fase 4 constrói, a Fase 5 valida (verifica e revisa) e a Fase 6 integra. O núcleo do método as junta numa seção só, porque cada tarefa percorre as três no mesmo roteiro.

**O que a Lead faz.** Ela roda o trabalho em loop. Para cada issue pronta (as dependências já entraram e ela não mexe nos arquivos de outra tarefa aberta), abre uma Builder, a sessão que constrói aquela issue. Abre várias ao mesmo tempo, sem número fixo, e para no primeiro aviso de limite de uso. Cada tarefa segue os oito passos do roteiro da tarefa, na profundidade da sua trilha, como explica [Entender a trilha de uma tarefa](how-to/entender-a-trilha.md).

A Builder trabalha numa pasta separada, a worktree, escreve o teste antes do código e abre um PR, uma mudança proposta que pode ser lida e testada antes de entrar. As personas revisam o PR sem ter visto a conversa de quem construiu. A Lead junta os pareceres e integra o PR na `main`, a versão oficial do produto.

**O que você vê.** O resumo por marco, as etiquetas nos PRs e, se usar, os tickets no Jira. Veja [Acompanhar o trabalho](how-to/acompanhar-o-trabalho.md). Sem o Orca, você também abre a sessão de cada Builder, como em [Abrir as sessões sem o Orca](how-to/abrir-sessoes-sem-o-orca.md).

**O que você decide.** Nada, enquanto o trabalho segue o plano. A Lead integra sozinha todo PR que segue uma issue aprovada, até no login ou nos pagamentos. Ela para e chama você só em três casos:

- **desvio** do plano: um arquivo fora da issue, um critério de aceite novo, uma tarefa que não estava no plano, uma issue editada depois da aprovação;
- **descoberta**: uma ambiguidade que a spec não resolve, uma falha sem correção óbvia, um caminho melhor que muda o plano;
- **telas**, que você aprova uma a uma.

No desvio, o PR espera o seu `aprovo #N`. Veja [Aprovar um PR que saiu do plano](how-to/aprovar-um-pr.md).

**O que pode dar errado.**

| Situação | O que acontece | O que você faz |
|---|---|---|
| A cota de uso acaba no meio de uma tarefa | A Builder faz commit, envia a branch e escreve na issue onde parou. Quando a cota volta, a Lead abre outra sessão na mesma branch | Nada |
| Uma Builder tenta duas vezes a mesma causa sem avançar | Ela para e passa a tarefa. A Lead reabre com um modelo maior (Opus 5.6, esforço alto) | Nada |
| Uma persona e quem construiu discordam | A Lead decide pelos fatos e dados. Sem consenso, traz a você | Escolhe um caminho |
| A `main` quebrou depois de um merge | A Builder avisa a Lead na hora. Reverter é a correção preferida, e quem decide é a Lead | Nada, a não ser que a reversão mexa na produção |
| Uma Builder perguntou algo direto a você | O prompt dela manda perguntar à Lead | Peça que ela pergunte à Lead, na issue |
| Aparece um bug fora do escopo da tarefa | A Builder abre uma issue nova de bug e segue a tarefa dela | Nada. Veja [Relatar um bug](how-to/relatar-um-bug.md) |

## Fase 7 · Publicar

**O que a Lead faz.** Com a `main` verde e a issue de publicação na vez, ela confirma a versão e o destino. A Lead age como portão de lançamento: junta a Builder de CI e publicação, o relatório da auditoria e quem construiu. Publica em lotes pequenos, confere o produto no ar e sabe como voltar. Quanto maior o risco, mais ela confere: configuração, endereço público, indexação nos buscadores, desempenho, acessibilidade, monitoramento e recuperação. Se o produto ainda tem dados fictícios de exemplo, uma trava automática impede a publicação.

**A auditoria completa de segurança** roda antes da primeira publicação e depois de uma mudança relevante no que fica exposto. Um achado de gravidade `critical` ou `high` segura a publicação até a correção. Uma auditoria incompleta também não libera.

**O que você decide.**

- Nada sobre a publicação que está no plano aprovado: o `aprovo o plano` já a autorizou.
- Publicar ou auditar fora do plano. Se o merge publica, a autorização vem antes do merge.
- Aceitar um achado `critical` ou `high` sem correção. Só você decide isso.
- Uma lacuna da auditoria que a Lead não conseguiu completar.

O passo a passo está em [Aprovar a publicação e a auditoria de segurança](how-to/aprovar-publicacao-e-auditoria.md).

**O que pode dar errado.** Um incidente depois de publicar: o produto fora do ar, dados de quem usa em risco ou uma falha de segurança. A Lead traz o caso a você na hora, com o impacto e a contenção. Você escolhe entre **reverter** a última publicação, quase sempre o caminho mais rápido e seguro, e **corrigir à frente**. Veja [Desfazer uma mudança integrada](how-to/desfazer-uma-mudanca.md).

## Fase 8 · Manter

**O que a Lead faz.** Registra pendências como issues, atualiza a memória do projeto e transforma cada erro numa regra ou num teste. Prioriza a dívida técnica pelo impacto, pelo risco e pelo esforço. Mantém a documentação do produto em dia: quando o código muda, um hook recusa o envio até a seção que explica aquele código ser conferida.

**O que você vê.** Issues de pendência, a memória em `processo/memoria-do-projeto.md` e a documentação atualizada no mesmo PR do código. Veja [Revisar a documentação do produto](how-to/revisar-a-documentacao.md).

**O que você decide.**

- O que fazer num incidente, como na fase 7.
- Se um bug é na verdade um pedido novo. Mudar o que será construído é decisão sua.
- Publicar com a documentação atrasada, se for o caso.

**O que pode dar errado.** Um incidente, uma perda de dados, uma reversão em produção ou uma falha de monitoramento. Depois de cada um, a Lead escreve um postmortem sem culpa na memória do projeto: o que aconteceu, a causa principal, o impacto e as ações para não repetir, cada uma com dono. O que se corrige é o sistema e o processo, não uma sessão.

## Fase 9 · Fechamento

**O que a Lead faz.** Ao fim de um projeto ou de um marco grande, ela revê as issues e os PRs. Na memória, registra o que funcionou, o que falhou e as medidas disponíveis. Os aprendizados que servem para outros projetos viram verificações, critérios de aceite ou ajustes no fluxo do método.

**O que você decide.** Se a Lead pode consultar as conversas antigas no Orca (só leitura) e o PR de mudança no método, quando houver. Veja [Fazer a retrospectiva do marco](how-to/fazer-a-retrospectiva.md).

## O que fica com você em qualquer etapa

Uma decisão é sua quando aciona pelo menos um destes seis gatilhos:

1. Muda **o que** será construído: escopo, critérios de aceite, prioridade.
2. É **difícil ou impossível de desfazer**: apagar dados, reescrever o histórico, mudar a configuração de uma conta.
3. Atinge **quem usa de verdade**: produção, publicação, dados de quem usa.
4. Custa **dinheiro ou muita cota**: serviço pago, nuvem, auditoria completa.
5. **Aceita um risco** de segurança ou de dados pessoais.
6. Muda **as regras do jogo**: o método, os harnesses, a Lead.

Sem gatilho, a Lead decide, registra e conta no resumo por marco. Na dúvida, ela pergunta a você.

| Fica com você | Fica com a Lead |
|---|---|
| Um entendimento ainda ambíguo, requisitos novos (com pesos e ordem), a spec e o plano | Integrar um PR que cumpre os critérios, sem gatilho pendente |
| A identidade e todas as telas; uma tela ou um requisito novo no meio do projeto | Um ajuste pequeno numa tela aprovada (espaço, alinhamento, quebra de texto), feito primeiro no desenho |
| Mudar o escopo ou um critério de aceite já aprovado | O aceite curto e os passos de uma tarefa dentro do escopo |
| Um contrato da API que quebra quem usa; uma migração que apaga ou transforma dados | Um campo novo opcional no contrato |
| Serviço pago, recurso de nuvem, auditoria completa (aprovados junto com o plano) | Uma dependência gratuita e comum, refatoração, testes, documentação, correção de bug que não muda o combinado |
| Aceitar um risco; deixar aberto um achado de segurança Critical ou High; o PR fora do plano que toca uma parte sensível; um incidente | Achados Optional e Nit da revisão, que viram pendências |
| Publicar ou auditar fora do plano, mudar um ambiente publicado, reverter a produção | Abrir e fechar sessões e passar a tarefa quando a cota acaba |
| Apagar dados, sessões ou branches não integradas (depois de ver o que será apagado); reescrever o histórico, `push --force`, a proteção da `main`, segredos, configuração de conta | Investigações curtas e as dúvidas das sessões |

Quando você disser "isso a Lead pode decidir daqui para frente", ou o contrário, a Lead anota o ajuste na seção Este projeto do `CLAUDE.md` e na memória. Veja [Preencher a seção Este projeto](how-to/preencher-este-projeto.md). As frases que valem como aprovação estão em [Comandos e frases](comandos-e-frases.md).
