// Acusa vícios de texto gerado por IA em Markdown. Erro: corrigir. Aviso: reler e decidir.
// uso: node prose.mjs README.md docs/*.md
import { readFileSync } from 'node:fs';

const files = process.argv.slice(2);
if (!files.length) { console.error('uso: node prose.mjs <arquivos.md>'); process.exit(2); }
// \b não entende acento; estas bordas entendem.
const w = (s) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${s})(?![\\p{L}\\p{N}])`, 'giu');
const ERRORS = [
  ['travessão: use vírgula, parêntese ou ponto', /—|\s–\s|\s--\s/g],
  ['contraste pronto: afirme direto o que é', w('não (?:se trata|é|são|apenas|só|somente)(?: [^.;:!?\\n]{1,80}?)?,? (?:mas|e sim)(?: sim| também)?|(?:muito )?mais do que [^.;:!?\\n]{1,60}, (?:é|são)|not (?:just|only|merely) [^.;:!?\\n]{1,80} but(?: also)?')],
  ['abertura genérica: comece pelo fato', w('é (?:importante|fundamental|essencial|crucial|interessante) (?:entender|notar|ressaltar|destacar|lembrar|considerar|observar|que)|vale (?:a pena )?(?:ressaltar|destacar|lembrar|notar|mencionar)|no mundo (?:atual|de hoje)|nos dias de hoje|vivemos em um|tema complexo|it(?:\'s| is) (?:important|worth) (?:to note|noting)|in today\'s world')],
  ['conectivo de enchimento: corte', w('em outras palavras|em resumo|resumindo|em suma|em síntese|nesse sentido|neste sentido|diante disso|em conclusão|concluindo|in summary|in other words|in conclusion')],
  ['ressalva vazia: diga a condição ou corte', w('depende do contexto|cada caso é (?:único|um caso)|de certa forma|de modo geral|it depends on the context')],
  ['adjetivo de propaganda: troque pelo fato', w('poderos[oa]s?|robust[oa]s?|inovador(?:a|es|as)?|revolucionári[oa]s?|simplesmente|perfeitamente|sem esforço|de ponta|incríve(?:l|is)|seamless(?:ly)?|powerful|cutting-edge|effortless(?:ly)?')],
  ['fecho que só repete: corte a seção', /^#+\s*(?:conclusão|considerações finais|resumo|em resumo|conclusion|summary|final thoughts)\s*$/gimu],
];
const LINK = w('além disso|por outro lado|dessa forma|desse modo|portanto|no entanto|furthermore|moreover|additionally');
const TRIAD = /(?<!, )(?<![\p{L}-])[\p{L}-]+, [\p{L}-]+ (?:e|ou|and|or) [\p{L}-]+/gu;

let errors = 0;
for (const f of files) {
  // Código, HTML e endereços viram espaço, mantendo as linhas.
  const blank = (m) => m.replace(/[^\n]/g, ' ');
  const raw = readFileSync(f, 'utf8');
  const md = raw.replace(/^---\n[\s\S]*?\n---/, blank).replace(/^ *(```|~~~)[\s\S]*?^ *\1/gm, blank).replace(/<!--[\s\S]*?-->/g, blank)
    .replace(/`[^`\n]*`/g, (m) => 'x'.repeat(m.length)).replace(/\]\([^)\n]*\)/g, (m) => ']' + ' '.repeat(m.length - 1)).replace(/<[^>]+>/g, blank);
  const line = (i) => md.slice(0, i).split('\n').length;
  const say = (kind, i, why, text) => console.log(`${kind} ${f}${i == null ? '' : `:${line(i)}`}  ${why}${text ? `  «${text.trim().replace(/\s+/g, ' ').slice(0, 90)}»` : ''}`);
  for (const [why, re] of ERRORS) for (const m of md.matchAll(re)) { errors++; say('erro ', m.index, why, m[0].length < 4 ? md.slice(Math.max(0, m.index - 25), m.index + 25) : m[0]); }
  // As perguntas do roteiro guiam quem escreve e nunca aparecem: nenhum título é pergunta, e no README do projeto
  // nenhum título começa por palavra de pergunta ("Como funciona", "Quem faz o quê").
  const readme = /(?:^|\/)README\.md$/i.test(f) && !/(?:^|\/)docs\//.test(f);
  const QUESTION = /^(?:como|quem|quanto|quantos|quantas|qual|quais|por que|porque|onde|quando|what|why|how|who|where|when)(?![\p{L}])/iu;
  for (const m of md.matchAll(/^#{1,6}[ \t]+(.+)$/gm)) {
    const h = m[1].trim();
    if (h.endsWith('?') || (readme && QUESTION.test(h))) { errors++; say('erro ', m.index, 'título em forma de pergunta: diga o assunto ou a resposta', h); }
  }

  const words = (md.match(/[\p{L}\p{N}]+/gu) ?? []).length;
  const links = [...md.matchAll(LINK)];
  if (links.length > Math.max(1, words / 500)) for (const m of links) say('aviso', m.index, 'conectivo repetido', m[0]);
  const triads = [...md.matchAll(TRIAD)];
  if (triads.length > Math.max(2, words / 250)) for (const m of triads) say('aviso', m.index, `trio (${triads.length} no texto): os três itens são necessários?`, m[0]);

  const blocks = []; // parágrafos, com a posição
  for (const m of md.matchAll(/(?:^.*\S.*(?:\n|$))+/gm)) blocks.push({ i: m.index, t: m[0].trim() });
  const paras = blocks.filter((b) => /^[^#|>\-*+\d]|^\*\*/.test(b.t));
  const intro = blocks.filter((b, k) => /:$/.test(b.t) && /^(?:[-*+]|\d+\.)\s/.test(blocks[k + 1]?.t ?? ''));
  if (intro.length > 2) for (const b of intro) say('aviso', b.i, `dois-pontos seguido de lista (${intro.length} vezes)`, b.t.slice(-60));
  const colon = paras.filter((b) => /:(?:\s|$)/.test(b.t));
  if (paras.length >= 8 && colon.length / paras.length > 0.3) say('aviso', null, `dois-pontos em ${colon.length} de ${paras.length} parágrafos`);
  const bold = paras.filter((b) => /^\*\*/.test(b.t));
  if (paras.length >= 8 && bold.length / paras.length > 0.3) say('aviso', null, `${bold.length} de ${paras.length} parágrafos começam em negrito`);
  for (let k = 2; k < paras.length; k++) {
    const s = [0, 1, 2].map((d) => /[\p{L}]+/u.exec(paras[k - d].t)?.[0].toLowerCase());
    if (s[0] && s[0] === s[1] && s[1] === s[2]) say('aviso', paras[k].i, 'três parágrafos seguidos com a mesma abertura', s[0]);
  }
  const len = paras.flatMap((b) => b.t.split(/(?<=[.!?])\s+/)).map((s) => (s.match(/[\p{L}\p{N}]+/gu) ?? []).length).filter((n) => n > 2);
  if (len.length >= 12) {
    const avg = len.reduce((a, b) => a + b) / len.length, dev = Math.sqrt(len.reduce((a, b) => a + (b - avg) ** 2, 0) / len.length);
    if (dev / avg < 0.35) say('aviso', null, `ritmo uniforme: frases de ${avg.toFixed(0)} palavras, quase todas iguais`);
  }
  const long = paras.flatMap((b) => b.t.split(/(?<=[.!?])\s+/).map((s) => ({ i: b.i, s }))).filter(({ s }) => (s.match(/[\p{L}\p{N}]+/gu) ?? []).length > 35);
  for (const { i, s } of long) say('aviso', i, 'frase com mais de 35 palavras', s);
}
if (errors) { console.error(`${errors} erro(s)`); process.exit(1); }
console.log('ok: nenhum erro de linguagem; releia os avisos, se houver');
