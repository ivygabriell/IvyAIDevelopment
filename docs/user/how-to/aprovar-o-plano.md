# Como aprovar o plano

Aprovar o plano autoriza todas as tarefas dele de uma vez. Depois disso, a Lead integra sozinha cada PR que segue uma tarefa aprovada, até no login ou nos pagamentos.

1. **Leia o plano que a Lead mostrar.** Cada tarefa traz o resultado esperado e os arquivos que ela pode tocar. Confira se a documentação, a auditoria de segurança e a publicação estão lá.
2. **Peça mudanças, se precisar.** Diga à Lead o que tirar, juntar ou mudar. Ela refaz o plano e mostra de novo.
3. **Escreva, na sessão da Lead:**

   ```text
   aprovo o plano
   ```

4. **Pronto.** A Lead abre as sessões das tarefas e passa a integrar o que segue o plano. O próximo contato é o resumo do primeiro marco.

## Uma tarefa nova, depois

Se surgir uma tarefa que o plano não tinha, a Lead cria a issue e pede a sua aprovação só para ela:

```text
aprovo a issue #15
```

## Bom saber

- Só a frase que você escreve vale. Nenhuma sessão consegue escrever "aprovo o plano" por você.
- Se o texto de uma issue mudar depois da aprovação e o PR dela tocar uma parte sensível, ele volta a esperar você.
- Um PR que toca uma parte sensível com arquivos fora da tarefa sai do plano e espera o seu `aprovo #N`. Veja [Aprovar um PR que saiu do plano](aprovar-um-pr.md).
