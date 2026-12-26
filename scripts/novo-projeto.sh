#!/usr/bin/env bash
# Prepara um projeto novo com os modelos do método.
# Uso: scripts/novo-projeto.sh <pasta-do-projeto>
#   <pasta-do-projeto>  pasta que já existe (de preferência um repositório Git novo)
#   Todas as sessões rodam no Claude Code (decisão 024).
#   Decisão 040: o projeto guarda só o código, o CI e o conhecimento dele. Harnesses, referências, hooks e scripts
#   de worktree vêm da cópia do método instalada pelo plugin e não são copiados.
# Copia: formulários de tarefa e de bug (com o config.yml que desliga a issue em branco), modelo de PR, CI,
# a política de integração (processo/aprovacoes.json, o script e o workflow, com o papeis.json exportado dos harnesses),
# a memória e os requisitos, e cria o CLAUDE.md carimbado com a versão do método, com a seção Este projeto (decisão 038).
# Nunca sobrescreve arquivos existentes.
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
  "modelos/memoria-do-projeto.md|processo/memoria-do-projeto.md"
  "modelos/modelo-requisitos.md|processo/requisitos.md"
  "modelos/aprovacoes.json|processo/aprovacoes.json"
  "modelos/politica-de-integracao.mjs|.github/scripts/politica-de-integracao.mjs"
  "modelos/ci-politica.yml|.github/workflows/politica.yml"
)
gerados=("processo/telas" ".github/scripts/papeis.json")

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

# Os papéis e o mapa de cenários que a política confere no CI, exportados dos harnesses do método (decisão 040)
node "$raiz/modelos/politica-de-integracao.mjs" --exportar-papeis "$raiz/modelos/agentes" > "$alvo/.github/scripts/papeis.json"

# CLAUDE.md do projeto: toda sessão já nasce com o contexto
if [[ -e "$alvo/CLAUDE.md" ]]; then
  echo "AVISO: o CLAUDE.md já existe e não foi alterado; acrescente a ele a linha @processo/memoria-do-projeto.md e a seção Este projeto de modelos/CLAUDE-projeto.md do método." >&2
else
  sed -e "s|{{VERSAO}}|$versao|g" "$raiz/modelos/CLAUDE-projeto.md" > "$alvo/CLAUDE.md"
fi



mkdir -p "$alvo/processo/telas"
cat > "$alvo/processo/telas/README.md" <<'DOC'
# Telas aprovadas

O registro das telas aprovadas pela pessoa (decisões 015 e 023 do método). É a fonte do desenho: o código segue só o que está aqui. A cada aprovação, o Designer acrescenta, num PR: uma captura por tela e estado (`R-NN-nome-estado.png`), a data e onde está o original, e atualiza `tokens.json` e o catálogo `design-system.md`. Toda mudança de tela começa no desenho e neste registro, antes do código. Projeto sem interface: escreva "sem interface" nesta linha e deixe a pasta assim.

| Tela | Requisitos | Estados | Aprovada em | Onde está o original |
|---|---|---|---|---|
DOC

echo "Projeto preparado em: $alvo (método $versao, Claude Code)"
echo "Próximos passos:"
echo "  1. Faça o primeiro push da main com o repositório do GitHub ainda vazio (a guarda só deixa passar esse), deixe o CI rodar e só depois ative a proteção da main."
echo "  2. Preencha a seção Este projeto do CLAUDE.md (telas e comandos) e processo/memoria-do-projeto.md."
echo "  3. Ajuste os caminhos das áreas sensíveis em processo/aprovacoes.json à stack, e torne obrigatório o check Política de integração."
echo "  4. Abra a Lead com /metodo:lead (plugin metodo) e defina com ela o alvo da primeira entrega. Os hooks da política vêm do plugin."
