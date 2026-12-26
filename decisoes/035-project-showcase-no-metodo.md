# 035 · A project-showcase entra no método, com os hooks da documentação

**Data:** 2026-12-15
**Status:** aceita por pedido explícito da pessoa. Ajusta a [decisão 030](030-metodo-como-plugin.md), que limitava o plugin a quatro skills e deixava todos os hooks no projeto. Depois, a [decisão 040](040-repo-limpo.md) levou os hooks da política para o plugin, e a [decisão 050](050-showcase-tres-documentos.md) pôs a primeira documentação numa issue do plano, antes da primeira publicação.

## Contexto

O método não dizia como criar o README e a documentação do produto. A `documentation-and-adrs`, do Addy, cobre decisões e documentação desatualizada, mas não produz diagramas, capturas, GIFs, vídeos nem PDF. A pessoa pediu uma skill para isso, `project-showcase`, criada primeiro como skill pessoal. Depois pediu que ela fizesse parte do fluxo e que o README e a documentação evoluíssem sozinhos com o projeto.

## Decisão

- **A skill entra no plugin** como `metodo:project-showcase`. Ela é do próprio método: as fontes externas continuam sendo só o Agent Skills e a `security-audit` ([decisão 023](023-addy-e-cloudflare-como-fontes.md)).
- **Os hooks dela ficam no plugin,** em `skills/project-showcase/hooks.json`. Assim valem em todo projeto que usa o método, sem copiar arquivo. Os hooks da política de integração continuam no projeto, porque precisam valer com o plugin desligado (decisão 030).
- **O hook só age em projeto com `docs/showcase.json`.** Ele informa as seções atrasadas no início da sessão e recusa `git push` e `gh pr create` até a seção ser conferida.
- **A Lead cria a primeira documentação** depois da primeira entrega integrada. **A Builder atualiza** a seção afetada no mesmo PR do código.

## Consequências

- O README e a documentação passam a fazer parte da entrega, com texto e imagem ligados ao código que os prova.
- Cada PR que muda código explicado na documentação leva um passo a mais: atualizar a seção ou registrar por que ela continua certa.
- O hook vê que o código mudou, não se o texto está correto. Um push feito fora do Claude Code também passa. A revisão do PR cobre os dois casos.
- Sem o `agent-skills` ou a `security-audit` instalados, o Claude Code desliga o plugin `metodo` inteiro, e os hooks deixam de conferir sem recusar nada (testado no 2.1.348).
- O plugin fica cerca de 1 MB maior, pelas imagens do modelo de README.
- GIF e vídeo pedem Chrome e `ffmpeg` na máquina de quem os grava.
- A skill ainda não foi usada num projeto real de ponta a ponta. O primeiro uso entra na retrospectiva da Fase 9.
- Quem tinha a versão pessoal em `~/.claude/skills/` deve removê-la, junto com os hooks do `~/.claude/settings.json`, para não conferir duas vezes.
- Arquivos: `skills/project-showcase/`, `.claude-plugin/`, `nucleo/01`, os harnesses da Lead e da Builder, `modelos/CLAUDE-projeto.md`, `skills/consultar`, `README.md`, `CLAUDE.md` e o verificador.
