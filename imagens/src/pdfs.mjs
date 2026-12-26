// Gera um PDF por página da documentação técnica e da de quem usa, com a identidade do método.
// uso: node imagens/src/pdfs.mjs     (precisa do Chrome; o conversor de Markdown vem pelo npx no primeiro uso)
// Saída: docs/technical/pdf/<página>.pdf e docs/user/pdf/<página>.pdf.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = join(AQUI, '..', '..');
const PDF = join(RAIZ, 'skills/project-showcase/scripts/pdf.mjs');
const REPO = 'https://github.com/ivygabriell/IvyAIDevelopment/blob/main';
const DOCS = [
  ['docs/technical', 'Documentação técnica do IvyAIDevelopment'],
  ['docs/user', 'Como usar o IvyAIDevelopment'],
];

const paginas = (pasta) => readdirSync(join(RAIZ, pasta), { withFileTypes: true }).flatMap((e) => {
  if (e.isDirectory()) return e.name === 'pdf' ? [] : paginas(`${pasta}/${e.name}`);
  return e.name.endsWith('.md') ? [`${pasta}/${e.name}`] : [];
});

for (const [pasta, subtitulo] of DOCS) {
  const saida = join(RAIZ, pasta, 'pdf');
  rmSync(saida, { recursive: true, force: true });
  mkdirSync(saida, { recursive: true });
  for (const md of paginas(pasta)) {
    const texto = readFileSync(join(RAIZ, md), 'utf8');
    const titulo = (/^# (.+)$/m.exec(texto) || [, basename(md, '.md')])[1];
    // Página curta (um guia de tarefa, um índice) vai sem capa nem sumário.
    const curta = texto.split('\n').length < 60;
    const pdf = join(saida, `${basename(md, '.md')}.pdf`);
    const args = [PDF, join(RAIZ, md), pdf, '--identity', join(AQUI, 'identity.json'), '--base', `${REPO}/${dirname(md)}`];
    if (curta) args.push('--no-cover');
    else args.push('--title', titulo, '--subtitle', subtitulo, '--art', join(AQUI, 'capa.svg'));
    const r = execFileSync(process.execPath, args, { cwd: RAIZ, encoding: 'utf8' });
    console.log(`${relative(RAIZ, pdf)}: ${r.trim().split('\n').pop()}`);
  }
}
