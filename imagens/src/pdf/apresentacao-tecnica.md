O IvyAIDevelopment é um método para construir software com agentes no Claude Code. Ele chega como plugin e traz os papéis das sessões (Lead, Designer, Builder e as personas de revisão), as regras que decidem quem aprova cada mudança e os hooks que conferem essas regras antes de cada merge.

Quem usa conversa só com a Lead. A Lead entende o pedido, monta um plano de tarefas pequenas, abre uma Builder por tarefa e integra o que segue o plano. Uma mudança fora do plano que toca login, pagamentos, dados ou outra área sensível espera a aprovação da pessoa.

Este documento descreve o método por dentro: os requisitos de qualidade e as restrições, as regras de negócio com exemplo e a verificação que prova cada uma, a arquitetura e os fluxos, as decisões importantes, a operação do repositório, as tabelas de consulta e o glossário. O modo de usar está na documentação de quem usa.
