# Regras de negócio

As regras do método são as que a política de integração, os hooks e o CI fazem valer num projeto. Cada uma cita a decisão que a criou, um exemplo com valores e a verificação de [`scripts/verificar.mjs`](../../scripts/verificar.mjs) que a prova. Os termos são os do código e do PR: trilha, área sensível, `aprovo #N`, `Closes #N`. Todos estão no [glossário](glossary.md).

Os exemplos de saída vêm da política de verdade, `.github/scripts/politica-de-integracao.mjs`, rodada num projeto criado pelo gerador, com `--papel builder --cenarios "Funcionalidade nova" --resumo`.

## RN-01 · Área sensível pede a trilha Profundo

Todo PR declara a trilha em "Impacto e motivo:". Se ele toca um caminho de `processo/aprovacoes.json`, a trilha precisa ser Profundo, porque essas áreas pedem a revisão completa ([decisão 027](../../decisoes/027-politica-de-integracao.md)).

| Arquivo | Trilha declarada | A política diz |
|---|---|---|
| `src/auth/login.js` | Padrão | "O PR toca autenticacao e declara Padrão. Área sensível pede Profundo." |
| `src/auth/login.js` | Profundo | Sem erro |
| `src/agenda/filtro.js` | Básico | Sem erro, nenhuma área sensível |

**Não verificada.** O verificador não tem uma verificação própria para esta recusa; o exemplo acima foi executado à mão.

## RN-02 · Só uma parte das áreas sensíveis espera a pessoa

A trilha diz quanto verificar. Quem aprova é outra lista, `pedem_aprovacao`: autenticação, pagamentos, dados, segredos, contrato da API e as regras do método. Infraestrutura é sensível, pede o Profundo, mas a Lead integra ([decisão 034](../../decisoes/034-aprovacao-so-no-que-e-maior.md)).

| Arquivo | Área | Sua aprovação |
|---|---|---|
| `src/auth/login.js` | autenticacao | **PRECISA** |
| `.github/workflows/deploy.yml` | infraestrutura | não precisa: a Lead integra |
| `src/agenda/filtro.js` | nenhuma | não precisa: a Lead integra |

Provada pelas verificações "034: o guarda deixa a Lead integrar o Profundo de CI sem o aprovo" e "034: o guarda segura a autenticação até o aprovo #40".

## RN-03 · O que segue o plano aprovado não espera a pessoa

Quando a pessoa escreve `aprovo o plano`, cada issue do plano fica registrada com a assinatura do texto dela. Um PR com `Closes #N` que só toca os arquivos que a issue permite fica coberto, mesmo numa área da lista ([decisão 041](../../decisoes/041-aprovacao-pelo-plano.md)).

| PR | Arquivos | A política diz |
|---|---|---|
| Sem `Closes #N` | `src/auth/login.js` | **PRECISA**: "sem "Closes #N", o PR não está coberto pelo plano" |
| `Closes #7`, a issue #7 permite `src/auth/**` e foi aprovada no plano | `src/auth/login.js` | Coberto pelo plano: a Lead integra |
| `Closes #7`, com mais um arquivo | `src/auth/login.js` e `src/pagamentos/cobranca.js` | **PRECISA**: arquivos fora da issue #7 (desvio do plano) |

Provada pelas verificações "041: PR sem "Closes #N" na área sensível pede a pessoa", "041: com o plano aprovado, a Lead integra a autenticação sem o aprovo #N" e "041: sem o plano aprovado, o guarda segura e pede "aprovo o plano"". O caso do arquivo fora da issue segue o código da política, sem verificação própria.

## RN-04 · A aprovação é a frase da pessoa, e vale para um commit

A aprovação de um PR é `aprovo #N`, escrita pela pessoa na sessão da Lead. Um hook a registra com o commit atual do PR, num arquivo fora do que é versionado. Um commit novo pede outra aprovação. Comentário ou review no GitHub não vale, porque os agentes usam a conta da pessoa ([decisão 027](../../decisoes/027-politica-de-integracao.md)).

| A pessoa escreve | Commit do PR no merge | Merge |
|---|---|---|
| Nada | `a1b2c3d` | Recusado, com a frase que falta |
| `aprovo #12` com o PR em `a1b2c3d` | `a1b2c3d` | Passa |
| `aprovo #12` com o PR em `a1b2c3d` | `e4f5a6b`, depois de um commit novo | Recusado de novo |

Provada pelas verificações "027: merge de PR Profundo sem aprovação é bloqueado e diz a frase", "027: com a aprovação registrada, o merge passa", "027: commit novo depois da aprovação volta a pedir aprovação" e "041: nenhuma sessão escreve "aprovo o plano"".

## RN-05 · As skills exigidas precisam estar carregadas de fato

A política diz quais skills e personas o PR exige, pelo papel, pelos cenários e pela trilha. Um hook anota cada skill que a sessão carrega pela ferramenta Skill, e a guarda recusa o merge se faltar alguma ([decisão 033](../../decisoes/033-skills-carregadas-de-fato.md)).

| Trilha | Arquivos e linhas | Personas exigidas |
|---|---|---|
| Básico | qualquer | nenhuma |
| Padrão | 1 arquivo, 20 linhas | `code-reviewer` |
| Padrão | sem o tamanho informado | `code-reviewer` e `test-engineer` |
| Profundo | qualquer | `code-reviewer`, `test-engineer` e `security-auditor` |

Provada pelas verificações "033: a política exige as skills do papel e as do cenário", "033: o merge sem as skills exigidas é bloqueado e lista o que falta" e "033: o guarda bloqueia o Write no registro de skills". A tabela de personas segue o código da política, sem verificação própria.

## RN-06 · Nenhuma sessão apaga trabalho não commitado

A guarda recusa, em qualquer sessão e nas personas, os comandos que apagam trabalho que ainda não está num commit. A pessoa pode rodá-los com `!` ([decisão 049](../../decisoes/049-papeis-e-sessoes.md)).

| Comando | A guarda |
|---|---|
| `git reset --hard` | Recusa |
| `git clean -fd` | Recusa |
| `git checkout -- src/app.ts` | Recusa |
| `git restore src/app.ts` | Recusa |
| `git restore --staged src/a.ts` | Deixa passar |

Provada pelas verificações "049: a guarda bloqueia" e "049: a guarda deixa passar", uma para cada comando.

## RN-07 · Com `merge_publica`, todo PR espera a pessoa

Num projeto em que o merge na `main` publica, `processo/aprovacoes.json` traz `"merge_publica": true`, e todo PR pede a pessoa. A issue de publicação aprovada no plano cobre o PR que a fecha ([decisões 034](../../decisoes/034-aprovacao-so-no-que-e-maior.md) e [041](../../decisoes/041-aprovacao-pelo-plano.md)).

| `merge_publica` | A issue declara a publicação | Sua aprovação |
|---|---|---|
| `false` | não importa | segue RN-02 e RN-03 |
| `true` | Não | **PRECISA** |
| `true` | Sim, e o PR fica dentro dela | Coberto pelo plano |

Provada pelas verificações "034: com merge_publica, todo PR pede a pessoa" e "041: com merge_publica, a issue que diz "Não" não cobre a publicação".

## RN-08 · A documentação não fica atrás do código publicado

Num projeto com `docs/showcase.json`, o hook da documentação recusa `git push` e `gh pr create` quando o código coberto por uma seção mudou e a seção não foi conferida ([decisão 035](../../decisoes/035-project-showcase-no-metodo.md)).

| O que mudou | Seção marcada com `drift.mjs seen` | `git push` |
|---|---|---|
| Nada | não importa | Segue |
| `src/busca.js`, coberto pela seção Busca | Não | Recusado, com o nome da seção |
| `src/busca.js` | Sim, com o texto atualizado ou `--same "motivo"` | Segue |

Provada pelos testes de [`skills/project-showcase/tests/drift.test.mjs`](../../skills/project-showcase/tests/drift.test.mjs), que o verificador roda: "código mudou: segura push e PR e diz só a seção certa" e "texto atualizado e marcado libera, depois do commit".
