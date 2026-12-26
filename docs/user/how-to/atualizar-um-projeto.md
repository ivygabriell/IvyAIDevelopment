# Como atualizar um projeto para a versão nova do método

Quando sai uma versão nova do método, o plugin é atualizado na sua máquina, mas o projeto continua com os arquivos da versão em que foi criado. Este comando leva as mudanças até ele.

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

3. **Leia o que mudou.** O comando mostra a diferença entre a versão do projeto e a do método, arquivo por arquivo.
4. **Diga o que aplicar.** O comando aplica numa branch nova só o que você aprovar, e a mudança entra por PR, como qualquer outra.

## Bom saber

- A versão do projeto fica carimbada no `CLAUDE.md`.
- O que você escreveu na seção Este projeto do `CLAUDE.md` não é sobrescrito.
