#!/usr/bin/env node
// Hook PreToolUse do Claude Code (decisão 027 do método).
// Bloqueia merge e push fora da política de integração, e o comando que apaga trabalho não commitado (decisão 049). Código 2 bloqueia a ação e devolve o motivo à sessão.
// Decisão 033: o merge também exige o registro das skills e das personas que a política pede.
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { NOME_REGISTRO, NOME_SKILLS, avaliarPr, conferirSkills, lerEntrada, lerRegistro, projetoComPolitica } from './registro.mjs';

const RELATORIO = join(dirname(fileURLToPath(import.meta.url)), '..', 'skills-carregadas.mjs');

const entrada = lerEntrada();
const ferramenta = String(entrada.tool_name || '');
const dados = entrada.tool_input || {};
const raiz = process.env.CLAUDE_PROJECT_DIR || entrada.cwd || process.cwd();
if (!projetoComPolitica(raiz)) process.exit(0);

function bloquear(motivo) {
  process.stderr.write(`Política de integração: ${motivo}\n`);
  process.exit(2);
}

if (['Write', 'Edit', 'MultiEdit', 'NotebookEdit'].includes(ferramenta)) {
  const alvo = String(dados.file_path || dados.notebook_path || '');
  if (alvo.includes(NOME_REGISTRO)) bloquear('o registro de aprovações só é escrito pelo hook, a partir da mensagem da pessoa.');
  if (alvo.includes(NOME_SKILLS)) bloquear('o registro de skills só é escrito pelo hook, quando a skill é carregada pela ferramenta Skill.');
  process.exit(0);
}
if (ferramenta !== 'Bash') process.exit(0);

const cmd = String(dados.command || '');
if (cmd.includes(NOME_REGISTRO)) bloquear('o registro de aprovações só é escrito pelo hook, a partir da mensagem da pessoa.');
if (cmd.includes(NOME_SKILLS)) bloquear(`o registro de skills só é escrito pelo hook. Para ler, use node "${RELATORIO}".`);
if (/\baprovo\s+#\d+/i.test(cmd)) bloquear('só a pessoa escreve "aprovo #N". Nenhuma sessão passa essa frase adiante.');
if (/\baprovo\s+(o\s+plano|as?\s+issues?\s+#\d+)/i.test(cmd)) bloquear('só a pessoa aprova o plano ou uma issue. Nenhuma sessão passa essa frase adiante.');

// Decisão 049: comando que apaga trabalho não commitado não roda em nenhuma sessão, nem nas personas.
const DESTRUTIVO = 'comando que apaga trabalho não commitado (git reset --hard, git clean -f, git checkout -- e git restore sem --staged). Pergunte à Lead; se for mesmo preciso, a pessoa roda com "!".';
for (const trecho of cmd.split(/&&|\|\||;|\n|\|/)) {
  const g = trecho.match(/\bgit((?:\s+-[cC]\s+\S+|\s+--?[\w-]+(?:=\S+)?)*)\s+(reset|clean|checkout|restore)\b(.*)/);
  if (!g) continue;
  const [, , sub, resto] = g;
  const args = ` ${resto} `;
  if (sub === 'reset' && /\s--hard\s/.test(args)) bloquear(DESTRUTIVO);
  if (sub === 'clean' && (/\s-[a-zA-Z]*f[a-zA-Z]*\s/.test(args) || /\s--force\s/.test(args))) bloquear(DESTRUTIVO);
  if (sub === 'checkout' && /\s(--|\.)\s/.test(args)) bloquear(DESTRUTIVO);
  if (sub === 'restore' && (!/\s(--staged|-S)\s/.test(args) || /\s(--worktree|-W)\s/.test(args))) bloquear(DESTRUTIVO);
}

// A única exceção é o primeiro push de um repositório vazio: o remoto ainda não tem a main.
// Sem conseguir perguntar ao remoto, a guarda bloqueia, como se a main existisse.
function mainNoRemoto(trecho) {
  const args = trecho.replace(/^.*?\bgit\s+push\b/, '').trim().split(/\s+/).filter((t) => t && !t.startsWith('-'));
  const remoto = args.length > 1 ? args[0] : 'origin';
  const r = spawnSync('git', ['-C', raiz, 'ls-remote', '--heads', remoto, 'main', 'master'], { encoding: 'utf8', timeout: 20000 });
  return r.status !== 0 || r.stdout.trim() !== '';
}

for (const trecho of cmd.split(/&&|\|\||;|\n|\|/)) {
  if (!/\bgit\s+push\b/.test(trecho)) continue;
  if (/(^|\s)(--force|--force-with-lease|-f)(=|\s|$)/.test(trecho)) bloquear('push --force só com a confirmação explícita da pessoa, e quem roda é ela.');
  if (/\s(\+?\S*:)?(main|master)(\s|$)/.test(trecho.replace(/\bgit\s+push\b/, '')) && mainNoRemoto(trecho)) bloquear('nada vai direto para a main. Abra um PR.');
}

if (/\bgh\s+api\b[^;&|\n]*\/pulls\/\d+\/merge/.test(cmd)) bloquear('integre com gh pr merge N --merge --match-head-commit <SHA>, para a política conferir o PR.');
const merge = cmd.match(/\bgh\s+pr\s+merge\b([^;&|\n]*)/);
if (!merge) process.exit(0);

const COM_VALOR = new Set(['--match-head-commit', '--subject', '-t', '--body', '-b', '--body-file', '-F', '--author-email', '-A', '--repo', '-R']);
const tokens = merge[1].trim().split(/\s+/).filter(Boolean);
let pr = null;
let sha = null;
for (let i = 0; i < tokens.length; i++) {
  const t = tokens[i];
  if (t.startsWith('--match-head-commit=')) { sha = t.split('=')[1]; continue; }
  if (COM_VALOR.has(t)) { if (t === '--match-head-commit') sha = tokens[i + 1]; i++; continue; }
  if (t.startsWith('-')) continue;
  if (!pr) pr = (t.match(/(?:pull\/)?#?(\d+)\/?$/) || [])[1] || null;
}
if (!pr) bloquear('informe o número do PR: gh pr merge N --merge --match-head-commit <SHA>.');
if (!tokens.includes('--merge')) bloquear('integre com commit de merge (--merge).');
if (tokens.includes('--delete-branch') || tokens.includes('-d')) bloquear('a branch integrada fica no GitHub. Tire --delete-branch.');
if (!sha || sha.length < 7) bloquear('informe o SHA verificado: --match-head-commit <SHA>.');

const r = avaliarPr(raiz, pr);
if (r.falha) bloquear(`não consegui avaliar o PR #${pr}: ${r.falha}`);
if (r.erros.length) bloquear(`o PR #${pr} não segue a política:\n- ${r.erros.join('\n- ')}`);
if (!r.sha || !r.sha.startsWith(sha)) bloquear(`o --match-head-commit (${sha}) não é o commit atual do PR #${pr} (${r.sha}). Verifique de novo antes de integrar.`);
const { faltando } = conferirSkills(raiz, r, entrada.session_id || null);
if (faltando.length) {
  const lista = faltando.map((f) => `- ${f.skill} (${f.origem})`).join('\n');
  bloquear(`o registro não mostra o que o PR #${pr} exige:\n${lista}\n`
    + `Cada skill é carregada pela ferramenta Skill, com o nome completo, na sessão que fez o trabalho (branch ${r.branch || '?'}); as da Lead, na sua sessão. `
    + `Cada persona é chamada com #${pr} no pedido. Confira com: node "${RELATORIO}" --pr ${pr}`);
}
if (r.requer_aprovacao) {
  const aprovado = lerRegistro(raiz).some((a) => a.pr === Number(pr) && a.sha === r.sha);
  if (!aprovado)
    bloquear(`o PR #${pr} precisa da aprovação da pessoa (${r.motivos.join(', ')}) para o commit ${r.sha.slice(0, 7)}. Mostre a ela o impacto e a evidência e peça que escreva, nesta sessão: aprovo #${pr}`);
} else if (r.plano) {
  // Decisão 041: o PR está coberto pela issue; vale se a pessoa aprovou essa issue com o mesmo texto (ou aprovou o PR)
  const registro = lerRegistro(raiz);
  const daIssue = registro.filter((a) => a.tipo === 'plano' && a.issue === r.plano.issue);
  const ok = daIssue.some((a) => a.hash === r.plano.hash) || registro.some((a) => a.pr === Number(pr) && a.sha === r.sha);
  if (!ok && daIssue.length)
    bloquear(`a issue #${r.plano.issue} mudou depois que a pessoa a aprovou, e o PR #${pr} toca área que pede aprovação. Mostre a ela o que mudou e peça: aprovo a issue #${r.plano.issue} (ou aprovo #${pr})`);
  if (!ok)
    bloquear(`o PR #${pr} segue a issue #${r.plano.issue}, mas ela não está num plano aprovado pela pessoa. Mostre o plano e peça: aprovo o plano (ou aprovo a issue #${r.plano.issue})`);
}
process.exit(0);
