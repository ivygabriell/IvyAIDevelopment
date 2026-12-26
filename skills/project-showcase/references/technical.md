# Documentação técnica

A documentação técnica serve a quem vai manter, revisar ou integrar o projeto. Ela começa pelas regras de negócio e vai ao lado técnico: a arquitetura, a operação e as decisões importantes. Os diagramas e as capturas seguem a identidade de [identity.md](identity.md), e os termos e fluxos seguem [writing.md](writing.md).

A estrutura parte do [arc42](https://arc42.org/overview), um modelo aberto de documentação de arquitetura em 12 seções, enxugado para o que um projeto do método produz. Os diagramas seguem os níveis do [C4 model](https://c4model.com/): contexto do sistema, contêineres e, quando ajuda, componentes.

## De onde vem o conteúdo

No método, quase tudo já existe em outro arquivo. A documentação técnica organiza e explica, sem copiar:

| Seção | Fonte no projeto |
|---|---|
| Regras de negócio | `processo/requisitos.md` (os R-xx), a spec e os testes que provam cada regra |
| Visão e qualidade | Os requisitos não funcionais em `processo/requisitos.md` e o `CONSTRAINTS.md` |
| Arquitetura | `SPEC.md`, o ADR da forma de distribuir e da stack e o código |
| Decisões importantes | `processo/decisoes/` |
| Referência | O contrato em `processo/contrato-api.md`, a configuração e os comandos |
| Operação | O CI, a linha Publicação do `CLAUDE.md` e a issue de publicação do plano |

O que não está em nenhum desses arquivos nem foi visto rodando vira pergunta para a pessoa.

## Os arquivos

A entrega é o PDF único `docs/technical/documentacao-tecnica.pdf`, e a pasta `docs/technical/` guarda só ele. O PDF tem capa, sumário, a apresentação do produto e um capítulo por arquivo, como em [documents.md](documents.md#pdf-da-documentação). Os arquivos abaixo são a fonte do PDF e ficam em `docs/assets/src/documentacao/tecnica/`, junto da apresentação.

**A documentação técnica cobre todos os pontos do sistema, sem omitir nenhum.** Cada peça, papel, fluxo, regra, configuração, comando e decisão que existe no projeto tem a sua seção, com todos os passos, entradas, saídas, exceções e mensagens que a fonte traz. Se a fonte tem nove passos, o capítulo tem os nove. Quando o sistema tem mais assuntos que a tabela abaixo, como os papéis de um time de agentes ou as fases de um processo, cada assunto ganha o seu arquivo. Toda afirmação cita o arquivo de origem.

| Arquivo | O que responde | Mídia |
|---|---|---|
| `overview.md` | Para que o sistema existe, quem o usa, os requisitos de qualidade em números e as restrições | Diagrama de contexto (C4 nível 1) |
| `business-rules.md` | As regras de negócio, uma a uma | Tabela de exemplos por regra |
| `architecture.md` | As peças, por que estão separadas assim e o que acontece em cada fluxo | Diagrama de contêineres (C4 nível 2) e um diagrama por fluxo |
| `decisions.md` | A lista das decisões importantes, cada uma com o link para o ADR | Nenhuma |
| `reference.md` | Rotas, comandos, opções, configuração e erros | Tabelas |
| `operations.md` | Como publicar, observar e recuperar | Diagrama do caminho até produção |
| `glossary.md` | Os termos do domínio e os técnicos, cada um numa frase | Nenhuma |

## Regras de negócio

Cada regra usa os termos do domínio, os mesmos do código, das telas e da conversa com a pessoa: é a linguagem comum que Eric Evans chama de [Ubiquitous Language](https://martinfowler.com/bliki/UbiquitousLanguage.html). Um termo que muda de nome entre o código e o texto confunde quem mantém.

Cada regra leva um exemplo concreto, com valores, como na [Specification by Example](https://martinfowler.com/bliki/SpecificationByExample.html). O exemplo tira a ambiguidade que a frase deixa:

> **R-04 · Cancelamento com antecedência.** O cliente cancela sem custo até 2 horas antes do horário. Depois disso, o cancelamento cobra 50% do serviço.
>
> | Horário | Cancelou às | Cobrança |
> |---|---|---|
> | 15:00 | 12:30 | nenhuma |
> | 15:00 | 13:10 | 50% |
>
> Provada em `tests/cancelamento.test.ts`.

A regra cita o R-xx de `processo/requisitos.md` e o teste que a prova. Regra sem teste fica marcada como não verificada, e a pessoa fica sabendo na entrega.

## Arquitetura

- **Visão geral:** a Clean Architecture do projeto (entidades, casos de uso, adaptadores e frameworks) e onde cada pasta entra nela.
- **Peças:** o diagrama de contêineres (aplicação web, API, banco, fila, serviços externos) e uma frase por peça, com o motivo.
- **Fluxos:** os principais, no formato de [writing.md](writing.md#fluxos); os secundários também ficam aqui, não no README.
- **Conceitos transversais:** autenticação, tratamento de erro, registro de eventos e testes, como o arc42 os chama, quando o projeto tem uma solução própria para eles.

## Decisões importantes

As decisões técnicas ficam em ADR, no formato que Michael Nygard propôs em [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) (veja também [adr.github.io](https://adr.github.io/)): contexto, decisão, status e consequências. O método já as guarda em `processo/decisoes/`.

`decisions.md` não repete os ADRs. Ele lista as decisões que mais explicam o projeto, uma linha cada, com o que se escolheu, a alternativa descartada e o link para o ADR. Decisão substituída aparece como substituída, com o link para a que vale.

## Conferir

- [ ] Toda regra de negócio tem exemplo com valores, o R-xx e o teste que a prova.
- [ ] Os termos são os mesmos do código e das telas, e estão no glossário.
- [ ] Os diagramas de contexto e de contêineres batem com o código e seguem a identidade do projeto.
- [ ] `decisions.md` aponta para um ADR em cada linha e não repete o texto dele.
- [ ] Os comandos e as rotas de `reference.md` foram executados.
