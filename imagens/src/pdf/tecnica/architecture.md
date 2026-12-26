# Arquitetura

O método não é uma aplicação, e por isso não tem as camadas de uma. Ele se organiza pela distância entre a regra e quem a faz valer. O núcleo escreve a regra, e o harness diz a cada papel como cumpri-la. A skill do plugin só aponta para os dois, e os hooks, a política e o CI conferem o que as sessões fizeram ([decisões 029](../../../../decisoes/029-alinhamento-dos-agentes.md) e [030](../../../../decisoes/030-metodo-como-plugin.md)). Uma regra nova entra no núcleo ou no harness, nunca na skill. A exceção é a `project-showcase`, que traz o próprio conteúdo ([decisão 035](../../../../decisoes/035-project-showcase-no-metodo.md)).

## As peças

![Diagrama de contêineres. À esquerda, a cópia instalada do plugin, com as skills, o núcleo e os harnesses, os hooks da política e o hook da documentação. À direita, o repositório do produto, com CLAUDE.md e processo/, .github/scripts/, .github/workflows/ e docs/showcase.json. Abaixo, o GitHub, onde o CI roda a cada PR.](../../../conteineres.svg)

**Na cópia instalada do plugin**, na máquina de quem usa:

- **Skills do método** ([`skills/`](../../../../skills)): os pontos de entrada, `/metodo:novo-projeto`, `/metodo:lead`, `/metodo:atualizar-projeto`, `metodo:consultar` e `metodo:project-showcase`.
- **Núcleo, harnesses e referências** ([`nucleo/`](../../../../nucleo), [`modelos/agentes/`](../../../../modelos/agentes), [`modelos/referencias/`](../../../../modelos/referencias)): as regras e o roteiro de cada papel. As sessões os leem daqui, sem cópia no produto, para que uma atualização do plugin chegue a todos os projetos de uma vez ([decisão 040](../../../../decisoes/040-repo-limpo.md)).
- **Hooks da política** ([`modelos/hooks/`](../../../../modelos/hooks)): `registrar-aprovacao.mjs` grava a frase da pessoa, `registrar-skill.mjs` anota cada skill carregada, e `guardar-integracao.mjs` segura o merge, o push e o comando destrutivo fora da regra. Só agem num projeto com `processo/aprovacoes.json`.
- **Hook da documentação** ([`skills/project-showcase/hooks.json`](../../../../skills/project-showcase/hooks.json)): roda `drift.mjs` no início da sessão e antes de `git push` e `gh pr create`.

**No repositório do produto**, criado pelo gerador [`scripts/novo-projeto.sh`](../../../../scripts/novo-projeto.sh), que nunca sobrescreve um arquivo:

- **`CLAUDE.md` e `processo/`**: as regras do projeto, os requisitos, as telas e a lista sensível, `processo/aprovacoes.json`.
- **`.github/scripts/`**: a política de integração e `papeis.json`, exportado dos harnesses, com as skills de cada papel e o mapa de cenários.
- **`.github/workflows/`**: o CI do projeto e `politica.yml`, que roda a política a partir da base do PR, para que um PR não afrouxe a própria checagem.
- **`docs/showcase.json`**: o mapa entre cada seção da documentação e o código que ela explica, criado pela `project-showcase` na primeira documentação.

A política mora no produto e os hooks moram no plugin por motivos diferentes. O CI do GitHub precisa da política dentro do repositório. Os hooks precisam rodar em toda sessão, inclusive antes de o projeto existir.

## Fluxos

### Integrar um PR

![Cinco passos com dois PRs da barbearia: a Builder abre o PR, o CI confere a política, as personas revisam, os caminhos se separam entre lead-integra e precisa-da-sua-aprovacao, e o hook confere antes do merge.](../../../caminho-do-pr.svg)

1. **A Builder abre o PR** com a trilha em "Impacto e motivo:", a linha "Sua aprovação:" e `Closes #N`.
2. **O CI roda `politica.yml`.** A política, lida da base do PR, compara os arquivos com `processo/aprovacoes.json`, lê a issue e confere a etiqueta. Sai vermelho se a trilha, a declaração ou a etiqueta não batem com os arquivos.
3. **As personas revisam**, chamadas pela Lead com contexto limpo, nas que a trilha exige.
4. **Os caminhos se separam.** Com `lead-integra`, a Lead segue. Com `precisa-da-sua-aprovacao`, ela espera `aprovo #N`, e `registrar-aprovacao.mjs` grava a frase com o commit.
5. **O hook confere.** Antes de `gh pr merge`, `guardar-integracao.mjs` roda a política de novo e confere o commit, as skills e as personas do registro e a aprovação. Faltando algo, recusa e diz o quê.

### Adotar o método num projeto

1. `/metodo:novo-projeto .` roda o gerador, que copia os modelos e exporta `papeis.json` dos harnesses da cópia instalada.
2. O gerador cria o `CLAUDE.md` com a versão do método carimbada e a seção Este projeto, para a pessoa preencher.
3. `/metodo:lead` abre a sessão principal, que lê o harness da Lead na cópia do plugin.

### A documentação acompanha o código

1. Na primeira documentação, a `project-showcase` cria `docs/showcase.json`, com cada seção e os arquivos que ela cobre.
2. No início de cada sessão, `drift.mjs hook` lista as seções atrasadas.
3. Antes de `git push` e `gh pr create`, o mesmo hook recusa o comando enquanto uma seção atrasada não for marcada com `drift.mjs seen`.

### As fontes de skills são atualizadas toda semana

1. Toda segunda-feira, às 9h UTC, [`atualizar-fontes.yml`](../../../../.github/workflows/atualizar-fontes.yml) roda `node scripts/atualizar-fontes.mjs --aplicar`.
2. Se o Agent Skills ou a `security-audit` mudaram, o script troca o SHA em `fontes.json`, no marketplace e nos links fixados, sobe a versão de correção e escreve o CHANGELOG.
3. A rotina abre um PR, que passa pela aprovação da pessoa como qualquer outro.

## Conceitos transversais

- **Registros fora do Git.** As aprovações e as skills carregadas ficam no diretório comum do Git (`git rev-parse --git-common-dir`). Esse diretório não é versionado e vale para todas as worktrees. A guarda recusa a escrita direta nesses arquivos.
- **Recusa com motivo.** Todo hook que bloqueia sai com o código 2 e diz à sessão o que falta, na frase que ela precisa usar.
- **Testes de verdade.** O verificador cria repositórios Git temporários, roda a política e os hooks como o Claude Code os rodaria e confere cada recusa e cada liberação.
- **Uma fonte por regra.** Os textos citam a decisão em vez de repetir a regra. Os harnesses dizem como cumpri-la, sem reescrevê-la.
