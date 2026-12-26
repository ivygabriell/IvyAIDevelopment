# Operação

O método não roda num servidor. Ele é publicado como versão do plugin, e quem o usa recebe a versão nova com `/plugin update`. Operar é levar uma mudança até a `main` sem quebrar os projetos que já o usam.

## O caminho de uma mudança

1. **Uma branch por mudança**, nunca um commit direto na `main`.
2. **O teste antes do texto.** A verificação nova entra em `scripts/verificar.mjs` e falha antes da mudança.
3. **A decisão, quando uma regra muda:** `decisoes/NNN-slug.md`, a entrada no `CHANGELOG.md` e a versão nova em `VERSION` e em `.claude-plugin/plugin.json`.
4. **A conferência local**, com os três comandos abaixo verdes.
5. **O PR**, com o modelo de `.github/pull_request_template.md` preenchido: o problema, o resultado esperado e como a mudança foi conferida.
6. **O CI "Verificar o método"** roda `node scripts/verificar.mjs` em Node 22 a cada PR e a cada push na `main`.
7. **O merge** com `gh pr merge N --merge`, só com a aprovação da pessoa e sem apagar a branch ([decisões 002](../../../../decisoes/002-integrar-com-commit-de-merge.md) e [003](../../../../decisoes/003-branches-integradas-ficam-no-github.md)).

```bash
node scripts/verificar.mjs                          # estrutura, links, modelos, política, hooks e scripts
claude plugin validate .                            # o plugin e o marketplace
node skills/project-showcase/scripts/drift.mjs status   # a documentação em dia com o código
```

## Versão

O `CHANGELOG.md` segue o versionamento semântico do próprio método:

| Mudança | Versão |
|---|---|
| A estrutura ou uma regra do núcleo muda | maior (`33.0.0`) |
| Conteúdo novo: cenário, modelo, referência | menor (`33.1.0`) |
| Ajuste de texto ou fonte atualizada | correção (`33.0.1`) |

A versão de `.claude-plugin/plugin.json` é sempre a do `VERSION`, e o verificador confere.

## Fontes de skills

O SHA de cada fonte fica em `fontes.json`, e todo link fixado e o `.claude-plugin/marketplace.json` usam o mesmo SHA. A rotina semanal ([architecture.md](architecture.md#as-fontes-de-skills-são-atualizadas-toda-semana)) abre um PR quando uma fonte muda. Antes de aprová-lo, leia a comparação: uma skill que mudou pode pedir ajuste nos harnesses.

```bash
node scripts/atualizar-fontes.mjs --verificar   # diz se o Addy ou a Cloudflare mudaram, sem tocar em nada
```

## Figuras, PDFs e demonstração

As figuras do README e desta documentação saem de [`imagens/src/`](../..). Quando a identidade ou o texto de uma figura muda, gere de novo e confira cada uma nos temas claro e escuro:

```bash
node skills/project-showcase/scripts/identity.mjs imagens/src/identity.json   # identity.css
node imagens/src/figuras.mjs                                                  # banner, figuras e diagramas
node imagens/src/pdfs.mjs                                                     # o PDF único de cada documentação
bash imagens/src/gravar.sh                                                    # a demonstração em GIF
```

As pastas `docs/technical/` e `docs/user/` guardam só o PDF. A fonte de cada um fica em `imagens/src/pdf/tecnica/` e `imagens/src/pdf/de-quem-usa/`: a `apresentacao.md` e uma página por capítulo, na ordem que o `pdfs.mjs` define. Depois de mudar qualquer página da fonte, rode `pdfs.mjs` de novo. Uma página da fonte que não está na lista do script faz a geração falhar, para que nenhum capítulo fique de fora. `gravar.sh` precisa de Node 22, Google Chrome e `ffmpeg`. Ele cria um projeto de teste em `tmp/`, roda a política de verdade nele e apaga a pasta no fim.

## Recuperar

- **Uma mudança integrada quebrou algo:** `git revert` do commit de merge, numa branch, com PR, como qualquer mudança.
- **Um projeto ficou numa versão antiga:** `/metodo:atualizar-projeto` mostra o diff entre as versões e aplica numa branch o que a pessoa aprovar.
- **O plugin não carrega depois de um `update`:** as dependências novas não vêm com o `update`. Os dois `install` do README cobrem isso.
