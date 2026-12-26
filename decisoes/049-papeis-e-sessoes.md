# 049 · Papéis e sessões: quando abrir uma Builder, o caminho sem o Orca e a guarda contra comando destrutivo

**Data:** 2026-12-26
**Status:** aceita pela pessoa, no ponto 4 da revisão do método.

## Contexto

O ponto 4 da revisão conferiu papéis e sessões no estado atual do método e achou três problemas:

- **A regra de divisão contradiz a decisão 039.** O começo do núcleo 02 ainda manda dividir só quando cada tarefa leva mais de 20 a 30 minutos e quando "você aguenta o consumo". A decisão 039 já diz: uma Builder por issue pronta que não colide, e o limite é a cota.
- **Os harnesses só sabem falar pelo Orca.** A Builder, o Designer, o Product e o Architect sobem dúvidas e avisam do PR pronto só com `orca orchestration`. Sem o Orca, nada diz como a sessão fala com a Lead, embora o método traga o prompt da Builder e o `nova-tarefa.sh` para esse caso.
- **Nada impede o comando que apaga trabalho.** As personas do Addy rodam na worktree da Lead com todas as ferramentas, e a guarda do projeto não recusa `git reset --hard`, `git clean -f`, `git checkout --` nem `git restore`. Um desses apaga trabalho que ainda não foi commitado.

## Decisão

1. **"Quando abrir uma Builder"** substitui "Quando dividir" e "Quando NÃO dividir". A regra é a da decisão 039: uma Builder por issue pronta que não colide, até o primeiro aviso de cota. Não se abre uma Builder em quatro casos:
   - tarefa Básico;
   - mesmos arquivos de outra tarefa aberta;
   - projeto sem testes nem CI;
   - alvo ainda não aprovado.
2. **O Orca é opcional.** Sem ele:
   - as sessões comentam na issue da tarefa a dúvida, o pedido de decisão, o aviso de PR pronto e o status;
   - depois de uma dúvida, a sessão para e espera a resposta;
   - a Lead acompanha com `gh issue view <N> --comments` e `gh pr list`.
3. **A guarda recusa o comando destrutivo em qualquer sessão,** inclusive nas personas: `git reset --hard`, `git clean -f` (ou `--force`), `git checkout --` (ou `.`) e `git restore` sem `--staged`. Quando for mesmo preciso, a pessoa roda o comando com `!`. Continuam passando:
   - `git reset` sem `--hard`;
   - `git clean -n`;
   - `git checkout` de branch;
   - `git restore --staged`.
4. **A tabela de modos de falha** troca a linha de "Fase A/B" pela construção sem o alvo aprovado.

## Alternativas consideradas

- **Orca obrigatório:** tiraria o prompt da Builder e o script de worktree. A pessoa preferiu manter os dois caminhos.
- **Deixar os comandos destrutivos como risco aceito:** dependeria da disciplina de cada sessão, e as personas não leem o harness. A pessoa preferiu a guarda.

## Consequências

- Versão maior (32.0.0): muda uma regra do núcleo 02 e o comportamento da guarda instalada nos projetos.
- Uma sessão que precisar desfazer mudanças locais pede à Lead, e a Lead leva à pessoa.
- Os testes do verificador cobrem 13 comandos que a guarda bloqueia e 8 que ela deixa passar.
