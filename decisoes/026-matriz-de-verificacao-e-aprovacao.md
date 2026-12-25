# 026 · Quanto verificar, quem aprova e o que vale como aprovação

**Data:** 2026-11-28
**Status:** aceita pela pessoa, sem caso real. Completa as decisões [019](019-fluxo-por-impacto.md) (trilhas), [022](022-integracao-direta-por-impacto.md) (integração direta) e [023](023-addy-e-cloudflare-como-fontes.md) (aprovação pelo plano). A tabela "Quanto verificar" foi substituída pelo roteiro da tarefa da [decisão 042](042-roteiro-da-tarefa.md) em 2026-12-25.

## Contexto

A pessoa quer um fluxo automatizado em que a Lead integre sozinha o que pode e pare no que precisa dela. Também quer que o fluxo de testes pesado fique só onde é necessário, para não gastar à toa em tarefas simples. A revisão de 2026-11-28 achou quatro problemas:

- A regra estava em três lugares, com duas listas de pontos de risco quase iguais: os gatilhos e a lista do `/agent-skills:build auto`.
- Nada dizia quantas personas chamar em cada trilha.
- Sobravam rótulos antigos ("achados menores").
- Uma aprovação registrada no GitHub não provava que tinha vindo da pessoa, porque os agentes usam a conta dela.

## Decisão

1. **Uma lista só de áreas sensíveis** no núcleo 01: autenticação e permissões; pagamentos; dados pessoais; migração ou exclusão de dados; segredos e configuração; CI, infraestrutura e publicação; contrato que quebra; entrada não confiável. Tocar qualquer uma leva ao Profundo e pede autorização própria. A mesma lista serve para classificar, para dimensionar a verificação e para parar a integração.
2. **A tabela "Quanto verificar"** dá o mínimo de cada trilha: sessões, spec e plano, testes, revisão, personas de domínio, navegador, auditoria e custo esperado. No Padrão, a revisão é `code-reviewer` e `test-engineer`. Quando a mudança tem até 2 arquivos e menos de 50 linhas, basta o `code-reviewer`, que é o corte que o `/agent-skills:ship` usa para dispensar o leque. No Profundo, entra o leque completo com `security-auditor`.
3. **"O que não se gasta"**: a lista do que não se faz no Básico e no Padrão. Acima do mínimo, a Lead só acrescenta verificação com um motivo registrado.
4. **O que vale como aprovação:** a mensagem da pessoa na sessão da Lead ou o portão do Orca resolvido com a resposta dela, sempre inequívoca. Comentário, rótulo ou review no GitHub não valem sozinhos. A Lead registra a aprovação na issue ou no PR, mas o registro não a substitui.
5. **Os rótulos** passam a ser os do Addy também na tabela de portões: Optional e Nit no lugar de "menores", e Critical ou High de segurança.

## Consequências

- O Básico custa uma sessão e nenhuma persona, e o Padrão pequeno, uma persona. O custo pesado fica no Profundo.
- A Lead tem uma regra objetiva para integrar sozinha ou parar, que um fluxo automatizado consegue seguir. O bloqueio por arquivo de política e por checagem no CI fica para a mudança do fluxo automatizado.
- Na dúvida entre duas trilhas, continua valendo a mais funda: economizar não justifica a trilha rasa.
- Arquivos alterados: o núcleo 01 e 03, os harnesses da Lead, Backend, Frontend e Ops, `novo-projeto.sh` e `verificar.mjs`, o CHANGELOG e o VERSION (14.0.0).
