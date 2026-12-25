# 039 · Sem limite fixo de sessões: uma Builder por issue pronta, até a cota

**Data:** 2026-12-25
**Status:** aceita pela pessoa, sem caso real. Substitui o limite de sessões da [decisão 028](028-agentes-enxutos-e-penpot.md) (no máximo 4 sessões e uma Builder por padrão). O resto da 028 continua.

## Contexto

A decisão 028 limitou o projeto a 4 sessões ao mesmo tempo: a Lead, o Designer e até duas Builders. A Builder era uma por vez, por padrão, e a segunda só abria com fatias marcadas como independentes. O motivo era a revisão: mais Builders aumentariam a fila de PRs.

Na revisão do método (ponto 1), a pessoa pediu o contrário: nenhum limite de execuções, sempre o máximo de agentes ao mesmo tempo, desde que as tarefas não colidam. O método já tinha as peças para isso. Cada issue lista os arquivos que pode e não pode tocar e as dependências, e o núcleo 02 já mandava tarefas que se cruzam para a fila.

## Decisão

1. **Sem número máximo de sessões.** A Lead abre, ao mesmo tempo, uma Builder para cada issue pronta. Pronta quer dizer:
   - as dependências da issue já foram integradas;
   - o contrato está fechado, quando há um;
   - a tarefa não colide com nenhuma tarefa aberta.
2. **Colidir** é ter listas de arquivos permitidos que se cruzam, tocar o mesmo ponto quente ou dividir estado. Pontos quentes são as dependências da raiz e o lockfile, a migração, a configuração de CI e os pontos quentes da lista do projeto. Estado dividido é, por exemplo, o mesmo banco de teste ou a mesma conta externa. A tarefa que colide espera a outra ser integrada. O Designer, a Auditoria e os guias em sessão própria seguem a mesma regra.
3. **O limite é a cota.** No primeiro aviso de limite de uso ou de taxa, a Lead para de abrir sessões. As abertas terminam ou passam a tarefa como na passagem por cota.
4. **A revisão acompanha.** A Lead revisa cada PR quando ele chega, na ordem das dependências, com as personas em paralelo. Depois de cada merge, as Builders abertas trazem a `main`.
5. **Medição.** A memória do projeto anota quantas sessões correram juntas e as colisões que escaparam da conferência. A Fase 9 ajusta a regra com esses dados.

## Alternativas consideradas

- **Manter o limite da 028:** protege a revisão, mas deixa issues prontas paradas, contra o que a pessoa pediu.
- **Trocar por outro número fixo:** qualquer número erra para um lado. A colisão e a cota medem o que de fato limita.

## Consequências

- Um plano com muitas issues independentes anda em paralelo, e o tempo total cai.
- **Riscos:**
  - A fila de revisão da Lead cresce. As personas rodam em paralelo para compensar.
  - A cota acaba mais rápido. A regra do primeiro aviso evita perder trabalho.
- A faixa de portas das worktrees passa de 10 para 90 (3010 a 3099).
- Arquivos alterados:
  - núcleo 02;
  - os harnesses da Lead e da Builder;
  - `nova-tarefa.sh`, o README e a figura da equipe;
  - o verificador;
  - a decisão 028 (aviso de substituição).
- Versão maior (26.0.0): muda uma regra do núcleo.
