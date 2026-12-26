# 034 · O aprovo #N só no que é maior, e o PR diz se espera a pessoa

**Data:** 2026-12-07
**Status:** aceita por pedido explícito da pessoa, que escolheu a lista nas perguntas da sessão. Sem caso real ainda. Amplia a [decisão 032](032-lead-integra-sem-impacto.md). A [decisão 041](041-aprovacao-pelo-plano.md) mudou o uso da lista em 2026-12-25, com um processo só, sem modos: o PR que segue uma issue aprovada no plano fica coberto, e a lista vale para o PR que sai do plano.

## Contexto

Pela [decisão 032](032-lead-integra-sem-impacto.md), a Lead integrava sozinha só o PR sem impacto. Toda área sensível e toda tarefa da trilha Profundo esperavam o `aprovo #N` da pessoa, porque a mesma lista de áreas servia para duas coisas: decidir quanto verificar e decidir quem aprova. Uma mudança no workflow do CI, por exemplo, parava à espera dela mesmo depois do leque completo de personas.

A pessoa pediu para ser mais restrita, "impactos maiores, por exemplo segurança", porque quer confiar mais nos agentes. Ela também quer ver com clareza, ao abrir os PRs, quais esperam por ela.

## Decisão

1. **A trilha e a aprovação se separam.** As áreas sensíveis continuam levando o PR ao Profundo, que decide quanto verificar. Só esta lista espera o `aprovo #N`:
   - **segurança:** autenticação, sessão, permissões, segredos, configuração de conta, correção de vulnerabilidade ou de incidente de segurança;
   - **pagamentos;**
   - **dados:** dados pessoais, migração, transformação e exclusão;
   - **contrato da API;**
   - **publicação em produção;**
   - **o que não se desfaz** com `git revert`;
   - **as regras do método e dos agentes.** Esta fica sempre, para que um agente não afrouxe o guarda que o vigia. O workflow da política entrou nela.
2. **O resto a Lead integra sozinha,** em qualquer trilha e mesmo fora do plano: CI e infraestrutura e o resto do Profundo, depois do leque completo de personas, com o `security-auditor`. O que muda o que será construído continua na aprovação do plano ou da issue.
3. **A lista é mecânica onde dá:**
   - `processo/aprovacoes.json` ganha `pedem_aprovacao`, com as áreas autenticação, pagamentos, dados, segredos, contrato e regras;
   - a área `publicacao` vira `infraestrutura`, fora da lista;
   - o `merge_publica` cobre a publicação em produção;
   - o que o caminho dos arquivos não mostra (uma vulnerabilidade, dados pessoais num arquivo comum, o que não se desfaz) a Lead declara no PR.
4. **O PR diz se espera a pessoa.** A primeira linha é `**Sua aprovação:** precisa | não precisa`, com o motivo, e a etiqueta é `precisa-da-sua-aprovacao` ou `lead-integra`. O check "Política de integração" fica vermelho quando:
   - falta a linha;
   - a linha diz "não precisa" e a política diz que precisa;
   - a etiqueta não confere.

   O workflow passa a rodar também quando a etiqueta muda.

## Alternativas consideradas

- **Manter "todo Profundo" na lista.** A pessoa marcou essa opção, mas pela regra atual toda área sensível, o que não se desfaz e a publicação já levam ao Profundo. Na prática nada mudaria. Ela escolheu separar a trilha da aprovação.
- **Tirar também a publicação e o que não se desfaz.** Foi oferecido. Ela escolheu mantê-los, porque são os impactos maiores fora do código.
- **O CI pôr a etiqueta sozinho.** O workflow da política só tem permissão de leitura, para que um PR não consiga afrouxar a própria checagem. A Lead põe a etiqueta, e o CI confere.

## Consequências

- **Menos esperas:** CI, infraestrutura e o Profundo fora da lista não param mais na pessoa. A proteção vem da revisão especializada e do resumo por marco.
- **Mais clareza:** a lista de PRs no GitHub mostra quais esperam pela pessoa.
- **Projetos existentes:** o `aprovacoes.json` deles mantém os caminhos locais. Sem `pedem_aprovacao`, a política segue pedindo a pessoa em toda área sensível, como antes. O `/metodo:atualizar-projeto` propõe a versão nova, e as etiquetas são criadas uma vez com `gh label create`.
- **Arquivos:**
  - **regras:** os núcleos 01, 02 e 03, o harness da Lead, o `CLAUDE.md` e o `DESENVOLVIMENTO.md` gerados;
  - **mecânica:** a política, o modelo `aprovacoes.json`, o workflow da política e o modelo de PR;
  - **o resto:** o README, a figura de aprovação e o verificador.
