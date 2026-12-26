# Regras de negócio

As regras do método são as que a política de integração, os hooks e o CI fazem valer num projeto. Cada uma cita a decisão que a criou, um exemplo com valores e a verificação de [`scripts/verificar.mjs`](../../../../scripts/verificar.mjs) que a prova. Os termos são os do código e do PR: trilha, área sensível, `aprovo #N`, `Closes #N`. Todos estão no [glossário](glossary.md).

Os exemplos de saída vêm da política de verdade, `.github/scripts/politica-de-integracao.mjs`, rodada num projeto criado pelo gerador, com `--papel builder --cenarios "Funcionalidade nova" --resumo`. As mensagens dos hooks são as do código. Cada arquivo, campo e mensagem está descrito em [A política de integração e os hooks](politica-e-hooks.md).

## RN-01 · Área sensível pede a trilha Profundo

Todo PR declara a trilha em "Impacto e motivo:". Se ele toca um caminho de `processo/aprovacoes.json`, a trilha precisa ser Profundo, porque essas áreas pedem a revisão completa ([decisão 027](../../../../decisoes/027-politica-de-integracao.md)).

| Arquivo | Trilha declarada | A política diz |
|---|---|---|
| `src/auth/login.js` | Padrão | "O PR toca autenticacao e declara Padrão. Área sensível pede Profundo." |
| `src/auth/login.js` | Profundo | Sem erro |
| `src/agenda/filtro.js` | Básico | Sem erro, nenhuma área sensível |

Provada pelas verificações "027: migração declarada como Padrão é recusada" e "027: migração no Profundo passa e pede aprovação".

## RN-02 · Só uma parte das áreas sensíveis espera a pessoa

A trilha diz quanto verificar. Quem aprova é outra lista, `pedem_aprovacao`: autenticação, pagamentos, dados, segredos, contrato da API e as regras do método. Infraestrutura é sensível, pede o Profundo, mas a Lead integra ([decisão 034](../../../../decisoes/034-aprovacao-so-no-que-e-maior.md)).

| Arquivo | Área | Sua aprovação |
|---|---|---|
| `src/auth/login.js` | autenticacao | **PRECISA** |
| `.github/workflows/deploy.yml` | infraestrutura | não precisa: a Lead integra |
| `src/agenda/filtro.js` | nenhuma | não precisa: a Lead integra |

Provada pelas verificações "034: o guarda deixa a Lead integrar o Profundo de CI sem o aprovo" e "034: o guarda segura a autenticação até o aprovo #40".

## RN-03 · O que segue o plano aprovado não espera a pessoa

Quando a pessoa escreve `aprovo o plano`, cada issue do plano fica registrada com a assinatura do texto dela. Um PR com `Closes #N` que só toca os arquivos que a issue permite fica coberto, mesmo numa área da lista ([decisão 041](../../../../decisoes/041-aprovacao-pelo-plano.md)).

| PR | Arquivos | A política diz |
|---|---|---|
| Sem `Closes #N` | `src/auth/login.js` | **PRECISA**: "sem "Closes #N", o PR não está coberto pelo plano" |
| `Closes #7`, a issue #7 permite `src/auth/**` e foi aprovada no plano | `src/auth/login.js` | Coberto pelo plano: a Lead integra |
| `Closes #7`, com mais um arquivo | `src/auth/login.js` e `src/pagamentos/cobranca.js` | **PRECISA**: arquivos fora da issue #7 (desvio do plano) |

Provada pelas verificações "041: PR sem "Closes #N" na área sensível pede a pessoa", "041: com o plano aprovado, a Lead integra a autenticação sem o aprovo #N" e "041: sem o plano aprovado, o guarda segura e pede "aprovo o plano"" e "041: arquivo fora da issue é desvio do plano e pede a pessoa".

## RN-04 · A aprovação é a frase da pessoa, e vale para um commit

A aprovação de um PR é `aprovo #N`, escrita pela pessoa na sessão da Lead. Um hook a registra com o commit atual do PR, num arquivo fora do que é versionado. Um commit novo pede outra aprovação. Comentário ou review no GitHub não vale, porque os agentes usam a conta da pessoa ([decisão 027](../../../../decisoes/027-politica-de-integracao.md)).

| A pessoa escreve | Commit do PR no merge | Merge |
|---|---|---|
| Nada | `a1b2c3d` | Recusado, com a frase que falta |
| `aprovo #12` com o PR em `a1b2c3d` | `a1b2c3d` | Passa |
| `aprovo #12` com o PR em `a1b2c3d` | `e4f5a6b`, depois de um commit novo | Recusado de novo |

Provada pelas verificações "027: merge de PR Profundo sem aprovação é bloqueado e diz a frase", "027: com a aprovação registrada, o merge passa", "027: commit novo depois da aprovação volta a pedir aprovação" e "041: nenhuma sessão escreve "aprovo o plano"".

## RN-05 · As skills exigidas precisam estar carregadas de fato

A política diz quais skills e personas o PR exige, pelo papel, pelos cenários e pela trilha. Um hook anota cada skill que a sessão carrega pela ferramenta Skill, e a guarda recusa o merge se faltar alguma ([decisão 033](../../../../decisoes/033-skills-carregadas-de-fato.md)).

| Trilha | Arquivos e linhas | Personas exigidas |
|---|---|---|
| Básico | qualquer | nenhuma |
| Padrão | 1 arquivo, 20 linhas | `code-reviewer` |
| Padrão | sem o tamanho informado | `code-reviewer` e `test-engineer` |
| Profundo | qualquer | `code-reviewer`, `test-engineer` e `security-auditor` |

Provada pelas verificações "033: a política exige as skills do papel e as do cenário", "033: o merge sem as skills exigidas é bloqueado e lista o que falta" e "033: o guarda bloqueia o Write no registro de skills". A tabela de personas é provada pelas verificações "033: Básico não exige persona", "033: Padrão pequeno exige só code-reviewer", "033: Padrão acima do corte exige code-reviewer e test-engineer" e "033: Profundo exige o leque completo". O Padrão sem o tamanho informado segue o código da política, sem verificação própria.

## RN-06 · Nenhuma sessão apaga trabalho não commitado

A guarda recusa, em qualquer sessão e nas personas, os comandos que apagam trabalho que ainda não está num commit. A pessoa pode rodá-los com `!` ([decisão 049](../../../../decisoes/049-papeis-e-sessoes.md)).

| Comando | A guarda |
|---|---|
| `git reset --hard` | Recusa |
| `git clean -fd` | Recusa |
| `git checkout -- src/app.ts` | Recusa |
| `git restore src/app.ts` | Recusa |
| `git restore --staged src/a.ts` | Deixa passar |

Provada pelas verificações "049: a guarda bloqueia" e "049: a guarda deixa passar", uma para cada comando.

## RN-07 · Com `merge_publica`, todo PR espera a pessoa

Num projeto em que o merge na `main` publica, `processo/aprovacoes.json` traz `"merge_publica": true`, e todo PR pede a pessoa. A issue de publicação aprovada no plano cobre o PR que a fecha ([decisões 034](../../../../decisoes/034-aprovacao-so-no-que-e-maior.md) e [041](../../../../decisoes/041-aprovacao-pelo-plano.md)).

| `merge_publica` | A issue declara a publicação | Sua aprovação |
|---|---|---|
| `false` | não importa | segue RN-02 e RN-03 |
| `true` | Não | **PRECISA** |
| `true` | Sim, e o PR fica dentro dela | Coberto pelo plano |

Provada pelas verificações "034: com merge_publica, todo PR pede a pessoa", "041: com merge_publica, a issue que diz "Não" não cobre a publicação" e "041: a issue que declara a publicação a cobre".

## RN-08 · A documentação não fica atrás do código publicado

Num projeto com `docs/showcase.json`, o hook da documentação recusa `git push` e `gh pr create` quando o código coberto por uma seção mudou e a seção não foi conferida ([decisão 035](../../../../decisoes/035-project-showcase-no-metodo.md)).

| O que mudou | Seção marcada com `drift.mjs seen` | `git push` |
|---|---|---|
| Nada | não importa | Segue |
| `src/busca.js`, coberto pela seção Busca | Não | Recusado, com o nome da seção |
| `src/busca.js` | Sim, com o texto atualizado ou `--same "motivo"` | Segue |

Provada pelos testes de [`skills/project-showcase/tests/drift.test.mjs`](../../../../skills/project-showcase/tests/drift.test.mjs), que o verificador roda: "código mudou: segura push e PR e diz só a seção certa" e "texto atualizado e marcado libera, depois do commit".

## RN-09 · Todo PR declara a trilha

A trilha diz quanto verificar, então a política não avalia um PR sem ela. Sem uma linha "Impacto e motivo:" que comece por Básico, Padrão ou Profundo, o check fica vermelho e o guarda recusa o merge ([decisão 027](../../../../decisoes/027-politica-de-integracao.md)). Os comentários HTML do modelo de PR não contam.

| Linha no PR | A política diz |
|---|---|
| Ausente, ou `Impacto e motivo: <!-- Básico, Padrão ou Profundo -->` | "O PR não declara a trilha. Preencha "Impacto e motivo:" com Básico, Padrão ou Profundo." |
| `Impacto e motivo: médio` | O mesmo erro: a primeira palavra precisa ser uma das três trilhas |
| `Impacto e motivo: Padrão, filtro da agenda` | Sem erro |

Provada pela verificação "027: PR sem trilha é recusado".

## RN-10 · O PR diz no topo se espera a pessoa

A primeira linha do PR é `**Sua aprovação:** precisa` ou `**Sua aprovação:** não precisa`, com o motivo. A política confere a linha contra a conta que ela mesma faz ([decisão 034](../../../../decisoes/034-aprovacao-so-no-que-e-maior.md)). A Lead pode declarar "precisa" num PR que a conta não pede, por exemplo quando há dados pessoais num arquivo comum. O contrário não vale.

| Arquivos | Linha "Sua aprovação:" | A política diz |
|---|---|---|
| `src/agenda/filtro.js` | Ausente | "O PR não diz se precisa da sua aprovação. Comece a descrição com "**Sua aprovação:** precisa" ou "**Sua aprovação:** não precisa", com o motivo." |
| `db/migrations/002.sql`, sem issue | não precisa | "O PR diz "Sua aprovação: não precisa", mas área que pede a pessoa (dados) e sem "Closes #N", o PR não está coberto pelo plano. Corrija para "precisa"." |
| `src/agenda/filtro.js`, com a etiqueta `precisa-da-sua-aprovacao` | precisa (o filtro passa a mostrar o telefone do cliente) | Sem erro. A pessoa passa a ser pedida, com o motivo "a Lead declara no PR que precisa" |

Provada pelas verificações "034: PR sem "Sua aprovação:" é recusado", "034: "não precisa" num PR que toca dados é recusado" e "034: a Lead declara "precisa" e a política passa a pedir a pessoa".

## RN-11 · A etiqueta confere com a conta

Todo PR leva uma etiqueta, e só uma: `precisa-da-sua-aprovacao` quando a política pede a pessoa, `lead-integra` quando não pede ([decisão 034](../../../../decisoes/034-aprovacao-so-no-que-e-maior.md)). O CI da política roda de novo quando uma etiqueta entra ou sai.

| A política pede a pessoa | Etiquetas do PR #12 | A política diz |
|---|---|---|
| Não | nenhuma | "A etiqueta do PR precisa ser "lead-integra": gh pr edit 12 --add-label lead-integra" |
| Não | `precisa-da-sua-aprovacao` | "A etiqueta do PR precisa ser "lead-integra", sem "precisa-da-sua-aprovacao": gh pr edit 12 --add-label lead-integra --remove-label precisa-da-sua-aprovacao" |
| Não | `lead-integra` e `precisa-da-sua-aprovacao` | O mesmo erro da linha anterior |
| Sim | `precisa-da-sua-aprovacao` | Sem erro |

Provada pelas verificações "034: PR sem etiqueta é recusado e diz qual pôr", "034: etiqueta que não confere com a política é recusada", "034: as duas etiquetas juntas são recusadas" e "034: o CI da política reage à etiqueta".

## RN-12 · O PR declara o papel, e a Builder e a Lead declaram o cenário

A linha "Papel:" diz qual harness fez o trabalho, e precisa ser um papel de `.github/scripts/papeis.json`: `architect`, `builder`, `designer`, `lead` ou `product`. Nos papéis `builder` e `lead`, a linha "Cenários:" é obrigatória e cada nome precisa estar no mapa de cenários do harness da Builder ([decisão 033](../../../../decisoes/033-skills-carregadas-de-fato.md)). A comparação ignora acentos e maiúsculas.

| Papel | Cenários | A política diz |
|---|---|---|
| Ausente | | "O PR não declara o papel. Preencha "Papel:" com o harness de quem fez o trabalho: architect, builder, designer, lead, product." |
| `gerente` | | "O papel "gerente" não é um papel do método (.github/scripts/papeis.json). Use: architect, builder, designer, lead, product." |
| `builder` | Ausente | "O PR não declara o cenário. Preencha "Cenários:" com os nomes do mapa de cenários da Builder: Funcionalidade nova, Correção de bug, ..." |
| `builder` | `Tela bonita` | "O cenário "Tela bonita" não está no mapa de cenários da Builder. Use: Funcionalidade nova, Correção de bug, ..." |
| `designer` | Ausente | Sem erro |

Provada pelas verificações "033: a política recusa PR sem papel", "033: a política recusa papel que não tem harness", "033: a política recusa PR da Builder sem cenário", "033: a política recusa cenário fora do mapa" e "033: o Designer não precisa declarar cenário".

## RN-13 · Cada cenário declarado soma as próprias skills

As skills exigidas são a união das skills do papel (a linha "Carregue sempre:" do harness) com as de cada cenário declarado, sem repetição ([decisão 033](../../../../decisoes/033-skills-carregadas-de-fato.md)). Dois cenários somam as duas listas.

| Papel | Cenários | Skills exigidas, além das do papel `builder` |
|---|---|---|
| `builder` | Correção de bug | `debugging-and-error-recovery` |
| `builder` | Tela ou componente | `frontend-ui-engineering`, `browser-testing-with-devtools`, `accessibility-engineering` |
| `builder` | Migração de dados, Decisão de alto risco | `deprecation-and-migration`, `doubt-driven-development` |

As do papel `builder` são `context-engineering`, `incremental-implementation`, `test-driven-development` e `code-review-and-quality`. A tabela dos 14 cenários está em [A política de integração e os hooks](politica-e-hooks.md#o-papeisjson).

Provada pelas verificações "033: a política exige as skills do papel e as do cenário" e "033: a coluna de skills do mapa só cita skills do Addy (o guarda exige cada uma)".

## RN-14 · A skill conta onde foi carregada, e a persona conta para o PR que ela revisou

O guarda não aceita qualquer carga de skill registrada. As skills do papel e dos cenários contam na branch do PR, onde a Builder trabalhou. As skills da Lead contam na sessão que roda o merge. No PR da própria Lead (papel `lead`, `product` ou `architect`), a carga na sessão dela também conta. A persona precisa ter sido chamada com o número do PR no pedido ([decisão 033](../../../../decisoes/033-skills-carregadas-de-fato.md)).

| O que o registro mostra | Para o merge do PR #20, da branch `builder/20-login` |
|---|---|
| `frontend-ui-engineering` carregada na branch `builder/30-outra` | Não conta |
| `git-workflow-and-versioning` carregada numa sessão que não é a do merge | Não conta |
| `code-reviewer` chamada com "Revise o PR #21" | Não conta |
| `code-reviewer` chamada com "Revise o PR #20" | Conta |
| A pessoa digitou `/agent-skills:frontend-ui-engineering a tela de login` | Conta, como carga pelo comando |
| A pessoa digitou "leia /agent-skills:shipping-and-launch depois" | Não conta: o comando precisa abrir a mensagem |

Provada pelas verificações "033: skill carregada em outra branch não conta para a Builder", "033: as skills da Lead contam só na sessão que integra", "033: no PR da Lead, a skill carregada na sessão dela conta", "033: a persona chamada para outro PR não conta", "033: o comando digitado pela pessoa conta como carga" e "033: só conta o comando no começo da mensagem".

## RN-15 · O merge tem uma forma só

O guarda só deixa passar `gh pr merge N --merge --match-head-commit <SHA>`, e o SHA precisa ser o commit atual do PR ([decisões 027](../../../../decisoes/027-politica-de-integracao.md) e [003](../../../../decisoes/003-branches-integradas-ficam-no-github.md)). Assim a política roda sobre o mesmo commit que a Lead verificou, e a branch integrada fica no GitHub.

| Comando | O guarda |
|---|---|
| `gh pr merge 13 --merge` | Recusa: "informe o SHA verificado: --match-head-commit <SHA>." |
| `gh pr merge 13 --squash --match-head-commit fff0000` | Recusa: "integre com commit de merge (--merge)." |
| `gh pr merge 13 --merge --delete-branch --match-head-commit fff0000` | Recusa: "a branch integrada fica no GitHub. Tire --delete-branch." |
| `gh pr merge --merge --match-head-commit fff0000` | Recusa: "informe o número do PR: gh pr merge N --merge --match-head-commit <SHA>." |
| `gh api -X PUT repos/o/r/pulls/13/merge` | Recusa: "integre com gh pr merge N --merge --match-head-commit <SHA>, para a política conferir o PR." |
| `gh pr merge 12 --merge --match-head-commit 1111111`, com o PR em `abc1234` | Recusa: "o --match-head-commit (1111111) não é o commit atual do PR #12 (abc1234def5678). Verifique de novo antes de integrar." |
| `gh pr merge 13 --merge --match-head-commit fff0000`, PR Básico sem área sensível | Passa |

Provada pelas verificações "027: o hook bloqueia sem --match-head-commit", "027: o hook bloqueia sem --merge", "027: o hook bloqueia com --delete-branch", "027: o hook bloqueia sem o número do PR", "027: o hook bloqueia pela API", "027: SHA que não é o do PR é bloqueado" e "027: Básico sem área sensível integra sem pedir aprovação".

## RN-16 · Nada vai direto para a main

Toda mudança entra por PR. O guarda recusa o `git push` cujo destino é `main` ou `master`, inclusive na forma `HEAD:main`. A única exceção é o primeiro push de um repositório vazio: o guarda pergunta ao remoto (`git ls-remote`) e deixa passar quando ele ainda não tem a `main`. Se não consegue perguntar, recusa ([decisão 027](../../../../decisoes/027-politica-de-integracao.md) e [núcleo 05](../../../../nucleo/05-git-github-e-ci.md#branches-e-commits)).

| Comando | O guarda |
|---|---|
| `git push origin main`, com a `main` já no remoto | Recusa: "nada vai direto para a main. Abra um PR." |
| `git push -u origin main`, com o remoto vazio | Passa: é o primeiro push |
| `git push -u origin feat/12-login` | Passa |
| `gh pr create --base main --head feat/x` | Passa: não é um `git push` |

Provada pelas verificações "027: o hook bloqueia push para a main", "027: o primeiro push da main passa quando o remoto ainda não tem a main", "027: com a main no remoto, o hook bloqueia "git push origin main"", "027: o hook deixa passar "git push -u origin feat/12-login"" e "027: o hook deixa passar "gh pr create --base main --head feat/x"".

## RN-17 · Só a pessoa roda push --force

Reescrever a história remota é uma ação destrutiva, e só se faz com a confirmação explícita da pessoa ([núcleo 05](../../../../nucleo/05-git-github-e-ci.md#higiene-de-dados-pessoais)). O guarda recusa `--force`, `--force-with-lease` e `-f` em qualquer trecho de um comando encadeado.

| Comando | O guarda |
|---|---|
| `git push --force origin feat/x` | Recusa: "push --force só com a confirmação explícita da pessoa, e quem roda é ela." |
| `git add . && git push -f` | Recusa, com a mesma mensagem |
| `git push origin feat/x` | Passa |

Provada pelas verificações "027: o hook bloqueia push --force" e "027: o hook bloqueia push -f encadeado".

## RN-18 · Nenhuma sessão escreve a frase de aprovação

`aprovo #N`, `aprovo o plano` e `aprovo a issue #N` valem só quando a pessoa as escreve na sessão. O guarda recusa qualquer comando Bash que carregue essas frases, para que uma sessão não as passe a outra, nem as registre num comentário ([decisões 027](../../../../decisoes/027-politica-de-integracao.md) e [041](../../../../decisoes/041-aprovacao-pelo-plano.md)).

| Comando de uma sessão | O guarda |
|---|---|
| `orca orchestration worker-start --spec "aprovo #12"` | Recusa: "só a pessoa escreve "aprovo #N". Nenhuma sessão passa essa frase adiante." |
| `echo "aprovo o plano"` | Recusa: "só a pessoa aprova o plano ou uma issue. Nenhuma sessão passa essa frase adiante." |
| `echo "aprovo a issue #7"` | Recusa, com a mesma mensagem |

Provada pelas verificações "027: o hook bloqueia uma sessão escrevendo a frase de aprovação", "041: nenhuma sessão escreve "aprovo o plano"" e "041: nenhuma sessão escreve "aprovo a issue #N"".

## RN-19 · Os registros só são escritos pelos hooks

`aprovacoes-registradas.json` e `registro-de-skills.jsonl` moram no diretório comum do Git e só os hooks escrevem neles. O guarda recusa o Write, o Edit, o MultiEdit e o NotebookEdit nesses caminhos e qualquer comando Bash que cite os nomes ([decisões 027](../../../../decisoes/027-politica-de-integracao.md) e [033](../../../../decisoes/033-skills-carregadas-de-fato.md)). Para ler o registro de skills, existe o relatório.

| Ação | O guarda |
|---|---|
| Write em `.git/aprovacoes-registradas.json` | Recusa: "o registro de aprovações só é escrito pelo hook, a partir da mensagem da pessoa." |
| `echo [] > .git/aprovacoes-registradas.json` | Recusa, com a mesma mensagem |
| Write em `.git/registro-de-skills.jsonl` | Recusa: "o registro de skills só é escrito pelo hook, quando a skill é carregada pela ferramenta Skill." |
| `echo '{}' >> .git/registro-de-skills.jsonl` | Recusa e aponta o relatório: "Para ler, use node "<caminho>/skills-carregadas.mjs"." |
| `node <cópia do método>/modelos/skills-carregadas.mjs --pr 20` | Passa |

Provada pelas verificações "027: o hook bloqueia o Write no registro de aprovações", "027: o hook bloqueia escrita no registro pelo shell", "033: o guarda bloqueia o Write no registro de skills", "033: o guarda bloqueia a escrita no registro de skills pelo shell" e "033: o guarda deixa rodar o relatório".

## RN-20 · A aprovação do plano registra cada issue de tasks/plan.md

`aprovo o plano` vale para as issues que `tasks/plan.md` lista. O hook junta cada `#N` do arquivo e registra cada issue com a assinatura do texto dela. `aprovo a issue #N` registra uma issue só ([decisão 041](../../../../decisoes/041-aprovacao-pelo-plano.md)).

| A pessoa escreve | `tasks/plan.md` | O hook |
|---|---|---|
| `aprovo o plano` | Não existe | Não registra nada e avisa: "Não achei tasks/plan.md, e nenhuma issue foi registrada. Para uma issue só, escreva: aprovo a issue #N" |
| `aprovo o plano` | Existe, sem nenhum `#N` | Não registra nada e avisa: "O tasks/plan.md não lista nenhuma issue (#N), e nada foi registrado." |
| `Li tudo. aprovo o plano` | `1. Login (#7)` | Registra a issue #7 com a assinatura |
| `aprovo a issue #7` | Não importa | Registra a issue #7 com a assinatura |

Provada pelas verificações "041: "aprovo o plano" sem tasks/plan.md avisa como aprovar uma issue só" e "041: "aprovo o plano" registra cada issue do plano com a assinatura". O caso do plano sem `#N` segue o código do hook, sem verificação própria.

## RN-21 · A issue editada depois da aprovação perde a cobertura

A assinatura é o SHA-256 do corpo da issue, cortado em 16 caracteres. Qualquer edição no texto muda a assinatura, e o PR que segue a issue volta a esperar a pessoa. Ela reaprova a issue nova com `aprovo a issue #N`, ou aprova o PR com `aprovo #N` ([decisão 041](../../../../decisoes/041-aprovacao-pelo-plano.md)).

| A issue #7 | O registro | Merge do PR #41, que fecha a #7 |
|---|---|---|
| Igual ao texto aprovado | Aprovada com a mesma assinatura | Passa, sem `aprovo #41` |
| Editada: `src/auth/**` virou `src/**` | Aprovada com a assinatura antiga | Recusado: "a issue #7 mudou depois que a pessoa a aprovou, e o PR #41 toca área que pede aprovação. Mostre a ela o que mudou e peça: aprovo a issue #7 (ou aprovo #41)" |
| Editada, e a pessoa escreveu `aprovo a issue #7` | Aprovada com a assinatura nova | Passa |
| Nunca aprovada | Sem registro da issue | Recusado: "o PR #41 segue a issue #7, mas ela não está num plano aprovado pela pessoa. Mostre o plano e peça: aprovo o plano (ou aprovo a issue #7)" |

Provada pelas verificações "041: a issue editada depois da aprovação perde a cobertura", "041: "aprovo a issue #N" cobre a issue nova", "041: sem o plano aprovado, o guarda segura e pede "aprovo o plano"" e "041: --issue dá a assinatura que a política usa".

## RN-22 · A issue só cobre o que ela lista

A cobertura pelo plano exige que a issue liste os arquivos permitidos, em globs, no campo "Arquivos que a tarefa PODE tocar" ou, na issue de bug, "Arquivos que a correção PODE tocar". Uma issue sem essa lista não cobre nenhum PR ([decisão 041](../../../../decisoes/041-aprovacao-pelo-plano.md)).

| A issue #7 | PR que fecha a #7 e toca `src/auth/login.js` |
|---|---|
| Lista `src/auth/**` e `test/auth/` | Coberto pelo plano. A entrada `test/auth/` vale como `test/auth/**` |
| É uma issue de bug que lista `src/auth/**` em "Arquivos que a correção PODE tocar" | Coberto pelo plano |
| Sem o campo, ou com `_No response_` | **PRECISA**: "a issue #7 não lista os arquivos que a tarefa pode tocar" |
| O `gh` não consegue ler a issue | **PRECISA**: "não consegui ler a issue #7: <erro>" |

**Não verificada.** O verificador não tem verificação própria para a issue sem a lista nem para a issue ilegível; os casos seguem o código da política. A leitura dos globs, com `test/auth/` entre crases, é exercitada pela verificação "041: o PR dentro dos arquivos da issue não pede a pessoa e cita a issue", e a issue de bug, por "041: a issue de bug, com "Arquivos que a correção PODE tocar", cobre o PR pelo plano".

## RN-23 · O que não pede a pessoa não depende de issue nem de plano

A cobertura pelo plano só entra quando há motivo para pedir a pessoa. Um PR fora das áreas de `pedem_aprovacao`, num projeto com `merge_publica: false`, não precisa de `Closes #N` e a Lead integra depois da verificação da trilha ([decisões 034](../../../../decisoes/034-aprovacao-so-no-que-e-maior.md) e [041](../../../../decisoes/041-aprovacao-pelo-plano.md)).

| Arquivos | Trilha | `Closes #N` | Sua aprovação |
|---|---|---|---|
| `docs/guia.md` | Básico | Não | não precisa: a Lead integra |
| `src/app.js` | Padrão | Não | não precisa: a Lead integra |
| `src/app.js` | Profundo | Não | não precisa: a Lead integra |

Provada pelas verificações "027: documentação no Básico passa sem aprovação", "034: correção de bug fora da lista passa sem a pessoa", "034: Profundo fora da lista não pede a pessoa" e "041: fora da área sensível, o PR não precisa de issue".

## RN-24 · As regras do método são área que pede a pessoa

Mudar a política, o script dela, o workflow da política, o `CONSTRAINTS.md` ou o `CLAUDE.md` toca a área `regras`. Ela pede Profundo e a aprovação da pessoa, para que um agente não afrouxe o check que o vigia ([decisões 027](../../../../decisoes/027-politica-de-integracao.md) e [034](../../../../decisoes/034-aprovacao-so-no-que-e-maior.md)).

| Arquivo | Trilha | A política diz |
|---|---|---|
| `processo/aprovacoes.json` | Profundo | **PRECISA**: "área que pede a pessoa (regras), sem "Closes #N", o PR não está coberto pelo plano" |
| `.github/workflows/politica.yml` | Profundo | **PRECISA**, área `regras` |
| `.github/workflows/ci.yml` | Profundo | Área `infraestrutura`: não precisa, a Lead integra |

Provada pelas verificações "027: mudar a política é área sensível (regras) e pede aprovação", "034: o workflow da política é regra (um agente não afrouxa o próprio check)", "034: regras pede a pessoa" e "034: workflow do CI leva ao Profundo, mas não pede a pessoa".

## RN-25 · O CI roda a política da base do PR

O workflow "Política de integração" faz o checkout do commit da base do PR, não do PR. O script, o `papeis.json` e o `processo/aprovacoes.json` usados são os da `main`, então um PR que muda a política é avaliado pela política antiga ([decisão 027](../../../../decisoes/027-politica-de-integracao.md)). O workflow só tem permissão de leitura.

| O PR muda | A política que avalia o PR |
|---|---|
| `processo/aprovacoes.json`, tirando `autenticacao` de `pedem_aprovacao` | A da base, com `autenticacao` na lista |
| `.github/scripts/politica-de-integracao.mjs` | O script da base |

Provada pela verificação "027: o CI roda a política da base do PR, com permissão só de leitura".

## RN-26 · Os hooks só agem num projeto do método

O plugin liga os hooks em toda sessão do Claude Code. Eles saem sem fazer nada quando a raiz não tem `processo/aprovacoes.json`, então um repositório de fora do método não sofre nenhuma recusa nem ganha registro ([decisão 040](../../../../decisoes/040-repo-limpo.md)).

| Pasta da sessão | `git push origin main` |
|---|---|
| Projeto com `processo/aprovacoes.json` | Recusado |
| Repositório sem `processo/aprovacoes.json` | Os hooks não agem |

Provada pela verificação "040: os hooks do método só agem em projeto com processo/aprovacoes.json", que confere o código dos três hooks. O comportamento num repositório sem a política não tem verificação própria.
