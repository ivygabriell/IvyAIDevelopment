# 050 · A project-showcase faz três documentos, na identidade do projeto, e a documentação entra no plano

**Data:** 2026-12-26
**Status:** aceita pela pessoa, na revisão da skill. Amplia a [decisão 035](035-project-showcase-no-metodo.md).

## Contexto

A pessoa revisou a skill no artefato "Fluxo de documentação" e disse o que precisa:

- um README bem estruturado, que explique o projeto da melhor maneira possível;
- uma documentação técnica com as regras de negócio e, além delas, o lado técnico: arquitetura e decisões importantes;
- uma documentação de quem usa, que ensine a usar o sistema quando fizer sentido;
- as três peças seguindo a identidade do projeto.

A skill fazia o README e uma pasta `docs/` com cinco arquivos técnicos. Faltavam as regras de negócio como seção própria e a documentação de quem usa. A primeira versão nascia fora do plano, depois da primeira entrega.

## Decisão

1. **Três referências na skill**, uma por documento, cada uma com as suas fontes:
   - `readme.md`: as perguntas do [About READMEs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes), do GitHub, e a ordem do [Standard Readme](https://github.com/RichardLitt/standard-readme) e do [Make a README](https://www.makeareadme.com/);
   - `technical.md`: o [arc42](https://arc42.org/overview) enxugado, os níveis do [C4 model](https://c4model.com/), os ADRs de [Michael Nygard](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) e as regras de negócio com a [Ubiquitous Language](https://martinfowler.com/bliki/UbiquitousLanguage.html) e a [Specification by Example](https://martinfowler.com/bliki/SpecificationByExample.html);
   - `user.md`: os [tutoriais](https://diataxis.fr/tutorials/) e os [guias de tarefa](https://diataxis.fr/how-to-guides/) do Diátaxis, a ajuda proativa e a reativa da [Nielsen Norman Group](https://www.nngroup.com/articles/help-and-documentation/) e a linguagem simples de [plainlanguage.gov](https://www.plainlanguage.gov/guidelines/).
2. **A documentação técnica fica em `docs/technical/`.** Começa pelas regras de negócio, cada uma com um exemplo com valores, o R-xx e o teste que a prova. Depois vêm a arquitetura, a operação, a referência e as decisões importantes, que apontam para os ADRs sem repeti-los. Ela organiza o que o método já produz: requisitos, spec, ADRs e contrato.
3. **A documentação de quem usa fica em `docs/user/` e só existe quando faz sentido:** quando o produto tem alguém usando uma interface. Traz primeiros passos, uma página por tarefa e problemas comuns, com as capturas das telas registradas.
4. **Os três documentos seguem a identidade do projeto,** pelo `identity.md` que a skill já tinha. O `writing.md` fica com o que é comum: termos técnicos, fluxos, texto e mídia.
5. **A documentação entra no plano.** É uma issue na trilha Básico, depois da primeira entrega que ela explica e antes da primeira publicação. A Lead diz quais documentos o projeto terá, e aprovar o plano autoriza a issue. A atualização continua pelos hooks e pelo modo `sync`.

## Alternativas consideradas

- **Manter os cinco arquivos técnicos soltos em `docs/`:** não davam lugar às regras de negócio nem à documentação de quem usa.
- **Documentação de quem usa em todo projeto:** a pessoa pediu "quando fizer sentido". Uma biblioteca ou uma API sem interface não precisa dela.
- **Primeira versão fora do plano:** ficava fora do loop da decisão 041 e pedia uma ação à parte.

## Consequências

- Versão maior (33.0.0): muda quando a documentação nasce, uma regra do núcleo 01.
- A skill ganha a frente `user`, e `all` faz os três documentos.
- Projetos com documentação no formato antigo continuam válidos. A próxima rodada da skill propõe a reorganização, mostrando o plano antes de reescrever.
