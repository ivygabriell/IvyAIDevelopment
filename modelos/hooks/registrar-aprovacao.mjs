#!/usr/bin/env node
// Hook UserPromptSubmit do Claude Code (decisões 027 e 041 do método).
// "aprovo #N": registra a aprovação do PR N no commit atual dele.
// "aprovo o plano": registra cada issue de tasks/plan.md com a assinatura do texto dela (modo pelo plano).
// "aprovo a issue #N": o mesmo, para uma issue só.
// Só a mensagem da pessoa passa por aqui; o outro hook impede que uma sessão escreva essas frases.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { avaliarPr, lerEntrada, lerIssue, lerRegistro, gravarRegistro, projetoComPolitica } from './registro.mjs';

const entrada = lerEntrada();
const texto = String(entrada.prompt || '');
const unicos = (lista) => [...new Set(lista)];
const prs = unicos([...texto.matchAll(/\baprovo\s+#(\d+)\b/gi)].map((m) => Number(m[1])));
const doPlano = /\baprovo\s+o\s+plano\b/i.test(texto);
const issuesDitas = unicos([...texto.matchAll(/\baprovo\s+as?\s+issues?\s+((?:#\d+(?:\s*(?:,|e)\s*)?)+)/gi)].flatMap((m) => [...m[1].matchAll(/#(\d+)/g)].map((x) => Number(x[1]))));
if (!prs.length && !doPlano && !issuesDitas.length) process.exit(0);

const raiz = process.env.CLAUDE_PROJECT_DIR || entrada.cwd || process.cwd();
if (!projetoComPolitica(raiz)) process.exit(0);
const registro = lerRegistro(raiz);
const avisos = [];
const em = new Date().toISOString();
for (const pr of prs) {
  const r = avaliarPr(raiz, pr);
  if (r.falha || !r.sha) {
    avisos.push(`Não registrei a aprovação do PR #${pr}: ${r.falha || 'o PR não tem commit'}.`);
    continue;
  }
  registro.push({ pr, sha: r.sha, em, texto: texto.slice(0, 200) });
  avisos.push(`Aprovação da pessoa registrada pelo hook: PR #${pr} no commit ${r.sha.slice(0, 7)}. Copie a aprovação para o PR, com a data.`);
}
let issues = [...issuesDitas];
if (doPlano) {
  const plano = join(raiz, 'tasks', 'plan.md');
  if (!existsSync(plano)) avisos.push('Não achei tasks/plan.md, e nenhuma issue foi registrada. Para uma issue só, escreva: aprovo a issue #N');
  else {
    const doArquivo = unicos([...readFileSync(plano, 'utf8').matchAll(/#(\d+)\b/g)].map((m) => Number(m[1])));
    if (!doArquivo.length) avisos.push('O tasks/plan.md não lista nenhuma issue (#N), e nada foi registrado.');
    issues = unicos([...issues, ...doArquivo]);
  }
}
for (const n of issues) {
  const i = lerIssue(raiz, n);
  if (i.falha || !i.hash) {
    avisos.push(`Não registrei a aprovação da issue #${n}: ${i.falha || 'sem assinatura'}.`);
    continue;
  }
  registro.push({ tipo: 'plano', issue: n, hash: i.hash, em, texto: texto.slice(0, 200) });
  avisos.push(`Aprovação da pessoa registrada pelo hook: issue #${n} (assinatura ${i.hash}). Se o texto da issue mudar, a aprovação deixa de valer.`);
}
gravarRegistro(raiz, registro);
process.stdout.write(`${avisos.join('\n')}\n`);
process.exit(0);
