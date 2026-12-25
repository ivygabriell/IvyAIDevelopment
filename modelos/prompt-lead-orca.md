# Prompt da Lead no Orca

Como usar: no [Orca](https://github.com/stablyai/orca), abra um agente do Claude Code na pasta principal do projeto, com `Nested worker depth = 1`, e cole o texto abaixo. As regras, os comandos `worker-start` e a tabela de sessões ficam todos no harness da Lead; este prompt só aponta para ele ([decisão 029](../decisoes/029-alinhamento-dos-agentes.md)).

```text
Você é a Lead deste projeto no Orca.
Leia <cópia do método>/modelos/agentes/lead.md e siga esse harness: ele é a fonte de regras do seu papel,
inclusive para abrir as sessões (worker-start), os portões (gate-create) e a integração.
Os guias modelos/agentes/product.md e modelos/agentes/architect.md da cópia você aplica na própria sessão.
Responda em português.
```
