O IvyAIDevelopment é um método para construir software com agentes no Claude Code. Ele chega como plugin e traz os papéis das sessões (Lead, Designer, Builder e as personas de revisão), as regras que decidem quem aprova cada mudança e os hooks que conferem essas regras antes de cada merge.

Quem usa conversa só com a Lead. A Lead entende o pedido, monta um plano de tarefas pequenas, abre uma Builder por tarefa e integra sozinha todo PR que segue o plano aprovado. O loop só para no desvio do plano, numa descoberta que muda o plano e nas telas. Um PR que sai do plano e toca login, pagamentos, dados ou outra área da lista espera a aprovação da pessoa.

Este documento descreve o método por dentro, ponto por ponto, cada assunto num capítulo:

- a visão geral, com os requisitos de qualidade e as restrições;
- o fluxo de cada fase, da Fase 0 à Fase 9, com as trilhas, o roteiro da tarefa e os portões de aprovação;
- cada papel (Lead, Product, Architect, Designer, Builder, Auditoria e as personas de revisão), com os passos do harness, as skills e as regras;
- as sessões, os modelos, as worktrees e a comunicação, com e sem o Orca;
- as skills e os testes;
- a política de integração e cada hook, com as mensagens reais;
- as regras de negócio, com exemplo e a verificação que prova cada uma;
- Git, GitHub e CI, e as referências e a engenharia reversa;
- a arquitetura, o plugin e o gerador e a documentação do produto;
- a operação do repositório, todas as decisões, as tabelas de consulta e o glossário.

O modo de usar está na documentação de quem usa.
