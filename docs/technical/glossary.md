# Glossário

| Termo | O que é |
|---|---|
| **ADR** | Registro de uma decisão de arquitetura: contexto, decisão, status e consequências. No método, fica em `decisoes/`; num projeto, em `processo/decisoes/`. |
| **Área sensível** | Um grupo de caminhos de `processo/aprovacoes.json`, como `**/auth/**`. Tocar um deles pede a trilha Profundo. |
| **`aprovo #N`** | A frase com que a pessoa aprova o PR N, escrita na sessão da Lead. Vale para o commit atual do PR. |
| **`aprovo o plano`** | A frase com que a pessoa aprova todas as issues do plano de uma vez. |
| **Builder** | A sessão que constrói uma issue, numa worktree própria, com o teste primeiro. |
| **Cenário** | O tipo de trabalho de um PR, como "Funcionalidade nova". Cada cenário pede as suas skills. |
| **CI** | As verificações que o GitHub roda a cada PR. Num projeto, inclui o check "Política de integração". |
| **Cópia instalada** | Os arquivos do método que o plugin deixa na máquina e que as sessões leem. |
| **Etiqueta** | `precisa-da-sua-aprovacao` ou `lead-integra`, posta pela Lead e conferida pelo CI. |
| **Fonte de skills** | O Agent Skills, do Addy Osmani, ou a `security-audit`, da Cloudflare, numa versão fixa. |
| **Guarda** | O hook `guardar-integracao.mjs`, que segura o merge, o push e o comando destrutivo fora da regra. |
| **Harness** | O documento de um papel: o que ele faz, em que ordem e onde para. |
| **Hook** | Um comando que o Claude Code executa num momento fixo, como antes de usar uma ferramenta. |
| **Issue** | Uma tarefa no GitHub, com os arquivos que ela pode tocar e o resultado esperado. |
| **Lead** | A sessão principal, a única que fala com a pessoa. Planeja, abre as outras sessões, revisa e integra. |
| **Persona** | Um revisor do Agent Skills, como `code-reviewer`, chamado pela Lead com contexto limpo. |
| **Plugin** | Um pacote que o Claude Code instala e atualiza. O método é o plugin `metodo`. |
| **Política de integração** | O script que decide se um PR segue a regra e se espera a pessoa. |
| **PR** | Pull request: uma mudança proposta, lida e testada antes de entrar na `main`. |
| **Sessão** | Uma conversa com o agente no Claude Code, com memória própria. |
| **Skill** | Um guia de trabalho que o agente carrega na hora, pela ferramenta Skill. |
| **Trilha** | O nível de cuidado de uma tarefa: Básico, Padrão ou Profundo. |
| **Worktree** | Uma pasta separada do mesmo repositório Git, para uma sessão não pisar nos arquivos de outra. |
