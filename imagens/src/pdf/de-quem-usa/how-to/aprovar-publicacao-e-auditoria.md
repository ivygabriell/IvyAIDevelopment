# Aprovar a publicação e a auditoria de segurança

Publicar é pôr a versão da `main` no ar para quem usa. Antes da primeira publicação, o método roda uma **auditoria completa de segurança**: uma leitura do repositório inteiro, feita pela skill `security-audit`, da Cloudflare, numa sessão própria chamada Auditoria. As duas coisas chegam até você como issues do plano, e você as aprova junto com o plano.

## A auditoria funciona

A auditoria lê o código por partes. Um revisor lê cada grupo de arquivos, um segundo agente confere cada achado e uma passagem final resolve o que ficou aberto entre as partes. Ela só lê: nada do projeto é executado.

Ela roda em dois momentos:

- antes da primeira publicação;
- depois de uma mudança relevante no que fica exposto ou nos controles de segurança, como um login novo ou uma integração nova com outro serviço.

A auditoria abre muitos agentes ao mesmo tempo e por isso custa cota, o que faz dela uma decisão sua. Antes de pôr a auditoria no plano, a Lead roda o `advise.cjs`, um script da própria skill que só lê o repositório. Ele devolve os passos, a estimativa de agentes e de horas e as perguntas para você.

## Passos

1. **Ache as duas issues no plano.** A Lead mostra o plano antes de você aprovar. Procure:
   - a **issue de auditoria**, com o motivo, o escopo, o limite, a estimativa de agentes e de horas e as perguntas;
   - a **issue de publicação**, por exemplo "Publicar v1", com o campo "O merge publica ou faz algo sem volta?" marcado "Publica em produção".

2. **Responda às perguntas da auditoria.** Além do custo, só você autoriza três coisas:
   - **a consulta das dependências**, que envia os nomes e as versões dos pacotes públicos que o produto usa ao OSV, uma base pública de falhas conhecidas, e aos registros de pacotes;
   - **seguir ou pular links simbólicos**, atalhos de arquivo que o script encontrar no repositório;
   - **ler outro repositório**, quando o escopo pedir.

3. **Aprove o plano.** Escreva `aprovo o plano` na sessão da Lead. Isso autoriza a auditoria e a publicação declaradas nas issues. A Lead abre a sessão Auditoria só depois.

4. **Espere o relatório.** Tudo fica fora do repositório, numa pasta da sua máquina (`~/security-audit-skill/<repositório>/run-<N>`), porque pode conter detalhes sensíveis. O relatório se chama `FINAL-REPORT.md`. Evidência sensível só circula em canal privado.

5. **Veja a triagem da Lead.** Cada achado tem uma gravidade e um veredito:

   | Veredito | O que quer dizer | O que a Lead faz |
   |---|---|---|
   | `confirmed` | O problema foi confirmado | Abre uma issue de correção, com um teste. Se for `critical` ou `high`, segura a publicação até a correção |
   | `unclear`, ou sem conferência | Ninguém confirmou nem descartou | Se for `critical` ou `high`, segura a publicação até a correção ou até uma conferência que descarte. Os outros viram pendência |
   | `primitive` | Uma fraqueza real que sozinha não dá um ataque | Vira pendência. Segura a publicação se puder ser ligada a um ataque `critical` ou `high` |
   | `refuted` ou `not-security` | Descartado, ou não é de segurança | A Lead lê o motivo antes de fechar, porque a conferência também pode errar |
   | Fato para quem mantém | Algo a conferir fora do código, como uma configuração de servidor | Vira pendência. O que é de infraestrutura vai para uma tarefa de CI e publicação |

6. **Decida o que só você decide.**
   - **Aceitar um achado `critical` ou `high` sem correção.** A Lead registra o motivo no mapa de riscos, em `processo/seguranca.md`.
   - **Uma lacuna.** Uma auditoria incompleta (uma parte sem revisão, um achado sem conferência, um passo que não rodou) não libera a publicação. A Lead completa o passo ou traz a lacuna a você.

7. **Acompanhe a publicação.** Com a `main` verde e sem achado bloqueante, a issue de publicação entra. A Lead confirma a versão e o destino, publica, confere o produto no ar e sabe como voltar. Numa tarefa Profunda, ela também registra o que observar depois de publicar e quando interromper ou reverter.

## Bom saber

- **Publicar ou auditar fora do plano espera você.** Se não estava numa issue aprovada, a Lead pede a sua autorização.
- **Se o merge publica**, a autorização vem antes do merge. Com `merge_publica: true` em `processo/aprovacoes.json`, todo PR precisa seguir uma issue aprovada que declare a publicação, ou espera o seu `aprovo #N`.
- **Dados fictícios travam a publicação.** Enquanto houver dados de exemplo no produto, uma trava automática impede a publicação.
- **As próximas rodadas custam menos.** A skill guarda um arquivo `baseline.json` junto do relatório e, na rodada seguinte, relê só as partes que mudaram.
- **O modo mais caro só a seu pedido.** A auditoria em seis fases usa, pela medição da própria skill, de 120 a 150 agentes e de 6 a 9 horas. Ela só roda se você pedir, ou para reproduzir um achado `critical` ou `high`, com escopo limitado e aprovação própria.
- **A revisão de cada PR é outra coisa.** No dia a dia, a persona `security-auditor` revisa os PRs da trilha Profundo. A auditoria completa é só nos dois momentos acima.
- **Num incidente depois de publicar**, a Lead traz o caso na hora, e você escolhe entre reverter a última publicação e corrigir à frente. Veja [Desfazer uma mudança integrada](desfazer-uma-mudanca.md).

A regra completa está em [Revisão de segurança](../../../../../nucleo/03-skills-e-testes.md#revisão-de-segurança) e na [Fase 7](../../../../../nucleo/01-fluxo-de-ponta-a-ponta.md#fase-7--publicar).
