// Gera o PDF único de cada documentação, escrito como documento sobre o produto:
// capa, sumário, a apresentação do produto e um capítulo por página, na ordem de leitura.
// uso: node imagens/src/pdfs.mjs     (precisa do Chrome; o conversor de Markdown vem pelo npx no primeiro uso)
// Fonte: imagens/src/pdf/tecnica/ e imagens/src/pdf/de-quem-usa/. Saída: docs/technical/documentacao-tecnica.pdf e docs/user/documentacao-de-quem-usa.pdf.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, normalize, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = join(AQUI, '..', '..');
const PDF = join(RAIZ, 'skills/project-showcase/scripts/pdf.mjs');
const REPO = 'https://github.com/ivygabriell/IvyAIDevelopment/blob/main';
const FRASE = JSON.parse(readFileSync(join(AQUI, 'identity.json'), 'utf8')).tagline;

// A fonte de cada PDF fica em imagens/src/pdf/<pasta>/, com a apresentação do produto em apresentacao.md.
// As pastas docs/technical/ e docs/user/ guardam só o PDF (decisão 053). A ordem é a de leitura.
const T = 'imagens/src/pdf/tecnica', U = 'imagens/src/pdf/de-quem-usa';
const DOCUMENTOS = [
  {
    saida: 'docs/technical/documentacao-tecnica.pdf',
    titulo: 'Documentação técnica',
    pasta: T,
    paginas: ['overview.md', 'fluxo.md', 'papeis.md', 'sessoes.md', 'skills-e-testes.md', 'politica-e-hooks.md', 'business-rules.md', 'git-e-ci.md', 'referencias-e-engenharia-reversa.md', 'architecture.md', 'plugin-e-gerador.md', 'documentacao-do-produto.md', 'operations.md', 'decisions.md', '../../../../docs/reference.md', 'glossary.md'],
  },
  {
    saida: 'docs/user/documentacao-de-quem-usa.pdf',
    titulo: 'Documentação de quem usa',
    pasta: U,
    // Na ordem em que a pessoa usa: começar, as etapas, um guia para cada momento e, no fim, a consulta.
    paginas: ['getting-started.md', 'etapas.md', ...['preencher-este-projeto', 'ajustar-areas-sensiveis', 'conversar-sobre-requisitos', 'aprovar-as-telas', 'aprovar-o-plano', 'entender-a-trilha', 'acompanhar-o-trabalho', 'abrir-sessoes-sem-o-orca', 'acompanhar-no-jira', 'aprovar-um-pr', 'aprovar-publicacao-e-auditoria', 'revisar-a-documentacao', 'relatar-um-bug', 'desfazer-uma-mudanca', 'rodar-comando-recusado', 'fazer-a-retrospectiva', 'atualizar-um-projeto'].map((g) => `how-to/${g}.md`), 'comandos-e-frases.md', 'troubleshooting.md', 'glossary.md'],
  },
];
const OUTRO_PDF = { [T]: 'docs/technical/documentacao-tecnica.pdf', [U]: 'docs/user/documentacao-de-quem-usa.pdf' };

const paginasDe = (doc) => doc.paginas.map((p) => normalize(join(doc.pasta, p)));

// Toda página da fonte precisa estar no PDF: uma página esquecida falha a geração.
function conferirFonte(doc, paginas) {
  const todas = [];
  const andar = (d) => { for (const e of readdirSync(join(RAIZ, d), { withFileTypes: true })) { const x = `${d}/${e.name}`; if (e.isDirectory()) andar(x); else if (e.name.endsWith('.md') && e.name !== 'apresentacao.md') todas.push(x); } };
  andar(doc.pasta);
  const fora = todas.filter((x) => !paginas.includes(x));
  if (fora.length) throw new Error(`${doc.saida}: página da fonte fora do PDF: ${fora.join(', ')}`);
}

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
    const outro = Object.keys(OUTRO_PDF).find((d) => arquivo.startsWith(`${d}/`));
    if (outro) return `[${rotulo}](${REPO}/${OUTRO_PDF[outro]})`;
    return `[${rotulo}](${REPO}/${arquivo}${frag ? `#${frag}` : ''})`;
  });
  return `${NOVA_PAGINA}\n\n## ${titulo(md)}\n${texto}`;
}

const tmp = mkdtempSync(join(tmpdir(), 'documentacao-'));
try {
  for (const doc of DOCUMENTOS) {
    const paginas = paginasDe(doc);
    conferirFonte(doc, paginas);
    const capitulos = new Map(paginas.map((p) => [p, titulo(p)]));
    const apresentacao = readFileSync(join(RAIZ, doc.pasta, 'apresentacao.md'), 'utf8').trim();
    const entrega = [`# ${doc.titulo}`, `## Apresentação do produto\n\n${apresentacao}`, ...paginas.map((p) => capitulo(p, capitulos))].join('\n\n');
    const md = join(tmp, `${doc.pasta.split('/').pop()}.md`);
    writeFileSync(md, entrega);
    const r = execFileSync(process.execPath, [PDF, md, join(RAIZ, doc.saida), '--identity', join(AQUI, 'identity.json'),
      '--title', doc.titulo, '--subtitle', FRASE, '--art', join(AQUI, 'capa.svg'), '--base', `${REPO}/`], { cwd: RAIZ, encoding: 'utf8' });
    console.log(`${doc.saida}: ${r.trim().split('\n').pop().split('  ').pop()}`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
