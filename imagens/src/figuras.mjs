// Gera as figuras do README na identidade de identity.json: o banner inteiro e o estilo das outras cinco.
// uso: node imagens/src/figuras.mjs   (depois, confira cada figura aberta no navegador, no tema claro e no escuro)
//
// As cinco figuras de fluxo guardam o próprio desenho (posições e textos, que o verificador confere).
// Este script troca nelas só o bloco <style>, os cantos e as cores dos selos numerados, e põe os bots
// na figura da equipe. Pode rodar quantas vezes quiser: o resultado é sempre o mesmo.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));
const IMAGENS = join(AQUI, '..');
const id = JSON.parse(readFileSync(join(AQUI, 'identity.json'), 'utf8'));
const C = id.colors;
const D = id.dark;
const FONTE = readFileSync(join(AQUI, id.fonts.files[0].path)).toString('base64');
const FAMILIA = id.fonts.body.replace(/"/g, "'");
const MONO = id.fonts.mono;

// O olho do bot, como no portfólio (src/bots/olhos.ts): uma cápsula desenhada sobre uma esfera vista de
// frente, num desenho de 200 de lado.
function olho(lado) {
  const pontos = Array.from({ length: 20 }, (_, i) => {
    const angulo = ((i + 0.5) / 20) * 2 * Math.PI;
    const longitude = lado * 0.28 + Math.cos(angulo) * 0.088;
    const seno = Math.sin(angulo);
    const latitude = seno * 0.088 + Math.sign(seno) * 0.15;
    const x = Math.cos(latitude) * Math.sin(longitude);
    const y = Math.sin(latitude);
    return `${(100 + 96 * x).toFixed(1)} ${(100 - 96 * y).toFixed(1)}`;
  });
  return `M${pontos.join('L')}Z`;
}
const OLHOS = `<path class="olho" d="${olho(-1)}"/><path class="olho" d="${olho(1)}"/>`;

/** Um bot do portfólio: círculo chapado, contorno da cor da página e dois olhos, sem boca. */
function bot(papel, cx, cy, raio) {
  const s = raio / 100;
  return `<g class="bot bot-${papel}" transform="translate(${(cx - raio).toFixed(1)},${(cy - raio).toFixed(1)}) scale(${s})"><circle class="corpo" cx="100" cy="100" r="97"/>${OLHOS}</g>`;
}

const fonte = `@font-face{font-family:Figtree;font-weight:300 900;src:url(data:font/woff2;base64,${FONTE}) format("woff2")}`;

// As cores dos bots: o corpo e o olho que se lê sobre ele (tinta sobre mostarda, claro sobre o resto).
const botCss = (t) => `.bot .corpo{stroke:${t.bg};stroke-width:6}.bot-lead .corpo{fill:${t.lead}}.bot-designer .corpo{fill:${t.designer}}.bot-builder .corpo{fill:${t.builder}}.bot-review .corpo{fill:${t.review}}.bot-accent .corpo{fill:${t.accent}}
.bot .olho{fill:#FFFFFF}.bot-designer .olho,.bot-accent .olho{fill:#1B1613}${t === D ? `.bot-lead .corpo{stroke:${t.ink}}` : ''}`;

// O estilo das cinco figuras de fluxo. As classes são as que o desenho de cada uma já usa.
function estilo(t) {
  const escuro = t === D;
  return `.bg{fill:${t.bg}}.frame{fill:none;stroke:${t.line}}
text{font-family:${FAMILIA};fill:${t.ink}}
.m{fill:${t.muted}}.h{font-size:23px;font-weight:800;letter-spacing:-.02em}.b{font-size:16px;font-weight:700}.s{font-size:13.5px}.x{font-size:11px;font-weight:600;letter-spacing:.13em}.n{font-size:14px;font-weight:700;fill:${escuro ? t.bg : '#FFFFFF'}}
.code{font-family:${MONO};font-size:12.5px;font-weight:600}
.card{fill:${t.card};stroke:${t.line}}.lead{fill:${t.card};stroke:${t.ink};stroke-width:2}.you{fill:${t.accent};stroke:${t.accent}}.you+text{fill:#1B1613}
.basic{fill:${t.basicBg};stroke:${escuro ? '#BFE3D2' : t.review}}.std{fill:${t.standardBg};stroke:${escuro ? '#B9C8F5' : t.builder}}.deep{fill:${t.deepBg};stroke:${t.accent}}.gate{fill:${t.gateBg};stroke:${escuro ? t.designer : t.ink}}
.dot{fill:${escuro ? t.ink : t.lead}}.dot.d-designer{fill:${t.designer}}.dot.d-builder{fill:${t.builder}}.dot.d-review{fill:${t.review}}.dot.d-you{fill:${t.accent}}
.d-designer+text,.d-you+text{fill:#1B1613}.d-builder+text,.d-review+text{fill:#FFFFFF}
.dbasic{fill:${escuro ? '#BFE3D2' : t.review}}.dgate{fill:${t.designer};stroke:${escuro ? 'none' : t.ink};stroke-width:1.5}
.pgate{fill:${t.accentText === t.accent ? '#A82C0B' : t.accentText}}.pbasic{fill:${t.review}}.ptext{fill:#FFFFFF}
.main{stroke:${t.accent};stroke-width:6;stroke-linecap:round}.mt{fill:${t.accentText}}
.arrow{stroke:${t.trace};stroke-width:2;fill:none}.ah{fill:${t.trace}}
.zona{fill:${t.surface};stroke:${t.line};stroke-dasharray:5 5}.rot{font-size:12px;fill:${t.muted}}
${botCss(t)}`;
}

const blocoDeEstilo = `<style>\n${fonte}\n${estilo(C)}\n@media (prefers-color-scheme: dark){\n${estilo(D)}}\n</style>`;

// Quem age em cada passo numerado: o selo leva a cor do papel, como os bots do portfólio.
const PAPEL_DO_PASSO = {
  'Você pede': 'you',
  'Desenho': 'designer',
  'Builder constrói': 'builder',
  'Revisão': 'review',
  'A Builder abre o PR': 'builder',
  'As personas revisam': 'review',
};

function restilizar(nome, extra = (svg) => svg) {
  const arquivo = join(IMAGENS, nome);
  let svg = readFileSync(arquivo, 'utf8');
  svg = svg.replace(/<style>[\s\S]*?<\/style>/, blocoDeEstilo);
  svg = svg.replace(/<rect class="(bg|frame)"([^>]*?) rx="\d+"/g, '<rect class="$1"$2 rx="24"');
  svg = svg.replace(/ rx="12"/g, ' rx="18"');
  // O selo numerado de cada passo: a cor de quem age, lida no título que vem logo depois dele.
  svg = svg.replace(/<circle class="dot(?: d-\w+)?"([^>]*)\/>(\s*<text class="n"[^>]*>[^<]*<\/text>\s*<text class="b"[^>]*>([^<]*)<\/text>)/g, (_, attrs, resto, titulo) => {
    const papel = PAPEL_DO_PASSO[titulo];
    return `<circle class="dot${papel ? ` d-${papel}` : ''}"${attrs}/>${resto}`;
  });
  svg = svg.replace(/<g class="bot[^"]*"[^>]*>[\s\S]*?<\/g>/g, '');
  writeFileSync(arquivo, extra(svg));
  console.log(`ok: imagens/${nome}`);
}

// Na equipe, cada sessão ganha o seu bot ao lado do nome, como em "Quem constrói" do portfólio.
function botsDaEquipe(svg) {
  const cartoes = { Designer: 'designer', Builder: 'builder', Auditoria: 'accent', Revisão: 'review' };
  // A posição sai do cartão, não do texto: assim o resultado não muda de uma execução para outra.
  svg = svg.replace(/(<rect class="card" x="(\d+)" y="\d+"[^>]*\/>\s*)<text class="b" x="\d+" y="(\d+)">(Designer|Builder|Auditoria|Revisão)<\/text>/g, (_, rect, x, y, nome) => {
    const cx = Number(x) + 32;
    return `${rect}${bot(cartoes[nome], cx, Number(y) - 6, 14)}<text class="b" x="${cx + 22}" y="${y}">${nome}</text>`;
  });
  svg = svg.replace(/<text class="b" x="480" y="208" text-anchor="middle">Lead<\/text>|<text class="b" x="480" y="208">Lead<\/text>/, `${bot('lead', 458, 202, 14)}<text class="b" x="480" y="208">Lead</text>`);
  return svg;
}

// O banner: o nome, a frase, os quatro bots sobre o chão e as linhas dos PRs até a main.
function banner() {
  const L = 1280;
  const A = 440;
  const papeis = [['lead', 'Lead', 'planeja'], ['designer', 'Designer', 'desenha'], ['builder', 'Builder', 'constrói'], ['review', 'Revisão', 'confere']];
  const bots = papeis.map(([p, nome, verbo], i) => {
    const cx = 92 + i * 132;
    return `${bot(p, cx, 300, 34)}<text class="papel" x="${cx - 34}" y="372">${nome}</text><text class="verbo" x="${cx - 34}" y="394">${verbo}</text>`;
  }).join('\n');
  const prs = [
    ['#10 filtro', 86, 'ok'],
    ['#11 teste', 166, 'ok'],
    ['#12 login', 246, 'espera'],
    ['#13 texto', 326, 'ok'],
  ];
  const MAIN = { x: 1182, y: 206, r: 64 };
  const linhas = prs.map(([rotulo, y, estado]) => {
    const fim = `C 1066 ${y} 1066 ${MAIN.y} ${MAIN.x - MAIN.r - 4} ${MAIN.y}`;
    const pilula = `<rect class="pr" x="736" y="${y - 20}" width="150" height="40" rx="20"/><text class="prt" x="811" y="${y + 7}" text-anchor="middle">${rotulo}</text>`;
    if (estado === 'ok') return `<path class="ligada" d="M 886 ${y} H 960 ${fim}"/>${pilula}`;
    return `<path class="ligada" d="M 886 ${y} H 900"/><path class="solta" d="M 1036 ${y} ${fim}"/>${pilula}<rect class="selo" x="900" y="${y - 22}" width="136" height="44" rx="22"/><text class="selot" x="968" y="${y + 7}" text-anchor="middle">aprovo #12</text>`;
  }).join('\n');
  const cores = (t) => `.fundo{fill:${t.bg}}.frame{fill:none;stroke:${t.line}}
text{font-family:${FAMILIA};fill:${t.ink}}
.nome{font-size:80px;font-weight:900;letter-spacing:-.045em}.frase{font-size:25px;fill:${t.muted}}
.papel{font-size:19px;font-weight:700;letter-spacing:-.01em}.verbo{font-size:15px;fill:${t.muted}}
.chao{stroke:${t.ink};stroke-width:3}
.pr{fill:${t.card};stroke:${t.ink};stroke-width:2}.prt{font-family:${MONO};font-size:18px;font-weight:600}
.ligada{fill:none;stroke:${t.ink};stroke-width:2.5}.solta{fill:none;stroke:${t.trace};stroke-width:2.5;stroke-dasharray:2 9;stroke-linecap:round}
.selo{fill:${t.designer};stroke:${t === D ? t.designer : t.ink};stroke-width:2}.selot{font-size:19px;font-weight:800;fill:#1B1613}
.main{fill:${t.accent}}.maint{font-size:30px;font-weight:900;letter-spacing:-.03em;fill:#1B1613}
${botCss(t)}`;
  const desc = 'Os quatro agentes do método, Lead, Designer, Builder e Revisão, desenhados como os bots do portfólio, ficam sobre o chão. À direita, quatro PRs seguem por linhas até o disco laranja da main. O filtro, o teste e o texto chegam direto. O login para no selo amarelo aprovo #12, à espera da pessoa.';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${A}" viewBox="0 0 ${L} ${A}" role="img" aria-labelledby="titulo descricao">
<title id="titulo">IvyAIDevelopment</title>
<desc id="descricao">${desc}</desc>
<style>
${fonte}
${cores(C)}
@media (prefers-color-scheme: dark){
${cores(D)}}
</style>
<rect class="fundo" width="${L}" height="${A}" rx="28"/><rect class="frame" x="0.5" y="0.5" width="${L - 1}" height="${A - 1}" rx="28"/>
<text class="nome" x="50" y="124">IvyAIDevelopment</text>
<text class="frase" x="54" y="174">Agentes constroem o seu produto em tarefas pequenas.</text>
<text class="frase" x="54" y="208">O que tem impacto espera por você.</text>
<path class="chao" d="M 52 336 H 600"/>
${bots}
${linhas}
<circle class="main" cx="${MAIN.x}" cy="${MAIN.y}" r="${MAIN.r}"/><text class="maint" x="${MAIN.x}" y="${MAIN.y + 10}" text-anchor="middle">main</text>
</svg>
`;
  writeFileSync(join(IMAGENS, 'banner.svg'), svg);
  console.log('ok: imagens/banner.svg');
}


// Peças dos dois diagramas da documentação técnica, no mesmo vocabulário das figuras do README.
const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;');
function cartao({ x, y, w, h, cls = 'card', titulo, linhas = [], papel, rotulo }) {
  const tx = papel ? x + 50 : x + 18;
  const partes = [`<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="18" stroke-width="1.5"/>`];
  if (papel) partes.push(bot(papel, x + 30, y + 28, 13));
  partes.push(`<text class="b" x="${tx}" y="${y + 34}">${esc(titulo)}</text>`);
  if (rotulo) partes.push(`<text class="x m" x="${x + w - 16}" y="${y + 33}" text-anchor="end">${esc(rotulo)}</text>`);
  linhas.forEach((l, i) => partes.push(`<text class="s m" x="${x + 18}" y="${y + 62 + i * 19}">${esc(l)}</text>`));
  return partes.join('\n');
}
function seta(d, ponta, rotulo) {
  const [px, py, dir] = ponta;
  const tri = { baixo: `${px},${py} ${px - 5},${py - 9} ${px + 5},${py - 9}`, cima: `${px},${py} ${px - 5},${py + 9} ${px + 5},${py + 9}`, direita: `${px},${py} ${px - 9},${py - 5} ${px - 9},${py + 5}`, esquerda: `${px},${py} ${px + 9},${py - 5} ${px + 9},${py + 5}` }[dir];
  const r = rotulo ? `<text class="rot" x="${rotulo[0]}" y="${rotulo[1]}"${rotulo[2] ? ` text-anchor="${rotulo[2]}"` : ''}>${esc(rotulo[3])}</text>` : '';
  return `<path class="arrow" d="${d}"/><polygon class="ah" points="${tri}"/>${r}`;
}
function diagrama(nome, largura, altura, titulo, subtitulo, desc, corpo) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}" role="img" aria-labelledby="titulo descricao">
<title id="titulo">${esc(titulo)}</title>
<desc id="descricao">${esc(desc)}</desc>
${blocoDeEstilo}
<rect class="bg" width="${largura}" height="${altura}" rx="24"/>
<rect class="frame" x="0.5" y="0.5" width="${largura - 1}" height="${altura - 1}" rx="24"/>
<text class="h" x="30" y="44">${esc(titulo)}</text>
<text class="s m" x="30" y="70">${esc(subtitulo)}</text>
${corpo}
</svg>
`;
  writeFileSync(join(IMAGENS, nome), svg);
  console.log(`ok: imagens/${nome}`);
}

// C4, nível 1: o método e os sistemas em volta dele.
function contexto() {
  const corpo = [
    '<rect class="you" x="400" y="92" width="160" height="46" rx="23" stroke-width="1.5"/>',
    '<text class="b" x="480" y="121" text-anchor="middle">Você</text>',
    seta('M480,142 V182', [480, 185, 'baixo'], [492, 168, null, 'pede, responde e aprova']),
    cartao({ x: 230, y: 188, w: 500, h: 104, cls: 'lead', titulo: 'Claude Code com o plugin metodo', papel: 'lead', linhas: ['A Lead conversa com você e abre as outras sessões.', 'O plugin traz as skills, os hooks e a cópia do método.'] }),
    '<path class="arrow" d="M480,292 V330 M135,330 H825"/>',
    ...[135, 365, 595, 825].map((x) => seta(`M${x},330 V372`, [x, 375, 'baixo'])),
    cartao({ x: 30, y: 378, w: 210, h: 116, titulo: 'GitHub', linhas: ['Issues, PRs, etiquetas', 'e o CI, que roda a', 'política a cada PR.'] }),
    cartao({ x: 260, y: 378, w: 210, h: 116, titulo: 'Agent Skills', rotulo: 'FONTE', linhas: ['26 skills e 5 personas', 'do Addy Osmani, numa', 'versão fixada.'] }),
    cartao({ x: 490, y: 378, w: 210, h: 116, titulo: 'security-audit', rotulo: 'FONTE', linhas: ['A auditoria completa', 'de segurança, da', 'Cloudflare, fixada.'] }),
    cartao({ x: 720, y: 378, w: 210, h: 116, titulo: 'FigCraft, Jira, Orca', linhas: ['Telas, espelho do plano', 'e sessões, pelo MCP.', 'Jira e Orca: opcionais.'] }),
  ].join('\n');
  diagrama('contexto.svg', 960, 520, 'O método e o que está em volta', 'C4, nível 1. Você só fala com a Lead; o resto acontece pelo Claude Code.',
    'Diagrama de contexto. Você pede, responde e aprova na sessão da Lead, dentro do Claude Code com o plugin metodo. O Claude Code fala com quatro sistemas: o GitHub, com issues, PRs, etiquetas e o CI da política; o Agent Skills, do Addy Osmani, e a security-audit, da Cloudflare, as duas fontes de skills em versão fixada; e, por MCP, o FigCraft para as telas, o Jira como espelho do plano e o Orca para abrir sessões, os dois últimos opcionais.', corpo);
}

// C4, nível 2: o que fica na cópia instalada do plugin e o que o gerador põe no repositório do produto.
function conteineres() {
  const corpo = [
    '<rect class="zona" x="30" y="92" width="430" height="424" rx="18"/>',
    '<text class="x m" x="48" y="116">CÓPIA INSTALADA DO PLUGIN</text>',
    '<rect class="zona" x="500" y="92" width="430" height="424" rx="18"/>',
    '<text class="x m" x="518" y="116">REPOSITÓRIO DO PRODUTO</text>',
    cartao({ x: 48, y: 130, w: 394, h: 92, cls: 'lead', titulo: 'Skills do método', papel: 'lead', linhas: ['novo-projeto, lead, atualizar-projeto, consultar e', 'project-showcase.'] }),
    cartao({ x: 48, y: 230, w: 394, h: 92, titulo: 'Núcleo, harnesses e referências', linhas: ['O que cada sessão lê para saber o que fazer, em', 'que ordem e onde parar.'] }),
    cartao({ x: 48, y: 330, w: 394, h: 92, cls: 'gate', titulo: 'Hooks da política', linhas: ['Registram o aprovo da pessoa e as skills carregadas', 'e seguram o merge fora da regra.'] }),
    cartao({ x: 48, y: 430, w: 394, h: 72, titulo: 'Hook da documentação', linhas: ['drift.mjs: segura o push com seção atrasada.'] }),
    cartao({ x: 518, y: 130, w: 394, h: 92, titulo: 'CLAUDE.md e processo/', linhas: ['As regras do projeto, os requisitos, as telas e', 'processo/aprovacoes.json, a lista sensível.'] }),
    cartao({ x: 518, y: 230, w: 394, h: 92, cls: 'gate', titulo: '.github/scripts/', linhas: ['politica-de-integracao.mjs e papeis.json: quem', 'aprova cada PR e que skills ele exige.'] }),
    cartao({ x: 518, y: 330, w: 394, h: 92, titulo: '.github/workflows/', linhas: ['ci.yml e politica.yml, que roda a política da', 'base do PR, para o PR não afrouxar a regra.'] }),
    cartao({ x: 518, y: 430, w: 394, h: 72, titulo: 'docs/showcase.json', linhas: ['Liga cada seção da documentação ao código.'] }),
    seta('M442,176 H515', [518, 176, 'direita'], [480, 167, 'middle', 'gera']),
    seta('M442,376 H478 V276 H515', [518, 276, 'direita'], [452, 370, null, 'leem']),
    seta('M442,466 H515', [518, 466, 'direita'], [480, 457, 'middle', 'lê']),
    seta('M912,376 H940 V597 H915', [912, 597, 'esquerda']),
    '<text class="rot" transform="translate(952,486) rotate(90)" text-anchor="middle">roda a cada PR</text>',
    cartao({ x: 518, y: 556, w: 394, h: 78, titulo: 'GitHub', linhas: ['O check Política de integração e as etiquetas do PR.'] }),
  ].join('\n');
  diagrama('conteineres.svg', 960, 656, 'O plugin e o repositório do produto', 'C4, nível 2. O plugin fica na máquina; o produto só recebe o que é dele.',
    'Diagrama de contêineres. À esquerda, a cópia instalada do plugin: as skills do método, o núcleo com os harnesses e as referências, os hooks da política e o hook da documentação. À direita, o repositório do produto: CLAUDE.md e processo/, com a lista sensível em processo/aprovacoes.json; .github/scripts/ com a política e papeis.json; .github/workflows/ com o CI e a política, que roda da base do PR; e docs/showcase.json. A skill novo-projeto gera os arquivos do produto. Os hooks da política leem .github/scripts/ e a lista sensível. O hook da documentação lê docs/showcase.json. O CI roda no GitHub a cada PR.', corpo);
}

banner();
contexto();
conteineres();
for (const nome of ['fluxo.svg', 'caminho-do-pr.svg', 'trilhas.svg', 'aprovacao.svg']) restilizar(nome);
restilizar('equipe.svg', botsDaEquipe);
