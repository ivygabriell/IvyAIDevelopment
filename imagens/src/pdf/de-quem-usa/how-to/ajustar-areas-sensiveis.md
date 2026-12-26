# Ajustar as áreas sensíveis

O arquivo `processo/aprovacoes.json` diz ao método quais partes do seu código são sensíveis e quais esperam a sua aprovação. Ele reconhece cada parte pelo caminho do arquivo, como `src/auth/login.js`. Por isso, os caminhos precisam bater com o jeito como o seu código se organiza. O modelo está em [`modelos/aprovacoes.json`](../../../../../modelos/aprovacoes.json).

## Os campos do arquivo

| Campo | O que quer dizer |
|---|---|
| `versao` | A versão do formato do arquivo. Hoje é `3`. Não mude à mão |
| `merge_publica` | `true` se cada merge na `main` põe o produto no ar; `false` se a produção sai por release. Com `true`, todo PR que não segue uma issue aprovada com a publicação declarada espera você |
| `pedem_aprovacao` | As áreas que esperam a sua aprovação quando um PR sai do plano |
| `areas_sensiveis` | Cada área e os caminhos de arquivo que a representam. Tocar qualquer uma leva a tarefa à trilha Profundo, a de maior cuidado |

## As áreas e os caminhos que já vêm

| Área | Caminhos de fábrica | Espera você |
|---|---|---|
| `autenticacao` | `**/auth/**`, `**/autenticacao/**`, `**/permissions/**`, `**/permissoes/**` | Sim |
| `pagamentos` | `**/payments/**`, `**/pagamentos/**`, `**/billing/**`, `**/cobranca/**` | Sim |
| `dados` | `**/migrations/**`, `**/migracoes/**`, `**/*.sql`, `prisma/schema.prisma` | Sim |
| `segredos` | `**/.env`, `**/.env.*`, `**/secrets/**`, `**/*.pem`, `**/*.key` | Sim |
| `infraestrutura` | `.github/workflows/**`, `infra/**`, `terraform/**`, `**/Dockerfile`, `**/docker-compose*.yml`, `vercel.json`, `netlify.toml`, `fly.toml` | Não: vai para o Profundo, e a Lead integra depois da revisão completa |
| `contrato` | `processo/contrato-api.md`, `**/openapi.yaml`, `**/openapi.json` | Sim |
| `regras` | `processo/aprovacoes.json`, `.github/scripts/**`, `.github/workflows/politica.yml`, `CONSTRAINTS.md`, `CLAUDE.md` | Sim |

## Ler um caminho

- `**` quer dizer qualquer sequência de pastas. `**/auth/**` pega `src/auth/login.js` e `app/api/auth/sessao.ts`.
- `*` quer dizer qualquer nome dentro de uma pasta. `**/*.sql` pega todo arquivo terminado em `.sql`.
- Os caminhos **diferenciam maiúsculas de minúsculas**. `**/auth/**` não pega `src/Auth/login.js`.

## Passos

1. **Abra `processo/aprovacoes.json`** logo depois do `/metodo:novo-projeto`, antes de o código existir.

2. **Para cada área, pense onde o código vai ficar.** Se o login do site da barbearia vai ficar em `src/Auth/`, os caminhos de fábrica não o pegam. Acrescente à lista da área:

   ```json
   "autenticacao": ["**/auth/**", "**/autenticacao/**", "**/permissions/**", "**/permissoes/**", "src/Auth/**"],
   ```

3. **Confira o `merge_publica`.** Ele precisa ser a mesma resposta que você deu à Lead sobre como o projeto publica, e a mesma da linha Publicação do `CLAUDE.md`.

4. **Decida o que espera você.** A lista `pedem_aprovacao` já traz seis áreas. Tirar uma delas faz a Lead integrar sozinha os PRs daquela área, depois da revisão completa. Se o campo não existir, todas as áreas de `areas_sensiveis` passam a esperar você.

5. **Envie a mudança por um PR.** Como `processo/aprovacoes.json` está na área `regras`, o PR que o altera espera o seu `aprovo #N`. Leia o que a Lead mostrar e escreva a frase na sessão dela.

6. **Torne obrigatório o check "Política de integração"** na proteção da `main`, como pede o terceiro passo que o `/metodo:novo-projeto` mostra no fim. Veja [Primeiros passos](../getting-started.md#ative-a-proteção-da-main).

## Bom saber

- **Uma parte sensível nova no meio do projeto** pede um caminho novo. Quando uma pasta vira área sensível (um módulo de exportação de dados de clientes, por exemplo), peça à Lead para acrescentar o caminho.
- **O que o caminho não mostra** depende da Lead e da revisão. Dados pessoais num arquivo comum, a correção de uma vulnerabilidade ou uma ação que não se desfaz não aparecem no nome do arquivo. Nesses casos, a Lead declara no PR que ele precisa da sua aprovação.
- **A entrada de dados de fora** (um formulário que chega a uma consulta ao banco, por exemplo) também é área sensível para o método, mas não tem caminho no arquivo. Ela depende da trilha declarada e da revisão.
- **A atualização do método preserva os seus caminhos.** O `/metodo:atualizar-projeto` mantém os ajustes locais deste arquivo.
- **O CI lê a versão da `main`.** O check "Política de integração" roda a política a partir da base do PR. Um PR que tenta afrouxar a política não consegue mudar a checagem dele mesmo.

Para entender o efeito de cada área no trabalho, veja [Entender a trilha de uma tarefa](entender-a-trilha.md) e [Aprovar um PR que saiu do plano](aprovar-um-pr.md).
