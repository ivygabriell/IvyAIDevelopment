# Registro de mudanças

Segue [versionamento semântico](https://semver.org/lang/pt-BR/): **maior** quando a estrutura ou uma regra do núcleo muda de forma incompatível, **menor** quando entra conteúdo novo (cenário, lição, modelo), **correção** para ajustes de texto. Cada versão grande ou média ganha uma tag Git (`v2.0.0`).

## 33.5.0 (2026-12-26)

Correções de coerência entre o método e o código ([decisão 054](decisoes/054-correcoes-de-coerencia.md)).

- **Issue de bug:** a política lê "Arquivos que a correção PODE tocar", e a issue de bug aprovada passa a cobrir o PR pelo plano.
- **Primeiro push:** a guarda deixa passar o push da `main` só quando o remoto ainda não a tem, o primeiro push de um repositório vazio. Com a `main` no remoto, ou sem conseguir perguntar, recusa como antes.
- **Textos:** os núcleos 02 e 05, os status das decisões 031, 034 e 035, a referência do Product, o gabarito dos harnesses e os próximos passos da skill `novo-projeto` acompanham as decisões vigentes. A documentação técnica e a de quem usa descrevem o comportamento novo.
- **Documentação em dia no CI:** o verificador roda `drift.mjs status`, e uma seção atrás do código falha no CI, e não só no hook do `git push`.

## 33.4.0 (2026-12-26)

A documentação é só o PDF, e ela cobre cada ponto do método ([decisão 053](decisoes/053-documentacao-so-em-pdf-e-completa.md)).

- **Só o PDF:** `docs/technical/` e `docs/user/` guardam só o PDF. As páginas viram a fonte, em `imagens/src/pdf/tecnica/` e `imagens/src/pdf/de-quem-usa/`, e o `pdfs.mjs` recusa gerar o PDF quando uma página da fonte fica de fora. O README leva direto aos dois PDFs.
- **Documentação técnica completa:** capítulos novos para o fluxo de cada fase, cada papel, as sessões, as skills e os testes, a política e cada hook, Git e CI, as referências, o plugin e o gerador e a documentação do produto. As regras de negócio vão de 8 para 26, e a tabela de decisões traz todas. O verificador confere que ela cita cada papel, fase, skill, hook e decisão.
- **Documentação de quem usa completa:** cada etapa, da Fase 0 à Fase 9, os comandos e as frases que valem e um guia para cada momento em que a pessoa age.
- **A sua aprovação no README:** o texto e a figura seguem a aprovação pelo plano: a integração é automática enquanto o plano não muda, e o `aprovo #N` só vale para o PR que sai do plano e toca a lista.
- **Skill:** a `project-showcase` passa a pedir a pasta da documentação só com o PDF, a fonte em `docs/assets/src/documentacao/` e a cobertura de todos os pontos. Os títulos da fonte dos PDFs também não perguntam.

## 33.3.0 (2026-12-26)

O README mostra como o produto foi feito e como usar, sem história, e cada documentação sai num PDF único ([decisão 052](decisoes/052-readme-sem-historia-e-pdf-unico.md)).

- **README sem história:** a skill tira do README a cena do problema, o passado e as decisões com as alternativas, que ficam na documentação técnica. A ordem nova vai das peças e dos fluxos às tecnologias, ao começo e ao uso. O README deste repositório segue a regra.
- **PDF único:** `docs/technical/documentacao-tecnica.pdf` e `docs/user/documentacao-de-quem-usa.pdf`, com capa, sumário, a apresentação do produto e um capítulo por página. Os PDFs por página saem.

## 33.2.0 (2026-12-26)

A documentação sai também em PDF, e o README não mostra as perguntas nem nos títulos ([decisão 051](decisoes/051-documentacao-em-pdf-e-titulos-sem-pergunta.md)).

- **PDF:** cada página da documentação técnica e da de quem usa tem o seu PDF, em `docs/technical/pdf/` e `docs/user/pdf/`, gerado por `imagens/src/pdfs.mjs`. A skill passa a pedir o mesmo em todo projeto.
- **Títulos sem pergunta:** o `prose.mjs` recusa título do README em forma de pergunta. Os títulos e as figuras deste README mudaram de acordo.
- **README:** segue a ordem da skill, com as peças antes dos fluxos, os conceitos (princípios do código, arquitetura e stack, documentação e Jira), três decisões, a ajuda e quem mantém.
- **Banner:** refeito na linguagem do portfólio, com IVYAI e DEVELOPMENT em letras enormes, o V, o P e o T nas cores dos papéis e os quatro bots.

## 33.1.0 (2026-12-26)

O método passa pela própria `project-showcase`, com a identidade visual do portfólio da pessoa.

- **Identidade:** `imagens/src/identity.json` usa o design system do portfólio, lido no FigCraft. As cores são o papel, a tinta, o laranja de sinal e os quatro bots (Lead, Designer, Builder e Revisão). A letra é a Figtree, embutida nas figuras, com a licença OFL em `imagens/src/fontes/`.
- **Figuras:** `imagens/src/figuras.mjs` gera o banner, as cinco figuras do README e os diagramas de contexto e de contêineres, nos temas claro e escuro. A demonstração em GIF foi regravada.
- **Documentação técnica** (`docs/technical/`): visão geral, oito regras de negócio com exemplo e prova, arquitetura com os fluxos, decisões importantes, operação e glossário. Duas regras ficam marcadas como sem verificação própria.
- **Documentação de quem usa** (`docs/user/`): primeiros passos, cinco guias de tarefa, problemas comuns e glossário.
- **README:** a seção Documentação e o banner novo.

## 33.0.0 (2026-12-26)

A project-showcase faz três documentos, na identidade do projeto, e a documentação entra no plano ([decisão 050](decisoes/050-showcase-tres-documentos.md)).

- **README** (`references/readme.md`): as perguntas do About READMEs, do GitHub, e a ordem do Standard Readme e do Make a README. Termina com links para os outros documentos.
- **Documentação técnica** (`references/technical.md`, em `docs/technical/`): as regras de negócio com exemplo, R-xx e teste; a arquitetura com os níveis do C4; a operação; a referência; e as decisões importantes, que apontam para os ADRs. A estrutura parte do arc42.
- **Documentação de quem usa** (`references/user.md`, em `docs/user/`): só quando o produto tem alguém usando uma interface. Primeiros passos, uma página por tarefa e problemas comuns, em linguagem simples, pelo Diátaxis e pela Nielsen Norman Group. A skill ganha a frente `user`.
- **Identidade:** os três documentos seguem o `identity.md`. O `writing.md` fica com o que é comum.
- **No plano:** a documentação é uma issue do plano, na trilha Básico, antes da primeira publicação. A Lead diz quais documentos o projeto terá.
- **Versão maior:** muda quando a documentação nasce, uma regra do núcleo 01.

## 32.0.0 (2026-12-26)

Papéis e sessões revisados no ponto 4 da revisão ([decisão 049](decisoes/049-papeis-e-sessoes.md)).

- **Quando abrir uma Builder:** substitui "Quando dividir" e "Quando NÃO dividir", que ainda pediam tarefas de mais de 20 a 30 minutos e falavam em aguentar o consumo, contra a decisão 039. Agora é uma Builder por issue pronta que não colide, até o primeiro aviso de cota, com os quatro casos em que não se abre.
- **Sem o Orca:** a Builder, o Designer, o Product e o Architect falam com a Lead por comentários na issue e param depois de uma dúvida; a Lead acompanha com `gh issue view` e `gh pr list`. O Orca segue como o caminho principal.
- **Guarda contra comando destrutivo:** `guardar-integracao.mjs` recusa, em qualquer sessão e nas personas, `git reset --hard`, `git clean -f`, `git checkout --` e `git restore` sem `--staged`. A pessoa roda com `!` quando for preciso.
- **Modos de falha:** a linha que falava em "Fase A/B" passa a falar da construção sem o alvo aprovado.
- **Versão maior:** muda uma regra do núcleo 02 e o comportamento da guarda instalada nos projetos.

## 31.3.0 (2026-12-25)

Clean Code como princípio principal e Clean Architecture como base de toda arquitetura ([decisão 048](decisoes/048-clean-code-e-clean-architecture.md)).

- **Builder:** o passo 4 separa o Clean Code ("o principal", em toda linha) dos demais princípios, que ficam enxutos, uma linha cada: Clean Architecture no código, SOLID, POO conforme o cenário, design patterns e o estilo da linguagem.
- **Clean Code fiel ao livro e sem conflito com as skills:** regra do escoteiro, nomes, funções, efeitos, comentários, Lei de Demeter, erros sem `null`, classes coesas, duplicação e testes F.I.R.S.T., cada uma ligada ao capítulo na referência. Onde o livro encontra uma skill do Addy, o texto diz como se conciliam: o escoteiro só no código da tarefa, o código morto com pergunta antes de apagar, DAMP nos testes, a função dividida pela responsabilidade e o erro pela convenção da linguagem.
- **Architect:** a Clean Architecture é a base de todo projeto: entidades, casos de uso, adaptadores de interface e frameworks e drivers, com a regra da dependência. Hexagonal e camadas saem do catálogo, porque são formas da mesma ideia. O catálogo fica com as formas de distribuir o sistema: monolito modular, microsserviços, orientado a eventos, CQRS e web, fila e worker.
- **Fonte:** The Clean Architecture, de Robert C. Martin.
- **Versão menor:** ajusta os harnesses da Builder e do Architect e a Fase 2.

## 31.2.0 (2026-12-25)

System design, estilos de arquitetura e escolha da stack ([decisão 047](decisoes/047-system-design-e-stack.md)).

- **System design no Architect:**
  - requisitos não funcionais em números (carga, latência, SLO, consistência, dados, custo) e a estimativa de capacidade;
  - a escolha do banco, o caminho do pedido (cache, fila, tempo limite, idempotência), falha e sobrecarga;
  - os padrões de nuvem quando o problema tem a forma deles.
- **Estilos de arquitetura:** monolito modular, camadas, hexagonal, microsserviços, orientado a eventos, CQRS e web, fila e worker, cada um com quando usar e quando evitar.
- **Stack:** escolhida por critérios (requisitos, suporte de longo prazo, ecossistema, documentação oficial, custo, o que a pessoa domina) e registrada na nova linha `Stack:` da seção Este projeto.
- **Cada projeto decide** o estilo e a stack, comparando duas ou três opções num ADR, com quando revisitar.
- **O modelo de requisitos** ganha a seção "Requisitos não funcionais", e a Fase 2 do núcleo 01 ganha o system design.
- **Fontes:** Azure Architecture Center, AWS Well-Architected, o livro de SRE do Google, Alistair Cockburn, Martin Fowler, *Designing Data-Intensive Applications* e The Twelve-Factor App.
- **Versão menor:** conteúdo novo no harness do Architect, nos modelos e na Fase 2.

## 31.1.0 (2026-12-25)

Os princípios de escrita de código da Builder ([decisão 046](decisoes/046-principios-de-codigo.md)).

- **Sempre:** Clean Code (nomes, funções pequenas, sem efeito escondido, comentário do porquê, erro explícito, sem código morto) e os cinco princípios do SOLID. SOLID não pede abstração antecipada.
- **Conforme o cenário:** POO, com composição antes de herança, ou funções puras quando o trecho é transformação de dados; design patterns (Strategy, Factory, Builder, Adapter, Observer) quando o problema já tem a forma deles, com YAGNI.
- **Na revisão:** a Builder confere o próprio diff pelos princípios e diz no relatório o que aplicou, e a Lead pede ao `code-reviewer` que os confira.
- **Fontes:** Robert C. Martin (SOLID e *Clean Code*), *Design Patterns* e Martin Fowler (YAGNI, regras de Beck e o catálogo de refatorações).
- **Versão menor:** conteúdo novo no harness da Builder.

## 31.0.0 (2026-12-25)

O Designer desenha no FigCraft, no lugar do Penpot ([decisão 045](decisoes/045-figcraft-no-designer.md)).

- **FigCraft pelo MCP:** o Designer lê o arquivo com `inspect_document` e `design_documents`, cria e ajusta com os comandos de `list_commands` e confere com `design.audit` antes de levar à aprovação. Os comentários do arquivo são lidos, respondidos e resolvidos.
- **Registro mais completo:** além das capturas e do catálogo, `processo/telas/` guarda o `tokens.json` em DTCG, o `tokens.css` que a Builder usa direto e o `prototipo.html`, o protótipo navegável que a pessoa abre no celular antes de aprovar.
- **Projeto antigo:** o FigCraft abre arquivos `.penpot`, então o desenho existente vem junto.
- **Sem link:** o FigCraft é instalado localmente; o método o cita pelo nome e pelo servidor MCP.
- **Versão maior:** muda a ferramenta de uma sessão do núcleo.

## 30.1.0 (2026-12-25)

O Jira como espelho opcional do plano ([decisão 044](decisoes/044-jira-como-espelho.md)).

- **No começo do projeto**, a Lead pergunta se a pessoa quer acompanhar pelo Jira e grava a chave na nova linha Jira da seção Este projeto.
- **Pelo MCP oficial da Atlassian**, a Lead cria um ticket por issue do plano, cria e inicia a sprint quando o plano é aprovado, move cada ticket conforme a tarefa anda e fecha a sprint quando o plano fecha. A chave vai no título da issue, fora da assinatura do plano.
- **O Jira nunca é portão nem fonte:** as issues, os PRs e a assinatura do plano continuam no GitHub. Uma falha no Jira não para o loop, e nada escrito nele vale como aprovação.
- **Versão menor:** conteúdo novo e opcional, sem mudar regra existente.

## 30.0.0 (2026-12-25)

Fases enxutas: as Fases 4 a 6 seguem o roteiro, e a publicação entra no plano ([decisão 043](decisoes/043-fases-enxutas.md)).

- **Fases 4 a 6 · Executar cada tarefa:** uma seção só, que aponta para os passos 3 a 6 do roteiro. O ciclo do Agent Skills junta as três numa linha. As Fases 2 e 3 dimensionam pelo roteiro.
- **Publicação e auditoria pelo plano:** as duas são issues do plano, e a auditoria traz o escopo, a estimativa e as perguntas do `advise.cjs`. Aprovar o plano autoriza as duas, e o que estiver fora do plano espera a pessoa. Mudaram junto a Fase 7, "Trilha e autorização", a integração direta, a tabela dos portões, o núcleo 03 e o passo 7 da Lead.
- **Fase 8 e Fase 9:** a Fase 8 não repete a retrospectiva, que fica na Fase 9.
- **Fase 2:** o detalhe do Designer fica no harness dele.
- **Versão maior:** muda a estrutura das fases do núcleo.

## 29.0.0 (2026-12-25)

Um roteiro de 8 passos para toda tarefa, e a trilha muda só a profundidade ([decisão 042](decisoes/042-roteiro-da-tarefa.md)).

- **Roteiro da tarefa:** Entender, Planejar, Construir, Verificar, Revisar, Integrar, Publicar e Pronto quando, numa tabela do núcleo 01 com uma coluna por trilha. Substitui a tabela "Quanto verificar" e as colunas "Como executar" e "Como validar".
- **Definição de pronto:** a linha "Pronto quando" de cada trilha.
- **Publicação:** a Lead pergunta no começo do projeto se o merge na `main` publica ou se a produção sai por release (`merge_publica` e a linha Publicação da seção Este projeto).
- **Harnesses:** a Builder faz os passos 3 e 4, e a Lead chama as personas do passo 5.
- **Versão maior:** muda a estrutura de uma regra do núcleo.

## 28.0.0 (2026-12-25)

A aprovação pelo plano: o que segue o escopo aprovado é automático. A pessoa aprova o plano uma vez, e a Lead integra em loop todo PR que segue uma issue aprovada, inclusive nas áreas da lista do aprovo ([decisão 041](decisoes/041-aprovacao-pelo-plano.md)).

- **Um processo só,** igual em todo projeto: o que varia é a trilha.
- **`aprovo o plano` e `aprovo a issue #N`:** o hook guarda cada issue de `tasks/plan.md` com a assinatura do texto dela. Uma issue editada depois perde a aprovação.
- **Política:** o PR que fecha a issue (`Closes #N`) e só toca os "Arquivos que a tarefa PODE tocar" fica coberto pelo plano. Se o merge publica, a issue precisa declarar a publicação. O modo `--issue N` dá a assinatura. O CI ganha `issues: read`.
- **Guarda:** aceita o PR coberto quando a issue foi aprovada com o mesmo texto. Bloqueia a sessão que escreve `aprovo o plano` ou `aprovo a issue #N`.
- **O loop para só** no desvio do escopo, na descoberta e nas telas. O desvio volta a pedir o `aprovo #N`.
- **Duas listas, não três:** as áreas sensíveis dizem quanto verificar, e os gatilhos dizem o que espera a pessoa. A lista do aprovo é a forma que os gatilhos tomam num PR.
- **Formulário de tarefa:** os arquivos permitidos passam a ser globs, um por linha, e entra o campo "O merge publica ou faz algo sem volta?".
- **Migração:** a `/metodo:atualizar-projeto` leva o `aprovacoes.json` à versão 3.

## 27.0.0 (2026-12-25)

O repositório do projeto passa a guardar só o código, o CI e o conhecimento do projeto. O que é do método vem da cópia instalada pelo plugin ([decisão 040](decisoes/040-repo-limpo.md)).

- **Saem do projeto:** `processo/agentes/`, `processo/referencias/`, `processo/hooks/`, `processo/scripts/` e o `.claude/settings.json`. Cerca de 20 arquivos iguais aos do plugin.
- **Hooks no plugin:** os três hooks da política ficam em `modelos/hooks/hooks.json`, registrados no `plugin.json`, e só agem num projeto com `processo/aprovacoes.json`.
- **Política em `.github/scripts/`:** o CI roda o script de lá, e o `papeis.json` exportado dos harnesses traz os papéis e o mapa de cenários.
- **Harnesses na cópia do método:** a Lead passa o caminho completo no `--spec`. A `/metodo:lead` lê o harness pelo `${CLAUDE_PLUGIN_ROOT}`.
- **Migração:** a `/metodo:atualizar-projeto` tira as cópias antigas e move a política, no mesmo PR.
- **README:** a gravação foi refeita com o caminho novo.
- **Decisões 027 e 029:** ganham o aviso de substituição.
- **Versão maior:** muda a estrutura do que o projeto recebe.

## 26.0.0 (2026-12-25)

Acaba o limite fixo de sessões. A Lead abre uma Builder para cada issue pronta que não colide com outra tarefa aberta, até o primeiro aviso de cota ([decisão 039](decisoes/039-sessoes-em-paralelo.md)).

- **Issue pronta:** dependências integradas, contrato fechado quando há um e nenhuma colisão.
- **Colisão:** arquivos permitidos que se cruzam, ponto quente em comum (dependências da raiz, migração, CI) ou estado dividido.
- **Cota:** no primeiro aviso de limite, a Lead para de abrir sessões. Os modos de falha ganham essa linha.
- **Revisão:** cada PR é revisado quando chega, e as Builders abertas trazem a `main` depois de cada merge.
- **Medição:** a memória anota as sessões em paralelo e as colisões.
- **Portas:** a faixa das worktrees vai de 3010 a 3099.
- **Arquivos:** README, figura da equipe e harnesses da Lead e da Builder acompanham. A decisão 028 ganha o aviso de substituição.
- **Versão maior:** muda uma regra do núcleo 02.

## 25.0.0 (2026-12-25)

O projeto passa a ter um `CLAUDE.md` só, com a seção Este projeto, e o `processo/DESENVOLVIMENTO.md` deixa de existir ([decisão 038](decisoes/038-um-claude-md-por-projeto.md)).

- **Contexto menor:** o `DESENVOLVIMENTO.md` repetia o `CLAUDE.md` e o núcleo 01 e era carregado em toda sessão. Agora cada sessão lê o `CLAUDE.md` enxuto e a memória.
- **Seção Este projeto:** telas, comandos, ajustes de aprovação e a higiene antes do primeiro push público, no topo do `CLAUDE.md`.
- **Migração:** a `/metodo:atualizar-projeto` leva o que era do projeto para a seção nova, apaga o arquivo antigo e tira o import, no mesmo PR.
- **Referências:** harnesses, núcleos 01 e 05, as skills, a política, o README e a referência passam a apontar para a seção.
- **Verificador:** confere o formato novo e recusa o arquivo antigo fora da migração.
- **Versão maior:** muda a estrutura do que o projeto recebe.

## 24.1.0 (2026-12-25)

O esforço também passa a seguir a trilha da tarefa, como a pessoa pediu na revisão do método (ponto 1). Complementa a [decisão 037](decisoes/037-modelo-pela-complexidade.md).

- **Tabela de modelos da Lead:** cada célula traz o modelo e o esforço. `low` na busca, `medium` no trabalho comum e `high` no Profundo, na Auditoria, no `security-auditor`, no Architect e na identidade do Designer. A Lead fica em `high`.
- **Product e Architect:** ganham linha na tabela para quando viram sessão.
- **Tabela de sessões:** perde a coluna de esforço, que agora fica num lugar só.
- **Núcleo 02 e README:** dizem que modelo e esforço vêm da tabela.
- **Verificador:** recusa célula sem esforço e papel sem linha nas três trilhas.

## 24.0.2 (2026-12-25)

Sai do `CLAUDE.md` do projeto a regra "O método é só leitura", como a pessoa pediu na revisão do método (ponto 1): ela pesava no contexto de toda sessão.

- A regra repetia a `metodo:consultar`, que já diz que a cópia instalada não se altera e só entra quando uma sessão precisa do método.
- A memória do projeto e a Fase 9 continuam no `CLAUDE.md` e no núcleo 01.
- **Verificador:** recusa a regra de volta e confere que a `metodo:consultar` mantém o aviso.

## 24.0.1 (2026-12-25)

Os arquivos ativos passam a citar só o Claude Code, como a pessoa pediu na revisão do método (ponto 1).

- **Portões:** o núcleo 01 deixa de apoiar os gatilhos na decisão 013, da época do Codex, e cita as decisões 026 e 032, que valem hoje.
- **Verificador:** recusa link ou citação das decisões 007, 010 e 013 fora do histórico. Dois comentários internos deixam de citar a ferramenta antiga.
- O histórico (decisões, planos e este registro) continua como está.

## 24.0.0 (2026-12-25)

A Lead passa a usar o `claude-opus-5-6`, e as outras sessões e os subagentes escolhem o modelo pela trilha da tarefa ([decisão 037](decisoes/037-modelo-pela-complexidade.md)).

- **Modelo da Lead:** sobe do `claude-opus-5-5` para o `claude-opus-5-6`, o mesmo que a pessoa já usa.
- **Tabela de modelos:** fica no harness da Lead. O Builder usa o Sonnet 5.6 no Básico e o Opus 5.6 no Padrão e no Profundo. A Auditoria e o `security-auditor` ficam sempre no Opus 5.6, e os subagentes de busca usam o Haiku 5.5. O método não usa o Fable.
- **Sobe quando trava:** duas tentativas na mesma causa sem avanço param a sessão, e a Lead reabre a tarefa com o Opus 5.6 na mesma branch. A regra entra no harness da Builder.
- **Registro:** a issue anota o modelo de cada sessão, e a memória do projeto mede o consumo e o retrabalho por modelo.
- **Verificador:** recusa o modelo antigo fora do histórico, sessão aberta com modelo fora da tabela e o Fable.
- **Versão maior:** muda a regra de modelo do núcleo 02.

## 23.0.0 (2026-12-17)

A `security-audit` da Cloudflare sobe de `c1c8a8c` para `15939b9`, e a triagem da auditoria acompanha os vereditos novos ([decisão 036](decisoes/036-auditoria-por-unidades.md)).

- **Auditoria completa:** passa a ser a revisão por unidades, que só lê o código. As seis fases ficam para casos com aprovação própria.
- **Bloqueio da publicação:** achado `critical` ou `high` bloqueia quando está confirmado, incerto ou sem conferência. Auditoria incompleta não libera.
- **Portão de custo:** a Lead leva à pessoa a estimativa do `advise.cjs`. A consulta de dependências, que envia dados para fora, tem autorização à parte.
- **Rotina das fontes:** o PR semanal volta a listar os commits e os arquivos quando a comparação é grande. O #52 tinha saído com "Commits: 0".
- **Versão maior:** muda a regra que libera a publicação.

## 22.1.0 (2026-12-17)

O README passa a explicar o método do pedido à publicação, com um exemplo só, e o projeto passa a se chamar IvyAIDevelopment em todos os arquivos ativos.

- **README novo:** o problema, os oito passos e o caminho de um PR, cada fluxo com a figura e o texto nos mesmos números. Os termos técnicos são explicados onde aparecem, com o motivo tirado das decisões.
- **Imagens:** banner, diagrama do caminho de um PR e uma gravação da política avaliando duas mudanças num projeto criado pelo gerador. `imagens/src/gravar.sh` grava de novo. A etiqueta `lead-integra` de `imagens/aprovacao.svg` não encosta mais na borda.
- **`docs/reference.md`:** recebe as tabelas de skills, personas, papéis e arquivos gerados que ocupavam o README.
- **`docs/showcase.json`:** liga cada seção ao código que ela explica. Os hooks da decisão 035 passam a valer neste repositório.
- **Endereço:** os comandos usam `ivygabriell/IvyAIDevelopment`. O endereço antigo redireciona.
- **Correção:** três arquivos repetidos pela sincronização saem do exemplo Maré, e o verificador recusa novos.

## 22.0.0 (2026-12-15)

O README e a documentação do produto entram no fluxo, com a skill `metodo:project-showcase` e os hooks que a mantêm em dia com o código ([decisão 035](decisoes/035-project-showcase-no-metodo.md)). [Plano](planos/2026-12-15-project-showcase-no-metodo.md)

- **Skill nova no plugin:** cria README, documentação técnica, diagramas, capturas, GIFs, vídeos, PDF e slides na identidade do projeto. O modo `sync` atualiza só as seções atrasadas.
- **Hooks no plugin:** em projeto com `docs/showcase.json`, avisam no início da sessão e recusam `git push` e `gh pr create` enquanto uma seção estiver atrás do código. Projeto sem esse arquivo não é afetado.
- **Fluxo:** a Fase 8 ganha "Documentação do produto". A Lead cria a primeira versão depois da primeira entrega, e a Builder atualiza a seção no mesmo PR.
- **Fontes externas:** continuam sendo só o Agent Skills e a `security-audit`.
- **Versão maior:** o plugin passa a trazer hooks, e o push passa a depender da documentação.

## 21.0.0 (2026-12-07)

O `aprovo #N` vale só no que é maior, e cada PR diz no topo e numa etiqueta se espera por você ([decisão 034](decisoes/034-aprovacao-so-no-que-e-maior.md)). [Plano](planos/2026-12-07-aprovacao-so-no-que-e-maior.md)

- **A lista do aprovo:**
  - segurança (login, permissões, segredos, vulnerabilidade);
  - pagamentos;
  - dados (pessoais, migração, exclusão);
  - contrato da API;
  - publicação em produção;
  - o que não se desfaz com `git revert`;
  - as regras do método.
- **A Lead integra sozinha o resto,** em qualquer trilha e mesmo fora do plano: CI e infraestrutura e o resto do Profundo, depois do leque completo de personas.
- **A trilha e a aprovação se separam:** as áreas sensíveis continuam levando ao Profundo, e `processo/aprovacoes.json` ganha `pedem_aprovacao`. A área `publicacao` vira `infraestrutura`, e o workflow da política passa a fazer parte das regras.
- **No PR:**
  - a primeira linha é "Sua aprovação: precisa | não precisa", com o motivo;
  - a etiqueta é `precisa-da-sua-aprovacao` ou `lead-integra`;
  - o check "Política de integração" recusa a linha que falta e a linha ou a etiqueta que não conferem, e roda também quando a etiqueta muda.
- **Textos alinhados:**
  - o núcleo 01 ganha "O que pede o aprovo da pessoa" e "O resto a Lead integra sozinha";
  - mudam também os núcleos 02 (o ciclo de um bug) e 03 (a Definição de Pronto), o harness da Lead (etiquetas, `gh label create` e uma desculpa nova), o `CLAUDE.md` e o `DESENVOLVIMENTO.md` gerados, o modelo de PR, o README e a figura de aprovação.
- **Versão maior:** muda quem autoriza a integração.

## 20.0.1 (2026-12-05)

Fontes de skills atualizadas pela rotina semanal.

- addyosmani/agent-skills: e997ac5 → 57d90c8 (0.6.19).
- **O que mudou no Addy:** só ajustes de texto e de exemplo, sem skill nova, removida ou renomeada. Por isso os harnesses não mudam. Os principais:
  - a referência compartilhada `agent-first-clis.md`, citada em cinco skills;
  - o exemplo de `git worktree add -b` em `git-workflow-and-versioning`;
  - o tratamento dos erros 4xx em `shipping-and-launch`;
  - o caso de clone raso na checagem de documentação desatualizada de `documentation-and-adrs`;
  - o `navigate_page` antes do Lighthouse.
- **Os 29 links fixados existem no SHA novo.**
- **Correção na rotina:** `atualizar-fontes.mjs` não trocava o SHA curto e a versão da tabela de plugins do README. Agora troca, e o verificador confere a tabela contra `fontes.json`.

## 20.0.0 (2026-11-29)

As skills são carregadas de fato, e um registro do Claude Code prova cada carga ([decisão 033](decisoes/033-skills-carregadas-de-fato.md)). [Plano](planos/2026-11-29-skills-de-fato-usadas.md)

- **O problema medido:** nenhuma das 165 transcrições do computador da pessoa carregou uma skill `agent-skills:*`. Os harnesses citavam as skills pelo nome e não mandavam carregá-las, e o relatório "Skills usadas" era escrito de memória.
- **Carregar, não lembrar:**
  - cada harness ganha a linha **Carregue sempre:**, com as skills fixas do papel;
  - toda sessão carrega cada skill citada pela ferramenta Skill, com o nome completo, antes do passo que a usa;
  - o núcleo 03 ganha "Como carregar uma skill".
- **Registro:** o hook novo `processo/hooks/registrar-skill.mjs` (`PostToolUse` e `UserPromptSubmit`) anota cada skill carregada e cada persona chamada, com a branch e a sessão. O guarda impede que uma sessão escreva nesse registro.
- **Exigência no merge:** a política lê o `Papel:` e os `Cenários:` do PR. O `guardar-integracao.mjs` bloqueia o merge quando o registro não mostra:
  - as skills do papel;
  - as dos cenários, pelo mapa da Builder;
  - as personas da trilha, citadas com `#N`;
  - as skills da Lead, na sessão dela.
- **No CI,** o check "Política de integração" recusa o PR sem papel ou com um cenário fora do mapa.
- **Relatório gerado:** `processo/scripts/skills-carregadas.mjs --pr N` produz a seção "Skills usadas" do PR.
- **Outras mudanças:**
  - o modelo de PR ganha os campos `Papel:`, `Cenários:` e "Skills usadas";
  - o mapa da Builder ganha o cenário "Documentação";
  - a Lead cita `#N` no pedido de cada persona;
  - o `CLAUDE.md` e o `DESENVOLVIMENTO.md` gerados explicam o registro;
  - o README ganha "Como saber que as skills foram usadas".
- **Versão maior:** muda uma regra do núcleo e acrescenta um portão ao merge. Os projetos que já existem a recebem com `/metodo:atualizar-projeto`.

## 19.0.0 (2026-11-28)

A Lead ganha autonomia para integrar sozinha o que não tem impacto ([decisão 032](decisoes/032-lead-integra-sem-impacto.md)), e o README passa a explicar o uso passo a passo. [Plano](planos/2026-11-28-lead-integra-sem-impacto.md)

- **Sem impacto, a Lead integra sozinha.** O núcleo 01 ganha a seção "Sem impacto: a Lead integra sozinha". Um PR sem impacto pode entrar mesmo fora do plano, quando a tarefa nasceu da Lead. Sem impacto quer dizer:
  - nenhum gatilho, e em especial não muda o que será construído;
  - nenhuma área sensível;
  - volta com `git revert`;
  - o merge não publica;
  - os critérios comuns atendidos.
- **A Lead registra tudo no resumo por marco.** Funcionalidade ou critério novo continua pedindo a aprovação do plano ou da issue. Área sensível, o que não se desfaz e o merge que publica continuam pedindo o `aprovo #N`.
- **Arquivos alinhados à regra:**
  - o critério de autorização da integração direta;
  - o harness da Lead, que ganha uma desculpa nova na tabela;
  - o `DESENVOLVIMENTO.md` gerado;
  - a Definição de Pronto no núcleo 03;
  - a tabela "Quando uma skill do Addy diz outra coisa", que registra a divergência com a aprovação humana da `definition-of-done`;
  - a figura de aprovação.
- **README:** a seção "Como usar" mostra, em sete passos, o que você faz e o que a Lead faz, do pedido à publicação, com um exemplo.
- **Versão maior:** muda uma regra do núcleo (quem autoriza a integração). O check "Política de integração" e os hooks não mudam, porque já deixavam passar Básico e Padrão sem área sensível.

## 18.0.1 (2026-11-28)

Correção na atualização do plugin.

- **O problema:** o `/plugin update metodo@metodo-de-desenvolvimento` traz a versão nova, mas não instala as dependências. Reinstalar o `metodo` também não resolve. Isso foi testado no Claude Code 2.1.332, ao atualizar do plugin antigo para a 18.0.0: o `metodo` ficou sem carregar até o `agent-skills` e a `security-audit` serem instalados à mão.
- **A correção:** o README passa a ensinar os dois `/plugin install` na atualização, e a [decisão 030](decisoes/030-metodo-como-plugin.md) registra esse comportamento.

## 18.0.0 (2026-11-28)

O método é um plugin do Claude Code ([decisão 030](decisoes/030-metodo-como-plugin.md), [plano](planos/2026-11-28-metodo-como-plugin.md)). A versão maior sobe porque muda a forma de instalar e de consultar o método.

- **Marketplace `metodo-de-desenvolvimento`**, com três plugins:
  - `metodo`;
  - `agent-skills`, no SHA `e997ac5`;
  - `security-audit`, no SHA `c1c8a8c`.

  O `metodo` depende dos outros dois, então `/plugin install metodo@metodo-de-desenvolvimento` instala os três.
- **Quatro skills do método:** `/metodo:novo-projeto`, `/metodo:lead`, `/metodo:atualizar-projeto` e `metodo:consultar`. Todas só apontam para o gerador, o harness e o núcleo. As 28 skills antigas não voltam.
- **Projeto gerado:** o `CLAUDE.md` manda consultar o método pela `metodo:consultar`, e o `DESENVOLVIMENTO.md` registra o plugin no lugar do caminho da cópia local.
- **`atualizar-fontes`:** passa a trocar o SHA também no marketplace e a subir a versão do plugin junto com o `VERSION`.
- **README técnico:**
  - instalação pelo plugin e o caminho sem plugin;
  - os três repositórios com os SHAs fixados;
  - o que o gerador cria;
  - as 27 skills, quem usa cada uma, as 5 personas e os comandos do Addy;
  - as três camadas da política de integração.
- A [decisão 018](decisoes/018-reduzir-skills-e-plugins.md) fica marcada como substituída na parte do plugin.
- **Revisão independente** ([decisão 031](decisoes/031-builder-por-issue-e-issues-como-lista.md)), corrigida com a aprovação da pessoa:
  - **Builder:** uma sessão por issue, aberta pela Lead em sequência. Antes, parte dos arquivos dizia que a mesma Builder seguia o plano.
  - **Lista de tarefas:** passam a ser as issues, no lugar do `tasks/todo.md`, como manda a `planning-and-task-breakdown` quando há rastreador.
  - **Projeto gerado:** o `DESENVOLVIMENTO.md` não fala mais em "cópia local".
  - **README:** diz que o caminho sem plugin serve só para desenvolver o método, e acrescenta o `/plugin update metodo@metodo-de-desenvolvimento`.
  - **Política de integração:** passa a proteger o `processo/DESENVOLVIMENTO.md` e o `processo/referencias/**`.
  - **Restos de versões antigas removidos:** "modo com especialistas", "o Frontend transforma", "Builder do tema", "única fonte de regras" e a branch `builder/12-login`.
  - **Padrões alinhados:**
    - WCAG 2.2 AA também no Builder;
    - o lugar dos ADRs declarado no `CLAUDE.md` do projeto;
    - o `aprovo #N` na Definição de Pronto do Profundo;
    - os donos das skills coerentes entre as referências.
  - **Skills do plugin:** a `metodo:consultar` mostra as decisões, e a `/metodo:atualizar-projeto` atualiza a versão nos dois arquivos.
  - **Decisão 029:** a frase incompleta foi completada.
  - **Segunda passada do revisor:**
    - o núcleo 01, o README, a figura da equipe e o `DESENVOLVIMENTO.md` gerado passam a dizer "uma sessão de Builder por issue";
    - a referência do Designer põe o `shipping-and-launch` com o Builder e a Lead;
    - sai o rótulo "Especialista:" do comando de sessão da Lead;
    - no Orca, a branch da Builder continua saindo do `--name` (`builder/<N>-<slug>`), como já tinha sido testado. A exceção fica registrada no núcleo 05.
- **Divergências corrigidas na passagem a plugin:**
  - os harnesses mandavam ler `processo/referencias/<papel>.md`, que o gerador não criava desde a 17.0.0. Agora o gerador copia as referências junto dos harnesses, e os harnesses dizem como achar a cópia do método pela `metodo:consultar`;
  - o núcleo 02 cita `/metodo:lead`;
  - o modelo de PR e o prompt da sessão do método pedem o `claude plugin validate .`.

## 17.6.0 (2026-11-28)

O README fica simples e ganha imagens do fluxo. [Plano](planos/2026-11-28-readme-simples.md)

- **Quatro figuras em `imagens/`**, em SVG, que se ajustam ao tema claro ou escuro do GitHub:
  - o fluxo do pedido ao produto no ar, com os pontos em que a pessoa aprova;
  - as três trilhas e quanto cuidado cada uma recebe;
  - quem faz o quê;
  - o que a Lead integra sozinha e o que precisa do `aprovo #N`.
- **README:** de 151 para 79 linhas. Cada seção tem uma figura, uma ou duas frases e o link para o detalhe no núcleo. A adoção cai para cinco passos. Saem os dois diagramas Mermaid.
- O verificador confere as figuras (texto alternativo, título e descrição, os dois temas, nada externo) e se cada uma continua fiel ao método.

## 17.5.0 (2026-11-28)

O Builder ganha fundamentos, só com as fontes do Addy. É o último passo do [plano](planos/2026-11-28-fundamentos-do-addy.md): os cinco agentes agora citam só fontes aprovadas.

- **Fontes:** os capítulos 11, 12, 13, 23 e 9 do *Software Engineering at Google* e o Small CLs do guia de práticas de engenharia do Google.
- **No harness, um passo novo, "Escreva testes que duram":**
  - o tamanho do teste (pequeno, médio, grande) e a mistura 80/15/5 da `test-driven-development`;
  - a regra do Beyoncé, com a cobertura como piso;
  - testar pela API pública e verificar o estado, não a interação;
  - um comportamento por teste, DAMP em vez de DRY, sem lógica, falha com o esperado e o obtido;
  - dublês na ordem real, fake e mock, sem testes detectores de mudança;
  - testes herméticos, e teste instável se corrige na causa.
- **No passo antes do PR:** um assunto por mudança, a descrição do PR que diz o que mudou e por quê, o CI do PR verde e a resposta a cada comentário. Quando a `main` quebra depois de uma mudança sua, o Builder avisa a Lead, que decide se reverte.
- A tabela de desculpas comuns.
- **Divergência evitada:** o tamanho do PR continua o do Addy, perto de 100 linhas, e não os 200 do livro.
- O verificador barra fonte de fora também na referência do Builder.

## 17.4.0 (2026-11-28)

O Designer ganha fundamentos, só com as fontes do Addy e a documentação do Penpot. É o quarto passo do [plano](planos/2026-11-28-fundamentos-do-addy.md).

- **Fontes:**
  - as skills `frontend-ui-engineering` e `accessibility-engineering`;
  - a WCAG 2.2 e o guia de padrões ARIA (APG) do W3C, que as skills citam;
  - as páginas do Penpot sobre tokens, componentes, variantes e o MCP.
- **No harness:**
  - referências como evidência e um contrato de desenho por tela;
  - sem a estética genérica de IA;
  - uma escala de espaçamento só;
  - tokens primitivos e semânticos ligados por apelidos, com temas;
  - componentes com variantes por estado e o padrão do APG quando houver;
  - os critérios novos da WCAG 2.2 AA: alvo de 24 por 24 px, foco que não se esconde, alternativa a arrastar, ajuda no mesmo lugar, não pedir de novo, autenticação acessível;
  - as larguras 320, 768, 1024 e 1440 px;
  - a tabela de desculpas comuns.
- **Divergência resolvida:** a meta de acessibilidade é a WCAG 2.2 AA, a mesma da `accessibility-engineering` e do `accessibility-auditor`. A `frontend-ui-engineering` ainda cita a 2.1, que a 2.2 contém.
- O verificador barra fonte de fora também na referência do Designer.

## 17.3.0 (2026-11-28)

O Architect passa a se apoiar só nas fontes do Addy. É o terceiro passo do [plano](planos/2026-11-28-fundamentos-do-addy.md).

- **Saem:** o ADR do Nygard, a AIP-180, o Monolith First, o modelo C4 (com o `processo/arquitetura.md`) e a cartilha de ameaças da OWASP.
- **Fontes dos conceitos:**
  - as skills `api-and-interface-design` (contrato primeiro, erros consistentes, validar nas fronteiras, acrescentar em vez de modificar, idempotência);
  - `documentation-and-adrs` (quando escrever um ADR e o modelo dela, com data e alternativas consideradas);
  - `deprecation-and-migration` (como removeríamos isto daqui a três anos);
  - `security-and-hardening` (modelagem de ameaças primeiro, fronteiras de confiança, ativos, STRIDE, casos de abuso);
  - a lei de Hyrum;
  - os capítulos 1 (sustentabilidade e trade-offs) e 16 (regra da versão única) do *Software Engineering at Google*.
- **Divergência resolvida:** o ADR passa a seguir o modelo da `documentation-and-adrs`. A estrutura do projeto vai para a seção de estrutura do `SPEC.md`, como na `spec-driven-development`.
- O verificador barra fonte de fora também na referência do Architect.

## 17.2.0 (2026-11-28)

O Product passa a se apoiar só nas fontes do Addy. É o segundo passo do [plano](planos/2026-11-28-fundamentos-do-addy.md).

- **Saem:** os quatro riscos (Cagan), a árvore de oportunidades (Torres), as necessidades do GOV.UK, o INVEST e o Dado, Quando, Então.
- **Fontes dos conceitos:** as próprias skills de definição do Addy (`interview-me`, `idea-refine`, `spec-driven-development` e a régua de tamanho da `planning-and-task-breakdown`) e os capítulos 7 (objetivo, sinais e métricas) e 4 (engenharia para todos) do *Software Engineering at Google*.
- **Divergências resolvidas:**
  - o aceite passa a ser critério de sucesso específico e testável, como na `spec-driven-development`;
  - o "pequeno" passa a ser o tamanho de tarefa da `planning-and-task-breakdown`;
  - o refinamento passa a ser só a `idea-refine`.
- **O modelo de requisitos** troca o aceite em cenário por critérios de sucesso e o maior risco por premissas. O verificador barra fonte de fora também na referência do Product.

## 17.1.0 (2026-11-28)

A Lead passa a se apoiar só nas fontes em que o Agent Skills se apoia. É o primeiro passo do [plano](planos/2026-11-28-fundamentos-do-addy.md) que refaz os fundamentos de cada agente.

- **Fontes novas:** os capítulos 5 (liderar uma equipe), 6 (liderar em escala), 2 (trabalhar bem em equipe) e 24 (entrega contínua) do *Software Engineering at Google*. Continuam o guia de práticas de engenharia do Google e a DORA, que as skills citam.
- **Saem as fontes de fora:** as decisões tipo 1 e 2, o Tech Lead de Larson, a qualidade interna de Fowler e os capítulos do SRE.
- **No harness:**
  - a Lead decide com os trade-offs à vista e itera;
  - a equipe anda sem ela;
  - mais rápido é mais seguro, com lotes pequenos e chaves liga/desliga;
  - o postmortem sem culpa segue o roteiro do capítulo 2.
- **`fontes.json` (`conceitos`)** lista as fontes aprovadas, com o motivo de cada uma. O verificador falha se a referência de um agente revisto citar uma fonte de fora. O `atualizar-fontes.mjs` ignora essa lista.

## 17.0.0 (2026-11-28)

Os agentes alinhados: uma fonte de regra por papel e o que vale quando uma skill do Addy diz outra coisa. [Decisão 029](decisoes/029-alinhamento-dos-agentes.md)

- **Harnesses sempre:** o gerador instala os harnesses em todo projeto, e a opção `--especialistas` sai. Os prompts manuais só apontam para o harness.
- **O `CLAUDE.md` do projeto** ganha a ordem de precedência (pessoa, `CLAUDE.md` e `DESENVOLVIMENTO.md`, núcleo, harness, skill) e a tabela "Quando uma skill do Addy diz outra coisa":
  - a branch não se apaga;
  - não se usa o `build auto`;
  - nada de `AGENTS.md` nem de segundo modelo;
  - só a Lead fala com a pessoa e abre sessões;
  - a aprovação de um PR é o `aprovo #N`;
  - o harness prevalece sobre a skill.
- **Sem o `/agent-skills:build auto`:** a Builder roda `/agent-skills:build`, uma tarefa por vez, com um PR por tarefa, e a Lead entrega a próxima.
- **O verificador passa a acusar:** a tabela incompleta, um arquivo que recomende o `build auto`, um prompt que repita regras do harness e um projeto sem os harnesses.

## 16.1.0 (2026-11-28)

O Architect passa a se apoiar em conceitos consagrados de arquitetura e de modelagem de ameaças, como a Lead e o Product. [Plano e fontes](planos/2026-11-28-architect-fundamentado.md)

- **Fontes lidas:** os ADRs de Michael Nygard, a lei de Hyrum, a AIP-180 do Google, o "Monolith First" de Martin Fowler, o modelo C4 e a cartilha de modelagem de ameaças da OWASP.
- **Auditoria das skills:** entram 7, e as outras ficam com o papel dono.
- **No guia:**
  - o monólito modular primeiro;
  - a estrutura em `processo/arquitetura.md` pelos níveis do C4;
  - no contrato, a lei de Hyrum e a compatibilidade de fonte, de rede e semântica;
  - o mapa de riscos pelas quatro perguntas, o fluxo de dados, STRIDE em cada fronteira e o risco residual (aceitar é decisão da pessoa);
  - os ADRs em `processo/decisoes/`, que não se editam depois de aceitos;
  - a tabela de desculpas comuns.

## 16.0.0 (2026-11-28)

Menos agentes, uma Builder por padrão e o Penpot no Designer. [Decisão 028](decisoes/028-agentes-enxutos-e-penpot.md)

- **Três sessões:** a Lead, o Designer e o Builder. O Builder é um harness só, com uma seção por tipo de tarefa (API e dados, interface, CI e publicação). Saem Backend, Frontend e Ops.
- **O Security sai:**
  - o mapa de riscos vai para o guia do Architect;
  - a revisão de PR fica com a persona `security-auditor`;
  - a auditoria completa vira a sessão "Auditoria" que a Lead abre com a `security-audit`.
- **Product e Architect** viram guias que a Lead aplica na própria sessão, por padrão. Uma sessão própria só abre quando o volume pede.
- **Uma Builder por padrão**, que segue o plano em sequência. A segunda só com fatias independentes. O limite único é de 4 sessões ao mesmo tempo, e as personas não contam.
- **O Designer desenha no Penpot** pelo MCP oficial, com os tokens em W3C DTCG e as capturas exportadas dos boards. O README ensina a ligar o MCP.
- **O Builder tem o mapa de cenários.** As 26 skills do Addy foram lidas, no `SKILL.md` de cada uma, e auditadas para o Builder. 21 entram, e o harness diz quais usar e em que ordem em 13 cenários: funcionalidade nova, correção de bug, refatoração, API ou contrato, migração de dados, tela ou componente, desempenho, integração externa, CI, publicação, framework ou biblioteca, decisão de alto risco e teste ou build quebrado. Entram também a descoberta dos comandos do repositório, a autorrevisão nos cinco eixos antes do PR, a lista "pedir antes" de `security-and-hardening` e o subagente para a revisão adversária, sem escalada para outro modelo.

## 15.2.0 (2026-11-28)

O Product passa a se apoiar em conceitos consagrados de produto, como a Lead. [Plano e fontes](planos/2026-11-28-product-fundamentado.md)

- A referência do Product reúne as fontes lidas: os quatro riscos de Marty Cagan, a árvore de oportunidades de Teresa Torres, as necessidades de quem usa do GOV.UK, o INVEST de Bill Wake e o Dado, Quando, Então de Martin Fowler.
- A auditoria das skills do Product está na mesma referência: entram `interview-me`, `idea-refine` e `spec-driven-development`, e as outras ficam com o papel dono.
- O harness ganha:
  - a necessidade antes da solução, com o teste da solução disfarçada;
  - os quatro riscos por requisito;
  - o INVEST;
  - o aceite em cenários Dado, Quando, Então;
  - a separação entre o confirmado e a hipótese;
  - a tabela de desculpas comuns.
- O modelo de requisitos ganha a linha de necessidade, o maior risco e o aceite em cenário.

## 15.1.0 (2026-11-28)

As duas fontes de skills passam a se atualizar por um PR automático.

- `fontes.json` guarda o SHA fixado do Agent Skills e da `security-audit`. O verificador confere que todo link fixado do fluxo ativo usa esse SHA. Os links da Cloudflare passam a usar o SHA completo.
- `scripts/atualizar-fontes.mjs`:
  - com `--verificar`, diz se uma fonte mudou;
  - com `--aplicar`, troca os SHAs em `fontes.json` e nos links (sem tocar em decisões, planos e CHANGELOG antigo), sobe a versão de correção, registra no CHANGELOG e escreve o corpo do PR. O corpo traz a comparação, os commits, as skills e personas que mudaram e os caminhos citados que deixaram de existir.
- `.github/workflows/atualizar-fontes.yml` roda toda segunda-feira e sob demanda. Ele abre o PR com o rótulo `fontes` (um por vez) e dispara o "Verificar o método" na branch, porque PRs abertos pelo token do Actions não disparam o CI sozinhos. A integração continua com a pessoa.

## 15.0.0 (2026-11-28)

A política de integração passa a valer sempre, sem depender da disciplina das sessões. [Decisão 027](decisoes/027-politica-de-integracao.md)

- `processo/aprovacoes.json` lista os caminhos das áreas sensíveis do projeto e diz se o merge publica. O script `processo/scripts/politica-de-integracao.mjs` decide se o PR segue a política e se precisa da pessoa.
- **Check "Política de integração"** no CI. Ele roda a política da base do PR e recusa PR sem trilha ou que toca área sensível sem declarar Profundo.
- **Hooks do Claude Code** em `.claude/settings.json`. A pessoa aprova escrevendo `aprovo #N` na sessão da Lead, e o hook registra a aprovação no commit atual. O merge só passa como `gh pr merge N --merge --match-head-commit <SHA>`, com a política aceita e, quando preciso, a aprovação daquele commit. O hook também bloqueia:
  - o merge pela API e o `--delete-branch`;
  - o push na `main` e o `push --force`;
  - a escrita no registro;
  - uma sessão escrevendo a frase de aprovação.
- O verificador testa a política e os hooks num projeto gerado, com um `gh` falso: 25 cenários de política, bloqueio e passagem.

## 14.0.0 (2026-11-28)

Uma regra só para quanto verificar, quem aprova e o que vale como aprovação. [Decisão 026](decisoes/026-matriz-de-verificacao-e-aprovacao.md)

- **Áreas sensíveis:** uma lista única no núcleo 01. Tocar qualquer uma leva ao Profundo e pede autorização própria.
- **Quanto verificar:** o mínimo de cada trilha em sessões, testes, revisão, personas, navegador, auditoria e custo. No Padrão pequeno (até 2 arquivos e menos de 50 linhas), basta o `code-reviewer`. O Profundo leva o leque completo.
- **O que não se gasta:** sem spec, plano, Builder, personas nem auditoria no Básico; sem `security-auditor`, `doubt-driven-development` nem auditoria no Padrão.
- **O que vale como aprovação:** a mensagem da pessoa na sessão da Lead ou o portão do Orca. O que está no GitHub não vale sozinho, porque os agentes usam a mesma conta.
- **Rótulos:** a tabela de portões passa a usar Optional e Nit e Critical ou High de segurança.
- O `DESENVOLVIMENTO.md` gerado traz as áreas sensíveis, a tabela resumida e a regra de aprovação.

## 13.1.0 (2026-11-28)

A Lead passa a se apoiar em conceitos consagrados da engenharia, como as skills do Addy fazem. É o primeiro agente montado assim. [Plano e fontes](planos/2026-11-28-lead-fundamentado.md)

- A base `modelos/referencias/lead.md` reúne nove fontes lidas: o padrão, a velocidade e o tamanho das revisões do Google, as decisões tipo 1 e tipo 2 da Amazon, o Tech Lead de Will Larson, a qualidade interna de Martin Fowler, os lançamentos e o postmortem do Google SRE e as métricas DORA.
- O harness da Lead aplica cada conceito:
  - portas de mão única e de mão dupla na classificação;
  - PRs de uma coisa só, perto de 100 linhas;
  - delegação e desbloqueio;
  - aprovação pela saúde do código, com Nit;
  - revisão logo que o PR fica pronto;
  - divergência por consenso ou escalada;
  - portão de lançamento, postmortem sem culpa e DORA sem virar meta.
- A Lead ganha uma tabela de desculpas comuns e respostas, no estilo das skills do Addy.
- **Auditoria das skills da Lead.** As 26 skills do Addy e a da Cloudflare foram classificadas na referência da Lead.
  - **Entram 15:** `code-review-and-quality`, `planning-and-task-breakdown`, `context-engineering`, `constraint-driven-development`, `doubt-driven-development`, `git-workflow-and-versioning`, `shipping-and-launch`, `documentation-and-adrs`, `debugging-and-error-recovery`, `test-driven-development`, `interview-me`, `spec-driven-development`, `incremental-implementation`, `browser-testing-with-devtools` e a `security-audit` (no portão e na triagem).
  - **Ficam com outro papel 11**, que a Lead cobre quando o papel não está ativo.
  - **Não se pré-carrega** `using-agent-skills`.

## 13.0.0 (2026-11-28)

Os oito agentes passam a seguir a anatomia das personas do Agent Skills. [Decisão 025](decisoes/025-agentes-como-personas.md) · [Auditoria](planos/2026-11-28-agentes-como-personas.md)

- Cada harness tem: identidade ("Você é ..."), abordagem em passos com perguntas verificáveis, modelo de resposta em markdown, regras numeradas e composição com as três linhas do Addy.
- Modelo, esforço e worktree saem dos harnesses e vão para a tabela de sessões da Lead, que funciona como adaptador.
- Backend, Frontend e Ops seguem o ciclo do `/agent-skills:build` e param nos pontos de risco do `/agent-skills:build auto`. Quem atualiza o `tasks/todo.md` é a Lead.
- A Lead revisa em leque com as personas e junta os relatórios como no `/agent-skills:ship`. O Security fica com o mapa de riscos e a auditoria da Cloudflare, e a revisão de PR passa ao `security-auditor`.
- Os achados usam Critical, Required, Optional e Nit, e na segurança Critical, High, Medium, Low e Info.

## 12.0.0 (2026-11-28)

O método usa só o Claude Code. [Decisão 024](decisoes/024-so-claude-code.md)

- Todas as sessões (Lead, especialistas, Builders e revisores) rodam no Claude Code com `claude-opus-5-5`. No Orca, use `--agent claude --model claude-opus-5-5`.
- Saem o Codex, o `modelos/AGENTS-projeto.md`, a tabela Ferramenta por papel, a opção `--agente` do gerador, o campo Ferramenta das issues e a revisão cruzada entre ferramentas.
- A revisão independente vem de uma persona do Agent Skills ou de outra sessão com contexto limpo. A passagem por cota continua: commit, branch enviada e comentário na issue, com a continuação na mesma branch.
- O nome da Builder fica `<Papel> Builder #<issue> · <resumo>`.
- O verificador passa a acusar Codex, `AGENTS-projeto`, Ferramenta por papel, `--agente` e revisão cruzada fora do histórico.

## 11.0.0 (2026-11-28)

O método passa a ter só duas fontes de skills: o Agent Skills do Addy Osmani como base e a `security-audit` da Cloudflare. As divergências com o Addy saem. [Decisão 023](decisoes/023-addy-e-cloudflare-como-fontes.md) · [Plano](planos/2026-11-28-alinhar-ao-addy.md)

- **Cloudflare de volta.** A auditoria completa antes da primeira publicação usa a `security-audit`, com o portão da pessoa. O mapa de riscos e a revisão de PR seguem com `security-and-hardening` e `security-auditor`.
- **Figma fora.** As telas continuam no fluxo, desenhadas na ferramenta que o projeto escolher. O registro em `processo/telas/` é a fonte que o Frontend segue.
- **Caminhos do Addy.** A spec vai para `SPEC.md` ou `SPEC-<mudança>.md`, o plano para `tasks/plan.md` e `tasks/todo.md`, com uma issue por tarefa, e as metas para `CONSTRAINTS.md`. Sai `modelos/modelo-spec.md`.
- **Um nível de orquestração.** A Lead abre todas as sessões. Backend, Frontend e Ops viram o harness da Builder de cada issue. O Orca fica no padrão Nested worker depth = 1.
- **A aprovação do plano cobre a integração** das tarefas dele, como no `/agent-skills:build auto`. A Lead para e pede autorização nos pontos de risco que o Addy lista.
- **Núcleo enxuto.** O núcleo 03 aponta para `test-driven-development`, `browser-testing-with-devtools`, `constraint-driven-development` e a Definição de Pronto do Addy em vez de reescrevê-los. O núcleo 05 adota branches curtas e PR de ~100 linhas.
- **Comandos com prefixo** no Claude Code (`/agent-skills:review`, `/agent-skills:ship`) e `@<skill>` no Codex. As 25 skills de ciclo do Addy têm lugar no método.
- **Mantidos de propósito:** as branches integradas continuam no GitHub (decisão 003) e as fichas R-xx em `processo/requisitos.md` (decisão 015).
- **Verificador:** passa a acusar Figma, comandos sem prefixo, caminhos antigos de spec e plano, `--parent`, Nested worker depth = 2 e skills de fora das duas fontes.

## 10.0.1 (2026-11-28)

Correções da auditoria da 10.0.0. Nenhuma regra muda.

- O gabarito da memória do projeto tinha duas linhas de tarefa, uma com o nome antigo `back-e-dados`. Fica uma linha só, com trilha, papel e ferramenta.
- O núcleo 02 dizia que a Lead fica "fixa" no Claude Code, mas `--agente codex` a leva ao Codex. Agora diz "por padrão".
- O comentário do `novo-projeto.sh` sobre o `AGENTS.md` apontava para a decisão 007, substituída. Aponta para a 013.
- O verificador passa a acusar também os nomes antigos em forma de slug (`back-e-dados`, `design-e-front`).
- O `novo-projeto.sh` passa a copiar o `.github/ISSUE_TEMPLATE/config.yml` (modelo novo `modelos/issue-config.yml`), que desliga a issue em branco, como o núcleo 05 já pedia.
- O repositório do método é público: o `CLAUDE.md`, o README e o prompt da sessão do método deixam de dizer "privado".
- As decisões 021 e 022 passam de "proposta" a "aceita", porque entraram na 10.0.0.

## 10.0.0 (2026-11-27)

- O Agent Skills do Addy é a base das práticas em todas as fases. As trilhas de impacto e os portões do AI Development definem a profundidade e a autorização da tarefa.
- O Security usa `security-and-hardening` e o formato de parecer de `security-auditor`. A revisão abrangente mantém aprovação de escopo e bloqueio de publicação por achados graves confirmados.
- Saem as lições e a pasta do Superpowers. A retrospectiva continua na memória do projeto. Os casos e cenários continuam fora da estrutura.
- As issues registram dependências, aceite e resultados de verificação por incremento. [Decisão 021](decisoes/021-agent-skills-como-base.md)
- Os harnesses registram pareceres e evidências no formato das personas do Addy. A Lead integra direto quando a trilha, o CI no commit e as autorizações permitem. [Decisão 022](decisoes/022-integracao-direta-por-impacto.md)

## 9.0.0 (2026-11-26)

O fluxo passa a ter três trilhas por impacto, com a profundidade da validação definida antes de construir. [Decisão 019](decisoes/019-fluxo-por-impacto.md)

- Básico usa aceite curto e evidência focada. Padrão usa testes e revisão independente. Profundo acrescenta análise de risco, especialistas pertinentes e contenção ou recuperação.
- A pessoa continua autorizando publicações. Se o merge publica automaticamente, a autorização vem antes do merge.
- O Agent Skills do Addy apoia as etapas pertinentes. A `security-audit` da Cloudflare segue o portão de auditoria.
- Os oito harnesses adotam o formato de persona do Addy. O README mostra o fluxo de impacto e a passagem entre os papéis em Mermaid. [Decisão 020](decisoes/020-harnesses-agent-skills.md)
- As pastas de casos e cenários saem do método. A retrospectiva fica na memória do projeto. O gerador recebe a pasta de destino e as opções de agente e especialistas.

## 8.0.0 (2026-11-26)

Primeira etapa da reformulação do método. A [decisão 018](decisoes/018-reduzir-skills-e-plugins.md) mantém a `security-audit` da Cloudflare como única skill do fluxo ativo.

- Sai a distribuição do plugin `metodo`, incluindo as 28 skills locais. O núcleo, os harnesses, os cenários e os modelos orientam o trabalho diretamente.
- Projetos novos continuam a ser preparados com `scripts/novo-projeto.sh`. Para atualizar um projeto existente, compare os modelos numa pasta temporária e aplique as mudanças aprovadas numa branch.
- A auditoria usa a skill da Cloudflare diretamente. O portão, o registro do escopo e a triagem continuam no núcleo.

## 7.0.0 (2026-11-20)

Agente Designer: UI e UX saem do Frontend. Ver a [decisão 017](decisoes/017-agente-designer.md).

- **Designer** (`modelos/agentes/designer.md`): sob demanda nas Fases 1 e 2 e em tela nova; cria a identidade, o design system e todas as telas no Figma pelo padrão **do token à tela** (tokens em duas camadas, componentes, padrões, telas, fluxo) e registra cada aprovação em `processo/telas/` (capturas, `tokens.json` e o catálogo `design-system.md`). Não tem Builders e não escreve código.
- **Sempre pede referências antes de criar:** à pessoa, pela Lead, com os formatos desejados; a ordem é **referências → identidade → telas nos formatos desejados**, e **mobile-first** quando há celular (também no Frontend).
- **Frontend** passa a só construir a partir das telas registradas; lê o Figma, não escreve nele.
- **Skills novas:** `metodo:design-system-do-projeto`, `metodo:telas-e-fluxos` e `metodo:registro-das-telas`; base em `modelos/referencias/designer.md`.
- `novo-projeto.sh` põe o Designer na tabela Ferramenta por papel (Claude Code por padrão); `/metodo:atualizar-projeto` copia o `designer.md` para os projetos que usam o modo com especialistas.
- A Lead abre o Designer na worktree `designer`; ele conta dentro das 9 sessões.

## 6.0.0 (2026-11-18)

O processo do projeto numa pasta só. Ver a [decisão 016](decisoes/016-processo-fora-da-raiz.md), o [desenho](planos/2026-11-18-processo-fora-da-raiz-desenho.md) e o [plano](planos/2026-11-18-processo-fora-da-raiz.md).

- **`processo/`** reúne o que o método cria no projeto: `DESENVOLVIMENTO.md`, `memoria-do-projeto.md`, `requisitos.md`, `telas/`, `agentes/`, `referencias/` e o resto de `docs/`, mais `processo/scripts/` com `nova-tarefa.sh` e `remover-tarefa.sh`. A raiz fica com `README.md`, `CLAUDE.md`, `AGENTS.md`, `.github/`, `processo/` e o código; `docs/` fica livre para o produto.
- `novo-projeto.sh` cria a estrutura nova; modelos, núcleo, skills e cenários usam os caminhos `processo/`.
- **`metodo:atualizar-projeto`** ganha a migração (Exceção 3): `git mv` só dos itens do método, com PR e a aprovação da pessoa.
- `verificar.mjs` falha se um caminho antigo voltar fora do histórico.

## 5.0.0 (2026-11-17)

Requisitos descritos e telas no Figma antes do código. Ver a [decisão 015](decisoes/015-requisitos-e-telas-antes-do-codigo.md), o [desenho](planos/2026-11-17-requisitos-e-telas-antes-do-codigo-desenho.md) e o [plano](planos/2026-11-17-requisitos-e-telas-antes-do-codigo.md).

- **Fase 2 em ordem:** requisitos → identidade → telas → spec (sem interface: requisitos → spec), cada um com o seu portão, tudo antes do plano.
- **Requisitos:** o Product, no papel de engenheiro de requisitos ou PO, descreve cada requisito numa ficha de `docs/requisitos.md` (modelo novo `modelos/modelo-requisitos.md`), com o peso (valor, esforço, risco) e a prioridade proposta; a pessoa decide a ordem.
- **Identidade e todas as telas no Figma**, pelo servidor MCP oficial, registradas em `docs/telas/` (capturas e `tokens.json`) a cada aprovação; toda mudança de tela começa no Figma e o código segue o registro.
- **Aprovações:** requisitos, identidade, todas as telas e tela nova são da pessoa; ajuste pequeno numa tela aprovada fica com a Lead.
- Issue de tarefa e de bug com o campo obrigatório "Requisitos (R-xx)"; o PR diz os requisitos atendidos e confere a tela.
- `novo-projeto.sh` cria `docs/requisitos.md`, `docs/telas/` e a linha `Telas:`; o README ensina a ligar o Figma no Claude Code e no Codex.

## 4.1.0 (2026-11-17)

Fluxo de correção de bugs. Ver a [decisão 014](decisoes/014-fluxo-de-correcao-de-bugs.md).

- **Ciclo de um bug** no `nucleo/02`: registro com o formulário de bug, triagem da Lead pelos gatilhos (incidente vai para a pessoa na hora), dono pelo tema, correção com `superpowers:systematic-debugging` e teste que falha por causa do bug antes da correção, revisão cruzada, merge pela Lead quando o comportamento combinado não muda, e lição quando a causa é de processo.
- **Formulário de bug** (`modelos/issue-bug.yml`), copiado para `.github/ISSUE_TEMPLATE/bug.yml` pelo `novo-projeto.sh` e pelo `/metodo:atualizar-projeto`.
- **Bug fora do escopo** de uma tarefa vira issue nova (prompt da Builder e `CLAUDE.md` do projeto).
- **Correção urgente:** a pessoa escolhe entre reverter e corrigir à frente; o teste que reproduz continua vindo antes.

## 4.0.0 (2026-11-17)

Lead e Builders, Claude Code e Codex no mesmo projeto e aprovações por gatilho. Ver a [decisão 013](decisoes/013-lead-e-builders-com-codex-e-claude.md), o [desenho](planos/2026-11-17-lead-e-builders-com-codex-e-claude-desenho.md) e o [plano](planos/2026-11-17-lead-e-builders-com-codex-e-claude.md).

- **Nomes em inglês:** a integradora (e a coordenadora do Orca) passa a ser a **Lead**, as trabalhadoras são as **Builders**, e os especialistas são **Product, Architect, Backend, Frontend, Security e Ops**. Os harnesses, as referências e os prompts foram renomeados (`modelos/agentes/lead.md`, `modelos/prompt-lead.md`, `modelos/prompt-builder.md`, `modelos/prompt-lead-orca.md`...).
- **Nome de cada Builder:** `<Papel> Builder #<issue> · <resumo> · <ferramenta>` no `--display-name` do Orca, no título do PR e na issue; a worktree e a branch ficam curtas (`backend-12-login`).
- **Claude Code e Codex juntos:** a Lead fica no Claude Code; Product, Architect e Frontend também; Backend, Security e Ops no Codex. A Builder vai para a outra ferramenta quando a cota aperta, com **passagem** pela issue (commit, branch enviada, comentário de onde parou), e todo PR recebe **ao menos uma revisão da outra ferramenta**. O `DESENVOLVIMENTO.md` gerado traz a linha `Lead:` e a tabela **Ferramenta por papel** no lugar da linha `Agente principal:`; `--agente <claude|codex>` põe todos os papéis numa ferramenta só.
- **Aprovações por gatilho:** a pessoa decide só o que muda o que será construído, é difícil de desfazer, atinge usuários reais, custa dinheiro ou muita cota, aceita um risco ou muda as regras do jogo. O resto a Lead decide e registra, inclusive os merges sem gatilho, e escreve um **resumo por marco**. Os projetos ganham a seção `## Aprovações` no `DESENVOLVIMENTO.md`. Não vale para o repositório do método.
- **Issue:** campos "Plano e passo" e "Ferramenta". **PR:** campo "Gatilhos de aprovação". **Memória:** ferramenta e passagens por tarefa.
- **`/metodo:atualizar-projeto`:** renomeia os harnesses de `docs/agentes/` com `git mv` (sem perder a personalização) e troca a linha `Agente principal:` pela linha `Lead:` e a tabela.
- **Verificador:** acusa nome antigo de papel fora do histórico, a regra de uma ferramenta só, um harness sem a ferramenta por papel, uma Builder sem o nome completo e um portão sem os gatilhos.

## 3.1.0 (2026-11-02)

Revalidação completa das lacunas do método e o ponytail. Ver a [decisão 012](decisoes/012-revalidacao-de-lacunas-e-ponytail.md).

- **Nada solto:** cada skill do mapa do `03` tem um agente que a usa, ou está na nova seção "Skills fora dos agentes", com o motivo.
  - A integradora ganha `engineering:testing-strategy`, `engineering:tech-debt`, `engineering:documentation`, `superpowers:diagnosing-superpowers` e `metodo:auditoria-de-seguranca`.
  - Design e Front ganha `design:design-handoff`.
  - As trabalhadoras ganham `superpowers:receiving-code-review`.
  - O mapa e o README passam a citar `design:design-system`, `design:user-research` e `design:research-synthesis`.
- **REA com dono:** Design e Front (referência fechada), Arquitetura (sistema sem código-fonte) e Segurança (o artefato publicado do projeto, um passo novo de `metodo:auditoria-de-seguranca`).
- **Segurança ligada ponta a ponta:** a integradora tem a skill da auditoria, e o DevOps recebe os `needs_validation` de infraestrutura.
- **Lições:** todo harness manda ler as lições do método que tocam o tema.
- **Cenários:** "Skills úteis" aponta para as skills dos agentes.
- **Prompts manuais:** valem para o Claude Code e o Codex.
- **Sessão do método:** usa `superpowers:writing-skills` ao criar ou mudar uma skill do plugin.
- **Ponytail pelo custo:** no Claude Code, menos tokens e menos custo por tarefa (medição do próprio repositório: -45% de tokens de saída, -26% de custo), e o quadro local dele vira a fonte do consumo por tarefa. No Codex, fica só sob demanda até medir, porque nos modelos de raciocínio da OpenAI ele encareceu. Desligado durante a auditoria completa de segurança, que abre muitos subagentes.
- **Ponytail sem surpresa no tempo:** versão conferida (5.3.3); nível por pasta, com a auditoria de segurança numa worktree própria; nunca `/ponytail default`; no Codex, o `AGENTS.md` proíbe carregar a skill sozinho; atualização deliberada, relendo os ganchos; sinais para desligar.
- **Ponytail e as outras skills:** pedido vago passa pelo brainstorming (não vira "a menor versão"); o que os critérios de aceite, o contrato, o harness e as skills do método exigem conta como pedido e não se corta; o veredito de segurança é da Segurança.
- **Ponytail (rascunho):** instalação no README (passo 10) e regras de convivência no `03` e no `CLAUDE.md` e no `AGENTS.md` do projeto. O TDD do método vale por cima; nível `full`, sem o `ultra`; atalhos `shortcut:` viram pendência. Os especialistas revisam com `/ponytail-review`, e a integradora usa `/ponytail-audit` e `/ponytail-debt` na Fase 8.
- **Saem do método quatro skills do engineering**, por decisão da pessoa: `engineering:debug` (repete o `superpowers:systematic-debugging`), `engineering:code-review` (repete o `/ponytail-review`; sem o ponytail, a revisão é o `superpowers:requesting-code-review`), `engineering:tech-debt` (o que só ela cobria foi para a Fase 8 da integradora) e `engineering:standup` (sem papel). Continuam instaladas no plugin engineering; o método só deixa de citá-las.
- **README:** a arquitetura e os conceitos passam a mostrar as lições, a segurança desde o começo, o ponytail e o consumo por tarefa; a lista de skills diz o que saiu do método e por quê; a instalação do ponytail traz as regras de uso seguro.
- **Verificador:** passa a acusar uma skill do mapa sem agente, um harness sem as lições, um cenário sem skill de agente e um prompt preso a uma ferramenta.

## 3.0.1 (2026-11-02)

README reescrito no começo, a pedido da pessoa: o repositório se apresenta como uma **arquitetura de agentes para desenvolvimento** (integradora, especialistas, trabalhadoras e a pessoa nos portões, em Claude Code ou Codex), e não mais como "método com Claude Code". Entra a seção "A arquitetura", com o desenho dos agentes e uma tabela de onde está cada peça. Entra também a seção "Conceitos, harnesses, skills e ferramentas": o glossário (agente principal, integradora, especialista, trabalhadora, harness, skill, base de referências, fases e portões, testes micro e macro, worktree, Orca, contrato da API, mapa de riscos, memória, cenário, caso, lição, decisão), os sete harnesses, todas as skills por origem e as ferramentas. As instruções de atualização e de início citam as duas ferramentas. Nenhuma regra muda.

## 3.0.0 (2026-11-02)

Um agente principal por projeto, a auditoria de segurança dentro da Segurança e o fim do selo de rascunho fora dos cenários, aprovados pela pessoa **sem caso real**. Ver as decisões [010](decisoes/010-um-agente-principal-por-projeto.md) e [011](decisoes/011-sem-rascunho-fora-dos-cenarios.md). Versão maior porque muda uma regra do núcleo: a coordenadora deixa de ser sempre Claude, e a ferramenta deixa de ser escolhida pelo tema.

- **Um agente principal por projeto:** Claude Code (padrão) ou Codex, nunca os dois. A integradora, os especialistas e as trabalhadoras usam a mesma ferramenta. A escolha fica na linha `Agente principal:` do `docs/DESENVOLVIMENTO.md`; o `/metodo:novo-projeto` pergunta, e o `novo-projeto.sh` ganha `--agente <claude|codex>`.
- **Sai** o modo "back com o Codex e front com o Claude" (decisão 007, substituída). O contrato da API primeiro continua, agora para quando back e front são construídos em tarefas paralelas.
- **O Codex pode ser a coordenadora:** o `AGENTS.md` do projeto diz como, e o prompt da coordenadora serve às duas ferramentas.
- **Harnesses neutros:** os sete harnesses e o modelo dizem que a ferramenta é a do projeto, com o modelo de cada uma (`claude-opus-5-5` ou `gpt-6.1-sol`), e os comandos usam `--agent <agente> --model <modelo>`. A cópia em `docs/agentes/` continua igual ao modelo.
- **Skill `security-audit`** ([cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill)): instalação no README (passo 9); a Segurança a usa na auditoria completa antes da primeira publicação e depois de mudança grande, só com o portão da pessoa, com os relatórios fora do repositório. Está no mapa de skills do `03`.
- **Sem selo de rascunho fora dos cenários** (decisão 011): o modo Orca, o agente principal, os especialistas e os harnesses, as skills dos agentes, as bases de referências e as skills `novo-projeto` e `atualizar-projeto` passam a valer como regra. As listas "O que observar no primeiro projeto" continuam, como roteiro da Fase 9. Os cenários mantêm o selo de maturidade.
- **Skill nova `metodo:auditoria-de-seguranca`** e a seção "Auditoria completa" na base da Segurança, da leitura do repositório inteiro da `security-audit`: o portão, o perfil e o escopo, a saída fora do repositório, os validadores, a triagem de cada veredito e o cuidado com falha aberta em repositório público. Nas revisões de PR, a Segurança usa o modo de orientação da skill e as âncoras de gravidade dela. A skill entra desde a primeira análise de segurança: o mapa de riscos da Fase 2 segue o roteiro do reconhecimento dela, no modo de orientação, e a auditoria completa vira um passo da Fase 7 em qualquer modo (antes da primeira publicação, sempre se pergunta à pessoa).
- **Ficaram de fora**, por decisão da pessoa: o ponytail (conflita com o TDD do método) e o claude-mem (repete a memória do projeto e aumenta o consumo de tokens). Os motivos estão na decisão 010.
- **Projetos existentes:** o `/metodo:atualizar-projeto` pergunta o agente principal, acrescenta a linha no `DESENVOLVIMENTO.md` e recomenda trocar os harnesses de antes da 3.0.0.

## 2.12.0 (2026-10-30)

Skills do Produto e da Integradora, pelo mesmo processo da [decisão 009](decisoes/009-skills-por-agente.md), aprovadas pela pessoa **sem caso real** (tudo em `rascunho`). Com elas, todos os sete agentes têm skills próprias.

- **Produto:** `necessidades-e-riscos` e `descoberta-continua`, tiradas do GOV.UK Service Manual (necessidades e pesquisa), do SVPG (os quatro riscos) e do Product Talk (árvore de oportunidades, entrevistas por história). O planejamento e a síntese de pesquisa continuam com `design:user-research` e `design:research-synthesis`.
- **Integradora:** `validacao-final` e `metricas-de-entrega`, tiradas de martinfowler.com (pirâmide de testes na prática), do Google Testing Blog (detectores de mudança, mocks, interface pública, testes de ponta a ponta) e da DORA (as cinco métricas).
- **Bases** em `modelos/referencias/product.md` e `modelos/referencias/lead.md`. Os harnesses, a `consultar`, o mapa do `03` e o README apontam para elas.
- Plano em [planos/2026-10-30-skills-produto-e-integradora.md](planos/2026-10-30-skills-produto-e-integradora.md).

## 2.11.0 (2026-10-30)

Skills da Arquitetura, pelo mesmo processo da [decisão 009](decisoes/009-skills-por-agente.md), aprovadas pela pessoa **sem caso real** (tudo em `rascunho`).

- **Skills novas no plugin `metodo`:** `contrato-de-api`, `analise-de-falhas` e `migracao-de-sistema`, tiradas da leitura das referências do harness da Arquitetura (Stripe, Netflix, Slack, Azure Well-Architected), com as regras de API do Zalando e do Google AIP que já estavam na base do back.
- **Base de conhecimento** em `modelos/referencias/architect.md`. O harness, a `consultar`, o mapa de skills do `03` e o README apontam para elas.
- Plano em [planos/2026-10-30-skills-arquitetura.md](planos/2026-10-30-skills-arquitetura.md).

## 2.10.0 (2026-10-30)

Skills da Segurança, pelo mesmo processo da [decisão 009](decisoes/009-skills-por-agente.md), aprovadas pela pessoa **sem caso real** (tudo em `rascunho`).

- **Skills novas no plugin `metodo`:** `autenticacao-e-sessao`, `controle-de-acesso`, `entrada-nao-confiavel` e `incidente-com-dados-pessoais`, tiradas da leitura a fundo das referências do harness da Segurança (NIST SP 800-63B-4, OWASP Cheat Sheets e ASVS 5.0.0, Resolução CD/ANPD nº 15/2024).
- **Quem corrige também usa:** a Segurança não tem trabalhadoras; as trabalhadoras do back e do front usam estas skills quando corrigem o que ela entrega, e os harnesses do back e do front apontam para elas. A decisão sobre comunicar um incidente continua da pessoa.
- **Base de conhecimento** em `modelos/referencias/security.md`. O mapa de skills do `03` e a `consultar` apontam para ela.
- Plano em [planos/2026-10-30-skills-seguranca.md](planos/2026-10-30-skills-seguranca.md).

## 2.9.0 (2026-10-29)

Skills do DevOps, pelo mesmo processo da [decisão 009](decisoes/009-skills-por-agente.md), aprovadas pela pessoa **sem caso real** (tudo em `rascunho`).

- **Skills novas no plugin `metodo`:** `publicacao-gradual`, `metas-e-alertas` e `ci-seguro`, tiradas da leitura a fundo das referências do harness do DevOps (Google SRE, incidentes da Cloudflare) e das que o harness empresta da Segurança (GitHub Security Lab), com a documentação de segurança do GitHub Actions.
- **Base de conhecimento** em `modelos/referencias/ops.md`. O site da FinOps Foundation bloqueou a leitura automática: o resumo de custo ficou marcado para conferir no site; o Kubernetes, só apontado.
- **Harness do DevOps:** a trabalhadora usa as skills do especialista; a especificação do `worker-start` diz quais; a pesquisa passa pela base do método. O mapa de skills do `03` e a `consultar` apontam para elas.
- Plano em [planos/2026-10-29-skills-devops.md](planos/2026-10-29-skills-devops.md).

## 2.8.0 (2026-10-29)

Skills de Design e Front, pelo mesmo processo da [decisão 009](decisoes/009-skills-por-agente.md), aprovadas pela pessoa **sem caso real** (tudo em `rascunho`).

- **Skills novas no plugin `metodo`:** `formularios-e-erros`, `desempenho-na-tela` e `estados-da-tela`, tiradas da leitura a fundo das referências do harness de Design e Front (WCAG 2.2, GOV.UK, NN/g, web.dev, MDN).
- **Decisão da pessoa:** o erro de campo aparece ao avançar ou enviar, como no GOV.UK, e não ao sair do campo (NN/g).
- **Base de conhecimento** em `modelos/referencias/frontend.md`, com os critérios novos da WCAG 2.2 para quem constrói e, só para projetos React, os avisos do React Blog.
- **Harness de Design e Front:** as trabalhadoras usam as skills do especialista; a especificação do `worker-start` diz quais; a pesquisa passa pela base do método. O mapa de skills do `03` e a `consultar` apontam para elas.
- Plano em [planos/2026-10-29-skills-design-e-front.md](planos/2026-10-29-skills-design-e-front.md).

## 2.7.0 (2026-10-29)

Skills por agente, começando por Back e Dados, aprovado pela pessoa **sem caso real** (tudo em `rascunho`). Ver [decisão 009](decisoes/009-skills-por-agente.md).

- **Skills novas no plugin `metodo`:** `api-conforme-contrato`, `migracao-sem-parada`, `transacoes-e-consultas` e `trabalho-em-segundo-plano`, tiradas da leitura a fundo das referências do harness de Back e Dados (Zalando, Google AIP, PostgreSQL, PlanetScale, Shopify). Cada uma traz passo a passo com a fonte de cada passo, o teste que prova cada regra, checklist e "Adaptar ao tamanho do projeto".
- **As trabalhadoras usam as skills do especialista pai** (decidido pela pessoa): a especificação do `worker-start` diz quais skills a tarefa toca, e o especialista revisa pelas mesmas.
- **Base de conhecimento** em `modelos/referencias/backend.md`; o "Como pesquisa" do harness passa por ela depois do `docs/referencias/` do projeto.
- **Núcleo e skills:** o mapa de skills do `03` e a `consultar` apontam para as skills e a base. O verificador confere toda citação `metodo:<nome>` contra as pastas de `skills/`.
- Plano em [planos/2026-10-29-skills-back-e-dados.md](planos/2026-10-29-skills-back-e-dados.md).

## 2.6.1 (2026-10-28)

Correções dos pontos pequenos da revisão final da 2.6.0 (agentes especialistas, rascunho).

- **Visibilidade no Orca (decidido pela pessoa):** cada agente aparece no Orca na sua worktree. A integradora abre cada especialista com `worker-start --worktree new-child --name <tema>`, da pasta principal, e a worktree dele fica filha da principal; cada trabalhadora fica filha da do especialista. Testado no Orca 1.4.241. O harness da integradora traz o comando de cada especialista com os valores concretos, e o cabeçalho de cada harness diz a worktree dele.
- **Limite:** Produto e DevOps contam dentro das 9 sessões, também no `02`.
- **Harnesses:** a Segurança diz que o REA é o MCP `rea`, também no Codex; o DevOps muda o CI pela trabalhadora dele e avisa com `merge_ready`; o modelo diz as duas diferenças do bloco "O harness manda".
- **`AGENTS.md` dos projetos:** sem o plugin, o Codex avisa a coordenadora com `orca orchestration ask`, em vez de pedir à pessoa.
- **`novo-projeto.sh`:** `--especialistas` vale em qualquer posição, também antes da pasta.
- `scripts/verificar.mjs` confere cada ponto (verificações novas, vistas falhar antes).

## 2.6.0 (2026-10-28)

Agentes especialistas ao lado da integradora, no Orca, aprovado pela pessoa **sem caso real** (tudo em `rascunho` até o primeiro projeto feito assim). Ver [decisão 008](decisoes/008-agentes-especialistas.md).

- **Harnesses novos** em `modelos/agentes/`: o modelo comum (10 partes, "O harness manda", "Como pesquisa") e os sete papéis: Integradora, Arquitetura, Back e Dados, Design e Front, Segurança, Produto e DevOps, cada um com as referências escolhidas pela pessoa e validadas.
- **Núcleo:** o `02` ganha a subseção "Com agentes especialistas": quem faz o quê, a ferramenta e o modelo de cada papel, os especialistas abrindo as próprias trabalhadoras (Nested worker depth = 2 no Orca), worktrees por issue com o tema no nome, o limite de 9 sessões. O `01` oferece o modo na Fase 3.
- **Projetos:** `novo-projeto.sh --especialistas` copia os harnesses para `docs/agentes/`; o `CLAUDE.md` e o `AGENTS.md` gerados mandam cada agente ler o seu harness; a memória anota especialista e consumo por tarefa.
- **Skills:** a `novo-projeto` oferece o modo, a `atualizar-projeto` acrescenta os harnesses que faltam, a `consultar` aponta para ele. O prompt da coordenadora avisa que, nesse modo, vale o harness da integradora.
- **README:** o modo em "Iniciar um projeto".
- Desenho em [planos/2026-10-28-agentes-especialistas-desenho.md](planos/2026-10-28-agentes-especialistas-desenho.md) e plano em [planos/2026-10-28-agentes-especialistas.md](planos/2026-10-28-agentes-especialistas.md).

## 2.5.0 (2026-10-22)

Back com agentes Codex e front com agentes Claude, no Orca, aprovado pela pessoa **sem caso real** (tudo em `rascunho` até o primeiro projeto feito assim). Ver [decisão 007](decisoes/007-back-com-codex-e-front-com-claude.md).

- **Núcleo:** o `02` ganha a subseção "Back e front com agentes diferentes": uma só coordenadora, sempre Claude, que inicia o back com `--agent codex` e o front com `--agent claude`; o contrato da API aprovado antes de qualquer tarefa de construção; pastas separadas e arquivos comuns só com a coordenadora; a memória anota o agente e o retrabalho de cada tarefa.
- **Regra do agente (amplia a da 2.4.1):** a coordenadora é sempre Claude; os agentes podem ser Claude ou Codex, e o Codex só entra em projeto que tem `AGENTS.md`.
- **Modelo novo:** `modelos/AGENTS-projeto.md`. O `novo-projeto.sh` gera o `AGENTS.md` do projeto (se já existir, só avisa) e a skill `atualizar-projeto` o acrescenta.
- **Skills:** as três dizem onde achar a cópia do método quando o Codex não troca `${CLAUDE_PLUGIN_ROOT}`; a `novo-projeto` oferece o modo na Fase 3 e a `consultar` aponta para ele.
- **README:** o Codex em "Antes de começar" (plugins, REA, conferência e atualização) e o modo em "Iniciar um projeto".
- Plano em [planos/2026-10-22-back-codex-front-claude.md](planos/2026-10-22-back-codex-front-claude.md).

## 2.4.1 (2026-10-21)

- **Modo Orca:** a coordenadora e os agentes são sempre agentes Claude. O [prompt da coordenadora](modelos/prompt-lead-orca.md) manda abrir cada agente com `worker-start --agent claude`, e o [02](nucleo/02-sessoes-e-papeis.md) e o `CLAUDE.md` dos projetos gerados explicam o motivo: os outros agentes que o Orca abre (Codex, Cursor e outros) não leem o `CLAUDE.md` do projeto nem os plugins `metodo` e Superpowers, e trabalhariam sem o método.
- `scripts/verificar.mjs` confere o `--agent claude` nos três lugares.

## 2.4.0 (2026-10-21)

Modo de execução com o Orca, aprovado pela pessoa **sem caso real** (exceção à regra de ouro; tudo em `rascunho` até o primeiro projeto com o Orca). Ver [decisão 006](decisoes/006-desenvolvimento-orquestrado-com-o-orca.md).

- **Núcleo:** o `02` ganha a seção "Com o Orca": a coordenadora é a integradora e cada agente supervisionado é uma trabalhadora; dúvidas por `orca orchestration ask`; merge e deploy passam por um portão (`gate-create`) que só a pessoa resolve; limite inicial de 1 coordenadora e até 3 agentes. O `01` oferece o Orca no portão da Fase 3 e consulta as conversas com `orca search` na Fase 9; o `05` cria as worktrees pelo Orca.
- **Modelo novo:** `modelos/prompt-lead-orca.md`, com o prompt da coordenadora e a especificação padrão de cada tarefa.
- **Skill nova `/metodo:atualizar-projeto`** (rascunho): traz um projeto que já existe para a versão atual do método, só acrescentando, com uma confirmação e um PR.
- **Projetos gerados:** o `CLAUDE.md` e o `DESENVOLVIMENTO.md` explicam o modo Orca e a atualização; a skill `novo-projeto` oferece registrar o projeto no Orca e o modo Orca na Fase 3; a `consultar` aponta para os dois.
- **README:** o Orca nos pré-requisitos e a seção "Atualizar um projeto que já usa o método".
- Plano em [planos/2026-10-21-orquestracao-orca.md](planos/2026-10-21-orquestracao-orca.md).

## 2.3.2 (2026-10-15)

- README, "Antes de começar": cada ferramenta que o método usa aponta para o seu repositório oficial (Superpowers, engineering e design, REA), para consultar requisitos, uso e atualização. `scripts/verificar.mjs` confere os links.

## 2.3.1 (2026-10-15)

- README, "Adotar em um projeto novo": seção **Antes de começar** com tudo o que um computador precisa para usar o método, em ordem: programas (Claude Code, `git`, Node.js, `gh`), acesso ao repositório privado, plugins Superpowers, engineering e design, o REA (`npx rea-agents setup`), o plugin `metodo` e como conferir a instalação.
- `scripts/verificar.mjs` confere que o README instala todo plugin cujas skills o método cita, o REA e a conferência final.

## 2.3.0 (2026-10-15)

- **Plugin `metodo`:** este repositório passa a ser também um plugin do Claude Code (`.claude-plugin/marketplace.json`). Em qualquer computador com acesso a ele: `/plugin install metodo --marketplace ivygabriell/AI-Development` ([decisão 005](decisoes/005-iniciar-projeto-com-uma-skill.md)).
- **Skill `/metodo:novo-projeto`** (`skills/novo-projeto/`, maturidade `rascunho`): inicia um projeto com um comando, com uma confirmação antes de criar o repositório no GitHub e parando nos portões das fases.
- **Skill `metodo:consultar`** (`skills/consultar/`): diz às sessões do projeto onde está a cópia do método e o que ler em cada situação.
- `scripts/novo-projeto.sh` gera o `CLAUDE.md` do projeto (`modelos/CLAUDE-projeto.md`), que importa o `DESENVOLVIMENTO.md` e a memória; se já existir um, só avisa.
- `modelos/ci-node.yml` passa com o aviso "stack ainda não definida" enquanto não há `package.json`.
- Pasta nova `planos/`, com o [plano desta mudança](planos/2026-10-15-skill-novo-projeto.md).
- README: "Adotar em um projeto novo" passa a ter o caminho pelo plugin e o caminho manual.

## 2.2.0 (2026-10-14)

- **Caso novo:** Repositório do método (2026-10), marco da publicação no GitHub e do primeiro PR.
- **Lição 019:** proteção da `main` indisponível em repositório privado (HTTP 403 numa conta gratuita).
- [05 · Git, GitHub e CI](nucleo/05-git-github-e-ci.md) e o README avisam que a proteção da `main` depende do plano e dizem o que fazer sem ela.
- `CLAUDE.md`: a `main` deste repositório fica sem proteção no GitHub, por decisão da pessoa; a regra vale pela disciplina da sessão.

## 2.1.0 (2026-10-14)

- `scripts/novo-projeto.sh` avisa no stderr quando um cenário escolhido tem maturidade `rascunho` (sem interromper o script) e o `docs/DESENVOLVIMENTO.md` gerado marca a maturidade de cada cenário. Assim um rascunho não é tratado como regra comprovada ([decisão 004](decisoes/004-repositorio-do-metodo-em-camadas.md), caso do portfólio pessoal).
- `scripts/verificar.mjs` cobre o aviso e a marcação de maturidade.

## 2.0.0 (2026-10-14)

Reorganização em camadas, para o método crescer com novos cenários e casos de uso.

- **Estrutura nova:** `nucleo/` (método base), `cenarios/`, `casos/`, `licoes/`, `decisoes/`, `modelos/` e `scripts/`.
- **Cenários:** o antigo documento "Adaptando para outros projetos" virou um arquivo por tipo de projeto (8 cenários), com selo de maturidade, skills úteis e checklist. Sem cenário de ERP por enquanto.
- **Lições:** o antigo documento de erros virou um arquivo por lição (18), com índice gerado por `scripts/gerar-indice-licoes.mjs`.
- **Casos e decisões:** primeiro caso (portfólio pessoal) e quatro decisões registradas.
- **Fase 9 de fechamento:** cada projeto termina alimentando o método. Regra: nada entra sem um caso real.
- **Novos scripts:** `scripts/novo-projeto.sh` (prepara um projeto novo com os modelos e carimba a versão do método) e o verificador movido para `scripts/verificar.mjs`, agora também no CI.
- **Sessão do método:** `CLAUDE.md` e `modelos/prompt-sessao-do-metodo.md` para uma sessão dedicada a manter este repositório.
- **Quebra:** os arquivos `01` a `05` foram movidos para `nucleo/`; `06` e `07` deixaram de existir (substituídos por `licoes/` e `cenarios/`).

## 1.1.0 (2026-10-14)

- Regra nova: as branches integradas ficam no GitHub (nunca apagar a remota). Lições 17 (apagar a branch remota por hábito) e 18 (pasta que sobra depois de remover uma worktree).

## 1.0.0 (2026-10-14)

- Primeira versão: princípios, fluxo (fases 0 a 8), sessões e papéis, skills e testes, referências e engenharia reversa, Git, GitHub e CI, 16 lições, 8 tipos de projeto, modelos e verificador.
