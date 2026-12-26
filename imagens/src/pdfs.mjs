// Gera o PDF único de cada documentação, escrito como documento sobre o produto:
// capa, sumário, a apresentação do produto e um capítulo por página, na ordem de leitura.
// uso: node imagens/src/pdfs.mjs     (precisa do Chrome; o conversor de Markdown vem pelo npx no primeiro uso)
// Saída: docs/technical/documentacao-tecnica.pdf e docs/user/documentacao-de-quem-usa.pdf.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, normalize, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = join(AQUI, '..', '..');
const PDF = join(RAIZ, 'skills/project-showcase/scripts/pdf.mjs');
const REPO = 'https://github.com/ivygabriell/IvyAIDevelopment/blob/main';
const FRASE = JSON.parse(readFileSync(join(AQUI, 'identity.json'), 'utf8')).tagline;

const DOCUMENTOS = [
  {
    saida: 'docs/technical/documentacao-tecnica.pdf',
    titulo: 'Documentação técnica',
    apresentacao: 'apresentacao-tecnica.md',
    paginas: ['docs/technical/overview.md', 'docs/technical/business-rules.md', 'docs/technical/architecture.md', 'docs/technical/decisions.md', 'docs/technical/operations.md', 'docs/reference.md', 'docs/technical/glossary.md'],
  },
  {
    saida: 'docs/user/documentacao-de-quem-usa.pdf',
    titulo: 'Documentação de quem usa',
    apresentacao: 'apresentacao-de-quem-usa.md',
    paginas: ['docs/user/getting-started.md', 'docs/user/how-to/aprovar-o-plano.md', 'docs/user/how-to/aprovar-um-pr.md', 'docs/user/how-to/abrir-sessoes-sem-o-orca.md', 'docs/user/how-to/acompanhar-no-jira.md', 'docs/user/how-to/atualizar-um-projeto.md', 'docs/user/troubleshooting.md', 'docs/user/glossary.md'],
  },
];

// A mesma âncora que o pdf.mjs e o GitHub dão a um título.
const ancora = (t) => t.replace(/[`*_]/g, '').trim().toLowerCase().replace(/[^\p{L}\p{N}\p{M}_\- ]/gu, '').replaceAll(' ', '-');
// Cada capítulo começa numa página nova, como num documento impresso.
const NOVA_PAGINA = '<div style="break-before: page"></div>';
const titulo = (md) => /^# (.+)$/m.exec(readFileSync(join(RAIZ, md), 'utf8'))[1].trim();

function capitulo(md, capitulos) {
  const linhas = readFileSync(join(RAIZ, md), 'utf8').split('\n');
  let cerca = false;
  const corpo = [];
  for (const l of linhas) {
    if (/^\s*(```|~~~)/.test(l)) cerca = !cerca;
    if (!cerca && /^# /.test(l)) continue; // o título da página vira o do capítulo
    corpo.push(!cerca && /^#{2,5} /.test(l) ? `#${l}` : l);
  }
  let texto = corpo.join('\n')
    .replace(/\bdesta página\b/g, 'deste capítulo').replace(/\bnesta página\b/g, 'neste capítulo').replace(/\bEsta página\b/g, 'Este capítulo');
  // Ligações: para outra página do documento, vira o capítulo; para outro arquivo, o endereço no repositório; imagem, o arquivo.
  texto = texto.replace(/(!?)\[([^\]]*)\]\((?!https?:|mailto:|#)([^)\s]+)\)/g, (_, img, rotulo, alvo) => {
    const [caminho, frag] = alvo.split('#');
    const arquivo = normalize(join(dirname(md), caminho));
    if (img) return `![${rotulo}](${pathToFileURL(join(RAIZ, arquivo)).href})`;
    if (capitulos.has(arquivo)) return `[${rotulo}](#${frag || ancora(capitulos.get(arquivo))})`;
    return `[${rotulo}](${REPO}/${arquivo}${frag ? `#${frag}` : ''})`;
  });
  return `${NOVA_PAGINA}\n\n## ${titulo(md)}\n${texto}`;
}

const tmp = mkdtempSync(join(tmpdir(), 'documentacao-'));
try {
  for (const doc of DOCUMENTOS) {
    const capitulos = new Map(doc.paginas.map((p) => [p, titulo(p)]));
    const apresentacao = readFileSync(join(AQUI, 'pdf', doc.apresentacao), 'utf8').trim();
    const entrega = [`# ${doc.titulo}`, `## Apresentação do produto\n\n${apresentacao}`, ...doc.paginas.map((p) => capitulo(p, capitulos))].join('\n\n');
    const md = join(tmp, `${doc.apresentacao.replace('apresentacao-', '')}`);
    writeFileSync(md, entrega);
    const r = execFileSync(process.execPath, [PDF, md, join(RAIZ, doc.saida), '--identity', join(AQUI, 'identity.json'),
      '--title', doc.titulo, '--subtitle', FRASE, '--art', join(AQUI, 'capa.svg'), '--base', `${REPO}/`], { cwd: RAIZ, encoding: 'utf8' });
    console.log(`${doc.saida}: ${r.trim().split('\n').pop().split('  ').pop()}`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
