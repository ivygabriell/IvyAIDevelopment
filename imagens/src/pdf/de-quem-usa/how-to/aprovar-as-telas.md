# Aprovar as telas

Com interface, as telas são desenhadas e aprovadas antes de qualquer código. Quem desenha é o Designer, uma sessão que a Lead abre e que trabalha no FigCraft, o app de desenho instalado na sua máquina. O Designer nunca escreve código do produto, e você fala com ele pela Lead. O harness dele está em [`modelos/agentes/designer.md`](../../../../../modelos/agentes/designer.md).

## Antes de começar

- Instale o FigCraft e conecte ao Claude Code o servidor MCP que vem com ele (`figcraft-cli mcp`). Um servidor MCP é o canal pelo qual uma sessão usa outro programa. Para conferir a conexão, rode `claude mcp list` no terminal.
- Anote o caminho do arquivo `.figcraft` na linha Telas da seção Este projeto do `CLAUDE.md`. Veja [Preencher a seção Este projeto](preencher-este-projeto.md).

## Passos

1. **Mande as suas referências.** O Designer sempre pede, pela Lead, sites, apps e marcas de que você gosta e os formatos desejados: celular, tablet, desktop. Sem referências, ele não começa: propõe duas ou três direções para você escolher. Ele estuda as referências como evidência e nunca copia marca, texto, imagem ou layout de outro produto.

2. **Aprove a identidade.** Antes das telas, o Designer mostra a identidade visual: as cores, a tipografia, uma escala de espaçamento e os temas claro e escuro. A identidade tem o seu portão próprio, e nenhuma tela começa sem ela.

3. **Receba as telas.** Para cada requisito, o Designer entrega todas as telas, em cada formato pedido, com um contrato curto por tela: o trabalho da tela, a ação principal, os estados, as regras de tela pequena e grande e o que evitar. Com celular no escopo, ele desenha primeiro para o celular e confere em 320, 768, 1024 e 1440 px de largura.

4. **Abra o protótipo no celular.** O Designer exporta um protótipo navegável, `prototipo.html`, com as telas ligadas umas às outras. Abra no celular antes de aprovar e percorra o fluxo como um cliente da barbearia faria.

5. **Confira cada tela.** Procure:
   - os quatro estados de dado: vazio, carregando, erro e sucesso. Os estados vazio e de erro dizem o que aconteceu e o que fazer;
   - o contraste do texto, legível sobre o fundo, e nada informado só pela cor (um erro em vermelho também tem texto ou ícone);
   - botões e áreas de toque com pelo menos 24 por 24 px, ou com espaço equivalente em volta;
   - o foco visível, que não fica escondido atrás de um cabeçalho, rodapé ou aviso fixo;
   - uma alternativa sem arrastar para toda ação de arrastar;
   - a ajuda no mesmo lugar em todas as telas;
   - um fluxo que não pede de novo o que você já informou;
   - um login que não exige memorizar, copiar à mão nem resolver quebra-cabeça, e que aceita colar e gerenciador de senha;
   - rótulos, mensagens de erro e textos claros, com o conteúdo real do produto e a paleta do projeto;
   - nada da estética genérica de IA: roxo em tudo, degradês, cantos e sombras exagerados, uma abertura genérica, texto falso ou uma grade de cartões sem prioridade.

6. **Comente no próprio arquivo, se preferir.** O Designer lê os comentários do arquivo do FigCraft, corrige, responde o que mudou e resolve o comentário.

7. **Aprove cada tela na sessão da Lead**, com uma mensagem inequívoca, por exemplo "Aprovo a tela de agendamento nos três formatos". Antes de levar à aprovação, o Designer roda a auditoria de desenho do FigCraft (espaçamento, cantos, tipografia, cor, contraste, texto e nomes) e corrige os achados.

8. **Veja o registro entrar.** A cada aprovação, o Designer registra em `processo/telas/`, por um PR:
   - uma captura em PNG de cada tela e estado;
   - a data e onde a tela está no arquivo `.figcraft`;
   - os tokens, que são as cores, as fontes e os espaçamentos em forma de dado, em `tokens.json` e `tokens.css`;
   - o protótipo `prototipo.html`;
   - o catálogo `design-system.md`, com cada componente e as suas variantes.

   Esse registro é a fonte: a Builder constrói só a versão registrada.

## Bom saber

- **As telas são a exceção do plano.** Mesmo depois de `aprovo o plano`, você aprova cada tela nova uma a uma, e o trabalho para até a aprovação.
- **Ajuste pequeno fica com a Lead.** Espaço, alinhamento ou quebra de texto numa tela aprovada, sem mudar o fluxo, o conteúdo nem a identidade, a Lead aprova. Mesmo assim, o ajuste é feito primeiro no desenho e registrado.
- **Mudança de tela começa no desenho.** Uma tela nova ou uma mudança de fluxo volta ao Designer, passa por você e é registrada antes do código.
- **Ferramenta paga ou outra ferramenta** de desenho é decisão sua, porque custa dinheiro ou muda as regras.
- **O FigCraft desconectado** faz o Designer parar e pedir, pela Lead, que você o conecte. Ele não desenha fora do FigCraft.
- **O que só se confere com o produto rodando** (teclado, leitor de tela) o Designer anota para a Builder conferir no navegador.

Depois das telas, a Lead escreve a spec e monta o plano. Veja [As etapas do método](../etapas.md) e [Aprovar o plano](aprovar-o-plano.md).
