#!/usr/bin/env bash
# Prepara um projeto novo com os modelos do método.
# Uso: scripts/novo-projeto.sh <pasta-do-projeto>
#   <pasta-do-projeto>  pasta que já existe (de preferência um repositório Git novo)
#   Todas as sessões rodam no Claude Code (decisão 024).
#   Os harnesses dos papéis vão sempre para processo/agentes/ (decisão 029), e as referências deles para processo/referencias/.
# Copia: formulários de tarefa e de bug (com o config.yml que desliga a issue em branco), modelo de PR, CI,
# a política de integração (processo/aprovacoes.json, o script, os hooks, .claude/settings.json e o workflow), scripts de worktree, e cria CLAUDE.md,
# processo/DESENVOLVIMENTO.md e processo/memoria-do-projeto.md carimbados com a versão do método. Nunca sobrescreve arquivos existentes.
# Se o projeto já tem CLAUDE.md, não o toca: só avisa.
set -euo pipefail

raiz="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
uso="Uso: scripts/novo-projeto.sh <pasta-do-projeto>"

if [[ $# -lt 1 ]]; then
  echo "$uso" >&2
  exit 1
fi

# O único argumento é a pasta. Qualquer outro, inclusive opções antigas, mostra o uso.
restantes=("$@")
if [[ ${#restantes[@]} -ne 1 ]]; then
  echo "$uso" >&2
  exit 1
fi
alvo="${restantes[0]}"

if [[ ! -d "$alvo" ]]; then
  echo "A pasta $alvo não existe. Crie o repositório do projeto primeiro." >&2
  exit 1
fi
alvo="$(cd "$alvo" && pwd)"

versao="$(tr -d '[:space:]' < "$raiz/VERSION")"

# origem|destino (relativo ao projeto)
copias=(
  "modelos/issue-tarefa.yml|.github/ISSUE_TEMPLATE/tarefa.yml"
  "modelos/issue-bug.yml|.github/ISSUE_TEMPLATE/bug.yml"
  "modelos/issue-config.yml|.github/ISSUE_TEMPLATE/config.yml"
  "modelos/pull_request_template.md|.github/pull_request_template.md"
  "modelos/ci-node.yml|.github/workflows/ci.yml"
  "modelos/nova-tarefa.sh|processo/scripts/nova-tarefa.sh"
  "modelos/remover-tarefa.sh|processo/scripts/remover-tarefa.sh"
  "modelos/memoria-do-projeto.md|processo/memoria-do-projeto.md"
  "modelos/modelo-requisitos.md|processo/requisitos.md"
  "modelos/aprovacoes.json|processo/aprovacoes.json"
  "modelos/politica-de-integracao.mjs|processo/scripts/politica-de-integracao.mjs"
  "modelos/hooks/registro.mjs|processo/hooks/registro.mjs"
  "modelos/hooks/registrar-aprovacao.mjs|processo/hooks/registrar-aprovacao.mjs"
  "modelos/hooks/guardar-integracao.mjs|processo/hooks/guardar-integracao.mjs"
  "modelos/hooks/registrar-skill.mjs|processo/hooks/registrar-skill.mjs"
  "modelos/skills-carregadas.mjs|processo/scripts/skills-carregadas.mjs"
  "modelos/ci-politica.yml|.github/workflows/politica.yml"
)
gerados=("processo/DESENVOLVIMENTO.md" "processo/telas")
gerados+=("processo/agentes" "processo/referencias")

# Antes de escrever qualquer coisa, garante que nada será sobrescrito
conflitos=()
for item in "${copias[@]}"; do
  destino="${item#*|}"
  [[ -e "$alvo/$destino" ]] && conflitos+=("$destino")
done
for destino in "${gerados[@]}"; do
  [[ -e "$alvo/$destino" ]] && conflitos+=("$destino")
done
if [[ ${#conflitos[@]} -gt 0 ]]; then
  echo "Nada foi alterado. Estes arquivos já existem em $alvo:" >&2
  printf '  - %s\n' "${conflitos[@]}" >&2
  exit 1
fi

for item in "${copias[@]}"; do
  origem="${item%%|*}"
  destino="${item#*|}"
  mkdir -p "$alvo/$(dirname "$destino")"
  cp "$raiz/$origem" "$alvo/$destino"
done
chmod +x "$alvo/processo/scripts/nova-tarefa.sh" "$alvo/processo/scripts/remover-tarefa.sh"

# Os harnesses dos papéis (decisão 029): a única fonte de instrução de cada sessão, sem o modelo
mkdir -p "$alvo/processo/agentes"
for h in "$raiz"/modelos/agentes/*.md; do
  [[ "$(basename "$h")" == _* ]] && continue
  cp "$h" "$alvo/processo/agentes/"
done
# A referência de cada papel (conceitos e skills) vai junto do harness que a cita
mkdir -p "$alvo/processo/referencias"
cp "$raiz"/modelos/referencias/*.md "$alvo/processo/referencias/"

# CLAUDE.md do projeto: toda sessão já nasce com o contexto
if [[ -e "$alvo/CLAUDE.md" ]]; then
  echo "AVISO: o CLAUDE.md já existe e não foi alterado; acrescente a ele as linhas @processo/DESENVOLVIMENTO.md e @processo/memoria-do-projeto.md." >&2
else
  sed -e "s|{{VERSAO}}|$versao|g" "$raiz/modelos/CLAUDE-projeto.md" > "$alvo/CLAUDE.md"
fi


# Hooks do Claude Code (decisão 027): guardam a política de integração em toda sessão do projeto
if [[ -e "$alvo/.claude/settings.json" ]]; then
  echo "AVISO: o .claude/settings.json já existe e não foi alterado; acrescente a ele os hooks de modelos/claude-settings.json do método." >&2
else
  mkdir -p "$alvo/.claude"
  cp "$raiz/modelos/claude-settings.json" "$alvo/.claude/settings.json"
fi

linha_especialistas="- Harnesses: cada sessão lê primeiro o seu harness em \`processo/agentes/\` (lead, designer, builder; product e architect são guias da Lead) e atua dentro dele. A Lead abre todas as sessões, e nenhuma sessão abre outra. No Orca, mantenha o padrão Settings → Orchestration → Nested worker depth = 1."


mkdir -p "$alvo/processo/telas"
cat > "$alvo/processo/telas/README.md" <<'DOC'
# Telas aprovadas

O registro das telas aprovadas pela pessoa (decisões 015 e 023 do método). É a fonte do desenho: o código segue só o que está aqui. A cada aprovação, o Designer acrescenta, num PR: uma captura por tela e estado (`R-NN-nome-estado.png`), a data e onde está o original, e atualiza `tokens.json` e o catálogo `design-system.md`. Toda mudança de tela começa no desenho e neste registro, antes do código. Projeto sem interface: escreva "sem interface" nesta linha e deixe a pasta assim.

| Tela | Requisitos | Estados | Aprovada em | Onde está o original |
|---|---|---|---|---|
DOC
cat > "$alvo/processo/DESENVOLVIMENTO.md" <<DOC
# Como desenvolvemos este projeto

Versão do método: $versao
Ferramenta: Claude Code, em todas as sessões (a Lead no \`claude-opus-5-6\`; as outras pela tabela de modelos da Lead)
Telas: (link do arquivo no Penpot; o registro em processo/telas/ é a fonte; "sem interface" se não houver)

Consulte o núcleo e os modelos pela skill \`metodo:consultar\`, do plugin \`metodo\`. Este documento registra o que vale neste projeto.

## Regras que valem aqui

1. **Alvo antes de construir.** Entender, escrever de volta, desenhar e só então construir.
2. **Uma mudança, uma branch.** Nunca commit direto na \`main\`; tudo entra por Pull Request com o CI verde.
3. **Teste primeiro nas mudanças de comportamento e correções de bugs.** Toda tarefa tem evidência e passa pelo CI obrigatório.
4. **A Lead valida antes de integrar.** A trilha define o alcance e quando a revisão precisa ser independente.
5. **As branches integradas ficam no GitHub.** A Lead integra com \`gh pr merge N --merge --match-head-commit <SHA-verificado>\`, sem \`--delete-branch\`.
6. **A pessoa decide o que tem impacto grande** (seção Aprovações, abaixo); o resto a Lead decide e registra.

## Sessões

Todas as sessões rodam no Claude Code: a Lead, o Designer, as Builders e os revisores. A Lead usa o \`claude-opus-5-6\`; as outras sessões e os subagentes usam o modelo da tabela do harness da Lead (\`processo/agentes/lead.md\`), pela trilha da tarefa. No Orca: \`--agent claude --model <modelo>\`. Quando a cota acaba no meio de uma tarefa, a sessão faz commit, envia a branch e comenta na issue onde parou; a Lead abre outra sessão na mesma branch.

## Aprovações

Uma decisão é da pessoa quando aciona pelo menos um gatilho. Ela muda **o que** será construído, é difícil ou impossível de desfazer, atinge usuários reais, custa dinheiro ou muita cota, aceita um risco de segurança ou de dados pessoais ou muda as regras do jogo. Sem gatilho, a Lead decide e registra.

**O que espera o seu \`aprovo #N\`** (decisão 034 do método):
- **Segurança:** login, permissões, segredos e a correção de vulnerabilidade.
- **Pagamentos.**
- **Dados:** dados pessoais, migração e exclusão.
- **Contrato da API.**
- **Publicação em produção.**
- **O que não se desfaz** com \`git revert\`.
- **As regras do projeto.**

Todo PR fora dessa lista a Lead integra sozinha, em qualquer trilha e mesmo fora do plano, e o lista no resumo por marco. No Profundo, isso vem depois do leque completo de personas. Cada PR começa com a linha \`**Sua aprovação:** precisa | não precisa\` e leva a etiqueta \`precisa-da-sua-aprovacao\` ou \`lead-integra\`. Assim você vê, na lista de PRs, quais esperam por você. Na dúvida, sobe para a pessoa. Para integrar, confira escopo, CI e validação. Se o merge publicar em produção, obtenha a autorização antes dele. Consulte "Portões de aprovação" no núcleo 01 e registre aqui as decisões específicas deste projeto.

- (nenhum ajuste ainda)

**Como a regra é garantida:** \`processo/aprovacoes.json\` lista os caminhos das áreas sensíveis deste projeto e diz se o merge publica (\`merge_publica\`). O check "Política de integração" do CI e os hooks de \`.claude/settings.json\` fazem valer essa política. Ajuste os caminhos à stack no primeiro PR depois da spec; mudar a política é decisão da pessoa.

**O que vale como aprovação:** para um PR, a pessoa escreve \`aprovo #N\` na sessão da Lead, e o hook registra a aprovação no commit atual do PR. Para o resto (plano, spec, publicação fora do merge), vale a mensagem dela na sessão da Lead ou o portão do Orca resolvido com a resposta dela, sempre inequívoca. Comentário, rótulo ou review no GitHub não valem sozinhos, porque os agentes usam a mesma conta. A Lead registra a aprovação na issue ou no PR, com a data e o que ela cobre.

## Skills

Cada sessão carrega pela ferramenta Skill, com o nome completo (\`agent-skills:<nome>\`), cada skill que o seu harness cita, antes do passo que a usa, nunca de memória (decisão 033 do método). O hook \`processo/hooks/registrar-skill.mjs\` registra cada carga e cada persona chamada. O PR declara \`Papel:\` e \`Cenários:\`, e a seção "Skills usadas" dele é a saída de \`node processo/scripts/skills-carregadas.mjs --pr N\`. Sem as skills e as personas que a política exige, o merge não passa.

## Integração direta

A Lead integra o PR com aceite no escopo, CI e revisões da trilha no SHA verificado, regras da branch atendidas e autorizações resolvidas. No Básico, use verificação focada. No Padrão, use revisão independente de uma persona do Agent Skills ou de outra sessão. No Profundo, use revisão especializada, recuperação prevista e autorização escrita que cubra a integração. Um merge que publica exige autorização de publicação. Consulte os critérios completos no núcleo 01.

## Impacto da tarefa

- **Básico** para ajuste local, reversível com \`git revert\`, sem mudança de comportamento e sem área sensível: aceite curto, evidência focada e CI verde.
- **Padrão** para mudança de comportamento ou efeito compartilhado, com escopo conhecido e sem área sensível: teste primeiro e revisão independente.
- **Profundo** quando toca uma área sensível, não se desfaz com \`git revert\`, atinge usuários reais ou é incidente. Registre os riscos, como conter ou recuperar e as aprovações aplicáveis.

A Lead registra a trilha, o motivo, a verificação e o portão aplicável na issue ou no PR. Se o alcance mudar, reclassifica antes de seguir. Consulte "Impacto da tarefa" no núcleo 01.

**Áreas sensíveis** (tocar qualquer uma leva ao Profundo e pede autorização própria): autenticação e permissões; pagamentos; dados pessoais; migração ou exclusão de dados; segredos e configuração de conta; CI, infraestrutura e publicação; contrato da API que quebra quem usa; entrada não confiável que chega a consulta, HTML, comando ou URL buscada pelo servidor. Acrescente aqui as áreas próprias deste projeto.

## Quanto verificar

| | Básico | Padrão | Profundo |
|---|---|---|---|
| Sessões | a Lead sozinha | a Lead e uma Builder | a Lead, a Builder e os guias e as personas do risco |
| Testes | antes e depois e CI | TDD, suíte, build e \`CONSTRAINTS.md\` | e caminhos de falha, retomada e recuperação ensaiada |
| Revisão | verificação focada da Lead | \`code-reviewer\` e \`test-engineer\` (só \`code-reviewer\` até 2 arquivos e menos de 50 linhas) | leque completo com \`security-auditor\` e \`doubt-driven-development\` |
| Auditoria da Cloudflare | nunca | nunca | só antes da primeira publicação ou em mudança de exposição |

Não se gasta no Básico: spec, plano, Builder, personas ou auditoria. Não se gasta no Padrão: \`security-auditor\`, \`doubt-driven-development\` ou auditoria. Consulte "Quanto verificar" no núcleo 01.

## Agent Skills

Use o ciclo do núcleo 01, só com o Agent Skills e a \`security-audit\` da Cloudflare. Os artefatos ficam nos caminhos do Addy: a spec em \`SPEC.md\` (ou \`SPEC-<mudança>.md\`), o plano em \`tasks/plan.md\`, com uma issue por tarefa (as issues são a lista de tarefas), e as metas em \`CONSTRAINTS.md\`. No Claude Code, os comandos levam o prefixo (\`/agent-skills:spec\`, \`/agent-skills:plan\`, \`/agent-skills:build\`, uma issue por sessão; não se usa o \`build auto\`, que junta o plano numa branch só). A aprovação do plano pela pessoa cobre a integração das tarefas dele. A issue guarda o aceite e a evidência da tarefa. Antes de a Lead abrir a próxima issue, registre o comando e o resultado da verificação.

## Comandos do projeto

- Método: plugin \`metodo\` do Claude Code (a skill \`metodo:consultar\` dá o caminho do núcleo e dos modelos)

- Testes: (preencha)
- Tipos / lint: (preencha)
- Build: (preencha)
- Servidor local: (preencha)

## Tarefas e sessões

- Tarefas: issues com o formulário de tarefa (\`.github/ISSUE_TEMPLATE/tarefa.yml\`). Bugs: o formulário de bug (\`.github/ISSUE_TEMPLATE/bug.yml\`) e o "Ciclo de um bug" do método.
- Worktrees: \`processo/scripts/nova-tarefa.sh <tipo> <slug>\` e \`processo/scripts/remover-tarefa.sh <tipo> <slug>\`.
- Com o Orca: a Lead distribui as tarefas aos agentes (\`orca orchestration worker-start\`); o Orca cria e remove as worktrees, e os scripts acima ficam para quem trabalha sem ele. A Lead segue \`processo/agentes/lead.md\`.
- Claude Code: toda sessão lê o \`CLAUDE.md\`. No Padrão e no Profundo, a revisão independente vem de uma persona ou de outra sessão. Quando a cota acaba, registre commit, branch e ponto de retomada na issue. Com back e front em tarefas paralelas, aprove o contrato da API antes da construção.
${linha_especialistas:+$linha_especialistas
}- Para trazer este projeto à versão mais nova do método: atualize o plugin e rode \`/metodo:atualizar-projeto\`, que propõe os ajustes numa branch.
- Requisitos: \`processo/requisitos.md\` (fichas R-xx com o peso). Com interface, a identidade e todas as telas são aprovadas pela pessoa e registradas em \`processo/telas/\` antes do plano; o código segue a versão registrada.
- Memória do projeto: \`processo/memoria-do-projeto.md\`.

## Antes do primeiro push para um repositório público

Rode a higiene de dados do método: nada de e-mail pessoal, telefone ou token em documentos, testes e commits.
DOC

echo "Projeto preparado em: $alvo (método $versao, Claude Code)"
echo "Próximos passos:"
echo "  1. Faça o primeiro push da main, deixe o CI rodar e só depois ative a proteção da main."
echo "  2. Preencha processo/DESENVOLVIMENTO.md (comandos) e processo/memoria-do-projeto.md."
echo "  3. Ajuste os caminhos das áreas sensíveis em processo/aprovacoes.json à stack, e torne obrigatório o check Política de integração."
echo "  4. Abra a Lead com /metodo:lead (plugin metodo) e defina com ela o alvo da primeira entrega."
