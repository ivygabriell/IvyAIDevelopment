# Preencher a seção Este projeto do CLAUDE.md

O `CLAUDE.md` fica na raiz do produto, e toda sessão do Claude Code aberta ali o lê sozinha. A seção **Este projeto** guarda o que vale só para o seu produto: como ele publica, a stack, onde estão as telas, os comandos e o que você combinou com a Lead. As regras do método não ficam ali: elas vêm do plugin. A Lead preenche e mantém a seção, com as suas respostas, e algumas linhas você mesmo pode adiantar logo depois do `/metodo:novo-projeto`.

O modelo da seção está em [`modelos/CLAUDE-projeto.md`](../../../../../modelos/CLAUDE-projeto.md).

1. **Abra o `CLAUDE.md`** na raiz do produto e procure `## Este projeto`. Cada linha vem com uma explicação entre parênteses, que você troca pela resposta.

2. **Publicação.** Diga se o merge na `main` põe o produto no ar (a hospedagem publica cada merge sozinha) ou se a versão para quem usa sai numa release, uma marca de versão como `v1.0.0` criada por uma tarefa do plano. A Lead pergunta isso no começo do projeto. A resposta precisa ser a mesma de `merge_publica`, em `processo/aprovacoes.json`: `true` quando o merge publica, `false` quando a produção sai por release.

3. **Jira.** Escreva a chave do projeto Scrum que vai espelhar o plano, como `ABC`, ou `não usa`. Veja [Acompanhar as tarefas no Jira](acompanhar-no-jira.md).

4. **Stack.** Deixe para depois. A linguagem e a versão, o framework, o banco de dados e a hospedagem são escolhidos na fase 2, com você, e registrados num ADR. A Lead preenche a linha quando a escolha for aprovada. Veja [Conversar com a Lead sobre os requisitos](conversar-sobre-requisitos.md).

5. **Telas.** Com interface, escreva o caminho do arquivo `.figcraft` do FigCraft onde as telas vão ser desenhadas. Sem interface, escreva `sem interface`. O registro das telas aprovadas, em `processo/telas/`, é a fonte que o código segue.

6. **Comandos.** Preencha os quatro comandos do projeto, que as sessões usam para verificar o trabalho:
   - Testes: o comando que roda a suíte de testes;
   - Tipos / lint: o que confere tipos e estilo do código;
   - Build: o que gera a versão final;
   - Servidor local: o que abre o produto na sua máquina.

   Se a stack ainda não foi escolhida, a Lead preenche depois, junto com a primeira tarefa do plano, que ajusta o CI a ela. A linha "Worktree sem o Orca" já vem pronta: são os scripts que criam e removem a pasta de cada tarefa.

7. **Ajustes de aprovação.** Fica `(nenhum ajuste ainda)` até você combinar algo com a Lead. Quando você disser "isso a Lead pode decidir daqui para frente", ou o contrário, ela escreve o ajuste aqui, uma linha por ajuste, além da lista do método.

8. **Antes do primeiro push para um repositório público.** A linha lembra a higiene de dados: nada de e-mail pessoal, telefone, token ou outro dado pessoal em documentos, testes e commits. Confira antes de enviar.

9. **Preencha também a memória**, em `processo/memoria-do-projeto.md`, que o `CLAUDE.md` importa pela linha `@processo/memoria-do-projeto.md`. Nela vão o idioma das respostas, como você prefere ser consultado, as decisões do projeto, o estado e as pendências.

## Bom saber

- **A linha `Versão do método:`** fica no topo do arquivo e não se edita à mão. O `/metodo:atualizar-projeto` a atualiza. Veja [Atualizar um projeto](atualizar-um-projeto.md).
- **O `CLAUDE.md` é uma das regras do projeto.** Um PR que muda o arquivo, fora de uma issue que você aprovou, espera o seu `aprovo #N`. Assim nenhum agente afrouxa as regras que o vigiam.
- **A atualização do método preserva esta seção.** O que você escreveu em Este projeto não é sobrescrito.
- **A ordem de quem manda** está no fim do arquivo: você, depois o `CLAUDE.md`, o núcleo do método, o harness do papel e, por último, a skill. A tabela "Quando uma skill do Addy diz outra coisa" resolve os casos em que uma skill pede algo diferente do método. Não apague essa tabela.
- **Sem proteção da `main`.** Se o seu plano do GitHub não oferece a proteção da `main`, e você decide seguir assim, a Lead registra nesta seção que a regra "nunca commit direto na `main`" vale só pela disciplina das sessões. Veja [Primeiros passos](../getting-started.md#ative-a-proteção-da-main).
- **Nada sensível.** A memória e o `CLAUDE.md` nunca guardam e-mail, telefone, token, chave ou senha.
