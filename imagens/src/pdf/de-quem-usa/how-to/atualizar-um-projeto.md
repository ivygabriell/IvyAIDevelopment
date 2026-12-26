# Atualizar um projeto para a versão nova do método

Quando sai uma versão nova do método, o plugin é atualizado na sua máquina, mas o projeto continua com os arquivos da versão em que foi criado. O comando `/metodo:atualizar-projeto` leva as mudanças até ele, só com o que você aprovar.

1. **Atualize o plugin.** No Claude Code, um comando de cada vez:

   ```text
   /plugin marketplace update metodo-de-desenvolvimento
   /plugin update metodo@metodo-de-desenvolvimento
   /plugin install agent-skills@metodo-de-desenvolvimento
   /plugin install security-audit@metodo-de-desenvolvimento
   /reload-plugins
   ```

   Os dois `install` trazem as dependências que o `update` não instala. Se já estiver tudo lá, eles só avisam.

2. **Abra o Claude Code na pasta do produto e digite:**

   ```text
   /metodo:atualizar-projeto
   ```

3. **Veja a comparação de versões.** O comando lê a linha `Versão do método:` do `CLAUDE.md` e compara com a versão instalada. Se forem iguais, ele diz que está em dia e para.

4. **Leia o resumo do que mudou.** O comando resume, a partir do registro de mudanças do método, o que muda para o projeto entre as duas versões.

5. **Leia a diferença, arquivo por arquivo.** O comando gera os arquivos da versão nova numa pasta temporária e compara cada um com o do projeto. Os ajustes locais se preservam: o CI, os caminhos de `processo/aprovacoes.json` e a seção Este projeto do `CLAUDE.md`.

6. **Diga o que aplicar.** O comando aplica numa branch nova só o que você aprovar, atualiza a linha `Versão do método:` e abre um PR.

7. **Aprove o PR.** Como o PR mexe no `CLAUDE.md`, que está entre as regras do projeto, ele espera o seu `aprovo #N`. Veja [Aprovar um PR que saiu do plano](aprovar-um-pr.md).

## Projetos criados em versões antigas

Se o projeto é bem antigo, o comando faz, no mesmo PR, as mudanças de estrutura que vieram depois. Antes de apagar ou mover qualquer arquivo, ele mostra o que vai sair.

- **Arquivos que hoje vêm do plugin saem do projeto.** As cópias antigas dos harnesses, das referências dos papéis, dos hooks e dos scripts de apoio deixam o repositório, porque o plugin passa a fornecê-las. Um ajuste local que você tinha feito nelas vira uma linha na seção Este projeto, com a sua aprovação.
- **As configurações que chamavam os hooks antigos saem.** Os hooks passam a vir do plugin.
- **O antigo documento de desenvolvimento do projeto sai.** O que era só do projeto (a linha Telas, os comandos e os ajustes de aprovação) vai para a seção Este projeto do `CLAUDE.md`.
- **A política vai para `.github/scripts/`**, e o workflow do check "Política de integração" passa a rodá-la de lá.
- **O `processo/aprovacoes.json` vai para a versão 3**, que traz a aprovação pelo plano: o PR que segue sem desvio uma issue aprovada passa a ser integrado pela Lead. O formulário de tarefa ganha o campo "O merge publica ou faz algo sem volta?".

## Bom saber

- **A versão do projeto fica carimbada** no `CLAUDE.md`, na linha `Versão do método:`.
- **O que você escreveu na seção Este projeto não é sobrescrito.**
- **Nada é aplicado sem você.** O comando nunca sobrescreve sem aprovação nem trabalha direto na `main`.
- **Se o plugin não carregar** depois do `update`, rode os dois `install` e o `/reload-plugins` de novo. Veja [Problemas comuns](../troubleshooting.md#o-plugin-não-carrega-depois-de-atualizar).
