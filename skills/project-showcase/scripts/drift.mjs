// Liga cada seção da documentação ao código que ela explica e acusa a que ficou para trás.
// uso: node drift.mjs status                                  o que falta, na pasta atual
//      node drift.mjs seen README.md#secao [...]              a seção foi atualizada
//      node drift.mjs seen README.md#secao --same "motivo"    o código mudou, o texto continua certo
//      node drift.mjs seen --all                              só as seções nunca marcadas
//      node drift.mjs hook                                    lê o evento do Claude Code na entrada
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';

const MAP = 'docs/showcase.json';
const git = (cwd, args, input) => execFileSync('git', args, { cwd, input, encoding: 'utf8', maxBuffer: 256e6, stdio: ['pipe', 'pipe', 'pipe'] });
const rootOf = (cwd) => { try { return git(cwd, ['rev-parse', '--show-toplevel']).trim(); } catch { return null; } };

/** `head` lê o que está no commit; sem ele, lê a pasta, incluindo o que falta commitar. */
function tree(root, head) {
  const files = new Map();
  if (head) {
    for (const l of git(root, ['ls-tree', '-rz', 'HEAD']).split('\0')) {
      const m = /^\d+ blob ([0-9a-f]+)\t([\s\S]+)$/.exec(l);
      if (m) files.set(m[2], m[1].slice(0, 12));
    }
    return { files, read: (f) => (files.has(f) ? git(root, ['show', `HEAD:${f}`]) : null) };
  }
  const list = [...new Set(git(root, ['ls-files', '-coz', '--exclude-standard']).split('\0'))].filter((f) => f && !f.includes('\n') && existsSync(join(root, f)) && !f.endsWith('/'));
  const ids = list.length ? git(root, ['hash-object', '--stdin-paths'], list.join('\n') + '\n').trim().split('\n') : [];
  list.forEach((f, i) => files.set(f, ids[i].slice(0, 12)));
  return { files, read: (f) => (existsSync(join(root, f)) ? readFileSync(join(root, f), 'utf8') : null) };
}

const GLOB = { '**/': '(?:.*/)?', '**': '.*', '*': '[^/]*', '?': '[^/]', '{': '(?:', '}': ')', ',': '|' };
const glob = (g) => new RegExp(`^${g.replace(/\*\*\/|\*\*|[*?{},]|[.+^$()|[\]\\]/g, (m) => GLOB[m] ?? `\\${m}`)}$`);
const matcher = (list = []) => { const r = list.map(glob); return (f) => r.some((x) => x.test(f)); };

/** Texto da seção, do título até o próximo do mesmo nível. Âncoras iguais às do GitHub. */
function section(md, anchor) {
  if (md == null) return null;
  if (!anchor) return md;
  const lines = md.split('\n'), seen = {};
  let fence = null, from = -1, level = 0;
  for (let i = 0; i < lines.length; i++) {
    const f = /^\s*(```|~~~)/.exec(lines[i])?.[1];
    if (f) { fence = fence ? (fence === f ? null : fence) : f; continue; }
    const h = !fence && /^(#{1,6})\s+(.*?)\s*#*$/.exec(lines[i]);
    if (!h) continue;
    if (from >= 0 && h[1].length <= level) return lines.slice(from, i).join('\n').trim();
    let slug = h[2].replace(/<[^>]+>/g, '').replace(/\]\([^)]*\)/g, ']').toLowerCase().replace(/[^\p{L}\p{N}\p{M}_\- ]/gu, '').trim().replaceAll(' ', '-');
    const k = (seen[slug] = (seen[slug] ?? -1) + 1); if (k) slug += `-${k}`;
    if (from < 0 && slug === anchor) { from = i; level = h[1].length; }
  }
  return from < 0 ? null : lines.slice(from).join('\n').trim();
}
const hash = (t) => createHash('sha1').update(t).digest('hex').slice(0, 12);
const covered = (t, map, s) => { const yes = matcher(s.covers), no = matcher(map.ignore); return [...t.files.keys()].filter((f) => yes(f) && !no(f)).sort(); };
const textOf = (t, s) => { const [f, a] = s.doc.split('#'); return section(t.read(f), a); };

function load(t) {
  const raw = t.read(MAP);
  if (raw == null) return null;
  let map; try { map = JSON.parse(raw); } catch (e) { throw new Error(`${MAP} não é um JSON válido: ${e.message}`); }
  if (!Array.isArray(map.sections) || map.sections.some((s) => !s.doc || !Array.isArray(s.covers))) throw new Error(`${MAP}: cada item de "sections" precisa de "doc" e "covers"`);
  return map;
}

/** Lista o que falta. Vazia quando a documentação acompanha o código. */
function pending(t, map) {
  const out = [];
  for (const s of map.sections) {
    if (textOf(t, s) == null) { out.push(`${s.doc}: a seção não existe mais; corrija o mapa ou escreva a seção`); continue; }
    const now = covered(t, map, s), old = s.seen;
    if (!now.length) { out.push(`${s.doc}: o código que ela explica saiu do projeto (${s.covers.join(', ')})`); continue; }
    if (!old) { out.push(`${s.doc}: nunca conferida`); continue; }
    const diff = [...now.filter((f) => !(f in old)).map((f) => `${f} (novo)`), ...now.filter((f) => f in old && old[f] !== t.files.get(f)), ...Object.keys(old).filter((f) => !now.includes(f)).map((f) => `${f} (saiu)`)];
    if (diff.length) out.push(`${s.doc}: mudou ${diff.slice(0, 8).join(', ')}${diff.length > 8 ? ` e mais ${diff.length - 8}` : ''}${s.media?.length ? `; imagens ligadas: ${s.media.join(', ')}` : ''}`);
  }
  const watch = matcher(map.watch), no = matcher(map.ignore), known = matcher(map.sections.flatMap((s) => s.covers));
  const orphan = [...t.files.keys()].filter((f) => watch(f) && !no(f) && !known(f)).sort();
  if (orphan.length) out.push(`sem seção que explique: ${orphan.slice(0, 12).join(', ')}${orphan.length > 12 ? ` e mais ${orphan.length - 12}` : ''}`);
  return out;
}

function seen(root, argv) {
  const t = tree(root, false), map = load(t);
  if (!map) throw new Error(`falta ${MAP}`);
  const k = argv.indexOf('--same'), same = k >= 0 ? argv.splice(k, 2)[1] : null;
  if (k >= 0 && !same?.trim()) throw new Error('--same precisa do motivo');
  const all = argv[0] === '--all', list = all ? map.sections.filter((s) => !s.seen) : argv.map((d) => map.sections.find((s) => s.doc === d) ?? (() => { throw new Error(`${d} não está em ${MAP}`); })());
  if (!list.length && !all) throw new Error('diga a seção, por exemplo README.md#os-papéis');
  for (const s of list) {
    const text = textOf(t, s), files = covered(t, map, s);
    if (text == null) throw new Error(`${s.doc}: a seção não existe`);
    if (!files.length) throw new Error(`${s.doc}: "covers" não encontra nenhum arquivo`);
    if (s.text === hash(text) && !same) throw new Error(`${s.doc}: o texto não mudou. Atualize a seção ou, se ela continua certa, use --same "motivo"`);
    s.seen = Object.fromEntries(files.map((f) => [f, t.files.get(f)]));
    s.text = hash(text);
    if (same) s.note = same; else delete s.note;
  }
  writeFileSync(join(root, MAP), JSON.stringify(map, null, 2) + '\n');
  console.log(`ok: ${list.length} seção(ões) marcada(s). Inclua ${MAP} no commit.`);
}

/** Acha `git push` e `gh pr create` de verdade, fora de aspas e heredoc, e a pasta em que rodam. */
function publishes(command, cwd) {
  const kept = [];
  const bare = command.replace(/<<-?\s*(['"]?)(\w+)\1([^\n]*)\n[\s\S]*?\n\s*\2(?=\n|$)/g, ' $3')
    .replace(/'[^']*'|"(?:\\.|[^"\\])*"/g, (q) => `\u0001${kept.push(q.slice(1, -1)) - 1}\u0001`);
  const path = (p) => resolve(dir, p.replace(/\u0001(\d+)\u0001/g, (_, i) => kept[i]).replace(/^(~|\$HOME|\$\{HOME\})(?=\/|$)/, homedir()));
  let dir = cwd, commits = false;
  for (const part of bare.split(/&&|\|\||[;|\n(){}]|(?<![>&])&(?![>&])/)) {
    const env = /^\s*((?:\w+=\S*\s+)*)([\s\S]*)$/.exec(part), cmd = env[2].trim();
    const cd = /^cd\s+(\S+)/.exec(cmd);
    if (cd) { dir = path(cd[1]); continue; }
    const g = /^git((?:\s+(?:-[Cc]\s+\S+|-\S+))*)\s+(\S+)([\s\S]*)$/.exec(cmd);
    if (g?.[2] === 'commit') commits = true;
    const push = g?.[2] === 'push' && !/\s(?:--dry-run|-n|--delete|-d)(?=\s|$)/.test(g[3]);
    if (!push && !/^gh\s+pr\s+create\b/.test(cmd)) continue;
    if (/\bSHOWCASE_SKIP=1\b/.test(env[1])) continue;
    const C = g && /\s-C\s+(\S+)/.exec(g[1]);
    return { dir: C ? path(C[1]) : dir, commits };
  }
  return null;
}

const SELF = `node ${import.meta.filename.replace(homedir(), '~')}`;
function hook() {
  const e = JSON.parse(readFileSync(0, 'utf8')), start = e.hook_event_name === 'SessionStart';
  const at = start ? { dir: e.cwd } : publishes(e.tool_input?.command ?? '', e.cwd ?? process.cwd());
  const root = at && existsSync(at.dir) && rootOf(at.dir);
  if (!root) return;
  try {
    const t = tree(root, !at.commits), map = load(t), list = map ? pending(t, map) : [];
    if (!list.length) return;
    const items = list.map((l) => `- ${l}`).join('\n');
    if (start) {
      console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: `A documentação deste projeto ficou atrás do código:\n${items}\nNão interrompa o pedido da pessoa por isso. Antes do próximo push, atualize com a skill project-showcase, modo sync.` } }));
      return;
    }
    const local = at.commits ? null : tree(root, false), localMap = local && load(local);
    const ready = localMap && !pending(local, localMap).length;
    const reason = ready ? `A documentação já foi atualizada na pasta, mas falta o commit dela e de ${MAP}. Faça o commit e repita o comando.`
      : `A documentação ficou atrás do código que vai ser publicado:\n${items}\n\nUse a skill project-showcase, modo sync: atualize só essas seções, marque cada uma com \`${SELF} seen <doc#secao>\` (ou \`--same "motivo"\` se o texto continua certo), faça o commit e repita o comando. Só use SHOWCASE_SKIP=1 se a pessoa pedir para publicar sem a documentação.`;
    console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: reason } }));
  } catch (err) {
    // Defeito do mapa não pode impedir o trabalho: avisa e deixa passar.
    console.log(JSON.stringify({ systemMessage: `project-showcase: a documentação não foi conferida. ${err.message.split('\n')[0]}` }));
  }
}

const [cmd, ...rest] = process.argv.slice(2);
try {
  if (cmd === 'hook') hook();
  else {
    const root = rootOf(process.cwd());
    if (!root) throw new Error('esta pasta não está em um repositório git');
    if (cmd === 'seen') seen(root, rest);
    else if (cmd === 'status') {
      const t = tree(root, false), map = load(t);
      if (!map) throw new Error(`falta ${MAP}`);
      const list = pending(t, map);
      console.log(list.length ? list.map((l) => `- ${l}`).join('\n') : `ok: ${map.sections.length} seção(ões) em dia`);
      if (list.length) process.exitCode = 1;
    } else throw new Error('uso: node drift.mjs status | seen | hook');
  }
} catch (e) { console.error(`erro: ${e.message}`); process.exitCode = 1; }
