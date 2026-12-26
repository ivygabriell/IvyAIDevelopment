#!/usr/bin/env node
// Verificador do próprio método: confere se a documentação está completa e consistente.
// Uso: node scripts/verificar.mjs   (sem dependências; roda em qualquer pasta, sem tocar em nenhum projeto)
import { execFileSync, spawnSync } from 'node:child_process';
import { accessSync, chmodSync, constants, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const falhas = [];
let total = 0;
const checar = (nome, ok, detalhe = '') => {
  total += 1;
  if (!ok) falhas.push(`${nome}${detalhe ? ` — ${detalhe}` : ''}`);
};
const ler = (arquivo) => (existsSync(join(RAIZ, arquivo)) ? readFileSync(join(RAIZ, arquivo), 'utf8') : '');
const todosMd = (dir = RAIZ) =>
  readdirSync(dir).flatMap((nome) => {
    if (nome === '.git' || nome === 'node_modules') return [];
    const caminho = join(dir, nome);
    return statSync(caminho).isDirectory() ? todosMd(caminho) : caminho.endsWith('.md') ? [caminho] : [];
  });
const listar = (pasta) =>
  existsSync(join(RAIZ, pasta))
    ? readdirSync(join(RAIZ, pasta)).filter((n) => n.endsWith('.md') && !n.startsWith('_') && n !== 'README.md').sort()
    : [];

// 1) Arquivos obrigatórios
const NUCLEO = [
  'nucleo/01-fluxo-de-ponta-a-ponta.md',
  'nucleo/02-sessoes-e-papeis.md',
  'nucleo/03-skills-e-testes.md',
  'nucleo/04-referencias-e-engenharia-reversa.md',
  'nucleo/05-git-github-e-ci.md',
];
const OBRIGATORIOS = [
  'README.md',
  'VERSION',
  'CHANGELOG.md',
  'CLAUDE.md',
  '.gitignore',
  '.github/workflows/verificar.yml',
  '.github/pull_request_template.md',
  ...NUCLEO,
  'decisoes/_modelo-decisao.md',
  'scripts/verificar.mjs',
  'scripts/novo-projeto.sh',
  'modelos/issue-tarefa.yml',
  'modelos/issue-bug.yml',
  'decisoes/014-fluxo-de-correcao-de-bugs.md',
  'modelos/modelo-requisitos.md',
  'decisoes/015-requisitos-e-telas-antes-do-codigo.md',
  'decisoes/016-processo-fora-da-raiz.md',
  'decisoes/017-agente-designer.md',
  'decisoes/018-reduzir-skills-e-plugins.md',
  'decisoes/019-fluxo-por-impacto.md',
  'decisoes/020-harnesses-agent-skills.md',
  'decisoes/021-agent-skills-como-base.md',
  'modelos/pull_request_template.md',
  'modelos/ci-node.yml',
  'modelos/nova-tarefa.sh',
  'modelos/remover-tarefa.sh',
  'modelos/prompt-builder.md',
  'modelos/prompt-lead.md',
  'modelos/prompt-sessao-do-metodo.md',
  'modelos/prompt-auditoria-de-referencia.md',
  'modelos/modelo-criterios-de-aceite.md',
  'decisoes/023-addy-e-cloudflare-como-fontes.md',
  'modelos/issue-config.yml',
  'modelos/memoria-do-projeto.md',
  'modelos/CLAUDE-projeto.md',
  'modelos/prompt-lead-orca.md',
  'decisoes/006-desenvolvimento-orquestrado-com-o-orca.md',
  'decisoes/024-so-claude-code.md',
  'decisoes/025-agentes-como-personas.md',
  'decisoes/026-matriz-de-verificacao-e-aprovacao.md',
  'decisoes/027-politica-de-integracao.md',
  'decisoes/028-agentes-enxutos-e-penpot.md',
  'decisoes/029-alinhamento-dos-agentes.md',
  'fontes.json',
  'scripts/atualizar-fontes.mjs',
  'decisoes/007-back-com-codex-e-front-com-claude.md',
  'decisoes/008-agentes-especialistas.md',
  'modelos/agentes/_modelo-harness.md',
  'decisoes/010-um-agente-principal-por-projeto.md',
  'decisoes/011-sem-rascunho-fora-dos-cenarios.md',
  'decisoes/012-revalidacao-de-lacunas-e-ponytail.md',
];
for (const arquivo of OBRIGATORIOS) checar(`existe ${arquivo}`, existsSync(join(RAIZ, arquivo)));
// Decisão 013: os arquivos dos papéis têm os nomes em inglês; os antigos não voltam
const ANTIGOS = ['integradora', 'arquitetura', 'back-e-dados', 'design-e-front', 'seguranca', 'produto', 'devops'].flatMap((n) => [`modelos/agentes/${n}.md`, `modelos/referencias/${n}.md`]).concat(['modelos/prompt-sessao-integradora.md', 'modelos/prompt-sessao-trabalhadora.md', 'modelos/prompt-coordenadora-orca.md']);
for (const arquivo of ANTIGOS) checar(`nome antigo não existe: ${arquivo}`, !existsSync(join(RAIZ, arquivo)));
// Decisão 013: fora do histórico, os papéis só têm os nomes novos (Lead, Builders, Architect, Backend, Frontend...)
const HISTORICO = /\/(planos|decisoes)\/|\/CHANGELOG\.md$/;
const ARQUIVOS_VIVOS = [...todosMd(), ...['scripts/novo-projeto.sh', 'modelos/nova-tarefa.sh', 'modelos/remover-tarefa.sh', 'modelos/issue-tarefa.yml', 'modelos/issue-bug.yml', 'modelos/ci-node.yml', '.github/workflows/verificar.yml'].map((f) => join(RAIZ, f))].filter((f) => existsSync(f) && !HISTORICO.test(f));
// Decisão 030: o plugin volta, só com as skills do método; as skills antigas metodo:* continuam proibidas
// Decisão 035: a project-showcase, do próprio método, entra ao lado das quatro que só apontam
const SKILLS_METODO = ['novo-projeto', 'lead', 'atualizar-projeto', 'consultar'];
const SKILLS_PLUGIN = [...SKILLS_METODO, 'project-showcase'];
const integracoesRemovidas = /\bmetodo:(?!(?:novo-projeto|lead|atualizar-projeto|consultar|project-showcase)\b)[a-z-]+|\b(?:engineering|design|figma):[a-z-]+|\b(?:superpowers|ponytail|reverse-engineer-anything|security-review|rea-agents)\b|\borca skills\b|\bfigma-(?:use|generate-[a-z-]+)\b/i;
const comDependenciasRemovidas = ARQUIVOS_VIVOS.filter((f) => integracoesRemovidas.test(readFileSync(f, 'utf8')));
checar('018: o fluxo ativo não reintroduz as integrações removidas', comDependenciasRemovidas.length === 0, comDependenciasRemovidas.map((f) => relative(RAIZ, f)).join(', '));
checar('030: o plugin só distribui as skills do método (as 28 antigas não voltam)', existsSync(join(RAIZ, 'skills')) && readdirSync(join(RAIZ, 'skills')).sort().join(',') === [...SKILLS_PLUGIN].sort().join(','), existsSync(join(RAIZ, 'skills')) ? readdirSync(join(RAIZ, 'skills')).join(', ') : 'sem skills/');
// Decisão 023: só duas fontes de skills, o Agent Skills do Addy e a security-audit da Cloudflare
const FONTES = /^(?:https:\/\/github\.com\/)?(?:addyosmani\/agent-skills|cloudflare\/security-audit-skill)\b/;
const foraDasFontes = ARQUIVOS_VIVOS.filter((f) => [...readFileSync(f, 'utf8').matchAll(/npx\s+skills\s+add\s+(\S+)/g)].some(([, alvo]) => !FONTES.test(alvo)));
checar('023: o fluxo só instala skills do Addy e da Cloudflare', foraDasFontes.length === 0, foraDasFontes.map((f) => relative(RAIZ, f)).join(', '));
const NOMES_ANTIGOS = /\b(integradoras?|trabalhadoras?|coordenadoras?|Back e Dados|Design e Front|back-e-dados|design-e-front)\b/i;
const comNomeAntigo = ARQUIVOS_VIVOS.flatMap((f) => readFileSync(f, 'utf8').split('\n').map((l, i) => (NOMES_ANTIGOS.test(l.replace(/\]\([^)]*decisoes\/[^)]*\)/g, ']')) ? `${f.slice(RAIZ.length + 1)}:${i + 1}` : null)).filter(Boolean));
checar('nomes antigos dos papéis fora do histórico', comNomeAntigo.length === 0, comNomeAntigo.slice(0, 5).join(', '));

// 2) Conteúdo mínimo de cada documento
const readme = ler('README.md');
// 17.6.0: README simples, com quatro imagens do fluxo (SVG acessível, claro e escuro) no lugar dos diagramas Mermaid
{
  const IMAGENS = ['imagens/banner.svg', 'imagens/caminho-do-pr.svg', 'imagens/fluxo.svg', 'imagens/trilhas.svg', 'imagens/equipe.svg', 'imagens/aprovacao.svg'];
  const imagensReadme = [...readme.matchAll(/!\[([^\]]*)\]\((imagens\/[^)]+\.svg)\)/g)].map(([, alt, cam]) => ({ alt, cam }));
  checar('README: mostra o banner e as imagens do fluxo', IMAGENS.every((c) => imagensReadme.some((i) => i.cam === c)), imagensReadme.map((i) => i.cam).join(', '));
  for (const { alt, cam } of imagensReadme) {
    checar(`README: a imagem ${cam} tem texto alternativo que a descreve`, alt.trim().length >= 40);
    const svg = existsSync(join(RAIZ, cam)) ? ler(cam) : '';
    checar(`${cam}: SVG com título e descrição acessíveis`, svg.startsWith('<svg') && svg.includes('role="img"') && /<title[^>]*>[^<]+<\/title>/.test(svg) && /<desc[^>]*>[^<]+<\/desc>/.test(svg));
    checar(`${cam}: legível no tema claro e no escuro`, svg.includes('prefers-color-scheme: dark'));
    checar(`${cam}: sem recurso externo`, svg !== '' && !/(href|src)="https?:/.test(svg));
    checar(`${cam}: textos abertos e fechados`, svg !== '' && (svg.match(/<text\b/g) || []).length === (svg.match(/<\/text>/g) || []).length);
  }
  const textoSvg = (c) => (existsSync(join(RAIZ, c)) ? ler(c).replace(/<[^>]+>/g, ' ') : '');
  const conteudo = {
    'imagens/fluxo.svg': ['Você pede', 'Lead', 'FigCraft', 'Plano', 'Builder', 'Revisão', 'Integra', 'Publica', 'Você aprova', 'aprovo #N'],
    'imagens/banner.svg': ['IvyAIDevelopment', 'aprovo #12', 'main'],
    'imagens/caminho-do-pr.svg': ['A Builder abre o PR', 'O CI confere a política', 'As personas revisam', 'lead-integra', 'precisa-da-sua-aprovacao', 'O hook confere', 'main'],
    'imagens/trilhas.svg': ['Básico', 'Padrão', 'Profundo', 'git revert', 'área sensível'],
    'imagens/equipe.svg': ['Você', 'Lead', 'Designer', 'Builder', 'Auditoria', 'Product', 'Architect', 'Nenhuma sessão abre outra', 'não colidem'],
    'imagens/aprovacao.svg': ['A Lead integra sozinha', 'aprovo #N', 'Segurança', 'Pagamentos', 'Dados', 'Contrato da API', 'Publicação em produção', 'git revert', 'regras', 'CI e infraestrutura', 'precisa-da-sua-aprovacao', 'lead-integra', 'GitHub'],
  };
  for (const [cam, termos] of Object.entries(conteudo)) {
    const t = textoSvg(cam);
    for (const termo of termos) checar(`${cam}: mostra "${termo}"`, t.includes(termo));
  }
  const linhasReadme = readme.split('\n').length;
  checar('README: enxuto, com até 230 linhas', linhasReadme <= 230, `${linhasReadme} linhas`);
  for (const sec of ['## Do pedido ao produto no ar', '## As três trilhas', '## Os papéis', '## A sua aprovação'])
    checar(`README: seção "${sec.slice(3)}"`, readme.includes(sec));
  checar('README: sem diagramas Mermaid (as imagens os substituem)', !readme.includes('```mermaid'));
  checar('CLAUDE.md: a estrutura cita imagens/', ler('CLAUDE.md').includes('imagens/'));
}
checar('README: seção dos 7 princípios', readme.includes('## Os 7 princípios'));
const trechoPrincipios = readme.slice(readme.indexOf('## Os 7 princípios')).split(/\n## (?!Os 7)/)[0];
const principios = trechoPrincipios.split('\n').filter((l) => /^[1-7]\.\s+\*\*/.test(l));
checar('README: 7 princípios numerados', principios.length === 7, `achei ${principios.length}`);
checar('README: instalação em detalhe', readme.includes('## Instalação em detalhe'));
// Seção inteira até o próximo título de nível 2 (os ### de dentro dela continuam incluídos)
const adocao = readme.slice(readme.indexOf('## Instalação em detalhe')).split(/\n## (?!Instalação)/)[0];
checar('README: adoção manda clonar o repositório público do método', adocao.includes('Clone este repositório') && !adocao.includes('privado'));
checar('README: adoção mantém o caminho manual', adocao.includes('scripts/novo-projeto.sh'));
checar('README: adoção orienta sobre o Orca', adocao.includes('https://github.com/stablyai/orca'));
checar('README: adoção explica como atualizar um projeto existente', adocao.includes('### Atualizar um projeto') && adocao.includes('diff preparado'));
// Decisão 013: Lead no Claude e ferramenta padrão por papel; --agente põe todos numa ferramenta só
checar('README: adoção usa só o Claude Code (decisão 024)', adocao.includes('Claude Code') && !/codex/i.test(adocao));
checar('README: adoção sem o back no Codex e o front no Claude (substituído pela decisão 010)', !adocao.includes('Para dividir o back (Codex) e o front (Claude)'));
checar('README: por dentro do repositório', readme.includes('## Por dentro'));
for (const arquivo of NUCLEO) checar(`README aponta para ${arquivo}`, readme.includes(arquivo));
for (const pasta of ['nucleo/', 'decisoes/', 'modelos/', 'scripts/', 'planos/']) checar(`README cita ${pasta}`, readme.includes(pasta));

const fluxo = ler('nucleo/01-fluxo-de-ponta-a-ponta.md');
const cicloAddy = (fluxo.split('## Ciclo do Agent Skills')[1] || '').split('\n## ')[0];
for (const skill of ['spec-driven-development', 'planning-and-task-breakdown', 'incremental-implementation', 'test-driven-development', 'code-review-and-quality', 'git-workflow-and-versioning', 'shipping-and-launch'])
  checar(`fluxo: o ciclo do Agent Skills usa ${skill}`, cicloAddy.includes(`\`${skill}\``));
for (const fase of [0, 1, 2, 3, 7, 8, 9]) checar(`fluxo: Fase ${fase}`, new RegExp(`^## Fase ${fase}\\b`, 'm').test(fluxo));
checar('fluxo: Fases 4 a 6 (executar cada tarefa, decisão 043)', /^## Fases 4 a 6 · Executar cada tarefa/m.test(fluxo));
checar('fluxo: Fase 9 é o fechamento (retrospectiva)', /^## Fase 9 · Fechamento/m.test(fluxo));
checar('fluxo: classificação spike/delimitada/arquitetural', /spike/i.test(fluxo) && /delimitada/i.test(fluxo) && /arquitetural/i.test(fluxo));
const impacto = (fluxo.split('## Impacto da tarefa')[1] || '').split('\n## ')[0];
for (const trilha of ['Básico', 'Padrão', 'Profundo'])
  checar(`fluxo: trilha ${trilha} definida`, impacto.includes(`| **${trilha}** |`));
checar('fluxo: reclassifica quando o risco ou alcance muda', impacto.includes('Reclassifique antes de avançar'));
checar('fluxo: publicação automática tem portão antes do merge', /merge dispara a publicação automática.*autorização vem antes do merge/.test(impacto));
checar('fluxo: portões de aprovação humana', fluxo.includes('## Portões de aprovação'));
// Decisão 013: só o que aciona um gatilho chega à pessoa; o resto a Lead decide e registra
const GATILHOS = ['o que** será construído', 'desfazer', 'usuários reais', 'dinheiro ou muita cota', 'aceita um risco', 'regras do jogo'];
const portoes = (fluxo.split('## Portões de aprovação')[1] || '');
for (const g of GATILHOS) checar(`fluxo: gatilho de aprovação da pessoa (${g})`, portoes.toLowerCase().includes(g.toLowerCase()));
for (const termo of ['na dúvida, sobe para a pessoa', 'Fica com a pessoa', 'Passa para a Lead', 'resumo por marco', 'Aprovações', 'nenhum gatilho'])
  checar(`fluxo: aprovações por gatilho (${termo})`, portoes.toLowerCase().includes(termo.toLowerCase()));
const lead = ler('modelos/agentes/lead.md');
const integracao = (fluxo.split('## Integração direta')[1] || '').split('\n## ')[0];
for (const termo of ['Básico', 'Padrão', 'Profundo', '**Bloqueada:**', '**Aguarda aprovação:**', '**Integração direta:**', 'antes do merge, a publicação declarada no plano aprovado'])
  checar(`fluxo: integração direta cobre ${termo}`, integracao.includes(termo));
checar('agentes/lead: confere o SHA e os gatilhos antes de integrar', ['gatilhos', 'resumo por marco', '--match-head-commit'].every((termo) => lead.includes(termo)));
checar('modelo de PR: campo "Gatilhos de aprovação"', ler('modelos/pull_request_template.md').includes('Gatilhos de aprovação:'));
checar('modelo de PR: registra commit e decisão de integração', ['Commit verificado:', 'Decisão de integração:'].every((termo) => ler('modelos/pull_request_template.md').includes(termo)));
const sessoesTxt = ler('nucleo/02-sessoes-e-papeis.md');
checar('sessões: o merge segue os gatilhos (Orca e sessões divididas)', ((sessoesTxt.split('## Ciclo de uma tarefa')[1] || '').split('\n## ')[0]).includes('gatilho') && ((sessoesTxt.split('## Com o Orca')[1] || '').split('\n### ')[0]).includes('gatilho'));
checar('fluxo: Fase 7 pede a auditoria de segurança antes da primeira publicação, em qualquer modo', ((fluxo.split('## Fase 7')[1] || '').split('## Fase 8')[0]).includes('security-audit'));
checar('fluxo: Fase 2 modela riscos com security-and-hardening', ((fluxo.split('## Fase 2')[1] || '').split('## Fase 3')[0]).includes('security-and-hardening') && ((fluxo.split('## Fase 2')[1] || '').split('## Fase 3')[0]).includes('mapa de riscos'));

const sessoes = ler('nucleo/02-sessoes-e-papeis.md');
for (const termo of ['## Quando abrir uma Builder', 'Lead', 'Builder', '## Modos de falha'])
  checar(`sessões: ${termo}`, sessoes.includes(termo));
checar('039: sessões sem limite fixo, uma Builder por issue pronta, limitadas pela colisão e pela cota', ['Sem limite fixo de sessões', 'issue pronta', 'não colide', 'ponto quente', 'O limite é a cota'].every((t) => sessoes.includes(t)) && !sessoes.includes('No máximo **4 sessões**') && !sessoes.includes('Uma Builder por vez'));
checar('039: modos de falha cobrem a cota esgotada com várias sessões', sessoes.includes('primeiro aviso de limite'));
checar('039: a medição anota as sessões em paralelo e as colisões', /\*\*Medição\.\*\*[^\n]*sessões em paralelo[^\n]*colisões/.test(sessoes));
checar('039: a faixa de portas das tarefas cobre 90 worktrees (3010 a 3099)', sessoes.includes('de 3010 a 3099') && ler('modelos/nova-tarefa.sh').includes('inicio + 90'));
for (const termo of ['## Com o Orca', 'Lead', 'orchestration worker-start', 'gate-create', 'orchestration ask'])
  checar(`sessões: modo Orca (${termo})`, sessoes.includes(termo));
checar('fluxo: Orca como modo de execução na Fase 3', (fluxo.split('## Fase 3')[1] || '').split('\n## ')[0].includes('Orca'));
checar('fluxo: Fase 9 consulta as conversas do Orca', (fluxo.split('## Fase 9')[1] || '').includes('orca search'));
checar('git/GitHub/CI: worktrees pelo Orca', ler('nucleo/05-git-github-e-ci.md').includes('orca worktree create'));
const promptCoord = ler('modelos/prompt-lead-orca.md');
checar('prompt da Lead do Orca: não diz que a Lead é sempre Claude', !/sempre Claude/i.test(promptCoord));
const secaoFerramentas = (sessoes.split('### Claude Code e passagens')[1] || '').split('\n### ')[0];
for (const termo of ['claude-opus-5-6', 'tabela de sessões', 'contrato da API', 'cota', 'comenta na issue onde parou', 'mesma branch', 'revisão independente'])
  checar(`sessões: Claude Code e passagens (${termo})`, secaoFerramentas.includes(termo));
const regraAntiga = ARQUIVOS_VIVOS.flatMap((f) => readFileSync(f, 'utf8').split('\n').map((l, i) => (/nunca as duas|nunca os dois|Agente principal:|um agente principal|uma ferramenta por projeto/i.test(l) ? `${f.slice(RAIZ.length + 1)}:${i + 1}` : null)).filter(Boolean));
checar('regra de um agente principal fora do histórico (decisão 013)', regraAntiga.length === 0, regraAntiga.slice(0, 5).join(', '));
// Decisão 037: o modelo das sessões é o claude-opus-5-6; o 5.5 só fica no histórico
const modeloAntigo = ARQUIVOS_VIVOS.flatMap((f) => readFileSync(f, 'utf8').split('\n').map((l, i) => (l.includes('claude-opus-5-' + '5') ? `${f.slice(RAIZ.length + 1)}:${i + 1}` : null)).filter(Boolean));
checar('modelo antigo fora do histórico (decisão 037)', modeloAntigo.length === 0, modeloAntigo.slice(0, 5).join(', '));
// Decisão 037: a Lead usa o Opus 5.6; as outras sessões e os subagentes seguem a tabela da Lead, pela trilha; sem Fable
const leadH = ler('modelos/agentes/lead.md');
const tabelaModelos = (leadH.split('### 4. Abra as sessões')[1] || '').split('\n### ')[0];
checar('Lead: tabela de modelos pela trilha (Básico, Padrão, Profundo) com Opus 5.6, Sonnet 5.6 e Haiku 5.5', ['| Papel | Básico | Padrão | Profundo |', 'claude-opus-5-6', 'claude-sonnet-5-6', 'claude-haiku-5-5'].every((t) => tabelaModelos.includes(t)));
checar('Lead: cada célula da tabela de modelos traz modelo e esforço (low, medium ou high)', tabelaModelos.split('\n').filter((l) => /^\| (?!Papel|---)/.test(l) && l.split('|').length === 6).every((l) => l.split('|').slice(2, 5).every((c) => /não entram/.test(c) || /`claude-[a-z0-9-]+`, `(low|medium|high)`/.test(c))));
checar('Lead: a tabela de sessões não repete o esforço (fica na tabela de modelos)', !tabelaModelos.includes('| Papel | Tipo | Esforço | Worktree |'));
checar('Lead: a Auditoria e o security-auditor ficam sempre no Opus 5.6', /\| Auditoria \|[^\n]*claude-opus-5-6[^\n]*\|[^\n]*claude-opus-5-6[^\n]*\|[^\n]*claude-opus-5-6/.test(tabelaModelos) && /\| `security-auditor` \|[^\n]*claude-opus-5-6/.test(tabelaModelos));
checar('Lead: o modelo segue a trilha, sobe quando trava e fica registrado na issue', ['sobe de trilha', 'duas tentativas', 'registre na issue o modelo'].every((t) => tabelaModelos.includes(t)));
checar('Builder: duas tentativas sem avanço param e voltam à Lead (decisão 037)', ler('modelos/agentes/builder.md').includes('Duas tentativas na mesma causa sem avanço'));
const comFable = ARQUIVOS_VIVOS.filter((f) => /claude-fable|\bFable\b/.test(readFileSync(f, 'utf8')) && !/o método não usa o Fable/i.test(readFileSync(f, 'utf8')));
checar('nenhum arquivo ativo usa o Fable (decisão 037)', comFable.length === 0, comFable.map((f) => f.slice(RAIZ.length + 1)).join(', '));
checar('Lead: diz que o método não usa o Fable', tabelaModelos.includes('O método não usa o Fable'));
const issueModelo = ler('modelos/issue-tarefa.yml');
checar('issue: campo "Plano e passo" (a issue basta numa passagem)', issueModelo.includes('label: Plano e passo'));
checar('memória do projeto: anota a ferramenta e as passagens por tarefa', ler('modelos/memoria-do-projeto.md').includes('passagens'));
checar('sessões: sem o modo back no Codex e front no Claude (substituído pela decisão 010)', !sessoes.includes('### Back e front com agentes diferentes'));
checar('sessões: não diz que a Lead é sempre Claude', !/sempre Claude/i.test(sessoes) && !sessoes.includes('A Lead e os agentes são Claude Code'));
checar('decisão 007 substituída pela 010', ler('decisoes/007-back-com-codex-e-front-com-claude.md').includes('substituída por [010]'));
checar('decisão 008: a ferramenta por tema substituída pela 010', ler('decisoes/008-agentes-especialistas.md').includes('decisão 010'));

// Cada papel usa a estrutura das personas do Agent Skills e acrescenta os limites do método.
// Decisão 025: a anatomia das personas do Addy (abordagem, resposta, regras numeradas e composição)
const HARNESS_PARTES = ['## Abordagem', '## Formato da resposta', '## Regras', '## Composição'];
// Decisão 028: cinco harnesses. Backend, Frontend e Ops viram o Builder; o Security sai
const HARNESSES = ['lead', 'architect', 'designer', 'product', 'builder'];
const HARNESS_PROPRIO = {
  architect: ['contrato da API', 'portão', 'mapa de riscos', '`security-and-hardening`', 'STRIDE', 'processo/seguranca.md', 'guia que a Lead aplica'],
  builder: ['contrato da API', 'design system', 'processo/telas/', 'accessibility-auditor', 'web-performance-auditor', 'merge_ready', 'recuperação', 'branch da tarefa', 'não abre outras sessões', 'fatos para quem mantém', 'mobile-first', '## Mapa de cenários'],
  designer: ['processo/telas/', 'tokens.json', 'design system', 'não tem Builders', 'nunca escreve código do produto', 'do token à tela', 'processo/telas/design-system.md', 'FigCraft', 'variable.export', 'DTCG'],
  product: ['critérios de aceite', 'entrevista', 'guia que a Lead aplica'],
  lead: ['gate-create', 'gate-resolve', 'code-reviewer', 'test-engineer', 'Básico', 'Padrão', 'Profundo'],
};
const partesEmOrdem = (texto) =>
  JSON.stringify((texto.match(/^## .+$/gm) || []).filter((h) => HARNESS_PARTES.includes(h))) === JSON.stringify(HARNESS_PARTES);
const modeloHarness = ler('modelos/agentes/_modelo-harness.md');
checar('agentes: modelo segue a estrutura de persona', partesEmOrdem(modeloHarness) && modeloHarness.startsWith('---\nname:') && modeloHarness.includes('Você é') && modeloHarness.includes('**Chame diretamente quando:**'));
checar('agentes: modelo cita as personas de referência', modeloHarness.includes('github.com/addyosmani/agent-skills/'));
function checarHarness(nome) {
  const arquivo = `modelos/agentes/${nome}.md`;
  const texto = ler(arquivo);
  checar(`agentes: existe ${arquivo}`, texto.length > 0);
  checar(`agentes/${nome}: seções de persona em ordem`, partesEmOrdem(texto));
  checar(`agentes/${nome}: frontmatter com nome, descrição e gatilho`, new RegExp(`^---\\nname: ${nome}\\ndescription: [^\\n]+\\n---\\n`).test(texto));
  checar(`agentes/${nome}: sem selo de rascunho (decisão 011)`, !texto.includes('**Maturidade:**'));
  for (const termo of ['## Regras', '## Composição', `modelos/referencias/${nome}.md`])
    checar(`agentes/${nome}: ${termo}`, texto.includes(termo));
  const cabecalho = texto.split('\n## ')[0];
  checar(`agentes/${nome}: sem Codex e sem cabeçalho de ferramenta (modelo e esforço ficam no adaptador da Lead)`, !/codex|gpt-6/i.test(texto) && !texto.includes('**Ferramenta:**') && !texto.includes('**Esforço:**'));
  checar(`agentes/${nome}: abre com um parágrafo de identidade (Você é ...)`, /\n# [^\n]+\n\nVocê é /.test(texto));
  const resposta = (texto.split('## Formato da resposta')[1] || '').split('\n## ')[0];
  checar(`agentes/${nome}: o formato da resposta traz um modelo em markdown`, resposta.includes('```markdown'));
  const regrasNum = (texto.split('## Regras')[1] || '').split('\n## ')[0];
  checar(`agentes/${nome}: regras numeradas`, /^1\. /m.test(regrasNum) && /^2\. /m.test(regrasNum));
  const compo = (texto.split('## Composição')[1] || '');
  checar(`agentes/${nome}: composição no formato do Addy (chame diretamente, chame por, não chame de outra sessão)`, ['**Chame diretamente quando:**', '**Chame por:**', '**Não chame de outra sessão.**'].every((t) => compo.includes(t)));
  checar(`agentes/${nome}: lê o CLAUDE.md do projeto`, texto.includes('CLAUDE.md') && !texto.includes('AGENTS.md'));
  const comandos = texto.split('\n').filter((l) => l.includes('worker-start --') || /^\s*\| .* \| `--agent/.test(l));
  checar(`agentes/${nome}: abre sessões no Claude Code com um modelo da tabela (decisão 037)`, comandos.every((l) => /--agent claude --model (claude-opus-5-6|claude-sonnet-5-6|<modelo>) /.test(l)), comandos.find((l) => !/--agent claude --model (claude-opus-5-6|claude-sonnet-5-6|<modelo>) /.test(l)) || '');
  if (nome === 'lead') checar('agentes/Lead: integra e cria portões (gh pr merge, gate-create)', texto.includes('gh pr merge') && texto.includes('gate-create'));
  else checar(`agentes/${nome}: nunca integra e fala pelo Orca (orca orchestration)`, /nunca integra/i.test(texto) && texto.includes('orca orchestration'));
  checar(`agentes/${nome}: sem links relativos (o harness vai para dentro do projeto)`, !/\]\((?!https?:)/.test(texto));
  for (const termo of HARNESS_PROPRIO[nome] || []) checar(`agentes/${nome}: ${termo}`, texto.includes(termo));
  const regras = (texto.split('## Regras')[1] || '').split('\n## ')[0];
  const composicao = (texto.split('## Composição')[1] || '').split('\n## ')[0];
  if (nome !== 'lead') {
    checar(`agentes/${nome}: nunca integra segundo as regras`, /nunca integra/i.test(regras));

    checar(`agentes/${nome}: a tabela de sessões da Lead dá o tipo e a worktree do papel`, new RegExp(`^\\| ${nome[0].toUpperCase() + nome.slice(1)} \\| [^|]+ \\| \`${nome}(-<N>-<slug>)?\` \\|$`, 'm').test(lead));
    checar(`agentes/${nome}: a tabela de modelos da Lead dá modelo e esforço do papel nas três trilhas (decisão 037)`, new RegExp(`^\\| ${nome[0].toUpperCase() + nome.slice(1)}[^|]* \\|( [^|]*\`claude-[a-z0-9-]+\`, \`(low|medium|high)\`[^|]* \\|){3}$`, 'm').test(lead));
    checar(`agentes/${nome}: não abre sessões (orquestração de um nível, decisão 023)`, !texto.includes('worker-start'));
    checar(`agentes/${nome}: sobe a decisão com orca orchestration send --type escalation`, composicao.includes('--type escalation'));
    checar(`agentes/${nome}: manda memória e consumo à Lead (--type status), sem escrever na memória do projeto`, texto.includes('--type status') && !/grava o estado na memória|Anota o consumo/.test(texto));
  } else {
    checar('agentes/Lead: grava as notas que as sessões mandam', texto.includes('notas que as sessões mandam'));
    checar('agentes/Lead: abre cada especialista na worktree filha da principal (sem --worktree current nem new-top-level)', !texto.includes('--worktree current') && !texto.includes('new-top-level'));
  }
}
for (const nome of HARNESSES) checarHarness(nome);
// Decisões 013 e 023: a Lead abre cada Builder com papel, issue, resumo e ferramenta no nome; a worktree fica curta
const comandosLead = lead.split('\n').filter((l) => l.includes('worker-start --'));
checar('agentes/lead: abre a Builder com --name builder-<N>-<slug> e --display-name "Builder #<N> · <resumo>"', comandosLead.some((l) => l.includes('--name builder-<N>-<slug>') && l.includes('--display-name "Builder #<N> · <resumo>"') && l.includes('modelos/agentes/builder.md')));
checar('agentes/lead: usa worktree filha e nome do papel ao iniciar especialista', comandosLead.some((l) => ['--worktree new-child', '--display-name <Papel>', 'modelos/agentes/<papel>.md'].every((termo) => l.includes(termo))));
checar('agentes/lead: nenhum comando pendura sessão em outra (sem --parent)', comandosLead.length >= 2 && comandosLead.every((l) => !l.includes('--parent')));
checar('sessões: nome da Builder (Builder #<issue> · <resumo>) e a issue como identidade única', sessoes.includes('Builder #<issue> · <resumo>`') && sessoes.includes('identidade única') && sessoes.includes('`builder-12-login`, branch `builder/12-login`'));
const subsecaoEsp = (sessoes.split('### Sessões e harnesses')[1] || '').split('\n## ')[0];
for (const termo of ['modelos/agentes/', 'Nested worker depth = 1', 'um nível', 'guia que a Lead aplica', 'Limite de sessões', 'filha da worktree principal'])
  checar(`sessões: com agentes especialistas (${termo})`, subsecaoEsp.includes(termo));
checar('fluxo: a Fase 3 diz que toda sessão segue o seu harness', (fluxo.split('## Fase 3')[1] || '').split('\n## ')[0].includes('harness'));
for (const termo of ['modelos/agentes/', 'Nested worker depth'])
  checar(`README: modo com agentes especialistas (${termo})`, readme.includes(termo));

const testes = ler('nucleo/03-skills-e-testes.md');
for (const termo of ['## Revisão de segurança', 'security-and-hardening', 'security-auditor', 'Fase 2', 'Fase 7', 'escopo', 'processo/seguranca.md', '## Testes: micro e macro', '## Verificação no navegador'])
  checar('testes e auditoria: ' + termo, testes.toLowerCase().includes(termo.toLowerCase()));
checar('Architect: faz o mapa de riscos com security-and-hardening desde o desenho (decisão 028)', ler('modelos/agentes/architect.md').includes('desde o primeiro mapa de riscos'));
checar('referências do Architect: skill e persona de segurança do Addy', ['security-and-hardening', 'security-auditor'].every((p) => ler('modelos/referencias/architect.md').includes(p)));

const refs = ler('nucleo/04-referencias-e-engenharia-reversa.md');
for (const termo of ['## Quando usar a engenharia reversa', 'Não copie', 'título exato', 'curl', '## Passo a passo para um site público', '## Limites legais e éticos', 'observação', 'inferência'])
  checar(`referências: ${termo}`, refs.includes(termo));

const git = ler('nucleo/05-git-github-e-ci.md');
for (const termo of ['Conventional Commits', 'gh api -X PUT', 'required_status_checks', '## Proteção da main', '## Worktrees', '## Higiene de dados pessoais'])
  checar(`git/GitHub/CI: ${termo}`, git.includes(termo));

for (const arquivo of NUCLEO) {
  const palavras = ler(arquivo).split(/\s+/).filter(Boolean).length;
  checar(`${arquivo}: tem corpo suficiente`, palavras >= 350, `${palavras} palavras`);
}

// 2b) Estrutura e decisões
for (const pasta of ['licoes', 'casos', 'cases', 'cenarios', '.superpowers'])
  checar(`estrutura: pasta ${pasta} removida`, !existsSync(join(RAIZ, pasta)));
const referenciasRemovidas = ARQUIVOS_VIVOS.filter((f) => /\b(?:licoes|casos|cases|cenarios)\/|gerar-indice-licoes|nada entra sem um caso real|cenários aplicados/i.test(readFileSync(f, 'utf8')));
checar('estrutura: fluxo ativo sem dependências das áreas removidas', referenciasRemovidas.length === 0, referenciasRemovidas.map((f) => relative(RAIZ, f)).join(', '));

const arquivosDecisao = listar('decisoes');
checar('decisões: pelo menos 4 registradas', arquivosDecisao.length >= 4, `achei ${arquivosDecisao.length}`);
for (const h of ['**Data:**', '## Contexto', '## Decisão', '## Consequências']) checar(`decisoes/_modelo-decisao.md: ${h}`, ler('decisoes/_modelo-decisao.md').includes(h));
arquivosDecisao.forEach((nome, i) => {
  const t = ler(`decisoes/${nome}`);
  checar(`decisoes/${nome}: nome NNN-slug`, /^\d{3}-[a-z0-9-]+\.md$/.test(nome));
  checar(`decisoes/${nome}: numeração sequencial`, nome.startsWith(String(i + 1).padStart(3, '0')));
  for (const h of ['**Data:**', '## Contexto', '## Decisão', '## Consequências']) checar(`decisoes/${nome}: ${h}`, t.includes(h));
});

const versao = ler('VERSION').trim();
checar('VERSION: semver X.Y.Z', /^\d+\.\d+\.\d+$/.test(versao), versao);
checar('CHANGELOG: tem a versão atual', ler('CHANGELOG.md').includes(`## ${versao}`));
// Decisão 013: versão 4.0.0, a decisão registrada e as decisões antigas apontando para ela
const d013 = ler('decisoes/013-lead-e-builders-com-codex-e-claude.md');
checar('decisão 013: existe, aceita sem caso real', d013.includes('**Status:** aceita') && d013.includes('sem caso real'));
for (const n of ['001-sessoes-divididas-integradora-e-trabalhadoras', '007-back-com-codex-e-front-com-claude', '008-agentes-especialistas', '010-um-agente-principal-por-projeto'])
  checar(`decisão ${n.slice(0, 3)}: o status aponta para a decisão 013`, ((ler(`decisoes/${n}.md`).match(/^\*\*Status:\*\*.*$/m) || [''])[0]).includes('013-lead-e-builders-com-codex-e-claude.md'));
checar('VERSION: 4.0.0 ou maior (decisão 013)', Number(versao.split('.')[0]) >= 4, versao);
// Decisão 014: o ciclo de um bug, do registro ao aprendizado
const bugForm = ler('modelos/issue-bug.yml');
for (const id of ['aconteceu', 'esperado', 'reproduzir', 'onde', 'evidencia'])
  checar(`issue de bug: campo obrigatório ${id}`, bugForm.split('  - type:').some((b) => b.includes(`id: ${id}\n`) && b.includes('required: true')));
checar('issue de bug: rótulo bug e a triagem da Lead', bugForm.includes('labels: ["bug"]') && bugForm.includes('Lead'));
const cicloBug = (ler('nucleo/02-sessoes-e-papeis.md').split('## Ciclo de um bug')[1] || '').split('\n## ')[0];
for (const termo of ['issue de bug', 'incidente', 'gatilho', 'causa raiz', 'falha por causa do bug', 'fora do escopo', 'issue nova', 'revisão independente', 'comportamento combinado', 'Correção urgente', 'reverter', 'memória do projeto'])
  checar(`sessões: ciclo de um bug (${termo})`, cicloBug.includes(termo));
checar('ciclo de um bug: a Lead não passa um bug à frente do que a pessoa priorizou', cicloBug.includes('prioridade já aprovada') && !cicloBug.includes('sem perguntar'));
for (const id of ['impacto', 'arquivos_permitidos', 'arquivos_proibidos'])
  checar(`issue de bug: campo ${id} que a Lead preenche antes de entregar`, bugForm.includes(`id: ${id}\n`));
checar('ciclo de um bug: a Lead completa a issue antes de entregar à Builder', cicloBug.includes('arquivos permitidos e proibidos') && cicloBug.toLowerCase().includes('antes de entregar'));
checar('CLAUDE.md do projeto: bug fora do escopo vira issue nova', ler('modelos/CLAUDE-projeto.md').includes('fora do escopo'));
checar('agentes/lead: faz a triagem dos bugs', ler('modelos/agentes/lead.md').includes('triagem dos bugs'));
checar('decisão 014: aceita sem caso real', ler('decisoes/014-fluxo-de-correcao-de-bugs.md').includes('sem caso real'));
// Revisão final da 4.0.0: o que ainda contradizia os portões por gatilho
checar('agentes/lead: merge sem gatilho não vai mais à pessoa (parte 8)', !ler('modelos/agentes/lead.md').includes('sempre por um portão: merge,'));
checar('CLAUDE.md do projeto: integrar PR sem gatilho não pede confirmação', !ler('modelos/CLAUDE-projeto.md').includes('push, abrir ou integrar PR, deploy') && ler('modelos/CLAUDE-projeto.md').includes('gatilho'));
for (const p of ['modelos/agentes/architect.md'])
  checar(`${p}: mudança aditiva no contrato fica com a Lead; a que quebra, com a pessoa`, ler(p).includes('aditiva') && ler(p).includes('quebra'));
checar('A documentação técnica aponta para a decisão de usar só o Claude Code', ler('imagens/src/pdf/tecnica/decisions.md').includes('decisoes/024-so-claude-code.md'));
const issueReq = ler('modelos/issue-tarefa.yml').split('  - type:');
for (const id of ['impacto'])
  checar(`issue: campo ${id} obrigatório`, issueReq.some((b) => b.includes(`id: ${id}\n`) && b.includes('required: true')));
checar('issue: plano pode ficar em branco', issueReq.some((b) => b.includes('id: plano\n') && !b.includes('required: true')));
checar('issue: dependências podem ser registradas', issueReq.some((b) => b.includes('id: dependencias\n')));
checar('fluxo: a Fase 3 diz que todas as sessões rodam no Claude Code', (fluxo.split('## Fase 3')[1] || '').split('\n## ')[0].includes('Todas as sessões rodam no Claude Code'));
checar('README: a Lead abre na ferramenta da linha Lead: do projeto', !ler('README.md').includes('num agente Claude Code: ela distribui'));
const FRASES_RUINS = ['Architect de agentes', '### Security e dados', 'Da Security', 'a Lead ou a Lead', 'o Architect, dona', '**Contrato da API:** dona', '9. **Security:**'];
const ruins = ARQUIVOS_VIVOS.flatMap((f) => { const t = readFileSync(f, 'utf8'); return FRASES_RUINS.filter((x) => t.includes(x)).map((x) => `${f.slice(RAIZ.length + 1)}: ${x}`); });
checar('troca de nomes sem frases quebradas (assunto virou papel, concordância, duplicação)', ruins.length === 0, ruins.join('; '));
// Decisão 015: requisitos descritos pelo Product e identidade e telas no Figma, registradas em processo/telas/, antes do código
const modReq = ler('modelos/modelo-requisitos.md');
for (const termo of ['R-01', 'História', 'Regras de negócio', 'Casos de erro', 'Critérios de aceite', 'Dependências', 'Telas', 'Valor', 'Esforço', 'Risco', 'Prioridade proposta'])
  checar(`modelo de requisitos: ${termo}`, modReq.includes(termo));
const fase2 = (fluxo.split('## Fase 2')[1] || '').split('## Fase 3')[0];
for (const termo of ['requisitos', 'identidade', 'todas as telas', 'processo/telas/', 'antes do plano'])
  checar(`fluxo: a Fase 2 cobre ${termo}`, fase2.includes(termo));
checar('aprovações: tela nova não fica mais com a Lead; todas as telas são da pessoa', !portoes.includes('Telas seguintes') && portoes.includes('todas as telas'));
const harnessProduct = ler('modelos/agentes/product.md');
checar('agentes/product: escreve as fichas R-xx com o peso', harnessProduct.includes('processo/requisitos.md') && harnessProduct.includes('R-') && harnessProduct.includes('peso'));
const harnessFront = ler('modelos/agentes/builder.md');
checar('agentes/builder: na interface, só constrói a partir das telas do Designer registradas em processo/telas/ (decisão 017)', ['Designer', 'processo/telas/', 'tokens.json'].every((t) => harnessFront.includes(t)));
const harnessDes = ler('modelos/agentes/designer.md');
checar('agentes/designer: identidade e todas as telas aprovadas antes de qualquer código, registradas em processo/telas/', ['processo/telas/', 'antes do código', 'capturas', 'tokens.json'].every((t) => harnessDes.includes(t)));
for (const form of ['modelos/issue-tarefa.yml', 'modelos/issue-bug.yml'])
  checar(`${form}: campo obrigatório requisitos`, ler(form).split('  - type:').some((b) => b.includes('id: requisitos\n') && b.includes('required: true')));
checar('modelo de PR: requisitos atendidos e telas conferidas', ler('modelos/pull_request_template.md').includes('Requisitos atendidos') && ler('modelos/pull_request_template.md').includes('processo/telas/'));
for (const p of ['modelos/CLAUDE-projeto.md'])
  checar(`${p}: nenhuma tela codada sem estar aprovada em processo/telas/; mudança de desenho vem antes do código`, ler(p).includes('processo/telas/') && ler(p).includes('antes do código'));
checar('decisão 015: aceita sem caso real', ler('decisoes/015-requisitos-e-telas-antes-do-codigo.md').includes('sem caso real'));
// Revisão da 5.0.0
checar('sessões: a especificação da tarefa leva os requisitos e as telas', (sessoes.split('**Ciclo de uma tarefa:**')[1] || '').slice(0, 600).includes('requisitos (R-xx)'));
checar('fluxo: o portão da Fase 2 só exige identidade e telas com interface', /\(com interface\)/.test((fase2.split('- **Portão:**')[1] || '').split('\n')[0]));
checar('sessões: o Builder entra em tarefa de construção (API, interface, CI)', /\| Builder \|.*\| em tarefa de construção/.test(sessoes));
checar('modelo de requisitos: sem link relativo (é copiado para processo/requisitos.md)', !/\]\((?!https?:)[^)]+\)/.test(modReq));
checar('VERSION: 5.0.0 ou maior (decisão 015)', Number(versao.split('.')[0]) >= 5, versao);
checar('VERSION: 7.0.0 ou maior (agente Designer, decisão 017)', Number(versao.split('.')[0]) >= 7, versao);
const designerTxt = ler('modelos/agentes/designer.md');
const frontendTxt = ler('modelos/agentes/builder.md');
checar('017: o Designer cria identidade e telas; o Frontend só constrói a partir do registro', designerTxt.includes('identidade') && !frontendTxt.includes('Criar a identidade e as telas no Figma') && frontendTxt.includes('Designer') && !/use_figma/.test(frontendTxt));
checar('017: o Designer não integra, não tem Builders e não codifica', /nunca integra/i.test(designerTxt) && designerTxt.includes('não tem Builders') && designerTxt.includes('nunca escreve código'));
const fluxo01 = ler('nucleo/01-fluxo-de-ponta-a-ponta.md');
checar('017: o Designer sempre pede referências à pessoa (pela Lead) antes de criar, e não cria sem elas', designerTxt.includes('Sempre pede referências antes de criar') && designerTxt.includes('não começa a identidade sem as referências') && fluxo01.includes('referências da pessoa'));
checar('017: ordem referências → identidade → telas nos formatos desejados', designerTxt.includes('referências → identidade → telas') && fluxo01.includes('referências → identidade → telas') && designerTxt.includes('formatos'));
checar('017: mobile-first quando há celular (Designer, skill de telas e núcleo 01)', /mobile-first/i.test(designerTxt) && /mobile-first/i.test(fluxo01) && /mobile-first/i.test(harnessFront));
checar('017: núcleo 02 lista o Designer na tabela dos agentes', ler('nucleo/02-sessoes-e-papeis.md').includes('| Designer |'));
checar('VERSION: 3.0.0 ou maior (um agente principal por projeto, decisão 010)', versao.split('.').map(Number).reduce((acc, n, i) => acc || (n !== [3, 0, 0][i] ? (n > [3, 0, 0][i] ? 'maior' : 'menor') : ''), '') !== 'menor', versao);

const claude = ler('CLAUDE.md').toLowerCase();
for (const termo of ['## Objetivo deste repositório', '## Como esta sessão trabalha', '## Estrutura', '## Como acrescentar', 'scripts/verificar.mjs', 'não toque', 'responda em português'])
  checar(`CLAUDE.md: ${termo}`, claude.includes(termo.toLowerCase()));
checar('prompt da sessão do método aponta para o CLAUDE.md', ler('modelos/prompt-sessao-do-metodo.md').includes('CLAUDE.md'));
const workflow = ler('.github/workflows/verificar.yml');
for (const termo of ['actions/checkout@v4', 'actions/setup-node@v4', 'node scripts/verificar.mjs', 'permissions:'])
  checar(`workflow verificar.yml: ${termo}`, workflow.includes(termo));

// 3) Modelos e scripts
for (const script of ['modelos/nova-tarefa.sh', 'modelos/remover-tarefa.sh', 'scripts/novo-projeto.sh']) {
  const caminho = join(RAIZ, script);
  if (!existsSync(caminho)) continue;
  try {
    accessSync(caminho, constants.X_OK);
    checar(`${script} é executável`, true);
  } catch {
    checar(`${script} é executável`, false);
  }
  try {
    execFileSync('bash', ['-n', caminho]);
    checar(`${script} tem sintaxe válida`, true);
  } catch {
    checar(`${script} tem sintaxe válida`, false);
  }
}
const form = ler('modelos/issue-tarefa.yml');
for (const id of ['objetivo', 'criterios', 'arquivos_permitidos', 'arquivos_proibidos', 'testes_micro', 'testes_macro'])
  checar(`formulário de tarefa tem ${id}`, new RegExp(`id:\\s*${id}\\b`).test(form));
const ci = ler('modelos/ci-node.yml');
for (const termo of ['actions/checkout@v4', 'actions/setup-node@v4', 'npm ci', 'permissions:', 'concurrency:'])
  checar(`ci-node.yml: ${termo}`, ci.includes(termo));
// Sem package.json (projeto recém-criado), o CI pula os passos de Node e avisa
const passosCi = ci.split(/\n(?=      - )/).slice(1);
const passosNode = passosCi.filter((p) => /setup-node|npm /.test(p));
checar('ci-node.yml: confere se a stack já foi definida (package.json) e avisa', /id:\s*stack\b/.test(ci) && ci.includes('-f package.json') && ci.includes('::warning::'));
checar('ci-node.yml: todos os passos de Node dependem da stack definida', passosNode.length >= 5 && passosNode.every((p) => p.includes("if: steps.stack.outputs.definida == 'sim'")), `passos de Node: ${passosNode.length}`);
const prTemplate = ler('modelos/pull_request_template.md');
for (const termo of ['Impacto e motivo:', '## Aceite e evidências', '## Validação da Lead'])
  checar(`modelo de PR: ${termo}`, prTemplate.includes(termo));

// 3b) Os scripts funcionam de verdade (em repositórios temporários)
{
  const nova = join(RAIZ, 'modelos/nova-tarefa.sh');
  const remover = join(RAIZ, 'modelos/remover-tarefa.sh');
  const base = mkdtempSync(join(tmpdir(), 'metodo-'));
  const ident = { GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@exemplo.com', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@exemplo.com' };
  const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', env: { ...process.env, ...ident } }).trim();
  try {
    const origem = join(base, 'origem.git');
    const repo = join(base, 'projeto');
    const tarefas = join(base, 'tarefas');
    git(base, 'init', '--bare', '-b', 'main', origem);
    git(base, 'clone', origem, repo);
    git(repo, 'switch', '-c', 'main');
    writeFileSync(join(repo, 'README.md'), 'teste\n');
    git(repo, 'add', '.');
    git(repo, 'commit', '-m', 'init');
    git(repo, 'push', '-u', 'origin', 'main');
    const rodar = (script, args) => spawnSync('bash', [script, ...args], { cwd: repo, encoding: 'utf8', env: { ...process.env, ...ident, SKIP_INSTALL: '1', WORKTREES_DIR: tarefas } });

    const invalido = rodar(nova, ['coisa', 'menu']);
    checar('nova-tarefa.sh recusa tipo inválido', invalido.status !== 0 && /feat, fix, chore/.test(invalido.stderr));
    const criada = rodar(nova, ['fix', 'menu-mobile', '3019']);
    const pasta = join(tarefas, 'fix-menu-mobile');
    checar('nova-tarefa.sh cria a worktree', criada.status === 0 && existsSync(pasta), criada.stderr);
    if (existsSync(pasta)) {
      checar('nova-tarefa.sh cria a branch certa', git(pasta, 'rev-parse', '--abbrev-ref', 'HEAD') === 'fix/menu-mobile');
      checar('nova-tarefa.sh parte da main do remoto', git(pasta, 'rev-parse', 'HEAD') === git(repo, 'rev-parse', 'origin/main'));
      checar('nova-tarefa.sh informa a pasta e a porta', criada.stdout.includes(pasta) && criada.stdout.includes('3019'));
    }
    checar('nova-tarefa.sh não sobrescreve tarefa existente', rodar(nova, ['fix', 'menu-mobile']).status !== 0);
    if (existsSync(pasta)) {
      writeFileSync(join(pasta, 'sujeira.txt'), 'x');
      checar('remover-tarefa.sh recusa worktree suja', rodar(remover, ['fix', 'menu-mobile']).status !== 0 && existsSync(pasta));
      rmSync(join(pasta, 'sujeira.txt'));
      checar('remover-tarefa.sh remove worktree limpa', rodar(remover, ['fix', 'menu-mobile']).status === 0 && !existsSync(pasta));
    }
  } catch (erro) {
    checar('scripts de worktree: teste funcional rodou até o fim', false, String(erro).slice(0, 160));
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
}

{
  // novo-projeto.sh: copia os modelos, carimba a versão do método e nunca sobrescreve
  const novo = join(RAIZ, 'scripts/novo-projeto.sh');
  const base = mkdtempSync(join(tmpdir(), 'metodo-np-'));
  try {
    const alvo = join(base, 'meu-projeto');
    mkdirSync(alvo);
    const rodar = (...args) => spawnSync('bash', [novo, ...args], { encoding: 'utf8' });
    checar('novo-projeto.sh sem argumentos mostra o uso e falha', rodar().status !== 0);
    checar('novo-projeto.sh recusa pasta que não existe', rodar(join(base, 'nao-existe')).status !== 0);
    const extra = rodar(alvo, 'site-estatico');
    checar('novo-projeto.sh recusa argumento posicional antigo antes de criar arquivos', extra.status !== 0 && extra.stderr.includes('Uso:') && readdirSync(alvo).length === 0, extra.stderr);
    const ok = rodar(alvo);
    checar('novo-projeto.sh conclui com apenas a pasta do projeto', ok.status === 0, ok.stderr);
    for (const arq of ['CLAUDE.md', '.github/ISSUE_TEMPLATE/tarefa.yml', '.github/ISSUE_TEMPLATE/bug.yml', '.github/pull_request_template.md', '.github/workflows/ci.yml', '.github/scripts/politica-de-integracao.mjs', 'processo/memoria-do-projeto.md'])
      checar(`novo-projeto.sh cria ${arq}`, existsSync(join(alvo, arq)));
    checar('038: o gerador não cria mais o processo/DESENVOLVIMENTO.md', !existsSync(join(alvo, 'processo/DESENVOLVIMENTO.md')));
    const configIssues = join(alvo, '.github/ISSUE_TEMPLATE/config.yml');
    checar('novo-projeto.sh cria o config.yml que desliga a issue em branco', existsSync(configIssues) && /^blank_issues_enabled: false$/m.test(readFileSync(configIssues, 'utf8')));
    // Decisão 016: o processo mora em processo/; a raiz do projeto é do código
    checar('016/040: a raiz do projeto novo só tem .github, CLAUDE.md e processo', JSON.stringify(readdirSync(alvo).sort()) === JSON.stringify(['.github', 'CLAUDE.md', 'processo']), readdirSync(alvo).join(','));
    checar('040: processo/ só tem o conhecimento do projeto', JSON.stringify(readdirSync(join(alvo, 'processo')).sort()) === JSON.stringify(['aprovacoes.json', 'memoria-do-projeto.md', 'requisitos.md', 'telas']), readdirSync(join(alvo, 'processo')).join(','));
    const claude016 = existsSync(join(alvo, 'CLAUDE.md')) ? readFileSync(join(alvo, 'CLAUDE.md'), 'utf8') : '';
    checar('016/038: o CLAUDE.md do projeto importa só a memória e diz que a raiz é do código', !claude016.includes('DESENVOLVIMENTO') && claude016.includes('@processo/memoria-do-projeto.md') && claude016.includes('a raiz é do código'));
    const segunda = rodar(alvo);
    checar('016: segunda execução recusa e cita processo/telas sem sobrescrever', segunda.status !== 0 && segunda.stderr.includes('processo/telas'), segunda.stderr);
    // Decisão 038: o que é só do projeto fica na seção Este projeto do CLAUDE.md; o resto não se copia
    const dev = claude016;
    const esteProjeto = (dev.split('## Este projeto')[1] || '').split('\n## ')[0];
    checar('novo-projeto.sh carimba a versão do método', dev.includes(`Versão do método: ${versao}`));
    checar('038: o CLAUDE.md manda seguir a trilha do núcleo 01 sem copiar as tabelas', dev.includes('trilha de impacto') && dev.includes('núcleo 01') && !dev.includes('## Impacto da tarefa') && !dev.includes('## Quanto verificar') && !dev.includes('Cenários aplicados'));
    checar('novo-projeto.sh registra Agent Skills, spec e plano no projeto gerado (caminhos do Addy, sem build auto)', ['Use o Agent Skills', 'SPEC.md', 'tasks/plan.md', 'as issues são a lista de tarefas', 'CONSTRAINTS.md', '/agent-skills:build'].every((termo) => dev.includes(termo)) && dev.split('\n').every((l) => !l.includes('build auto') || /não|sem/i.test(l)));
    checar('026/038: o CLAUDE.md gerado aponta o que vale como aprovação e a política do projeto', ['O que vale como aprovação', 'processo/aprovacoes.json'].every((t) => dev.includes(t)));
    checar('novo-projeto.sh registra integração por trilha e commit', ['Integração direta', '--match-head-commit', 'autorização'].every((termo) => dev.includes(termo)));
    checar('novo-projeto.sh: CLAUDE.md gerado explica o modo Orca', dev.includes('Orca'));
    checar('novo-projeto.sh: não cria AGENTS.md nem o cita fora da tabela do Addy (decisão 024)', !existsSync(join(alvo, 'AGENTS.md')) && !(dev.split('## Quando uma skill do Addy diz outra coisa')[0]).includes('AGENTS.md'));
    const linhaPapel = (texto, papel) => (texto.match(new RegExp(`^\\| ${papel} \\| ([^|]+) \\|`, 'm')) || [])[1]?.trim();
    checar('novo-projeto.sh: o projeto usa só o Claude Code, com claude-opus-5-6', dev.includes('Só o Claude Code') && dev.includes('claude-opus-5-6') && !/codex|gpt-6|Ferramenta por papel/i.test(dev));
    checar('038: a seção Este projeto traz telas, comandos, ajustes de aprovação e a higiene antes do push público', ['Telas:', 'Testes:', 'Build:', 'Servidor local:', 'Ajustes de aprovação', 'nova-tarefa.sh', 'dado pessoal'].every((t) => esteProjeto.includes(t)));
    checar('038: a seção Este projeto vem antes das regras de trabalho', dev.indexOf('## Este projeto') > 0 && dev.indexOf('## Este projeto') < dev.indexOf('## Como as sessões trabalham aqui'));
    const memProj = existsSync(join(alvo, 'processo/memoria-do-projeto.md')) ? readFileSync(join(alvo, 'processo/memoria-do-projeto.md'), 'utf8') : '';
    checar('novo-projeto.sh: memória anota agente e retrabalho por tarefa', memProj.includes('retrabalho'));
    const agentsProj = '';
    checar('novo-projeto.sh: gera instruções sem as integrações removidas', !integracoesRemovidas.test(dev) && !existsSync(join(alvo, '.claude-plugin')));
    checar('novo-projeto.sh: cria processo/requisitos.md, processo/telas/ e a linha Telas: do CLAUDE.md', existsSync(join(alvo, 'processo/requisitos.md')) && existsSync(join(alvo, 'processo/telas')) && esteProjeto.includes('Telas:'));
    const alvo_codex = join(base, 'projeto-codex');
    mkdirSync(alvo_codex);
    const codex = rodar(alvo_codex, '--agente', 'codex');
    checar('novo-projeto.sh recusa a antiga opção --agente sem criar nada (decisão 024)', codex.status !== 0 && codex.stderr.includes('Uso:') && readdirSync(alvo_codex).length === 0, codex.stderr);
    // CLAUDE.md do projeto: toda sessão já nasce com o contexto; nunca sobrescreve um que já exista
    const claudeProj = existsSync(join(alvo, 'CLAUDE.md')) ? readFileSync(join(alvo, 'CLAUDE.md'), 'utf8') : '';
    checar('novo-projeto.sh: CLAUDE.md gerado sem as integrações removidas', !integracoesRemovidas.test(claudeProj));
    checar('novo-projeto.sh: CLAUDE.md carimba a versão do método', claudeProj.includes(`Versão do método: ${versao}`));
    checar('novo-projeto.sh: CLAUDE.md importa a memória', claudeProj.includes('@processo/memoria-do-projeto.md'));
    checar('novo-projeto.sh: o projeto consulta o método pelo plugin (decisão 030)', claudeProj.includes('metodo:consultar') && dev.includes('plugin `metodo`'));
    checar('novo-projeto.sh: CLAUDE.md explica o modo Orca e a atualização do projeto', claudeProj.includes('Orca') && claudeProj.includes('/metodo:atualizar-projeto'));
    checar('novo-projeto.sh: CLAUDE.md usa só o Claude Code (--agent claude)', claudeProj.includes('--agent claude') && !/codex|Ferramenta por papel/i.test(claudeProj) && !(claudeProj.split('## Quando uma skill do Addy diz outra coisa')[0]).includes('AGENTS.md'));
    checar('novo-projeto.sh: CLAUDE.md sem marcadores nem caminhos de pasta', claudeProj.length > 0 && !claudeProj.includes('{{') && !claudeProj.includes(RAIZ));
    const alvo_com_claude = join(base, 'projeto-com-claude');
    mkdirSync(alvo_com_claude);
    writeFileSync(join(alvo_com_claude, 'CLAUDE.md'), 'meu claude\n');
    const com_claude = rodar(alvo_com_claude);
    checar('novo-projeto.sh com CLAUDE.md existente conclui, avisa e não o altera', com_claude.status === 0 && com_claude.stderr.includes('CLAUDE.md') && readFileSync(join(alvo_com_claude, 'CLAUDE.md'), 'utf8') === 'meu claude\n' && com_claude.stderr.includes('Este projeto') && existsSync(join(alvo_com_claude, 'processo/memoria-do-projeto.md')), com_claude.stderr);
    const alvo_com_agents = join(base, 'projeto-com-agents');
    mkdirSync(alvo_com_agents);
    writeFileSync(join(alvo_com_agents, 'AGENTS.md'), 'meu agents\n');
    const com_agents = rodar(alvo_com_agents);
    checar('novo-projeto.sh com AGENTS.md existente conclui e não o altera', com_agents.status === 0 && readFileSync(join(alvo_com_agents, 'AGENTS.md'), 'utf8') === 'meu agents\n' && existsSync(join(alvo_com_agents, 'CLAUDE.md')), com_agents.stderr);
    // Decisão 040: os harnesses e as referências vêm da cópia do método instalada pelo plugin; o projeto não os copia
    checar('040: o projeto não recebe harnesses nem referências', !existsSync(join(alvo, 'processo/agentes')) && !existsSync(join(alvo, 'processo/referencias')));
    checar('040: o CLAUDE.md manda ler o harness na cópia do método (modelos/agentes/)', claudeProj.includes('modelos/agentes/') && claudeProj.includes('metodo:consultar') && !claudeProj.includes('processo/agentes'));
    const papeisJson = existsSync(join(alvo, '.github/scripts/papeis.json')) ? JSON.parse(readFileSync(join(alvo, '.github/scripts/papeis.json'), 'utf8')) : {};
    checar('040: .github/scripts/papeis.json traz os papéis, as skills de cada um e o mapa de cenários da Builder', HARNESSES.every((n) => papeisJson.papeis?.[n]) && (papeisJson.papeis?.builder?.skills || []).includes('agent-skills:test-driven-development') && (papeisJson.cenarios || []).length >= 14);
    checar('novo-projeto.sh: memória anota o consumo por tarefa', memProj.includes('consumo'));
    const alvo_esp = join(base, 'projeto-opcao-velha');
    mkdirSync(alvo_esp);
    const esp = rodar(alvo_esp, '--especialistas');
    checar('029: o gerador recusa a antiga opção --especialistas sem criar nada', esp.status !== 0 && esp.stderr.includes('Uso:') && readdirSync(alvo_esp).length === 0, esp.stderr);
    const antes = existsSync(join(alvo, 'processo/memoria-do-projeto.md')) ? readFileSync(join(alvo, 'processo/memoria-do-projeto.md'), 'utf8') : '';
    writeFileSync(join(alvo, 'processo/memoria-do-projeto.md'), `${antes}\nminha edição\n`);
    const alvo_telas = join(base, 'projeto-com-telas');
    mkdirSync(join(alvo_telas, 'processo/telas'), { recursive: true });
    writeFileSync(join(alvo_telas, 'processo/telas/README.md'), 'minhas telas\n');
    const comTelas = rodar(alvo_telas);
    checar('novo-projeto.sh recusa processo/telas/ existente e não cria nada', comTelas.status !== 0 && readFileSync(join(alvo_telas, 'processo/telas/README.md'), 'utf8') === 'minhas telas\n' && !existsSync(join(alvo_telas, 'CLAUDE.md')));
    const de_novo = rodar(alvo);
    checar('novo-projeto.sh não sobrescreve arquivos que já existem', de_novo.status !== 0 && readFileSync(join(alvo, 'processo/memoria-do-projeto.md'), 'utf8').includes('minha edição'));
  } catch (erro) {
    checar('novo-projeto.sh: teste funcional rodou até o fim', false, String(erro).slice(0, 160));
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
}

checar('Builder: recebe os fatos de infraestrutura que a auditoria deixar', ler('modelos/agentes/builder.md').includes('fatos para quem mantém'));
// 23.0.0 (decisão 036): a auditoria completa é a revisão por unidades; achado alto sem conferência também segura a publicação
{
  const n03 = ler('nucleo/03-skills-e-testes.md');
  const f7 = (ler('nucleo/01-fluxo-de-ponta-a-ponta.md').split('## Fase 7')[1] || '').split('## Fase 8')[0];
  const ld = ler('modelos/agentes/lead.md');
  checar('036: decisão registrada', existsSync(join(RAIZ, 'decisoes/036-auditoria-por-unidades.md')));
  for (const t of ['`advise.cjs`', '`FINAL-REPORT.md`', '`confirmed`', '`primitive`', '`unclear`', '`refuted`', '`not-security`', 'sem conferência', 'incompleta', 'OSV', '`baseline.json`', 'seis fases'])
    checar(`036: o núcleo 03 trata ${t} na auditoria`, n03.includes(t));
  checar('036: a Fase 7 segura a publicação com achado alto confirmado ou sem conferência', f7.includes('sem conferência') && f7.includes('incompleta'));
  checar('036: a Lead leva a estimativa do advise.cjs e tria pelos vereditos novos', ['`advise.cjs`', 'sem conferência', '`primitive`', 'incompleta'].every((t) => ld.includes(t)));
  checar('036: a sessão Auditoria pergunta antes de consultar o OSV e de seguir links', /--name auditoria [^\n]*OSV[^\n]*links simbólicos/.test(ld));
  checar('036: needs_validation só aparece ligado às seis fases', [n03, f7, ld, ler('modelos/agentes/builder.md')].every((t) => t.split('\n').filter((l) => l.includes('needs_validation')).every((l) => l.includes('seis fases'))));
}
checar('Designer: usa o roteiro de estudo de referência', ler('modelos/agentes/designer.md').includes('04-referencias-e-engenharia-reversa.md'));

// 4) Consistência geral
const arquivosTexto = [...todosMd(), ...['modelos/issue-tarefa.yml', 'modelos/issue-bug.yml', 'modelos/ci-node.yml', '.github/workflows/verificar.yml'].map((a) => join(RAIZ, a))].filter(existsSync);
for (const arquivo of arquivosTexto) {
  const texto = readFileSync(arquivo, 'utf8');
  const nome = relative(RAIZ, arquivo);


  checar(`${nome}: sem pendências (TODO, TBD, XXX)`, !/(?<![\p{L}\p{N}_])(TODO|TBD|XXX|FIXME)(?![\p{L}\p{N}_])/u.test(texto));

  const emails = [...texto.matchAll(/[\w.+-]+@[\w-]+\.[\w.-]+/g)].map((m) => m[0]).filter((e) => !e.endsWith('@exemplo.com') && !e.startsWith('noreply@') && !e.includes('users.noreply.github.com'));
  checar(`${nome}: sem e-mails pessoais`, emails.length === 0, emails.join(', '));
  checar(`${nome}: sem telefones`, !/\+?55\s?\(?\d{2}\)?\s?9?\d{4}[-\s]?\d{4}/.test(texto));

  if (arquivo.endsWith('.md')) {
    // Um link dentro de código é exemplo de sintaxe, não link
    for (const [, alvo] of texto.replace(/`[^`\n]*\]\([^`\n]*`/g, '').matchAll(/\[[^\]]*\]\(([^)\s#]+)(?:#[^)]*)?\)/g)) {
      if (/^(https?:|mailto:)/.test(alvo)) continue;
      checar(`${nome}: link relativo existe (${alvo})`, existsSync(resolve(dirname(arquivo), alvo)));
    }
  }
}

// 22.0.1: a sincronização de pastas do macOS duplica arquivo como "nome 2.ext"; três entraram na 22.0.0
{
  const versionados = spawnSync('git', ['ls-files', '-coz', '--exclude-standard'], { cwd: RAIZ, encoding: 'utf8' }).stdout.split('\0');
  const repetidos = versionados.filter((f) => / \d+(?=\.[^/]*$|$)/.test(f) && existsSync(join(RAIZ, f)));
  checar('nenhum arquivo repetido pela sincronização ("nome 2.ext")', repetidos.length === 0, repetidos.join(', '));
}

// Decisão 016: o processo mora em processo/; fora do histórico, nenhum caminho antigo
const CAMINHO_ANTIGO = /\bdocs\/(DESENVOLVIMENTO|memoria-do-projeto|requisitos|telas|agentes|referencias|seguranca|contrato-api|arquitetura|specs?)\b|(?<!processo\/)\bscripts\/(nova|remover)-tarefa/;
const comCaminhoAntigo = ARQUIVOS_VIVOS.flatMap((f) => readFileSync(f, 'utf8').split('\n').map((l, i) => (CAMINHO_ANTIGO.test(l) ? `${f.slice(RAIZ.length + 1)}:${i + 1}` : null)).filter(Boolean));
checar('016: nenhum caminho antigo (docs/…, scripts/nova-tarefa) fora do histórico', comCaminhoAntigo.length === 0, comCaminhoAntigo.slice(0, 5).join(', '));
const comDuplo = ARQUIVOS_VIVOS.filter((f) => readFileSync(f, 'utf8').includes('processo/processo'));
checar('016: nenhum processo/processo', comDuplo.length === 0, comDuplo.slice(0, 3).join(', '));
checar('016: o prefixo de branch docs/ continua em nucleo/05', ler('nucleo/05-git-github-e-ci.md').includes('`docs/` (documentação)'));
checar('016: nova-tarefa.sh ainda aceita o tipo docs', ler('modelos/nova-tarefa.sh').includes('feat|fix|chore|docs'));
checar('016: VERSION é 6.0.0 ou maior', Number(versao.split('.')[0]) >= 6, versao);
checar('016: decisão 016 existe e o CHANGELOG tem a 6.0.0', existsSync(join(RAIZ, 'decisoes/016-processo-fora-da-raiz.md')) && ler('CHANGELOG.md').includes('## 6.0.0'));

// Decisão 023: Agent Skills e Cloudflare como as duas fontes, telas sem Figma, artefatos e orquestração do Addy
const fluxo023 = ler('nucleo/01-fluxo-de-ponta-a-ponta.md');
const testes023 = ler('nucleo/03-skills-e-testes.md');
const vivos = ARQUIVOS_VIVOS.map((f) => [relative(RAIZ, f), readFileSync(f, 'utf8')]);
const comFigma = vivos.filter(([, t]) => /figma/i.test(t)).map(([n]) => n);
checar('023: o Figma não é ferramenta do método fora do histórico', comFigma.length === 0, comFigma.join(', '));
const SEM_PREFIXO = /(?<![\w.:\/-])\/(spec|plan|build|test|review|ship|webperf|a11y|constraints|code-simplify)\b/;
const comandoSolto = vivos.flatMap(([n, t]) => t.split('\n').map((l, i) => (SEM_PREFIXO.test(l) ? `${n}:${i + 1}` : null)).filter(Boolean));
checar('023: comandos do Addy com o prefixo /agent-skills: no Claude Code', comandoSolto.length === 0, comandoSolto.slice(0, 5).join(', '));
checar('023: README instala a Cloudflare e o Agent Skills pelos repositórios oficiais', readme.includes('https://github.com/cloudflare/security-audit-skill') && readme.includes('https://github.com/addyosmani/agent-skills'));
const fase7 = (fluxo023.split('## Fase 7')[1] || '').split('## Fase 8')[0];
checar('023: a Fase 7 usa a security-audit da Cloudflare com o portão da pessoa', fase7.includes('`security-audit`') && fase7.includes('Cloudflare') && fase7.includes('aprova'));
checar('023: o núcleo 03 separa o Addy (mapa e PR) da Cloudflare (auditoria completa)', ['security-and-hardening', 'security-auditor', '`security-audit`', 'cloudflare/security-audit-skill'].every((t) => testes023.includes(t)));
checar('023: o núcleo 03 aponta para a Cloudflare na auditoria completa', ler('nucleo/03-skills-e-testes.md').includes('cloudflare/security-audit-skill'));
const SKILLS_ADDY = ['interview-me', 'idea-refine', 'spec-driven-development', 'constraint-driven-development', 'planning-and-task-breakdown', 'incremental-implementation', 'test-driven-development', 'context-engineering', 'source-driven-development', 'doubt-driven-development', 'frontend-ui-engineering', 'api-and-interface-design', 'browser-testing-with-devtools', 'debugging-and-error-recovery', 'code-review-and-quality', 'code-simplification', 'security-and-hardening', 'performance-optimization', 'accessibility-engineering', 'git-workflow-and-versioning', 'ci-cd-and-automation', 'deprecation-and-migration', 'documentation-and-adrs', 'observability-and-instrumentation', 'shipping-and-launch'];
const textoVivo = vivos.map(([, t]) => t).join('\n');
const skillsFora = SKILLS_ADDY.filter((sk) => !textoVivo.includes(`\`${sk}\``));
checar('023: as 25 skills de ciclo do Addy têm lugar no método', skillsFora.length === 0, skillsFora.join(', '));
checar('023: o ciclo diz para não pré-carregar using-agent-skills', fluxo023.includes('using-agent-skills') && fluxo023.includes('pré-carregue'));
for (const termo of ['SPEC.md', 'SPEC-<mudança>.md', 'tasks/plan.md', 'CONSTRAINTS.md', '/agent-skills:build'])
  checar(`023: o núcleo 01 usa o artefato do Addy ${termo}`, fluxo023.includes(termo));
const caminhosVelhos = vivos.filter(([, t]) => /processo\/(specs|planos)\b/.test(t)).map(([n]) => n);
checar('023: sem processo/specs nem processo/planos fora do histórico', caminhosVelhos.length === 0, caminhosVelhos.join(', '));
checar('023: sai o modelo de spec (a spec segue spec-driven-development)', !existsSync(join(RAIZ, 'modelos/modelo-spec.md')));
const doisNiveis = vivos.filter(([, t]) => /--parent\b|Nested worker depth = 2/.test(t)).map(([n]) => n);
checar('023: orquestração de um nível (sem --parent nem Nested worker depth = 2)', doisNiveis.length === 0, doisNiveis.join(', '));
const integracao023 = (fluxo023.split('## Integração direta')[1] || '').split('## Fase 7')[0];
checar('023: a aprovação do plano cobre a integração e para nos pontos de risco do Addy', integracao023.includes('aprovação do plano') && integracao023.includes('git revert'));
checar('023: o núcleo 03 aponta para as skills em vez de reescrevê-las', !testes023.includes('## TDD na prática') && ['test-driven-development', 'browser-testing-with-devtools', 'constraint-driven-development', 'definition-of-done'].every((t) => testes023.includes(t)));
checar('023: PR pequeno, de cerca de 100 linhas (git-workflow-and-versioning)', ler('nucleo/05-git-github-e-ci.md').includes('~100 linhas'));
for (const p of ['modelos/CLAUDE-projeto.md'])
  checar(`023: ${p} manda ler o CONSTRAINTS.md sem enfraquecê-lo`, ler(p).includes('CONSTRAINTS.md'));
checar('023: VERSION é 11.0.0 ou maior', Number(versao.split('.')[0]) >= 11, versao);

// Decisão 024: o método usa só o Claude Code
const comCodex = vivos.flatMap(([n, t]) => t.split('\n').map((l, i) => (/codex|gpt-6|Ferramenta por papel|--agente\b|revisão cruzada|AGENTS-projeto/i.test(l.replace(/decisoes\/\d{3}-[a-z0-9-]+\.md/g, '')) ? `${n}:${i + 1}` : null)).filter(Boolean));
checar('024: nada de Codex, ferramenta por papel, --agente ou revisão cruzada fora do histórico', comCodex.length === 0, comCodex.slice(0, 6).join(', '));
checar('024: sai o modelo de AGENTS.md do projeto', !existsSync(join(RAIZ, 'modelos/AGENTS-projeto.md')));
// Decisão 040: o projeto só guarda o código, o CI e o conhecimento; as cópias do método vêm do plugin
const copiaVelha = ARQUIVOS_VIVOS.filter((f) => !f.endsWith('skills/atualizar-projeto/SKILL.md') && /processo\/(agentes|referencias|hooks|scripts)\b|(?<!~\/)\.claude\/settings\.json|claude-settings\.json/.test(readFileSync(f, 'utf8'))).map((f) => f.slice(RAIZ.length + 1));
checar('040: nenhum arquivo ativo cita as cópias antigas (processo/agentes, referencias, hooks, scripts, .claude/settings.json), salvo a migração', copiaVelha.length === 0, copiaVelha.join(', '));
checar('040: /metodo:atualizar-projeto tira as cópias antigas do projeto', ['processo/agentes', 'processo/hooks', '.claude/settings.json', '.github/scripts/'].every((x) => ler('skills/atualizar-projeto/SKILL.md').includes(x)));
checar('040: os hooks do método só agem em projeto com processo/aprovacoes.json', ler('modelos/hooks/registro.mjs').includes('export function projetoComPolitica') && ['guardar-integracao.mjs', 'registrar-aprovacao.mjs', 'registrar-skill.mjs'].every((h) => ler(`modelos/hooks/${h}`).includes('projetoComPolitica(')));
// Decisão 038: o DESENVOLVIMENTO.md sai; só a atualizar-projeto o cita, para migrar projetos antigos
const citaDev = ARQUIVOS_VIVOS.filter((f) => !f.endsWith('skills/atualizar-projeto/SKILL.md') && readFileSync(f, 'utf8').includes('DESENVOLVIMENTO.md')).map((f) => f.slice(RAIZ.length + 1));
checar('038: nenhum arquivo ativo cita o DESENVOLVIMENTO.md, salvo a migração', citaDev.length === 0, citaDev.join(', '));
checar('038: o núcleo 01 manda os parâmetros por projeto para a seção Este projeto do CLAUDE.md', ler('nucleo/01-fluxo-de-ponta-a-ponta.md').includes('seção "Este projeto" do `CLAUDE.md`'));
// Revisão do ponto 1 (2026-12-25): a regra "o método é só leitura" sai do CLAUDE.md do projeto (repetia a metodo:consultar e pesava no contexto de toda sessão)
checar('CLAUDE.md do projeto: sem a regra "o método é só leitura"', !/O método é só leitura/i.test(ler('modelos/CLAUDE-projeto.md')));
checar('metodo:consultar: a cópia instalada continua só de leitura', ler('skills/consultar/SKILL.md').includes('nunca altere esses arquivos'));
// Revisão do ponto 1 (2026-12-25): os arquivos ativos só citam o Claude Code, nem por link para as decisões da época do Codex (007, 010, 013)
const linkCodex = vivos.flatMap(([n, t]) => t.split('\n').map((l, i) => (/decisoes\/0(07|10|13)-|decisão 0(07|10|13)\b/i.test(l) ? `${n}:${i + 1}` : null)).filter(Boolean));
checar('024: nenhum arquivo ativo cita as decisões do Codex (007, 010, 013)', linkCodex.length === 0, linkCodex.slice(0, 6).join(', '));

checar('024: o núcleo 02 diz que todas as sessões rodam no Claude Code', sessoes.includes('Todas as sessões rodam no Claude Code'));
checar('024: VERSION é 12.0.0 ou maior', Number(versao.split('.')[0]) >= 12, versao);

// Decisão 025: os oito agentes no formato das personas do Addy, e os rótulos de achado dele
const fase5 = (fluxo.split('## Fases 4 a 6 · Executar cada tarefa')[1] || '').split('\n## ')[0];
checar('025/043: as Fases 4 a 6 usam os rótulos do Addy (Critical, Required, Optional, Nit)', ['Critical', 'Required', 'Optional', 'Nit'].every((t) => fase5.includes(t)) && !/crítico, importante, menor/i.test(fase5));
const rotuloVelho = vivos.filter(([, t]) => /cr[ií]ticos? (e|ou) importantes?/i.test(t)).map(([n]) => n);
checar('025: sem o rótulo antigo "crítico ou importante" fora do histórico', rotuloVelho.length === 0, rotuloVelho.join(', '));
checar('025: a Lead não revisa a qualidade sozinha no Padrão e no Profundo', lead.includes('você não revisa a qualidade sozinha'));
checar('028: a revisão de segurança de cada PR é da persona security-auditor, chamada pela Lead', lead.includes('security-auditor') && ler('nucleo/03-skills-e-testes.md').includes('security-auditor'));
for (const nome of ['builder'])
  checar(`025: agentes/${nome} segue o ciclo do /agent-skills:build e para nos pontos de risco`, ler(`modelos/agentes/${nome}.md`).includes('/agent-skills:build') && ler(`modelos/agentes/${nome}.md`).includes('git revert') && ler(`modelos/agentes/${nome}.md`).includes('Closes #N'));
checar('025: VERSION é 13.0.0 ou maior', Number(versao.split('.')[0]) >= 13, versao);

// 13.1.0: a Lead fundamentada em conceitos de engenharia, com as fontes lidas na base de referências
const refLead = ler('modelos/referencias/lead.md');
const FONTES_LEAD = [
  'https://google.github.io/eng-practices/review/reviewer/standard.html',
  'https://google.github.io/eng-practices/review/reviewer/speed.html',
  'https://google.github.io/eng-practices/review/developer/small-cls.html',
  'https://abseil.io/resources/swe-book/html/ch05.html',
  'https://abseil.io/resources/swe-book/html/ch06.html',
  'https://abseil.io/resources/swe-book/html/ch02.html',
  'https://abseil.io/resources/swe-book/html/ch24.html',
  'https://dora.dev/guides/dora-metrics-four-keys/',
];
for (const url of FONTES_LEAD) checar(`referências da Lead: cita ${url}`, refLead.includes(url));
for (const termo of ['servir a equipe', 'decida', 'trade-offs', 'saúde do código', 'Nit', 'dividir', 'remover obstáculos', 'postmortem sem culpa', 'linha do tempo', 'mais rápido é mais seguro', 'chave liga/desliga', 'DORA', 'Goodhart'])
  checar(`agentes/lead: aplica o conceito "${termo}"`, lead.includes(termo));
checar('agentes/lead: tem a tabela de desculpas e respostas, como as skills do Addy', lead.includes('## Desculpas comuns') && /\| Desculpa \| Resposta \|/.test(lead));

// 13.1.0: auditoria das skills da Lead (todas as 26 do Addy e a da Cloudflare classificadas na referência)
const SKILLS_DA_LEAD = ['code-review-and-quality', 'planning-and-task-breakdown', 'git-workflow-and-versioning', 'shipping-and-launch', 'context-engineering', 'constraint-driven-development', 'doubt-driven-development', 'documentation-and-adrs', 'debugging-and-error-recovery', 'test-driven-development', 'interview-me', 'spec-driven-development', 'incremental-implementation', 'browser-testing-with-devtools', 'security-audit'];
for (const sk of SKILLS_DA_LEAD) checar(`agentes/lead: usa a skill ${sk}`, lead.includes(`\`${sk}\``));
for (const sk of [...SKILLS_ADDY, 'using-agent-skills', 'security-audit']) checar(`referências da Lead: classifica a skill ${sk}`, refLead.includes(`\`${sk}\``));
checar('agentes/lead: aplica os guias do Product e do Architect na própria sessão (decisão 028)', lead.includes('Guias:') && lead.includes('guia que você aplica'));
checar('agentes/lead: não pré-carrega using-agent-skills', lead.includes('using-agent-skills') && lead.includes('pré-carregue'));

// Decisão 026: matriz única de verificação e de aprovação, e de onde vem a aprovação da pessoa
const impacto026 = (fluxo.split('## Impacto da tarefa')[1] || '').split('\n## ')[0];
const portoes026 = (fluxo.split('## Portões de aprovação')[1] || '');
checar('026: lista única de áreas sensíveis no núcleo 01', impacto026.includes('### Áreas sensíveis') && ['Autenticação', 'Pagamentos', 'Dados pessoais', 'Migração', 'Segredos', 'publicação', 'Contrato da API', 'Entrada não confiável'].every((t) => impacto026.includes(t)));
// Decisão 042: o roteiro da tarefa substitui a tabela "Quanto verificar" e as colunas de execução e validação das trilhas
const roteiro042 = (impacto026.split('### Roteiro da tarefa')[1] || '').split('\n### ')[0];
const PASSOS042 = ['1. Entender', '2. Planejar', '3. Construir', '4. Verificar', '5. Revisar', '6. Integrar', '7. Publicar', '8. Pronto quando'];
checar('042: o roteiro da tarefa tem os 8 passos, na ordem, com uma coluna por trilha', roteiro042.includes('| Passo | Básico | Padrão | Profundo |') && PASSOS042.every((p) => roteiro042.includes(`| **${p}** |`)) && PASSOS042.every((p, i) => i === 0 || roteiro042.indexOf(`**${p}**`) > roteiro042.indexOf(`**${PASSOS042[i - 1]}**`)));
checar('042: o roteiro guarda o que a tabela antiga dizia (personas de domínio, navegador, auditoria, custo)', ['`accessibility-auditor`', '`web-performance-auditor`', 'matriz completa do núcleo 03', 'auditoria da Cloudflare', 'Custo esperado', '`doubt-driven-development`', 'decisão 042'].every((t) => roteiro042.includes(t)));
checar('042: "Pronto quando" é a definição de pronto de cada trilha', /definição de pronto/i.test(roteiro042));
checar('042: a tabela das trilhas só diz quando usar cada uma', impacto026.includes('| Trilha | Quando usar |') && !impacto026.includes('| Como executar |') && !impacto026.includes('### Quanto verificar'));
checar('042: o roteiro diz como o projeto publica (o merge publica ou a release)', roteiro042.includes('merge_publica') && /release/.test(roteiro042));
checar('042: a Lead pergunta no começo do projeto como ele publica', lead.includes('merge_publica') && /como o projeto publica/i.test(lead));
checar('042: as referências antigas a "Quanto verificar" saíram dos arquivos ativos', !vivos.some(([n, t]) => !n.startsWith('decisoes/') && n !== 'CHANGELOG.md' && /Quanto verificar|#quanto-verificar/.test(t)), vivos.filter(([n, t]) => !n.startsWith('decisoes/') && n !== 'CHANGELOG.md' && /Quanto verificar|#quanto-verificar/.test(t)).map(([n]) => n).join(', '));
checar('042: decisão registrada e VERSION 29.0.0 ou maior', existsSync(join(RAIZ, 'decisoes/042-roteiro-da-tarefa.md')) && Number(versao.split('.')[0]) >= 29, versao);
checar('026: o corte do /agent-skills:ship (até 2 arquivos e menos de 50 linhas) reduz o leque no Padrão', impacto026.includes('2 arquivos') && impacto026.includes('50 linhas'));
checar('026: lista do que não se gasta em cada trilha', impacto026.includes('### O que não se gasta'));
checar('026/034: a autorização da integração direta aponta para a lista do aprovo', ((fluxo.split('## Integração direta')[1] || '').split('## Fase 7')[0]).includes('#o-que-pede-o-aprovo-da-pessoa'));
checar('026: o que vale como aprovação da pessoa (e o que não vale)', portoes026.includes('### O que vale como aprovação') && portoes026.includes('mesma conta') && portoes026.includes('parece bom'));
const rotuloMenor = vivos.filter(([, t]) => /achados? menores|achado crítico ou alto/i.test(t)).map(([n]) => n);
checar('026: sem os rótulos antigos de achado (menores, crítico ou alto)', rotuloMenor.length === 0, rotuloMenor.join(', '));
checar('026/042: a Lead usa o roteiro da tarefa e as áreas sensíveis', lead.includes('roteiro da tarefa') && lead.includes('áreas sensíveis'));
checar('026/042: o núcleo 03 dimensiona os testes pelo roteiro da tarefa', testes023.includes('#roteiro-da-tarefa'));
checar('026: VERSION é 14.0.0 ou maior', Number(versao.split('.')[0]) >= 14, versao);

// Decisão 027: a política de integração vale sempre (arquivo de política, CI e hooks do Claude Code)
{
  const base = mkdtempSync(join(tmpdir(), 'metodo-pol-'));
  try {
    const proj = join(base, 'projeto');
    mkdirSync(proj);
    execFileSync('git', ['init', '-q', proj]);
    const gerado = spawnSync('bash', [join(RAIZ, 'scripts/novo-projeto.sh'), proj], { encoding: 'utf8' });
    checar('027: o gerador conclui com a política', gerado.status === 0, gerado.stderr);
    for (const arq of ['processo/aprovacoes.json', '.github/scripts/politica-de-integracao.mjs', '.github/scripts/papeis.json', '.github/workflows/politica.yml'])
      checar(`027/040: o gerador cria ${arq}`, existsSync(join(proj, arq)));
    for (const arq of ['processo/hooks', 'processo/scripts', 'processo/agentes', 'processo/referencias', '.claude/settings.json'])
      checar(`040: o gerador não copia ${arq} (vem do plugin)`, !existsSync(join(proj, arq)));
    const cfg = JSON.parse(ler('modelos/hooks/hooks.json') || '{}');
    checar('027/040: os hooks do plugin ligam o registro da aprovação e a guarda', JSON.stringify(cfg.hooks?.UserPromptSubmit || '').includes('registrar-aprovacao.mjs') && JSON.stringify(cfg.hooks?.PreToolUse || '').includes('guardar-integracao.mjs') && (cfg.hooks?.PreToolUse || []).some((h) => /Bash/.test(h.matcher) && /Write/.test(h.matcher)));
    checar('040: o plugin registra os hooks do método ao lado dos da documentação', JSON.stringify(JSON.parse(ler('.claude-plugin/plugin.json')).hooks || '').includes('./modelos/hooks/hooks.json') && JSON.stringify(cfg).includes('${CLAUDE_PLUGIN_ROOT}/modelos/hooks/'));
    const wf = existsSync(join(proj, '.github/workflows/politica.yml')) ? readFileSync(join(proj, '.github/workflows/politica.yml'), 'utf8') : '';
    checar('027: o CI roda a política da base do PR, com permissão só de leitura', wf.includes('ref: ${{ github.event.pull_request.base.sha }}') && wf.includes('pull-requests: read') && wf.includes('name: Política de integração') && wf.includes('.github/scripts/politica-de-integracao.mjs') && !/write/.test(wf));
    const pol = (...a) => spawnSync(process.execPath, [join(proj, '.github/scripts/politica-de-integracao.mjs'), ...a], { encoding: 'utf8' });
    const json = (r) => { try { return JSON.parse(r.stdout); } catch { return {}; } };
    let r = pol('--arquivos', 'docs/guia.md', '--trilha', 'Básico');
    checar('027: documentação no Básico passa sem aprovação', r.status === 0 && json(r).requer_aprovacao === false, r.stdout + r.stderr);
    r = pol('--arquivos', 'db/migrations/001.sql', '--trilha', 'Padrão');
    checar('027: migração declarada como Padrão é recusada', r.status === 1 && /Profundo/.test(r.stdout), r.stdout);
    r = pol('--arquivos', 'db/migrations/001.sql', '--trilha', 'Profundo');
    checar('027: migração no Profundo passa e pede aprovação', r.status === 0 && json(r).requer_aprovacao === true, r.stdout);
    r = pol('--arquivos', 'processo/aprovacoes.json', '--trilha', 'Profundo');
    checar('027: mudar a política é área sensível (regras) e pede aprovação', r.status === 0 && json(r).areas?.some((a) => a.area === 'regras') && json(r).requer_aprovacao === true, r.stdout);
    r = pol('--arquivos', 'src/app.js', '--trilha', '');
    checar('027: PR sem trilha é recusado', r.status === 1, r.stdout);

    // gh falso: devolve o PR descrito em FAKE_PR
    const fakeGh = join(base, 'gh-falso.mjs');
    writeFileSync(fakeGh, "#!/usr/bin/env node\nprocess.stdout.write(process.env.FAKE_PR || '{}');\n");
    chmodSync(fakeGh, 0o755);
    const prProfundo = JSON.stringify({ number: 12, headRefOid: 'abc1234def5678', headRefName: 'builder/12-migracao', body: '**Sua aprovação:** precisa (migração)\n\nImpacto e motivo: <!-- x --> Profundo, migração\n\n**Papel:** builder\n\n**Cenários:** Migração de dados', files: [{ path: 'db/migrations/001.sql' }], labels: [{ name: 'precisa-da-sua-aprovacao' }] });
    const prBasico = JSON.stringify({ number: 13, headRefOid: 'fff0000aaa1111', headRefName: 'docs/guia', body: '**Sua aprovação:** não precisa (documentação)\n\nImpacto e motivo: Básico\n\n**Papel:** lead\n\n**Cenários:** Documentação', files: [{ path: 'docs/guia.md' }], labels: [{ name: 'lead-integra' }] });
    const hook = (nome, entrada, fake) => spawnSync(process.execPath, [join(RAIZ, 'modelos/hooks', nome)], { input: JSON.stringify({ cwd: proj, session_id: 's027', ...entrada }), encoding: 'utf8', env: { ...process.env, POLITICA_GH: fakeGh, FAKE_PR: fake, CLAUDE_PROJECT_DIR: proj } });
    // Decisão 033: as skills e as personas que esses PRs exigem, já registradas, para o teste tratar só da aprovação
    const carregar027 = (skill, sessao) => hook('registrar-skill.mjs', { hook_event_name: 'PostToolUse', session_id: sessao, tool_name: 'Skill', tool_input: { skill: `agent-skills:${skill}` } });
    execFileSync('git', ['-C', proj, 'symbolic-ref', 'HEAD', 'refs/heads/builder/12-migracao']);
    for (const sk of ['context-engineering', 'incremental-implementation', 'test-driven-development', 'code-review-and-quality', 'deprecation-and-migration', 'doubt-driven-development']) carregar027(sk, 's-builder');
    execFileSync('git', ['-C', proj, 'symbolic-ref', 'HEAD', 'refs/heads/main']);
    for (const sk of ['code-review-and-quality', 'git-workflow-and-versioning', 'documentation-and-adrs']) carregar027(sk, 's027');
    for (const p of ['code-reviewer', 'test-engineer', 'security-auditor']) hook('registrar-skill.mjs', { hook_event_name: 'PostToolUse', tool_name: 'Agent', tool_input: { subagent_type: `agent-skills:${p}`, prompt: 'Revise o PR #12.' } });
    const bash = (command, fake = prProfundo) => hook('guardar-integracao.mjs', { tool_name: 'Bash', tool_input: { command } }, fake);
    r = bash('gh pr merge 12 --merge --match-head-commit abc1234def5678');
    checar('027: merge de PR Profundo sem aprovação é bloqueado e diz a frase', r.status === 2 && r.stderr.includes('aprovo #12'), r.stderr);
    r = hook('registrar-aprovacao.mjs', { prompt: 'Revisei. aprovo #12' }, prProfundo);
    checar('027: "aprovo #N" da pessoa fica registrado no commit do PR', r.status === 0 && r.stdout.includes('#12') && r.stdout.includes('abc1234'), r.stdout + r.stderr);
    r = bash('gh pr merge 12 --merge --match-head-commit abc1234def5678');
    checar('027: com a aprovação registrada, o merge passa', r.status === 0, r.stderr);
    const prMudou = prProfundo.replace('abc1234def5678', '9999999def5678');
    r = bash('gh pr merge 12 --merge --match-head-commit 9999999def5678', prMudou);
    checar('027: commit novo depois da aprovação volta a pedir aprovação', r.status === 2 && r.stderr.includes('aprovo #12'), r.stderr);
    r = bash('gh pr merge 12 --merge --match-head-commit 1111111def5678');
    checar('027: SHA que não é o do PR é bloqueado', r.status === 2 && r.stderr.includes('não é o commit atual'), r.stderr);
    r = bash('gh pr merge 13 --merge --match-head-commit fff0000aaa1111', prBasico);
    checar('027: Básico sem área sensível integra sem pedir aprovação', r.status === 0, r.stderr);
    for (const [cmd, motivo] of [
      ['gh pr merge 13 --merge', 'sem --match-head-commit'],
      ['gh pr merge 13 --squash --match-head-commit fff0000aaa1111', 'sem --merge'],
      ['gh pr merge 13 --merge --delete-branch --match-head-commit fff0000aaa1111', 'com --delete-branch'],
      ['gh pr merge --merge --match-head-commit fff0000aaa1111', 'sem o número do PR'],
      ['gh api -X PUT repos/o/r/pulls/13/merge', 'pela API'],
      ['git push --force origin feat/x', 'push --force'],
      ['git push origin main', 'push para a main'],
      ['git add . && git push -f', 'push -f encadeado'],
      ['orca orchestration worker-start --spec "aprovo #12"', 'uma sessão escrevendo a frase de aprovação'],
      ['echo [] > .git/aprovacoes-registradas.json', 'escrita no registro pelo shell'],
    ]) {
      r = bash(cmd, prBasico);
      checar(`027: o hook bloqueia ${motivo}`, r.status === 2, r.stderr);
    }
    r = hook('guardar-integracao.mjs', { tool_name: 'Write', tool_input: { file_path: join(proj, '.git/aprovacoes-registradas.json'), content: '[]' } }, prBasico);
    checar('027: o hook bloqueia o Write no registro de aprovações', r.status === 2, r.stderr);
    for (const cmd of ['git push -u origin feat/12-login', 'ls -la', 'gh pr create --base main --head feat/x'])
      checar(`027: o hook deixa passar "${cmd}"`, bash(cmd, prBasico).status === 0);
    // 33.5.0: o primeiro push de um repositório vazio é a única exceção à regra de nunca enviar direto para a main
    const remoto = join(base, 'remoto.git');
    execFileSync('git', ['init', '-q', '--bare', remoto]);
    execFileSync('git', ['-C', proj, 'remote', 'add', 'origin', remoto]);
    r = bash('git push -u origin main', prBasico);
    checar('027: o primeiro push da main passa quando o remoto ainda não tem a main', r.status === 0, r.stderr);
    execFileSync('git', ['-C', proj, '-c', 'user.name=t', '-c', 'user.email=t@exemplo.com', 'commit', '-q', '--allow-empty', '-m', 'primeiro']);
    execFileSync('git', ['-C', proj, 'push', '-q', 'origin', 'HEAD:refs/heads/main']);
    for (const cmd of ['git push -u origin main', 'git push origin main', 'git add . && git push origin HEAD:main']) {
      r = bash(cmd, prBasico);
      checar(`027: com a main no remoto, o hook bloqueia "${cmd}"`, r.status === 2 && r.stderr.includes('direto para a main'), r.stderr);
    }
    execFileSync('git', ['-C', proj, 'remote', 'remove', 'origin']);
    // 32.0.0 (decisão 049): a guarda recusa, em qualquer sessão, o comando que apaga trabalho não commitado
    for (const cmd of ['git reset --hard', 'git reset --hard origin/main', 'git -C ../wt reset --hard HEAD~1', 'git clean -fd', 'git clean -xdf', 'git clean --force', 'git checkout -- .', 'git checkout -- src/app.ts', 'git checkout .', 'git restore .', 'git restore src/app.ts', 'git add . && git restore --worktree src/a.ts', 'cd x; git reset --hard']) {
      r = bash(cmd, prBasico);
      checar(`049: a guarda bloqueia "${cmd}"`, r.status === 2 && r.stderr.includes('apaga trabalho'), r.stderr);
    }
    for (const cmd of ['git reset', 'git reset --soft HEAD~1', 'git reset src/a.ts', 'git clean -n', 'git checkout -b feat/12-x', 'git checkout main', 'git restore --staged src/a.ts', 'git status'])
      checar(`049: a guarda deixa passar "${cmd}"`, bash(cmd, prBasico).status === 0);
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
}
checar('027: o núcleo 01 diz como a regra é garantida (política, CI e hooks)', fluxo.includes('### Como a regra é garantida') && ['processo/aprovacoes.json', 'Política de integração', 'guardar-integracao.mjs', 'registrar-aprovacao.mjs'].every((t) => fluxo.includes(t)));
checar('027: a aprovação é a frase "aprovo #N" escrita pela pessoa', fluxo.includes('aprovo #N') && lead.includes('aprovo #'));
checar('027: VERSION é 15.0.0 ou maior', Number(versao.split('.')[0]) >= 15, versao);

// 15.1.0: as fontes de skills ficam fixadas num lugar só (fontes.json) e se atualizam por PR automático
const fontes = existsSync(join(RAIZ, 'fontes.json')) ? JSON.parse(ler('fontes.json')) : {};
checar('fontes.json: fixa o Agent Skills e a security-audit por SHA completo', ['agent-skills', 'security-audit'].every((k) => /^[0-9a-f]{40}$/.test(fontes[k]?.sha || '') && fontes[k]?.repo && fontes[k]?.ramo));
const PADRAO_FIXADO = /github\.com\/(addyosmani\/agent-skills|cloudflare\/security-audit-skill)\/(?:blob|tree)\/([0-9a-f]+)/g;
const fixadosErrados = vivos.flatMap(([n, t]) => [...t.matchAll(PADRAO_FIXADO)].filter(([, repo, sha]) => sha !== Object.values(fontes).find((f) => f.repo === repo)?.sha).map(([m]) => `${n}: ${m}`));
checar('fontes.json: todo link fixado usa o SHA de fontes.json', fixadosErrados.length === 0, fixadosErrados.slice(0, 4).join('; '));
// 20.0.1: a tabela de plugins do README mostra o SHA curto e a versão de fontes.json
for (const [nome, f] of Object.entries(fontes).filter(([, x]) => x?.sha)) {
  const linha = readme.split('\n').find((l) => l.startsWith(`| \`${nome}\` |`)) || '';
  checar(`README: a tabela de plugins mostra ${nome} no SHA de fontes.json`, linha.includes(`\`${(f.sha || '').slice(0, 7)}\``) && (!f.versao || linha.includes(`(${f.versao})`) || nome !== 'agent-skills'), linha);
}
const wfFontes = existsSync(join(RAIZ, '.github/workflows/atualizar-fontes.yml')) ? ler('.github/workflows/atualizar-fontes.yml') : '';
checar('atualizar-fontes: roda toda semana e sob demanda, e dispara o verificador no PR', wfFontes.includes('schedule:') && wfFontes.includes('workflow_dispatch:') && wfFontes.includes('scripts/atualizar-fontes.mjs') && wfFontes.includes('gh workflow run') && wfFontes.includes('gh pr create'));
checar('atualizar-fontes: o verificador aceita workflow_dispatch', ler('.github/workflows/verificar.yml').includes('workflow_dispatch:'));
{
  const base = mkdtempSync(join(tmpdir(), 'metodo-fontes-'));
  try {
    const copia = join(base, 'metodo');
    for (const arq of execFileSync('git', ['ls-files'], { cwd: RAIZ, encoding: 'utf8' }).split('\n').filter(Boolean)) {
      if (!existsSync(join(RAIZ, arq))) continue;
      mkdirSync(dirname(join(copia, arq)), { recursive: true });
      writeFileSync(join(copia, arq), readFileSync(join(RAIZ, arq)));
    }
    for (const arq of ['fontes.json', 'scripts/atualizar-fontes.mjs']) if (existsSync(join(RAIZ, arq))) writeFileSync(join(copia, arq), readFileSync(join(RAIZ, arq)));
    const NOVO_ADDY = 'a'.repeat(40);
    const velho = fontes['agent-skills']?.sha || '';
    const respostas = {
      'repos/addyosmani/agent-skills/commits/main': { sha: NOVO_ADDY },
      'repos/cloudflare/security-audit-skill/commits/main': { sha: fontes['security-audit']?.sha },
      'repos/addyosmani/agent-skills/releases/latest': { tag_name: '0.7.0' },
      [`repos/addyosmani/agent-skills/compare/${velho}...${NOVO_ADDY}`]: { html_url: 'https://github.com/addyosmani/agent-skills/compare/x', total_commits: 2, commits: [{ sha: NOVO_ADDY, commit: { message: 'feat: nova skill\n\ncorpo' } }], files: [{ filename: 'skills/code-review-and-quality/SKILL.md', status: 'modified' }, { filename: 'skills/interview-me/SKILL.md', status: 'removed' }] },
      [`repos/addyosmani/agent-skills/git/trees/${NOVO_ADDY}?recursive=1`]: { tree: [] },
    };
    // A comparação com os diffs passa de 1 MB numa fonte que mudou muito (PR #52 saiu com "Commits: 0")
    respostas[`repos/addyosmani/agent-skills/compare/${velho}...${NOVO_ADDY}`].files[0].patch = 'x'.repeat(3 * 1024 * 1024);
    const fakeGh = join(base, 'gh-falso.mjs');
    writeFileSync(fakeGh, `#!/usr/bin/env node\nconst r = ${JSON.stringify(respostas)};\nconst a = process.argv.slice(2);\nconst alvo = a.find((x) => x.startsWith('repos/'));\nif (!(alvo in r)) { process.stderr.write('sem resposta para ' + alvo); process.exit(1); }\nprocess.stdout.write(JSON.stringify(r[alvo]));\n`);
    chmodSync(fakeGh, 0o755);
    const corpo = join(base, 'corpo.md');
    const rodarF = (...a) => spawnSync(process.execPath, [join(copia, 'scripts/atualizar-fontes.mjs'), '--raiz', copia, ...a], { encoding: 'utf8', env: { ...process.env, FONTES_GH: fakeGh } });
    let r = rodarF('--verificar');
    checar('atualizar-fontes --verificar acusa a fonte nova sem mudar arquivos', r.status === 0 && r.stdout.includes('agent-skills') && JSON.parse(readFileSync(join(copia, 'fontes.json'), 'utf8'))['agent-skills'].sha === velho, r.stdout + r.stderr);
    r = rodarF('--aplicar', '--corpo', corpo);
    const fontesNovas = existsSync(join(copia, 'fontes.json')) ? JSON.parse(readFileSync(join(copia, 'fontes.json'), 'utf8')) : {};
    checar('atualizar-fontes --aplicar troca o SHA em fontes.json e registra a versão', r.status === 0 && fontesNovas['agent-skills']?.sha === NOVO_ADDY && fontesNovas['agent-skills']?.versao === '0.7.0', r.stdout + r.stderr);
    const refLeadCopia = existsSync(join(copia, 'modelos/referencias/lead.md')) ? readFileSync(join(copia, 'modelos/referencias/lead.md'), 'utf8') : '';
    checar('atualizar-fontes --aplicar troca os links fixados', refLeadCopia.includes(`agent-skills/blob/${NOVO_ADDY}/`) && !refLeadCopia.includes(velho));
    const decisaoCopia = readFileSync(join(copia, 'decisoes/023-addy-e-cloudflare-como-fontes.md'), 'utf8');
    checar('atualizar-fontes --aplicar não reescreve o histórico (decisões, planos, CHANGELOG antigo)', decisaoCopia === ler('decisoes/023-addy-e-cloudflare-como-fontes.md'));
    const v = readFileSync(join(copia, 'VERSION'), 'utf8').trim();
    const mktCopia = existsSync(join(copia, '.claude-plugin/marketplace.json')) ? JSON.parse(readFileSync(join(copia, '.claude-plugin/marketplace.json'), 'utf8')) : {};
    const readmeCopia = readFileSync(join(copia, 'README.md'), 'utf8').split('\n').find((l) => l.startsWith('| `agent-skills` |')) || '';
    checar('atualizar-fontes --aplicar troca o SHA curto e a versão na tabela do README', readmeCopia.includes('`aaaaaaa` (0.7.0)') && !readmeCopia.includes(velho.slice(0, 7)), readmeCopia);
    checar('atualizar-fontes --aplicar fixa o novo SHA também no marketplace do plugin', (mktCopia.plugins || []).find((p) => p.name === 'agent-skills')?.source?.sha === NOVO_ADDY);
    const plugCopia = existsSync(join(copia, '.claude-plugin/plugin.json')) ? JSON.parse(readFileSync(join(copia, '.claude-plugin/plugin.json'), 'utf8')) : {};
    checar('atualizar-fontes --aplicar sobe a versão do plugin junto com o VERSION', plugCopia.version === readFileSync(join(copia, 'VERSION'), 'utf8').trim(), plugCopia.version);
    checar('atualizar-fontes --aplicar sobe a versão de correção e registra no CHANGELOG', v === versao.replace(/\.(\d+)$/, (m, n) => `.${Number(n) + 1}`) && readFileSync(join(copia, 'CHANGELOG.md'), 'utf8').includes(`## ${v}`), v);
    const corpoTxt = existsSync(corpo) ? readFileSync(corpo, 'utf8') : '';
    checar('atualizar-fontes: o corpo do PR traz o que mudou e os links que deixaram de existir', ['compare/x', 'Commits: 2', 'feat: nova skill', 'skills/code-review-and-quality/SKILL.md', 'interview-me', 'não existem mais'].every((t) => corpoTxt.includes(t)), corpoTxt.slice(0, 300));
    r = rodarF('--verificar');
    checar('atualizar-fontes sem novidade diz que está em dia', r.status === 0 && /em dia/.test(r.stdout), r.stdout + r.stderr);
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
}

// 17.2.0: o Product fundamentado só nas fontes do Addy (as skills de definição e o livro do Google)
{
  const refProd = ler('modelos/referencias/product.md');
  const prod = ler('modelos/agentes/product.md');
  for (const url of ['https://abseil.io/resources/swe-book/html/ch07.html', 'https://abseil.io/resources/swe-book/html/ch04.html', 'skills/interview-me/SKILL.md', 'skills/idea-refine/SKILL.md', 'skills/spec-driven-development/SKILL.md', 'skills/planning-and-task-breakdown/SKILL.md'])
    checar(`referências do Product: cita ${url}`, refProd.includes(url));
  for (const termo of ['confiança', 'uma pergunta por vez', 'palpite', 'Fora do escopo', 'Como poderíamos', 'premissas', 'critérios de sucesso', 'específicos e testáveis', 'Sempre', 'Perguntar antes', 'Nunca', 'objetivo, os sinais e as métricas', 'menos representado', 'em palavras de quem usa', 'hipótese'])
    checar(`agentes/product: aplica o conceito "${termo}"`, prod.includes(termo));
  checar('agentes/product: sem conceitos de fora das fontes do Addy', !/quatro riscos|árvore de oportunidades|INVEST|Dado, Quando|solução disfarçada|Cagan|Torres/.test(prod));
  checar('agentes/product: tem a tabela de desculpas e respostas', prod.includes('## Desculpas comuns') && /\| Desculpa \| Resposta \|/.test(prod));
  for (const sk of ['interview-me', 'idea-refine', 'spec-driven-development']) checar(`agentes/product: usa a skill ${sk}`, prod.includes(`\`${sk}\``));
  for (const sk of [...SKILLS_ADDY, 'using-agent-skills', 'security-audit']) checar(`referências do Product: classifica a skill ${sk}`, refProd.includes(`\`${sk}\``));
  const modReq2 = ler('modelos/modelo-requisitos.md');
  checar('modelo de requisitos: necessidade, critérios de sucesso testáveis e premissas, sem os formatos de fora', ['Necessidade', 'Critérios de sucesso', 'Premissas'].every((t) => modReq2.includes(t)) && !/Dado <|INVEST|usabilidade \(/.test(modReq2));
}

// Decisão 028: menos agentes. Sessões: Lead, Designer e Builder. Guias: Product e Architect. Penpot no Designer
for (const velho of ['backend', 'frontend', 'ops', 'security'])
  checar(`028: sai o harness ${velho} (agentes e referências)`, !existsSync(join(RAIZ, `modelos/agentes/${velho}.md`)) && !existsSync(join(RAIZ, `modelos/referencias/${velho}.md`)));
const papelVelho = vivos.filter(([n, t]) => /\b(Backend|Frontend|Ops|Security) Builder\b|\| (Backend|Frontend|Ops|Security) \||harness d[oe] (Backend|Frontend|Ops|Security)\b|\bo Security\b|\bdo Security\b|\bao Security\b/.test(t)).map(([n]) => n);
checar('028: nenhum papel removido citado como agente fora do histórico', papelVelho.length === 0, papelVelho.join(', '));
const espec028 = (sessoes.split('### Sessões e harnesses')[1] || '').split('\n## ')[0];
checar('028: o núcleo 02 separa sessões (Lead, Designer, Builder) de guias que a Lead aplica (Product, Architect)', ['| Lead |', '| Designer |', '| Builder |', '| Product |', '| Architect |', 'guia que a Lead aplica'].every((t) => espec028.includes(t)));
checar('028: a auditoria completa é uma sessão que a Lead abre com a security-audit', lead.includes('Auditoria') && lead.includes('`security-audit`') && lead.includes('--display-name Auditoria'));
checar('028: VERSION é 16.0.0 ou maior', Number(versao.split('.')[0]) >= 16, versao);

// Decisão 028: uma Builder por padrão, no máximo duas em paralelo, quando o plano marca fatias independentes
const limiteVelho = vivos.filter(([, t]) => /9 sessões|até 3 agentes|no máximo 3 agentes|1 Lead e 2 Builders|4 sessões|quatro sessões|até duas Builders|uma Builder por vez|uma Builder por padrão|duas só com fatias/i.test(t)).map(([n]) => n);
checar('028: nenhum limite antigo de sessões fora do histórico', limiteVelho.length === 0, limiteVelho.join(', '));
checar('039: a Lead abre uma Builder para cada issue pronta que não colide, até o aviso de cota', ['uma Builder para cada issue pronta', 'colisão', 'primeiro aviso de limite', 'tragam a `main`'].every((t) => lead.includes(t)));
checar('039: a decisão 028 aponta a substituição do limite', ler('decisoes/028-agentes-enxutos-e-penpot.md').includes('039-sessoes-em-paralelo.md'));
checar('030: a Builder constrói uma issue por sessão; a Lead abre a próxima', ler('modelos/agentes/builder.md').includes('uma issue por sessão'));

// 16.0.0: o Builder tem o mapa de cenários e a auditoria das skills do Addy para construir
{
  const bld = ler('modelos/agentes/builder.md');
  const refBld = ler('modelos/referencias/builder.md');
  const SKILLS_DO_BUILDER = ['context-engineering', 'source-driven-development', 'incremental-implementation', 'test-driven-development', 'debugging-and-error-recovery', 'code-simplification', 'doubt-driven-development', 'git-workflow-and-versioning', 'code-review-and-quality', 'constraint-driven-development', 'api-and-interface-design', 'deprecation-and-migration', 'security-and-hardening', 'observability-and-instrumentation', 'frontend-ui-engineering', 'browser-testing-with-devtools', 'accessibility-engineering', 'performance-optimization', 'ci-cd-and-automation', 'shipping-and-launch', 'documentation-and-adrs'];
  for (const sk of SKILLS_DO_BUILDER) checar(`agentes/builder: usa a skill ${sk}`, bld.includes(`\`${sk}\``));
  for (const sk of [...SKILLS_ADDY, 'using-agent-skills', 'security-audit']) checar(`referências do Builder: classifica a skill ${sk}`, refBld.includes(`\`${sk}\``));
  const mapa = (bld.split('## Mapa de cenários')[1] || '').split('\n## ')[0];
  for (const cenario of ['Funcionalidade nova', 'Correção de bug', 'Refatoração', 'API ou contrato', 'Migração de dados', 'Tela ou componente', 'Desempenho', 'Integração externa', 'CI', 'Publicação', 'Framework ou biblioteca', 'Decisão de alto risco', 'Teste ou build quebrado'])
    checar(`agentes/builder: o mapa de cenários cobre "${cenario}"`, mapa.includes(cenario));
  for (const termo of ['Descubra a stack', 'subagente', 'autorrevisão', 'estética genérica', 'Hyrum', 'expandir e contrair', 'meça antes', 'Pare a linha', 'teste de caracterização', 'cerca de 100 linhas', 'outro modelo'])
    checar(`agentes/builder: aplica "${termo}"`, bld.includes(termo));
}

// 17.3.0: o Architect fundamentado só nas fontes do Addy (as skills de interface, ADR, depreciação e segurança e o livro do Google)
{
  const refArq = ler('modelos/referencias/architect.md');
  const arq = ler('modelos/agentes/architect.md');
  for (const url of ['https://abseil.io/resources/swe-book/html/ch01.html', 'https://abseil.io/resources/swe-book/html/ch16.html', 'https://www.hyrumslaw.com/', 'skills/api-and-interface-design/SKILL.md', 'skills/documentation-and-adrs/SKILL.md', 'skills/deprecation-and-migration/SKILL.md', 'skills/security-and-hardening/SKILL.md'])
    checar(`referências do Architect: cita ${url}`, refArq.includes(url));
  for (const termo of ['sustentável', 'trade-offs', 'mais simples', 'lei de Hyrum', 'regra da versão única', 'contrato primeiro', 'erros consistentes', 'acrescentar', 'fronteiras de confiança', 'ativos', 'STRIDE', 'casos de abuso', 'risco residual', 'Alternativas consideradas', 'Data', 'substituída', 'processo/decisoes/', 'como removeríamos'])
    checar(`agentes/architect: aplica o conceito "${termo}"`, arq.includes(termo));
  checar('agentes/architect: sem conceitos de fora das fontes aprovadas (o Addy e, desde a decisão 047, as de system design)', !/Nygard|AIP-180|\bC4\b|compatibilidade de fonte|contêineres|arquitetura\.md/.test(arq + refArq));
  checar('agentes/architect: tem a tabela de desculpas e respostas', arq.includes('## Desculpas comuns') && /\| Desculpa \| Resposta \|/.test(arq));
  for (const sk of ['api-and-interface-design', 'source-driven-development', 'documentation-and-adrs', 'doubt-driven-development', 'deprecation-and-migration', 'security-and-hardening', 'observability-and-instrumentation'])
    checar(`agentes/architect: usa a skill ${sk}`, arq.includes(`\`${sk}\``));
  for (const sk of [...SKILLS_ADDY, 'using-agent-skills', 'security-audit']) checar(`referências do Architect: classifica a skill ${sk}`, refArq.includes(`\`${sk}\``));
  const semArq = vivos.filter(([, t]) => /processo\/arquitetura\.md/.test(t)).map(([n]) => n);
  checar('Architect: sem o processo/arquitetura.md do C4 (a estrutura fica no SPEC.md)', semArq.length === 0, semArq.join(', '));
}

// Decisão 029: alinhamento. Uma fonte de instrução por papel e a precedência sobre as skills
{
  const claudeProjModelo = ler('modelos/CLAUDE-projeto.md');
  const prec = (claudeProjModelo.split('## Quando uma skill do Addy diz outra coisa')[1] || '').split('\n## ')[0];
  checar('029: o CLAUDE.md do projeto tem a tabela de precedência sobre as skills', prec.length > 0);
  for (const termo of ['git-workflow-and-versioning', '--delete-branch', 'constraint-driven-development', 'AGENTS.md', 'outro modelo', 'doubt-driven-development', 'code-review-and-quality', '/agent-skills:build auto', 'harness', 'núcleo'])
    checar(`029: a precedência cobre "${termo}"`, prec.includes(termo));
  const buildAuto = vivos.flatMap(([n, t]) => t.split('\n').map((l, i) => (l.includes('build auto') && !/não|sem/i.test(l) ? `${n}:${i + 1}` : null)).filter(Boolean));
  checar('029: nenhum arquivo recomenda o /agent-skills:build auto', buildAuto.length === 0, buildAuto.slice(0, 5).join(', '));
  for (const [prompt, papel] of [['modelos/prompt-lead.md', 'lead'], ['modelos/prompt-lead-orca.md', 'lead'], ['modelos/prompt-builder.md', 'builder']]) {
    const t = ler(prompt);
    const bloco = (t.match(/```text\n([\s\S]*?)\n```/) || [, ''])[1];
    checar(`029: ${prompt} só aponta para o harness (sem repetir regras)`, bloco.includes(`modelos/agentes/${papel}.md`) && bloco.split('\n').length <= 12, `${bloco.split('\n').length} linhas`);
  }
  checar('029: a Lead pula a segunda opinião de outro modelo', lead.includes('outro modelo'));
  checar('029: o README não fala mais em --especialistas', !readme.includes('--especialistas'));
  checar('029: VERSION é 17.0.0 ou maior', Number(versao.split('.')[0]) >= 17, versao);
}

// Fundamentos do Addy: os conceitos das referências vêm só das fontes aprovadas em fontes.json (conceitos)
{
  const aprovadas = (fontes.conceitos || []).map((c) => c.prefixo);
  checar('fontes.json: lista as fontes de conceitos aprovadas, com o motivo', aprovadas.length >= 5 && (fontes.conceitos || []).every((c) => c.prefixo?.startsWith('https://') && c.por));
  checar('fontes.json: o livro Software Engineering at Google e o guia de práticas estão entre as fontes', aprovadas.some((a) => a.includes('abseil.io/resources/swe-book')) && aprovadas.some((a) => a.includes('google.github.io/eng-practices')));
  const REVISTOS = ['lead', 'product', 'architect', 'designer', 'builder'];
  for (const papel of REVISTOS) {
    const texto = ler(`modelos/referencias/${papel}.md`);
    const fora = [...texto.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map(([, u]) => u).filter((u) => !aprovadas.some((a) => u.startsWith(a)));
    checar(`referências do ${papel}: só citam fontes aprovadas (as do Addy e as ferramentas)`, fora.length === 0, fora.join(', '));
  }
  checar('agentes/lead: sem conceitos de fora das fontes aprovadas', !/mão única|mão dupla|Larson|Fowler|tipo 1|tipo 2/.test(lead));
}

// 17.4.0: o Designer fundamentado nas fontes do Addy (as skills de interface e acessibilidade, a WCAG 2.2 e o APG do W3C) e na documentação do Penpot
{
  const refDes = ler('modelos/referencias/designer.md');
  const des = ler('modelos/agentes/designer.md');
  for (const url of ['https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/', 'https://www.w3.org/WAI/ARIA/apg/patterns/', 'https://www.designtokens.org/', 'skills/frontend-ui-engineering/SKILL.md', 'skills/accessibility-engineering/SKILL.md'])
    checar(`referências do Designer: cita ${url}`, refDes.includes(url));
  for (const termo of ['referências como evidência', 'contrato de desenho', 'estética genérica', 'escala de espaçamento', 'hierarquia', 'tokens semânticos', '4,5:1', 'só pela cor', 'WCAG 2.2 AA', '24 por 24', 'não fica escondido', 'arrastar', 'ajuda', 'não pede de novo', 'autenticação', 'APG', 'variantes', 'apelidos', 'temas', '320', '1440'])
    checar(`agentes/designer: aplica o conceito "${termo}"`, des.includes(termo));
  checar('agentes/designer: tem a tabela de desculpas e respostas', des.includes('## Desculpas comuns') && /\| Desculpa \| Resposta \|/.test(des));
  for (const sk of ['frontend-ui-engineering', 'accessibility-engineering']) checar(`agentes/designer: usa a skill ${sk}`, des.includes(`\`${sk}\``));
  for (const sk of [...SKILLS_ADDY, 'using-agent-skills', 'security-audit']) checar(`referências do Designer: classifica a skill ${sk}`, refDes.includes(`\`${sk}\``));
}

// 17.5.0: o Builder fundamentado nos capítulos de testes, revisão e integração contínua do livro do Google
{
  const refBld2 = ler('modelos/referencias/builder.md');
  const bld2 = ler('modelos/agentes/builder.md');
  for (const url of ['https://abseil.io/resources/swe-book/html/ch11.html', 'https://abseil.io/resources/swe-book/html/ch12.html', 'https://abseil.io/resources/swe-book/html/ch13.html', 'https://abseil.io/resources/swe-book/html/ch23.html', 'https://abseil.io/resources/swe-book/html/ch09.html', 'https://google.github.io/eng-practices/review/developer/small-cls.html'])
    checar(`referências do Builder: cita ${url}`, refBld2.includes(url));
  for (const termo of ['regra do Beyoncé', 'tamanho do teste', 'hermético', 'instável', 'API pública', 'estado, não a interação', 'DAMP', 'sem lógica', 'o esperado e o obtido', 'fake', 'detector de mudança', 'injete', 'piso', 'descrição do PR'])
    checar(`agentes/builder: aplica o conceito "${termo}"`, bld2.includes(termo));
  checar('agentes/builder: tem a tabela de desculpas e respostas', bld2.includes('## Desculpas comuns') && /\| Desculpa \| Resposta \|/.test(bld2));
  checar('agentes/builder: o tamanho do PR é o do Addy (~100 linhas), sem a régua de 200', bld2.includes('cerca de 100 linhas') && !/200 linhas/.test(bld2 + refBld2));
}
// 18.0.0 (decisão 030): o método é um plugin do Claude Code, num marketplace que traz as duas fontes fixadas
{
  const lerJson = (c) => { try { return JSON.parse(ler(c)); } catch { return null; } };
  const plugin = existsSync(join(RAIZ, '.claude-plugin/plugin.json')) ? lerJson('.claude-plugin/plugin.json') : null;
  const mkt = existsSync(join(RAIZ, '.claude-plugin/marketplace.json')) ? lerJson('.claude-plugin/marketplace.json') : null;
  const fontesJ = lerJson('fontes.json') || {};
  checar('030: plugin.json válido, com o nome metodo', plugin?.name === 'metodo');
  checar('030: a versão do plugin é a do VERSION', plugin?.version === ler('VERSION').trim(), plugin?.version);
  checar('030: o plugin depende do Agent Skills e da security-audit', ['agent-skills', 'security-audit'].every((d) => (plugin?.dependencies || []).includes(d)));
  checar('030: marketplace com o nome metodo-de-desenvolvimento', mkt?.name === 'metodo-de-desenvolvimento' && !!mkt?.owner?.name);
  const entrada = (n) => (mkt?.plugins || []).find((p) => p.name === n);
  checar('030: o marketplace publica o plugin metodo a partir da raiz', entrada('metodo')?.source === './');
  for (const [nome, chave] of [['agent-skills', 'agent-skills'], ['security-audit', 'security-audit']]) {
    const e = entrada(nome);
    checar(`030: o marketplace fixa ${nome} no SHA de fontes.json`, e?.source?.source === 'github' && e?.source?.repo === fontesJ[chave]?.repo && e?.source?.sha === fontesJ[chave]?.sha, JSON.stringify(e?.source));
  }
  checar('030: só três plugins no marketplace', (mkt?.plugins || []).length === 3);
  for (const pasta of ['commands', 'agents', 'hooks', '.mcp.json']) checar(`030: a raiz do plugin não carrega ${pasta} por acidente`, !existsSync(join(RAIZ, pasta)));
  const skill = (n) => (existsSync(join(RAIZ, `skills/${n}/SKILL.md`)) ? ler(`skills/${n}/SKILL.md`) : '');
  for (const n of SKILLS_METODO) {
    const t = skill(n);
    checar(`030: skills/${n}/SKILL.md com descrição`, /^---\n(?:[\s\S]*?\n)?description: .{40,}\n[\s\S]*?---\n/.test(t));
    checar(`030: skills/${n} é curta e só aponta (até 40 linhas)`, t !== '' && t.split('\n').length <= 40, `${t.split('\n').length} linhas`);
  }
  for (const n of ['novo-projeto', 'lead', 'atualizar-projeto']) checar(`030: /metodo:${n} só roda quando a pessoa chama`, /\ndisable-model-invocation: true\n/.test(skill(n)));
  checar('030: consultar pode ser usada pelas sessões', !/disable-model-invocation: true/.test(skill('consultar')) && skill('consultar').includes('${CLAUDE_PLUGIN_ROOT}'));
  for (const n of ['novo-projeto', 'atualizar-projeto']) checar(`030: /metodo:${n} roda o gerador do plugin`, skill(n).includes('"${CLAUDE_PLUGIN_ROOT}/scripts/novo-projeto.sh"'));
  checar('030: /metodo:lead aponta para o harness da Lead', skill('lead').includes('modelos/agentes/lead.md') && skill('lead').includes('/metodo:novo-projeto'));
  checar('030: /metodo:atualizar-projeto compara versões e não sobrescreve sem aprovação', ['Versão do método', 'CHANGELOG.md', 'branch'].every((t) => skill('atualizar-projeto').includes(t)));
  checar('030: o CLAUDE.md do projeto manda consultar o método pela skill metodo:consultar', ler('modelos/CLAUDE-projeto.md').includes('metodo:consultar'));
  checar('030: o prompt da Lead cita /metodo:lead', ler('modelos/prompt-lead.md').includes('/metodo:lead'));
  checar('030: decisão registrada', existsSync(join(RAIZ, 'decisoes/030-metodo-como-plugin.md')));
  // 22.1.0: as tabelas de consulta saíram do README, que explica e aponta para elas
  const consulta = existsSync(join(RAIZ, 'docs/reference.md')) ? ler('docs/reference.md') : '';
  checar('README: aponta para as tabelas de consulta', readme.includes('](docs/reference.md)'));
  checar('README: mostra a demonstração gravada, com o quadro parado e a origem', readme.includes('](imagens/demonstracao.gif)') && ['imagens/demonstracao.gif', 'imagens/demonstracao-poster.png', 'imagens/src/gravar.sh'].every((f) => existsSync(join(RAIZ, f))));
  const mapaDoc = existsSync(join(RAIZ, 'docs/showcase.json')) ? JSON.parse(ler('docs/showcase.json')) : { sections: [] };
  // 33.5.0: o CI também confere que nenhuma seção ficou atrás do código, não só o hook no git push
  const emDia = spawnSync(process.execPath, [join(RAIZ, 'skills/project-showcase/scripts/drift.mjs'), 'status'], { cwd: RAIZ, encoding: 'utf8' });
  checar('035: nenhuma seção da documentação deste repositório ficou atrás do código (drift.mjs status)', emDia.status === 0, (emDia.stdout + emDia.stderr).trim().split('\n').slice(0, 3).join(' | '));
  checar('035: o README deste repositório está ligado ao código, e toda seção do mapa foi conferida', mapaDoc.sections.some((s) => s.doc.startsWith('README.md#')) && mapaDoc.sections.every((s) => existsSync(join(RAIZ, s.doc.split('#')[0])) && s.seen));
  // README técnico: instalação pelo plugin e as fontes
  for (const t of ['/plugin marketplace add ivygabriell/IvyAIDevelopment', '/plugin install metodo@metodo-de-desenvolvimento', '/metodo:novo-projeto', '/metodo:lead', '/metodo:atualizar-projeto', 'metodo:consultar', 'https://code.claude.com/docs/en/plugins', 'git clone https://github.com/ivygabriell/IvyAIDevelopment'])
    checar(`README técnico: cita ${t}`, readme.includes(t));
  for (const sk of [...SKILLS_ADDY, 'using-agent-skills', 'security-audit']) checar(`docs/reference.md: lista a skill ${sk}`, consulta.includes(`\`${sk}\``));
  for (const pe of ['code-reviewer', 'test-engineer', 'security-auditor', 'accessibility-auditor', 'web-performance-auditor']) checar(`docs/reference.md: lista a persona ${pe}`, consulta.includes(`\`${pe}\``));
  checar('README técnico: mostra os SHAs fixados das duas fontes', readme.includes(fontesJ['agent-skills']?.sha?.slice(0, 7)) && readme.includes(fontesJ['security-audit']?.sha?.slice(0, 7)));
}

// 030: divergências da passagem a plugin
{
  for (const h of [...HARNESSES, '_modelo-harness']) {
    const t = ler(`modelos/agentes/${h}.md`);
    checar(`030: agentes/${h} acha a cópia do método pela skill metodo:consultar`, !t.includes('da cópia do método') || t.includes('metodo:consultar'));
  }
  const des = ler('modelos/agentes/designer.md');
  checar('030: agentes/designer acha o núcleo 04 pela metodo:consultar', !des.includes('na cópia do método') || /nucleo\/04[^\n]*metodo:consultar/.test(des));
  checar('030: sessões: a Lead abre com /metodo:lead', ler('nucleo/02-sessoes-e-papeis.md').includes('/metodo:lead'));
  checar('030: modelo de PR do método pede o claude plugin validate', ler('.github/pull_request_template.md').includes('claude plugin validate .'));
  checar('030: prompt da sessão do método valida o plugin', ler('modelos/prompt-sessao-do-metodo.md').includes('claude plugin validate .'));
  // Decisão 040: o processo/ do projeto guarda só o conhecimento dele; harnesses, referências e scripts vêm do plugin
  checar('030/040: o processo/ do núcleo 05 não lista agentes/, referencias/ nem scripts/ e diz que vêm do plugin', !/^processo\/[^\n]*(agentes|referencias|scripts)\//m.test(ler('nucleo/05-git-github-e-ci.md')) && ler('nucleo/05-git-github-e-ci.md').includes('vêm da cópia do plugin'));
}

// 030: segunda revisão independente (achados 1 a 20, menos a licença)
{
  const t = (c) => (existsSync(join(RAIZ, c)) ? ler(c) : '');
  const claudeProjM = t('modelos/CLAUDE-projeto.md');
  const precM = (claudeProjM.split('## Quando uma skill do Addy diz outra coisa')[1] || '').split('\n## ')[0];
  // Uma lista de tarefas: as issues (a regra da própria planning-and-task-breakdown)
  const comTodo = vivos.filter(([n, x]) => /(?<![\w-])todo\.md/.test(x) && n !== 'modelos/CLAUDE-projeto.md').map(([n]) => n);
  checar('030: as issues são a lista de tarefas; nenhum arquivo ativo pede o tasks/todo.md', comTodo.length === 0, comTodo.join(', '));
  checar('030: a tabela do CLAUDE.md do projeto diz que as issues substituem o tasks/todo.md', /planning-and-task-breakdown[^\n]*\|[^\n]*em vez do `tasks\/todo\.md`/.test(precM));
  // Uma sessão de Builder por issue, aberta pela Lead (em paralelo quando não colidem, decisão 039)
  const bld = t('modelos/agentes/builder.md');
  checar('030: o Builder constrói uma issue por sessão e não pega a próxima', bld.includes('uma issue por sessão') && !/pegue a próxima tarefa|segue o plano em sequência/.test(bld));
  for (const c of ['modelos/agentes/lead.md', 'nucleo/02-sessoes-e-papeis.md']) checar(`030: ${c} diz uma sessão de Builder por issue`, t(c).includes('uma sessão por issue'));
  const emSequencia = vivos.filter(([, x]) => /segue as tarefas do plano em sequência|segue o plano em sequência|pega a próxima depois de entregar/.test(x)).map(([n]) => n);
  checar('030: nenhum arquivo diz que a mesma Builder segue o plano', emSequencia.length === 0, emSequencia.join(', '));
  // Restos de versões antigas
  const restos = /\bos especialistas\b|\bum especialista\b|\bdos especialistas\b|agentes especialistas|especialistas do risco|e especialistas\b|Builder do tema|responsável pelo tema|modo com especialistas|Frontend transforma|\| especialista \||Especialista:|única fonte de regras|cópia local/;
  const comRestos = [...vivos, ['imagens/trilhas.svg', t('imagens/trilhas.svg')]].filter(([, x]) => restos.test(x)).map(([n, x]) => `${n} (${x.match(restos)[0]})`);
  checar('030: sem restos de especialistas, cópia local, Frontend e "única fonte de regras"', comRestos.length === 0, comRestos.join(', '));
  // Política: as fontes de regra do projeto passam pela pessoa
  const regras = (JSON.parse(t('modelos/aprovacoes.json') || '{}').areas_sensiveis || {}).regras || [];
  for (const c of ['CLAUDE.md', 'processo/aprovacoes.json', '.github/scripts/**', '.github/workflows/politica.yml']) checar(`030/040: a política protege ${c}`, regras.includes(c));
  checar('038: a política não cita mais o DESENVOLVIMENTO.md', !regras.includes('DESENVOLVIMENTO'));
  // Atualização e caminho sem plugin
  checar('030: o README manda atualizar o plugin instalado', readme.includes('/plugin update metodo@metodo-de-desenvolvimento'));
  checar('030: o README diz que sem o plugin as sessões não acham o método', readme.includes('não acham o método'));
  // Padrões alinhados
  checar('030: o Builder confere a WCAG 2.2 AA', bld.includes('WCAG 2.2 AA'));
  checar('030: o CLAUDE.md do projeto declara o lugar dos ADRs', /documentation-and-adrs[^\n]*processo\/decisoes\//.test(claudeProjM));
  checar('030: a Definição de Pronto lembra o aprovo #N do Profundo', /Definição de Pronto pede[^\n]*aprovo #N/.test(t('nucleo/03-skills-e-testes.md')));
  checar('030: referência do Designer: security-and-hardening é do Architect e do Builder', /`security-and-hardening` \| Architect e Builder/.test(t('modelos/referencias/designer.md')));
  checar('030: referência do Product: security-and-hardening inclui o Builder', /`security-and-hardening`[^\n]*Builder/.test(t('modelos/referencias/product.md')));
  checar('030: referência do Architect: shipping-and-launch é do Builder e da Lead', /`shipping-and-launch` \| Builder e Lead/.test(t('modelos/referencias/architect.md')));
  checar('030: referência da Lead: code-simplification como o Builder faz', /code-simplification[^\n]*antes do PR/.test(t('modelos/referencias/lead.md')));
  checar('030: metodo:consultar mostra as decisões', t('skills/consultar/SKILL.md').includes('decisoes/'));
  checar('038: /metodo:atualizar-projeto migra o DESENVOLVIMENTO.md antigo para a seção Este projeto e apaga o arquivo', ['processo/DESENVOLVIMENTO.md', 'Este projeto', 'apague'].every((x) => t('skills/atualizar-projeto/SKILL.md').includes(x)));
  // Segunda passada da revisão
  checar('031: o núcleo 01 diz que a Lead abre a sessão da próxima issue', t('nucleo/01-fluxo-de-ponta-a-ponta.md').includes('abre a sessão da próxima issue') && !t('nucleo/01-fluxo-de-ponta-a-ponta.md').includes('entrega a próxima tarefa à Builder'));
  checar('031: o README mostra uma sessão de Builder por issue, e a documentação técnica cita a decisão', /\| \*\*Builder\*\* \| Sessão, uma por issue/.test(readme) && ler('imagens/src/pdf/tecnica/decisions.md').includes('decisoes/031-builder-por-issue-e-issues-como-lista.md'));
  checar('031: a figura da equipe mostra uma sessão por issue', t('imagens/equipe.svg').includes('Uma sessão por issue') && !t('imagens/equipe.svg').includes('uma tarefa por vez'));
  checar('031: o CLAUDE.md do projeto fala em uma issue por sessão', t('modelos/CLAUDE-projeto.md').includes('para uma issue, numa sessão') && !t('modelos/CLAUDE-projeto.md').includes('uma tarefa por vez'));
  checar('030: referência do Designer: shipping-and-launch é do Builder e da Lead', /`shipping-and-launch` \| Builder e Lead/.test(t('modelos/referencias/designer.md')));
  checar('031: no Orca a branch da Builder sai do --name (builder/<N>-<slug>), exceção registrada no núcleo 05', t('nucleo/05-git-github-e-ci.md').includes('builder/<N>-<slug>'));
  // 18.0.1: o /plugin update não instala as dependências novas (testado no Claude Code 2.1.332)
  const atualizarReadme = (readme.split('### Atualizar um projeto que já usa o método')[1] || '').split('\n## ')[0];
  for (const c of ['/plugin marketplace update metodo-de-desenvolvimento', '/plugin update metodo@metodo-de-desenvolvimento', '/plugin install agent-skills@metodo-de-desenvolvimento', '/plugin install security-audit@metodo-de-desenvolvimento', '/reload-plugins'])
    checar(`18.0.1: o README ensina a atualizar com ${c}`, atualizarReadme.includes(c));
  checar('18.0.1: a decisão 030 diz que o update não instala as dependências', t('decisoes/030-metodo-como-plugin.md').includes('não instala as dependências'));
  checar('030: decisão 029 sem a frase incompleta', !t('decisoes/029-alinhamento-dos-agentes.md').includes('e um subagente pode;'));
}

// 19.0.0 (decisão 032): a Lead integra sozinha o que não tem impacto; o README explica o uso passo a passo
{
  const t = (c) => (existsSync(join(RAIZ, c)) ? ler(c) : '');
  const fl = t('nucleo/01-fluxo-de-ponta-a-ponta.md');
  const semImpacto = (fl.split('### O resto a Lead integra sozinha')[1] || '').split('\n### ')[0];
  checar('032/034: o núcleo 01 diz o que a Lead integra sozinha', semImpacto.length > 0);
  for (const termo of ['mesmo fora do plano', 'nasceu dela', 'resumo por marco', 'muda o que será construído', '`git revert`'])
    checar(`032/034: "O resto a Lead integra sozinha" cobre ${termo}`, semImpacto.includes(termo));
  const crit5 = (fl.split('5. **Autorização.**')[1] || '').split('\n')[0];
  checar('032/034: o critério de autorização aponta a lista do aprovo e o que a Lead integra sozinha', crit5.includes('#o-que-pede-o-aprovo-da-pessoa') && crit5.includes('#o-resto-a-lead-integra-sozinha'));
  const lead = t('modelos/agentes/lead.md');
  checar('032: a Lead integra sozinha o que não tem impacto, mesmo fora do plano', lead.includes('fora da lista do aprovo') && lead.includes('mesmo fora do plano') && !lead.includes('Isso vale para o que está fora do plano aprovado'));
  checar('032/034: a tabela de desculpas da Lead cobre pedir aprovação do que está fora da lista', /\| "[^"]*fora da lista[^"]*" \|/.test(lead));
  checar('032/034: o CLAUDE.md do projeto diz o que a Lead integra sozinha', t('modelos/CLAUDE-projeto.md').includes('fora da lista do aprovo') && t('modelos/CLAUDE-projeto.md').includes('integra sozinha'));
  const prec = (t('modelos/CLAUDE-projeto.md').split('## Quando uma skill do Addy diz outra coisa')[1] || '').split('\n## ')[0];
  checar('032/034: a tabela do CLAUDE.md do projeto resolve a aprovação humana da Definição de Pronto', /definition-of-done[^\n]*\|[^\n]*fora da lista/.test(prec));
  checar('032/034: a Definição de Pronto do núcleo 03 delega à Lead o que está fora da lista', /Definição de Pronto pede[^\n]*fora da lista/.test(t('nucleo/03-skills-e-testes.md')));
  const ap = t('imagens/aprovacao.svg').replace(/<[^>]+>/g, ' ');
  checar('032/034: a figura de aprovação mostra que a Lead integra o resto, mesmo fora do plano', ap.includes('mesmo fora do plano') && !ap.includes('Toca área sensível'));
  checar('032: decisão registrada', existsSync(join(RAIZ, 'decisoes/032-lead-integra-sem-impacto.md')));
  // README: como usar, passo a passo
  const uso = (readme.split('## Comece aqui')[1] || '').split('\n## ')[0];
  checar('README: seção "Comece aqui" antes da instalação detalhada', uso.length > 0 && readme.indexOf('## Comece aqui') < readme.indexOf('## Instalação em detalhe'));
  for (const termo of ['/metodo:novo-projeto', '/metodo:lead', 'aprovo o plano', 'aprovo #N', 'resumo por marco', '| Você |', '| A Lead |'])
    checar(`README: "Comece aqui" mostra ${termo}`, uso.includes(termo));
}

// 20.0.0 (decisão 033): as skills são carregadas de fato; um hook registra e o merge exige o registro
{
  const t = (a) => (existsSync(join(RAIZ, a)) ? ler(a) : '');
  const SEMPRE = {
    lead: ['code-review-and-quality', 'git-workflow-and-versioning'],
    product: ['spec-driven-development', 'planning-and-task-breakdown'],
    architect: ['api-and-interface-design', 'documentation-and-adrs'],
    designer: ['frontend-ui-engineering', 'accessibility-engineering'],
    builder: ['context-engineering', 'incremental-implementation', 'test-driven-development', 'code-review-and-quality'],
  };
  for (const [p, esperadas] of Object.entries(SEMPRE)) {
    const h = t(`modelos/agentes/${p}.md`);
    const linha = h.split('\n').find((l) => l.includes('**Carregue sempre:**')) || '';
    const lidas = [...linha.matchAll(/`agent-skills:([a-z0-9-]+)`/g)].map((m) => m[1]);
    checar(`033: ${p} tem a linha "Carregue sempre:" só com skills do Addy`, lidas.length > 0 && lidas.every((s) => SKILLS_ADDY.includes(s)), linha);
    for (const s of esperadas) checar(`033: ${p} carrega sempre ${s}`, lidas.includes(s), linha);
    checar(`033: ${p} manda carregar pela ferramenta Skill, com o nome completo, nunca de memória`, h.includes('ferramenta Skill') && h.includes('`agent-skills:<nome>`') && h.includes('nunca de memória'));
    checar(`033: ${p} responde à desculpa "Já conheço essa skill"`, /\| "Já conheço essa skill[^"]*" \|[^\n]*registr/.test(h));
  }
  const bld = t('modelos/agentes/builder.md');
  const mapa = (bld.split('## Mapa de cenários')[1] || '').split('\n## ')[0];
  const linhasMapa = mapa.split('\n').filter((l) => /^\| \*\*/.test(l));
  const foraDoAddy = linhasMapa.flatMap((l) => [...(l.split('|')[2] || '').matchAll(/`([^`]+)`/g)].map((m) => m[1]).filter((x) => /^[a-z0-9-]+$/.test(x) && !SKILLS_ADDY.includes(x)));
  checar('033: a coluna de skills do mapa só cita skills do Addy (o guarda exige cada uma)', linhasMapa.length >= 13 && foraDoAddy.length === 0, foraDoAddy.join(', '));
  checar('033: o mapa tem o cenário Documentação', linhasMapa.some((l) => l.startsWith('| **Documentação**') && l.split('|')[2].includes('`documentation-and-adrs`')));
  checar('033: o relatório da Builder traz as skills do registro, não da memória', /### Skills usadas\n[^\n]*skills-carregadas\.mjs --pr/.test(bld));
  const lead = t('modelos/agentes/lead.md');
  checar('033: a Lead cita o PR (#N) no pedido de cada persona', lead.includes('no pedido de cada persona') && lead.includes('`#N`'));
  checar('033: a regra 6 da Lead manda carregar pela ferramenta Skill o que um passo cita', /^6\. [^\n]*using-agent-skills[^\n]*ferramenta Skill/m.test(lead));
  const tpl = t('modelos/pull_request_template.md');
  for (const termo of ['Papel:', 'Cenários:', '## Skills usadas', 'skills-carregadas.mjs --pr'])
    checar(`033: o modelo de PR traz ${termo}`, tpl.includes(termo));
  const tst = t('nucleo/03-skills-e-testes.md');
  const secao = (tst.split('## Como carregar uma skill')[1] || '').split('\n## ')[0];
  checar('033: o núcleo 03 tem "Como carregar uma skill"', secao.length > 0);
  for (const termo of ['ferramenta Skill', '`agent-skills:<nome>`', 'nunca de memória', 'registrar-skill.mjs', 'registro-de-skills.jsonl', '**Carregue sempre:**', 'Cenários:', '`#N`', 'skills-carregadas.mjs', 'decisão 033'])
    checar(`033: "Como carregar uma skill" cobre ${termo}`, secao.includes(termo));
  checar('033: o núcleo 01 lista o registro de skills entre as garantias', (fluxo.split('### Como a regra é garantida')[1] || '').split('\n### ')[0].includes('registrar-skill.mjs'));
  checar('033: o CLAUDE.md do projeto manda carregar pela ferramenta Skill', t('modelos/CLAUDE-projeto.md').includes('ferramenta Skill') && t('modelos/CLAUDE-projeto.md').includes('`agent-skills:<nome>`'));
  const gen = t('scripts/novo-projeto.sh');
  checar('033/040: o gerador não copia o hook nem o script do registro (rodam do plugin)', !gen.includes('modelos/hooks/registrar-skill.mjs|') && !gen.includes('modelos/skills-carregadas.mjs|'));
  checar('033: o CLAUDE.md do projeto explica o registro das skills', t('modelos/CLAUDE-projeto.md').includes('skills-carregadas.mjs --pr'));
  const usadas = (readme.split('### O registro das skills')[1] || '').split('\n## ')[0];
  checar('033: o README explica como saber que as skills foram usadas', usadas.includes('skills-carregadas.mjs --pr') && usadas.includes('ferramenta Skill'));
  checar('033: decisão registrada', existsSync(join(RAIZ, 'decisoes/033-skills-carregadas-de-fato.md')));
  checar('033: VERSION é 20.0.0 ou maior', Number(versao.split('.')[0]) >= 20, versao);

  // Comportamento: projeto gerado, gh falso e entradas simuladas dos hooks
  const base = mkdtempSync(join(tmpdir(), 'metodo-skills-'));
  try {
    const proj = join(base, 'projeto');
    mkdirSync(proj);
    execFileSync('git', ['init', '-q', proj]);
    const ramo = (b) => execFileSync('git', ['-C', proj, 'symbolic-ref', 'HEAD', `refs/heads/${b}`]);
    ramo('main');
    const gerado = spawnSync('bash', [join(RAIZ, 'scripts/novo-projeto.sh'), proj], { encoding: 'utf8' });
    checar('033: o gerador conclui', gerado.status === 0, gerado.stderr);
    const cfg = JSON.parse(ler('modelos/hooks/hooks.json') || '{}');
    checar('033/040: os hooks do plugin ligam o registro no PostToolUse (Skill e Agent) e no UserPromptSubmit', (cfg.hooks?.PostToolUse || []).some((h) => /Skill/.test(h.matcher) && /Agent/.test(h.matcher) && JSON.stringify(h).includes('registrar-skill.mjs')) && JSON.stringify(cfg.hooks?.UserPromptSubmit || '').includes('registrar-skill.mjs'));
    if (existsSync(join(proj, 'processo/aprovacoes.json'))) {
      const fakeGh = join(base, 'gh-falso.mjs');
      writeFileSync(fakeGh, "#!/usr/bin/env node\nprocess.stdout.write(process.env.FAKE_PR || '{}');\n");
      chmodSync(fakeGh, 0o755);
      const env = (fake) => ({ ...process.env, POLITICA_GH: fakeGh, FAKE_PR: fake, CLAUDE_PROJECT_DIR: proj });
      const pr = (n, o = {}) => {
        const { papel = 'builder', cenarios = 'Tela ou componente', trilha = 'Padrão', branch = 'builder/20-login', arquivos = ['src/login.js'], linhas = 20, aprovacao = 'não precisa', etiqueta = 'lead-integra' } = o;
        const corpo = `${aprovacao === null ? '' : `**Sua aprovação:** ${aprovacao}\n\n`}Impacto e motivo: ${trilha}\n\n${papel === null ? '' : `**Papel:** ${papel}\n\n`}${cenarios === null ? '' : `**Cenários:** ${cenarios}\n`}`;
        return JSON.stringify({ number: n, headRefOid: 'abc1234def5678', headRefName: branch, body: corpo, files: arquivos.map((path) => ({ path })), additions: linhas, deletions: 0, labels: etiqueta ? [{ name: etiqueta }] : [] });
      };
      const pol = (fake, ...a) => spawnSync(process.execPath, [join(proj, '.github/scripts/politica-de-integracao.mjs'), '--pr', '20', ...a], { encoding: 'utf8', env: env(fake) });
      const json = (r) => { try { return JSON.parse(r.stdout); } catch { return {}; } };
      const nomes = (lista) => (lista || []).map((x) => x.skill);
      let r = pol(pr(20, { papel: null }));
      checar('033: a política recusa PR sem papel', r.status === 1 && /papel/i.test(r.stdout), r.stdout);
      r = pol(pr(20, { papel: 'gerente' }));
      checar('033: a política recusa papel que não tem harness', r.status === 1 && /papel/i.test(r.stdout), r.stdout);
      r = pol(pr(20, { cenarios: null }));
      checar('033: a política recusa PR da Builder sem cenário', r.status === 1 && /cen[áa]rio/i.test(r.stdout), r.stdout);
      r = pol(pr(20, { cenarios: 'Tela bonita' }));
      checar('033: a política recusa cenário fora do mapa', r.status === 1 && r.stdout.includes('Tela bonita'), r.stdout);
      r = pol(pr(20));
      const ex = nomes(json(r).skills_exigidas);
      checar('033: a política exige as skills do papel e as do cenário', r.status === 0 && ['agent-skills:context-engineering', 'agent-skills:test-driven-development', 'agent-skills:frontend-ui-engineering', 'agent-skills:browser-testing-with-devtools', 'agent-skills:accessibility-engineering'].every((s) => ex.includes(s)) && !ex.some((s) => /tokens/.test(s)), r.stdout);
      checar('033: Padrão pequeno exige só code-reviewer', JSON.stringify(nomes(json(r).personas_exigidas)) === '["agent-skills:code-reviewer"]', r.stdout);
      r = pol(pr(20, { arquivos: ['a.js', 'b.js', 'c.js'] }));
      checar('033: Padrão acima do corte exige code-reviewer e test-engineer', JSON.stringify(nomes(json(r).personas_exigidas)) === '["agent-skills:code-reviewer","agent-skills:test-engineer"]', r.stdout);
      r = pol(pr(20, { trilha: 'Profundo', cenarios: 'Migração de dados' }));
      checar('033: Profundo exige o leque completo', ['code-reviewer', 'test-engineer', 'security-auditor'].every((p) => nomes(json(r).personas_exigidas).includes(`agent-skills:${p}`)), r.stdout);
      r = pol(pr(20, { trilha: 'Básico', papel: 'lead', cenarios: 'Documentação' }));
      checar('033: Básico não exige persona', r.status === 0 && nomes(json(r).personas_exigidas).length === 0, r.stdout);
      r = pol(pr(20, { papel: 'designer', cenarios: null, arquivos: ['processo/telas/login.md'] }));
      checar('033: o Designer não precisa declarar cenário', r.status === 0 && nomes(json(r).skills_exigidas).includes('agent-skills:frontend-ui-engineering'), r.stdout);
      r = pol(pr(20), '--resumo');
      checar('033: o resumo do CI mostra papel, cenários e skills exigidas', ['Papel: builder', 'Cenários: Tela ou componente', 'Skills exigidas', 'Personas exigidas'].every((x) => r.stdout.includes(x)), r.stdout);

      const hook = (nome, entrada, fake = pr(20)) => spawnSync(process.execPath, [join(RAIZ, 'modelos/hooks', nome)], { input: JSON.stringify({ cwd: proj, ...entrada }), encoding: 'utf8', env: env(fake) });
      const carregar = (skill, sessao) => hook('registrar-skill.mjs', { hook_event_name: 'PostToolUse', session_id: sessao, tool_name: 'Skill', tool_input: { skill } });
      const persona = (tipo, prompt) => hook('registrar-skill.mjs', { hook_event_name: 'PostToolUse', session_id: 's-lead', tool_name: 'Agent', tool_input: { subagent_type: `agent-skills:${tipo}`, description: 'Revisão', prompt } });
      const merge = (n, sessao, fake) => hook('guardar-integracao.mjs', { hook_event_name: 'PreToolUse', session_id: sessao, tool_name: 'Bash', tool_input: { command: `gh pr merge ${n} --merge --match-head-commit abc1234def5678` } }, fake);
      const registro = join(proj, '.git/registro-de-skills.jsonl');
      const lerReg = () => (existsSync(registro) ? readFileSync(registro, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);

      ramo('builder/20-login');
      r = carregar('agent-skills:test-driven-development', 's-builder');
      checar('033: o hook de registro nunca bloqueia', r.status === 0, r.stderr);
      checar('033: a carga fica registrada com a branch e a sessão', lerReg().some((e) => e.skill === 'agent-skills:test-driven-development' && e.branch === 'builder/20-login' && e.sessao === 's-builder' && e.tipo === 'skill'), JSON.stringify(lerReg()));
      r = hook('registrar-skill.mjs', { hook_event_name: 'UserPromptSubmit', session_id: 's-builder', prompt: '/agent-skills:frontend-ui-engineering a tela de login' });
      checar('033: o comando digitado pela pessoa conta como carga', lerReg().some((e) => e.skill === 'agent-skills:frontend-ui-engineering' && e.via === 'comando'), JSON.stringify(lerReg()));
      hook('registrar-skill.mjs', { hook_event_name: 'UserPromptSubmit', session_id: 's-builder', prompt: 'leia /agent-skills:shipping-and-launch depois' });
      checar('033: só conta o comando no começo da mensagem', !lerReg().some((e) => e.skill === 'agent-skills:shipping-and-launch'));

      ramo('main');
      r = merge(20, 's-lead');
      checar('033: o merge sem as skills exigidas é bloqueado e lista o que falta', r.status === 2 && r.stderr.includes('agent-skills:browser-testing-with-devtools') && r.stderr.includes('agent-skills:code-reviewer') && !r.stderr.includes('- agent-skills:test-driven-development ') && /skills-carregadas\.mjs"? --pr 20/.test(r.stderr), r.stderr);
      ramo('builder/20-login');
      for (const s of ['context-engineering', 'incremental-implementation', 'code-review-and-quality', 'browser-testing-with-devtools']) carregar(`agent-skills:${s}`, 's-builder');
      carregar('accessibility-engineering', 's-builder');
      ramo('main');
      persona('code-reviewer', 'Revise o PR #21 no commit abc1234.');
      r = merge(20, 's-lead');
      checar('033: a persona chamada para outro PR não conta', r.status === 2 && r.stderr.includes('agent-skills:code-reviewer'), r.stderr);
      persona('code-reviewer', 'Revise o PR #20 no commit abc1234.');
      r = merge(20, 's-lead');
      checar('033: sem as skills da Lead na sessão dela, o merge é bloqueado', r.status === 2 && r.stderr.includes('agent-skills:git-workflow-and-versioning'), r.stderr);
      carregar('agent-skills:code-review-and-quality', 's-lead');
      carregar('agent-skills:git-workflow-and-versioning', 's-lead');
      r = merge(20, 's-lead');
      checar('033: com tudo registrado, o merge passa', r.status === 0, r.stderr);
      r = merge(20, 's-outra');
      checar('033: as skills da Lead contam só na sessão que integra', r.status === 2 && r.stderr.includes('agent-skills:git-workflow-and-versioning'), r.stderr);
      const builderOutra = pr(20, { branch: 'builder/30-outra' });
      r = merge(20, 's-lead', builderOutra);
      checar('033: skill carregada em outra branch não conta para a Builder', r.status === 2 && r.stderr.includes('agent-skills:frontend-ui-engineering'), r.stderr);
      const docLead = pr(22, { papel: 'lead', cenarios: 'Documentação', trilha: 'Básico', branch: 'docs/guia', arquivos: ['docs/guia.md'] });
      r = merge(22, 's-lead', docLead);
      checar('033: no PR da Lead, a skill carregada na sessão dela conta', r.status === 2 && r.stderr.includes('agent-skills:documentation-and-adrs') && !r.stderr.includes('agent-skills:code-review-and-quality'), r.stderr);
      carregar('documentation-and-adrs', 's-lead');
      r = merge(22, 's-lead', docLead);
      checar('033: o Básico da Lead com as skills carregadas passa sem persona', r.status === 0, r.stderr);

      const rel = (n, fake) => spawnSync(process.execPath, [join(RAIZ, 'modelos/skills-carregadas.mjs'), '--pr', String(n)], { encoding: 'utf8', env: env(fake), cwd: proj });
      r = rel(20, pr(20));
      checar('033: skills-carregadas.mjs --pr mostra cada exigida como carregada', r.status === 0 && r.stdout.includes('## Skills usadas') && r.stdout.includes('agent-skills:frontend-ui-engineering') && r.stdout.includes('agent-skills:code-reviewer') && !r.stdout.includes('| não |'), r.stdout + r.stderr);
      r = rel(20, builderOutra);
      checar('033: skills-carregadas.mjs --pr aponta o que falta e sai com erro', r.status === 1 && r.stdout.includes('| não |'), r.stdout + r.stderr);

      r = hook('guardar-integracao.mjs', { tool_name: 'Write', tool_input: { file_path: registro, content: '' } });
      checar('033: o guarda bloqueia o Write no registro de skills', r.status === 2, r.stderr);
      r = hook('guardar-integracao.mjs', { tool_name: 'Bash', tool_input: { command: `echo '{}' >> ${registro}` } });
      checar('033: o guarda bloqueia a escrita no registro de skills pelo shell', r.status === 2, r.stderr);
      r = hook('guardar-integracao.mjs', { tool_name: 'Bash', tool_input: { command: `node ${join(RAIZ, 'modelos/skills-carregadas.mjs')} --pr 20` } });
      checar('033: o guarda deixa rodar o relatório', r.status === 0, r.stderr);
    }
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
}

// 21.0.0 (decisão 034): só uma lista curta pede o aprovo #N, e o PR diz no topo e na etiqueta se espera a pessoa
{
  const t = (a) => (existsSync(join(RAIZ, a)) ? ler(a) : '');
  const ap = existsSync(join(RAIZ, 'modelos/aprovacoes.json')) ? JSON.parse(ler('modelos/aprovacoes.json')) : {};
  checar('034: aprovacoes.json lista as áreas que pedem a pessoa', JSON.stringify(ap.pedem_aprovacao) === JSON.stringify(['autenticacao', 'pagamentos', 'dados', 'segredos', 'contrato', 'regras']), JSON.stringify(ap.pedem_aprovacao));
  checar('034: CI e infraestrutura são área sensível que não pede a pessoa', Array.isArray(ap.areas_sensiveis?.infraestrutura) && !('publicacao' in (ap.areas_sensiveis || {})) && !(ap.pedem_aprovacao || []).includes('infraestrutura'));
  checar('034: o workflow da política é regra (um agente não afrouxa o próprio check)', (ap.areas_sensiveis?.regras || []).includes('.github/workflows/politica.yml'));
  checar('034: o CI da política reage à etiqueta', /types: \[[^\]]*labeled[^\]]*unlabeled/.test(t('modelos/ci-politica.yml')));
  const tpl = t('modelos/pull_request_template.md');
  checar('034: o modelo de PR abre com "Sua aprovação:"', /^\*\*Sua aprovação:\*\*/.test(tpl) && tpl.includes('precisa-da-sua-aprovacao') && tpl.includes('lead-integra'));
  const fl = t('nucleo/01-fluxo-de-ponta-a-ponta.md');
  const lista = (fl.split('### O que pede o aprovo da pessoa')[1] || '').split('\n### ')[0];
  checar('034: o núcleo 01 tem a lista do aprovo', lista.length > 0);
  for (const termo of ['**Segurança:**', '**Pagamentos**', '**Dados:**', '**Contrato da API', '**Publicação em produção', '`git revert`', '**As regras', 'pedem_aprovacao', '`merge_publica`', 'Sua aprovação:', 'precisa-da-sua-aprovacao', 'lead-integra', 'decisão 034'])
    checar(`034: a lista do aprovo cobre ${termo}`, lista.includes(termo));
  const resto = (fl.split('### O resto a Lead integra sozinha')[1] || '').split('\n### ')[0];
  checar('034: o resto inclui CI, infraestrutura e o Profundo fora da lista, com o leque completo', resto.includes('CI e infraestrutura') && resto.includes('Profundo') && resto.includes('`security-auditor`'));
  const lead = t('modelos/agentes/lead.md');
  checar('034: a Lead marca a etiqueta e cria as etiquetas que faltam', lead.includes('precisa-da-sua-aprovacao') && lead.includes('lead-integra') && lead.includes('gh label create'));
  checar('034: o CLAUDE.md do projeto mostra a lista e a etiqueta', t('modelos/CLAUDE-projeto.md').includes('precisa-da-sua-aprovacao') && /publicação em produção/i.test(t('modelos/CLAUDE-projeto.md')));
  const quem = (readme.split('## A sua aprovação')[1] || '').split('\n## ')[0];
  checar('034: o README mostra a lista curta e a etiqueta', ['segurança', 'pagamentos', 'dados', 'contrato da API', 'publicação em produção', '`git revert`', 'CI e infraestrutura', 'precisa-da-sua-aprovacao', 'lead-integra'].every((x) => quem.includes(x)), quem.slice(0, 200));
  checar('034: a decisão 032 aponta a 034', t('decisoes/032-lead-integra-sem-impacto.md').includes('034'));
  checar('034: decisão registrada', existsSync(join(RAIZ, 'decisoes/034-aprovacao-so-no-que-e-maior.md')));
  checar('034: VERSION é 21.0.0 ou maior', Number(versao.split('.')[0]) >= 21, versao);

  const base = mkdtempSync(join(tmpdir(), 'metodo-aprovo-'));
  try {
    const proj = join(base, 'projeto');
    mkdirSync(proj);
    execFileSync('git', ['init', '-q', proj]);
    execFileSync('git', ['-C', proj, 'symbolic-ref', 'HEAD', 'refs/heads/main']);
    const gerado = spawnSync('bash', [join(RAIZ, 'scripts/novo-projeto.sh'), proj], { encoding: 'utf8' });
    checar('034: o gerador conclui', gerado.status === 0, gerado.stderr);
    const fakeGh = join(base, 'gh-falso.mjs');
    writeFileSync(fakeGh, "#!/usr/bin/env node\nprocess.stdout.write(process.env.FAKE_PR || '{}');\n");
    chmodSync(fakeGh, 0o755);
    const env = (fake) => ({ ...process.env, POLITICA_GH: fakeGh, FAKE_PR: fake, CLAUDE_PROJECT_DIR: proj });
    const pr = (o = {}) => {
      const { arquivos = ['src/app.js'], trilha = 'Padrão', aprovacao = 'não precisa (correção de bug)', etiquetas = ['lead-integra'] } = o;
      const corpo = `${aprovacao === null ? '' : `**Sua aprovação:** ${aprovacao}\n\n`}Impacto e motivo: ${trilha}\n\n**Papel:** builder\n\n**Cenários:** Correção de bug`;
      return JSON.stringify({ number: 40, headRefOid: 'abc1234def5678', headRefName: 'builder/40-x', body: corpo, files: arquivos.map((path) => ({ path })), additions: 10, deletions: 0, labels: etiquetas.map((name) => ({ name })) });
    };
    const pol = (fake) => spawnSync(process.execPath, [join(proj, '.github/scripts/politica-de-integracao.mjs'), '--pr', '40'], { encoding: 'utf8', env: env(fake) });
    const json = (r) => { try { return JSON.parse(r.stdout); } catch { return {}; } };
    const arq = (lista, trilha) => spawnSync(process.execPath, [join(proj, '.github/scripts/politica-de-integracao.mjs'), '--arquivos', lista, '--trilha', trilha], { encoding: 'utf8' });
    let r = arq('.github/workflows/ci.yml', 'Profundo');
    checar('034: workflow do CI leva ao Profundo, mas não pede a pessoa', r.status === 0 && json(r).areas?.some((a) => a.area === 'infraestrutura') && json(r).requer_aprovacao === false, r.stdout + r.stderr);
    r = arq('src/app.js', 'Profundo');
    checar('034: Profundo fora da lista não pede a pessoa', r.status === 0 && json(r).requer_aprovacao === false, r.stdout);
    for (const [caminho, area] of [['src/auth/login.js', 'autenticacao'], ['src/payments/pix.js', 'pagamentos'], ['db/migrations/002.sql', 'dados'], ['config/.env', 'segredos'], ['processo/contrato-api.md', 'contrato'], ['.github/workflows/politica.yml', 'regras']]) {
      r = arq(caminho, 'Profundo');
      checar(`034: ${area} pede a pessoa`, r.status === 0 && json(r).requer_aprovacao === true && json(r).motivos.some((m) => m.includes(area)), r.stdout);
    }
    r = pol(pr({ aprovacao: null }));
    checar('034: PR sem "Sua aprovação:" é recusado', r.status === 1 && r.stdout.includes('Sua aprovação'), r.stdout);
    r = pol(pr({ arquivos: ['db/migrations/002.sql'], trilha: 'Profundo', etiquetas: ['lead-integra'] }));
    checar('034: "não precisa" num PR que toca dados é recusado', r.status === 1 && /dados/.test(r.stdout) && /precisa/.test(r.stdout), r.stdout);
    r = pol(pr({ aprovacao: 'precisa (a migração apaga uma coluna e não se desfaz)', etiquetas: ['precisa-da-sua-aprovacao'] }));
    checar('034: a Lead declara "precisa" e a política passa a pedir a pessoa', r.status === 0 && json(r).requer_aprovacao === true && json(r).motivos.some((m) => /declara/.test(m)), r.stdout);
    r = pol(pr({ etiquetas: [] }));
    checar('034: PR sem etiqueta é recusado e diz qual pôr', r.status === 1 && r.stdout.includes('lead-integra'), r.stdout);
    r = pol(pr({ etiquetas: ['precisa-da-sua-aprovacao'] }));
    checar('034: etiqueta que não confere com a política é recusada', r.status === 1 && r.stdout.includes('lead-integra'), r.stdout);
    r = pol(pr({ etiquetas: ['lead-integra', 'precisa-da-sua-aprovacao'] }));
    checar('034: as duas etiquetas juntas são recusadas', r.status === 1, r.stdout);
    r = pol(pr());
    checar('034: correção de bug fora da lista passa sem a pessoa', r.status === 0 && json(r).requer_aprovacao === false, r.stdout);
    const apProj = join(proj, 'processo/aprovacoes.json');
    const original = readFileSync(apProj, 'utf8');
    writeFileSync(apProj, original.replace('"merge_publica": false', '"merge_publica": true'));
    r = pol(pr());
    checar('034: com merge_publica, todo PR pede a pessoa', r.status === 1 && json(r).requer_aprovacao === true && json(r).motivos.includes('o merge publica'), r.stdout);
    writeFileSync(apProj, original);
    // O guarda: Profundo de CI com a etiqueta lead-integra integra sem o aprovo, com as skills registradas
    const hook = (nome, entrada, fake) => spawnSync(process.execPath, [join(RAIZ, 'modelos/hooks', nome)], { input: JSON.stringify({ cwd: proj, session_id: 's-lead', ...entrada }), encoding: 'utf8', env: env(fake) });
    const carregar = (skill, sessao) => hook('registrar-skill.mjs', { hook_event_name: 'PostToolUse', session_id: sessao, tool_name: 'Skill', tool_input: { skill: `agent-skills:${skill}` } });
    execFileSync('git', ['-C', proj, 'symbolic-ref', 'HEAD', 'refs/heads/builder/40-x']);
    for (const sk of ['context-engineering', 'incremental-implementation', 'test-driven-development', 'code-review-and-quality', 'debugging-and-error-recovery']) carregar(sk, 's-builder');
    execFileSync('git', ['-C', proj, 'symbolic-ref', 'HEAD', 'refs/heads/main']);
    for (const sk of ['code-review-and-quality', 'git-workflow-and-versioning']) carregar(sk, 's-lead');
    for (const p of ['code-reviewer', 'test-engineer', 'security-auditor']) hook('registrar-skill.mjs', { hook_event_name: 'PostToolUse', tool_name: 'Agent', tool_input: { subagent_type: `agent-skills:${p}`, prompt: 'Revise o PR #40.' } });
    const merge = (fake) => hook('guardar-integracao.mjs', { tool_name: 'Bash', tool_input: { command: 'gh pr merge 40 --merge --match-head-commit abc1234def5678' } }, fake);
    r = merge(pr({ arquivos: ['.github/workflows/ci.yml'], trilha: 'Profundo' }));
    checar('034: o guarda deixa a Lead integrar o Profundo de CI sem o aprovo', r.status === 0, r.stderr);
    r = merge(pr({ arquivos: ['src/auth/login.js'], trilha: 'Profundo', aprovacao: 'precisa (autenticação)', etiquetas: ['precisa-da-sua-aprovacao'] }));
    checar('034: o guarda segura a autenticação até o aprovo #40', r.status === 2 && r.stderr.includes('aprovo #40'), r.stderr);
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
}

// 28.0.0 (decisão 041): a aprovação pelo plano, um processo só. A pessoa aprova o plano uma vez, e a Lead integra em loop o PR que segue uma issue aprovada
{
  const t = (a) => (existsSync(join(RAIZ, a)) ? ler(a) : '');
  const ap = existsSync(join(RAIZ, 'modelos/aprovacoes.json')) ? JSON.parse(ler('modelos/aprovacoes.json')) : {};
  checar('041: aprovacoes.json vai à versão 3, sem perfil nem modo (um processo só)', ap.versao === 3 && !('modo' in ap) && !('perfil' in ap), JSON.stringify({ versao: ap.versao, modo: ap.modo, perfil: ap.perfil }));
  const form = t('modelos/issue-tarefa.yml');
  checar('041: a issue diz se o merge publica ou faz algo sem volta', /id: efeito/.test(form) && form.includes('Publica em produção') && form.includes('sem volta'));
  checar('041: a issue pede os arquivos permitidos em globs, um por linha', /id: arquivos_permitidos[\s\S]*?description:[^\n]*glob/i.test(form));
  checar('041: o CI da política lê a issue (issues: read)', /issues: read/.test(t('modelos/ci-politica.yml')));
  const fl = t('nucleo/01-fluxo-de-ponta-a-ponta.md');
  const modo = (fl.split('### Aprovação pelo plano')[1] || '').split('\n### ')[0];
  checar('041: o núcleo 01 explica a aprovação pelo plano', ['mesmo em todo projeto', 'aprovo o plano', 'aprovo a issue #N', 'Arquivos que a tarefa PODE tocar', 'desvio', 'descoberta', 'telas', 'decisão 041'].every((x) => modo.includes(x)), modo.slice(0, 200));
  checar('041: sem perfil nem modo de aprovação no núcleo', !/### Perfil do projeto|### Modo de aprovação/.test(fl));
  checar('041: uma lista só diz o que espera a pessoa (os gatilhos), e o aprovo por PR sai dela', /### O que pede o aprovo da pessoa[\s\S]*gatilho/.test(fl) && fl.includes('Duas listas, não três'));
  const lead = t('modelos/agentes/lead.md');
  checar('041: a Lead não pergunta perfil nem modo', !/perfil|"modo"/i.test(lead));
  checar('041: a Lead roda o loop e para só no desvio, na descoberta e nas telas', lead.includes('**Rode em loop:**') && /desvio/.test(lead) && /descoberta/.test(lead) && lead.includes('aprovo o plano'));
  const cp = t('modelos/CLAUDE-projeto.md');
  checar('041: o CLAUDE.md do projeto explica o aprovo o plano', cp.includes('aprovo o plano') && !/Perfil:|Modo de aprova/.test(cp));
  checar('041: /metodo:atualizar-projeto leva o aprovacoes.json à versão 3', /versão 3/.test(t('skills/atualizar-projeto/SKILL.md')) && t('skills/atualizar-projeto/SKILL.md').includes('issues: read'));
  checar('041: decisão registrada', existsSync(join(RAIZ, 'decisoes/041-aprovacao-pelo-plano.md')));
  checar('041: VERSION é 28.0.0 ou maior', Number(versao.split('.')[0]) >= 28, versao);

  const base = mkdtempSync(join(tmpdir(), 'metodo-plano-'));
  try {
    const proj = join(base, 'projeto');
    mkdirSync(proj);
    execFileSync('git', ['init', '-q', proj]);
    execFileSync('git', ['-C', proj, 'symbolic-ref', 'HEAD', 'refs/heads/main']);
    const gerado = spawnSync('bash', [join(RAIZ, 'scripts/novo-projeto.sh'), proj], { encoding: 'utf8' });
    checar('041: o gerador conclui', gerado.status === 0, gerado.stderr);
    // gh falso: "pr view" devolve FAKE_PR; "issue view N" devolve FAKE_ISSUE
    const fakeGh = join(base, 'gh-falso.mjs');
    writeFileSync(fakeGh, "#!/usr/bin/env node\nconst a = process.argv.slice(2);\nprocess.stdout.write((a[0] === 'issue' ? process.env.FAKE_ISSUE : process.env.FAKE_PR) || '{}');\n");
    chmodSync(fakeGh, 0o755);
    const issue = (o = {}) => {
      const { arquivos = '- src/auth/**\n- `test/auth/`', efeito = 'Não' } = o;
      return JSON.stringify({ number: 7, state: 'OPEN', body: `### Objetivo\n\nLogin com e-mail.\n\n### Arquivos que a tarefa PODE tocar\n\n${arquivos}\n\n### Arquivos que a tarefa NÃO pode tocar\n\n- src/pagamentos/**\n\n### O merge publica ou faz algo sem volta?\n\n${efeito}\n` });
    };
    const pr = (o = {}) => {
      const { arquivos = ['src/auth/login.js', 'test/auth/login.test.js'], fecha = 'Closes #7', aprovacao = 'não precisa (segue a issue #7 do plano aprovado)', etiquetas = ['lead-integra'] } = o;
      const corpo = `**Sua aprovação:** ${aprovacao}\n\n${fecha}\n\nImpacto e motivo: Profundo\n\n**Papel:** builder\n\n**Cenários:** Correção de bug`;
      return JSON.stringify({ number: 41, headRefOid: 'abc1234def5678', headRefName: 'builder/41-login', body: corpo, files: arquivos.map((path) => ({ path })), additions: 10, deletions: 0, labels: etiquetas.map((name) => ({ name })) });
    };
    const env = (fp, fi = issue()) => ({ ...process.env, POLITICA_GH: fakeGh, FAKE_PR: fp, FAKE_ISSUE: fi, CLAUDE_PROJECT_DIR: proj });
    const pol = (fp, fi) => spawnSync(process.execPath, [join(proj, '.github/scripts/politica-de-integracao.mjs'), '--pr', '41'], { encoding: 'utf8', env: env(fp, fi) });
    const json = (r) => { try { return JSON.parse(r.stdout); } catch { return {}; } };
    const precisa = { aprovacao: 'precisa (autenticação)', etiquetas: ['precisa-da-sua-aprovacao'] };
    const apProj = join(proj, 'processo/aprovacoes.json');
    const original = readFileSync(apProj, 'utf8');
    let r = pol(pr());
    checar('041: o PR dentro dos arquivos da issue não pede a pessoa e cita a issue', r.status === 0 && json(r).requer_aprovacao === false && json(r).plano?.issue === 7 && /^[0-9a-f]{16}$/.test(json(r).plano?.hash || ''), r.stdout + r.stderr);
    r = pol(pr({ arquivos: ['src/auth/login.js', 'src/pagamentos/pix.js'], ...precisa }));
    checar('041: arquivo fora da issue é desvio do plano e pede a pessoa', r.status === 0 && json(r).requer_aprovacao === true && json(r).motivos.some((m) => m.includes('fora da issue #7') && m.includes('src/pagamentos/pix.js')), r.stdout);
    r = pol(pr({ fecha: '', ...precisa }));
    checar('041: PR sem "Closes #N" na área sensível pede a pessoa', r.status === 0 && json(r).requer_aprovacao === true && json(r).motivos.some((m) => /Closes #N/.test(m)), r.stdout);
    r = pol(pr({ arquivos: ['src/app.js'], fecha: '' }));
    checar('041: fora da área sensível, o PR não precisa de issue', r.status === 0 && json(r).requer_aprovacao === false && !json(r).plano, r.stdout);
    writeFileSync(apProj, original.replace('"merge_publica": false', '"merge_publica": true'));
    r = pol(pr(precisa));
    checar('041: com merge_publica, a issue que diz "Não" não cobre a publicação', r.status === 0 && json(r).requer_aprovacao === true && json(r).motivos.some((m) => /publica/.test(m)), r.stdout);
    r = pol(pr(), issue({ efeito: 'Publica em produção' }));
    checar('041: a issue que declara a publicação a cobre', r.status === 0 && json(r).requer_aprovacao === false && json(r).plano?.issue === 7, r.stdout);
    writeFileSync(apProj, original);
    // 33.5.0: a issue de bug chama o campo de "Arquivos que a correção PODE tocar" e também cobre o PR
    const issueBug = JSON.stringify({ number: 7, state: 'OPEN', body: '### O que aconteceu\n\nO login expira.\n\n### Arquivos que a correção PODE tocar (a Lead preenche antes de entregar)\n\n- src/auth/**\n- test/auth/**\n\n### Arquivos que a correção NÃO pode tocar (a Lead preenche antes de entregar)\n\n- src/pagamentos/**\n' });
    r = pol(pr(), issueBug);
    checar('041: a issue de bug, com "Arquivos que a correção PODE tocar", cobre o PR pelo plano', r.status === 0 && json(r).requer_aprovacao === false && json(r).plano?.issue === 7, r.stdout + r.stderr);
    const so = spawnSync(process.execPath, [join(proj, '.github/scripts/politica-de-integracao.mjs'), '--issue', '7'], { encoding: 'utf8', env: env(pr()) });
    checar('041: --issue dá a assinatura que a política usa', so.status === 0 && json(so).hash === json(pol(pr())).plano?.hash, so.stdout + so.stderr);

    // Os hooks: "aprovo o plano" registra as issues de tasks/plan.md; o guarda confere a assinatura
    const hook = (nome, entrada, fp = pr(), fi = issue()) => spawnSync(process.execPath, [join(RAIZ, 'modelos/hooks', nome)], { input: JSON.stringify({ cwd: proj, session_id: 's-lead', ...entrada }), encoding: 'utf8', env: env(fp, fi) });
    const carregar = (skill, sessao) => hook('registrar-skill.mjs', { hook_event_name: 'PostToolUse', session_id: sessao, tool_name: 'Skill', tool_input: { skill: `agent-skills:${skill}` } });
    execFileSync('git', ['-C', proj, 'symbolic-ref', 'HEAD', 'refs/heads/builder/41-login']);
    for (const sk of ['context-engineering', 'incremental-implementation', 'test-driven-development', 'code-review-and-quality', 'debugging-and-error-recovery']) carregar(sk, 's-builder');
    execFileSync('git', ['-C', proj, 'symbolic-ref', 'HEAD', 'refs/heads/main']);
    for (const sk of ['code-review-and-quality', 'git-workflow-and-versioning']) carregar(sk, 's-lead');
    for (const p of ['code-reviewer', 'test-engineer', 'security-auditor']) hook('registrar-skill.mjs', { hook_event_name: 'PostToolUse', tool_name: 'Agent', tool_input: { subagent_type: `agent-skills:${p}`, prompt: 'Revise o PR #41.' } });
    const merge = (fp, fi) => hook('guardar-integracao.mjs', { tool_name: 'Bash', tool_input: { command: 'gh pr merge 41 --merge --match-head-commit abc1234def5678' } }, fp, fi);
    r = merge(pr());
    checar('041: sem o plano aprovado, o guarda segura e pede "aprovo o plano"', r.status === 2 && r.stderr.includes('aprovo o plano') && r.stderr.includes('#7'), r.stderr);
    r = hook('registrar-aprovacao.mjs', { prompt: 'aprovo o plano' });
    checar('041: "aprovo o plano" sem tasks/plan.md avisa como aprovar uma issue só', r.status === 0 && r.stdout.includes('aprovo a issue #N'), r.stdout);
    mkdirSync(join(proj, 'tasks'), { recursive: true });
    writeFileSync(join(proj, 'tasks/plan.md'), '# Plano\n\nSource spec: SPEC.md\n\n1. Login (#7)\n');
    r = hook('registrar-aprovacao.mjs', { prompt: 'Li tudo. aprovo o plano' });
    const regAp = () => { try { return JSON.parse(readFileSync(join(proj, '.git/aprovacoes-registradas.json'), 'utf8')); } catch { return []; } };
    checar('041: "aprovo o plano" registra cada issue do plano com a assinatura', r.status === 0 && regAp().some((a) => a.tipo === 'plano' && a.issue === 7 && a.hash === json(pol(pr())).plano?.hash), r.stdout + JSON.stringify(regAp()));
    r = merge(pr());
    checar('041: com o plano aprovado, a Lead integra a autenticação sem o aprovo #N', r.status === 0, r.stderr);
    r = merge(pr(), issue({ arquivos: '- src/**\n- test/**' }));
    checar('041: a issue editada depois da aprovação perde a cobertura', r.status === 2 && r.stderr.includes('mudou'), r.stderr);
    hook('registrar-aprovacao.mjs', { prompt: 'aprovo a issue #7' }, pr(), issue({ arquivos: '- src/**\n- test/**' }));
    r = merge(pr(), issue({ arquivos: '- src/**\n- test/**' }));
    checar('041: "aprovo a issue #N" cobre a issue nova', r.status === 0, r.stderr);
    r = hook('guardar-integracao.mjs', { tool_name: 'Bash', tool_input: { command: 'echo "aprovo o plano"' } });
    checar('041: nenhuma sessão escreve "aprovo o plano"', r.status === 2, r.stderr);
    r = hook('guardar-integracao.mjs', { tool_name: 'Bash', tool_input: { command: 'echo "aprovo a issue #7"' } });
    checar('041: nenhuma sessão escreve "aprovo a issue #N"', r.status === 2, r.stderr);
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
}

// 30.0.0 (decisão 043): as fases enxutas. 4 a 6 viram "Executar cada tarefa", a Fase 7 segue o plano e o Designer sai do núcleo
{
  const fl = ler('nucleo/01-fluxo-de-ponta-a-ponta.md');
  const sec = (titulo) => (fl.split(titulo)[1] || '').split('\n## ')[0];
  const exec = sec('## Fases 4 a 6 · Executar cada tarefa');
  checar('043: as Fases 4 a 6 viram uma seção que aponta para o roteiro', exec.includes('#roteiro-da-tarefa') && !/^## Fase [456] ·/m.test(fl) && ['passos 3 a 6', 'Pronto quando', 'decisão 043'].every((t) => exec.includes(t)), exec.slice(0, 200));
  checar('043: a abertura do núcleo 01 separa as fases do plano, da tarefa e do fechamento', /Fases 0 a 3[^\n]*uma vez por plano/.test(fl.split('## Ciclo do Agent Skills')[0]));
  checar('043: o ciclo do Agent Skills junta 4 a 6 numa linha', fl.includes('| 4–6 · Executar cada tarefa |') && !/^\| [456] · /m.test(fl));
  const f2 = sec('## Fase 2 · Desenho e spec');
  checar('043: o detalhe do Designer sai da Fase 2 (fica no harness)', !f2.includes('do token à tela, 1)') && !f2.includes('tokens (cores, tipografia') && f2.length < 3600, String(f2.length));
  checar('043: as Fases 2 e 3 dimensionam pelo roteiro, sem repetir a profundidade', f2.includes('#roteiro-da-tarefa') && sec('## Fase 3 · Plano').includes('#roteiro-da-tarefa'));
  const f7 = sec('## Fase 7 · Publicar');
  checar('043: a publicação e a auditoria são issues do plano, e aprovar o plano as autoriza', f7.includes('issue') && /aprovar o plano/i.test(f7) && !f7.includes('a pessoa autoriza a publicação') && f7.includes('fora do plano'));
  checar('043: a Fase 8 não repete a retrospectiva da Fase 9', !/retrospectiva/i.test(sec('## Fase 8 · Manter').split('### Documentação do produto')[0]));
  checar('043: "Trilha e autorização" e a tabela dos portões seguem o plano na publicação', !fl.includes('Publicar um ajuste básico continua exigindo autorização da pessoa') && /Publicar ou rodar a auditoria fora do plano/.test(fl));
  const ld = ler('modelos/agentes/lead.md');
  checar('043: a Lead põe a auditoria e a publicação no plano', /issue de auditoria/.test(ld) && !ld.includes('A pessoa autoriza a publicação.') && !ld.includes('leve à pessoa o escopo, a estimativa'));
  checar('043: o núcleo 03 põe a estimativa da auditoria no plano', /plano/.test((ler('nucleo/03-skills-e-testes.md').split('- **Custo.**')[1] || '').split('\n')[0]));
  checar('043: decisão registrada e VERSION 30.0.0 ou maior', existsSync(join(RAIZ, 'decisoes/043-fases-enxutas.md')) && Number(versao.split('.')[0]) >= 30, versao);
}

// 30.1.0 (decisão 044): o Jira como espelho opcional, atualizado pela Lead pelo MCP da Atlassian
{
  const ld44 = ler('modelos/agentes/lead.md');
  const cp44 = ler('modelos/CLAUDE-projeto.md');
  const ap44 = (ler('nucleo/01-fluxo-de-ponta-a-ponta.md').split('### Aprovação pelo plano')[1] || '').split('\n### ')[0];
  checar('044: a seção Este projeto tem a linha Jira', /^- \*\*Jira:\*\*/m.test(cp44));
  checar('044: a Lead pergunta no começo do projeto se espelha no Jira', /começo do projeto[^\n]*Jira/.test(ld44));
  checar('044: a Lead cria os tickets e a sprint e move os tickets pelo MCP', ['`createJiraIssue`', '`manageJiraSprint`', '`transitionJiraIssue`'].every((t) => ld44.includes(t)));
  checar('044: a chave do Jira vai no título da issue, fora do corpo assinado', /chave[^\n]*título da issue/.test(ld44) && /assinatura/.test(ld44.split('`createJiraIssue`')[1] || ''));
  checar('044: o Jira nunca é portão nem fonte', /Jira nunca é portão/.test(ld44) && /Jira nunca é portão/.test(ap44) && /fonte/.test(ap44) && ap44.includes('044-jira-como-espelho.md'));
  checar('044: nenhum endereço de site do Jira nos arquivos', ![ld44, cp44, ap44, ler('decisoes/044-jira-como-espelho.md')].some((t) => /[a-z0-9-]+\.atlassian\.net/.test(t)));
  const v44 = versao.split('.').map(Number);
  checar('044: decisão registrada e VERSION 30.1.0 ou maior', existsSync(join(RAIZ, 'decisoes/044-jira-como-espelho.md')) && (v44[0] > 30 || (v44[0] === 30 && v44[1] >= 1)), versao);
}

// 31.0.0 (decisão 045): o Designer desenha no FigCraft, instalado localmente, no lugar do Penpot
{
  const des45 = ler('modelos/agentes/designer.md');
  const ref45 = ler('modelos/referencias/designer.md');
  const penpotVivo = vivos.filter(([n, t]) => !n.startsWith('decisoes/') && /penpot/i.test(t.replaceAll('028-agentes-enxutos-e-penpot', '')) && !/\.penpot/.test(t)).map(([n]) => n);
  checar('045: nenhum arquivo vivo manda desenhar no Penpot', penpotVivo.length === 0, penpotVivo.join(', '));
  checar('045: o núcleo 01 e o núcleo 02 dizem que as telas se desenham no FigCraft', fluxo.includes('FigCraft') && sessoes.includes('FigCraft') && fluxo.includes('045-figcraft-no-designer.md'));
  checar('045: o harness do Designer usa as ferramentas do MCP do FigCraft', ['`inspect_document`', '`design_documents`', '`run_command`', '`variable.export`', '`design.audit`', '`export`', '`file.exportPrototypeHtml`', '`comment.list`'].every((t) => des45.includes(t)));
  checar('045: os tokens saem em DTCG e também em CSS para a Builder', /`?dtcg`?/.test(des45) && /`?css`?/.test(des45) && des45.includes('tokens.json'));
  checar('045: o registro ganha o protótipo navegável', des45.includes('prototipo.html'));
  checar('045: a referência do Designer cita o formato DTCG e não depende de link do FigCraft', ref45.includes('https://www.designtokens.org/') && ref45.includes('FigCraft') && !/https?:\/\/[^)\s]*figcraft/i.test(ref45));
  checar('045: o README e o gerador falam do FigCraft', readme.includes('FigCraft') && ler('skills/novo-projeto/SKILL.md').includes('FigCraft') && ler('modelos/CLAUDE-projeto.md').includes('`.figcraft`'));
  checar('045: decisão registrada, a 028 aponta para ela e VERSION 31.0.0 ou maior', existsSync(join(RAIZ, 'decisoes/045-figcraft-no-designer.md')) && ler('decisoes/028-agentes-enxutos-e-penpot.md').includes('045-figcraft-no-designer.md') && Number(versao.split('.')[0]) >= 31, versao);
}

// 31.1.0 (decisão 046): os princípios de escrita de código da Builder (Clean Code, SOLID, POO e padrões conforme o cenário)
{
  const b46 = ler('modelos/agentes/builder.md');
  const r46 = ler('modelos/referencias/builder.md');
  const sec46 = (b46.split('### 4. Escreva pelos princípios')[1] || '').split('\n### ')[0];
  checar('046: a Builder tem a seção dos princípios de escrita', sec46.length > 0);
  checar('046: Clean Code vale em todo código', /\*\*Clean Code|#### Clean Code/.test(sec46) && ['nomes', 'uma coisa', 'comentário', 'código morto'].every((t) => sec46.toLowerCase().includes(t)));
  checar('046: os cinco princípios do SOLID', ['responsabilidade única', 'aberto para extensão', 'substituição de liskov', 'segregação de interfaces', 'inversão de dependência'].every((t) => sec46.toLowerCase().includes(t)));
  checar('046: POO e padrões entram conforme o cenário, com composição antes de herança e YAGNI', /conforme o cenário/i.test(sec46) && sec46.includes('composição') && sec46.includes('YAGNI') && ['Strategy', 'Adapter', 'Factory', 'Observer'].every((t) => sec46.includes(t)));
  checar('046: SOLID não pede abstração antecipada', /interface com uma implementação só/.test(sec46));
  checar('046: o relatório e as desculpas cobrem os princípios', /Princípios:/.test(b46.split('## Formato da resposta')[1] || '') && /YAGNI/.test(b46.split('## Desculpas comuns')[1] || ''));
  checar('046: a Lead pede ao code-reviewer que confira os princípios', /`code-reviewer`[^\n]*princípios de escrita/.test(ler('modelos/agentes/lead.md')));
  for (const url of ['https://blog.cleancoder.com/uncle-bob/2020/10/18/Solid-Relevance.html', 'https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html', 'https://martinfowler.com/bliki/Yagni.html', 'https://martinfowler.com/bliki/BeckDesignRules.html', 'https://refactoring.com/catalog/'])
    checar(`046: a referência da Builder cita ${url}`, r46.includes(url));
  checar('046: a referência cita os livros Clean Code e Design Patterns', r46.includes('*Clean Code*') && r46.includes('*Design Patterns*'));
  { const v = versao.split('.').map(Number); checar('046: decisão registrada e VERSION 31.1.0 ou maior', existsSync(join(RAIZ, 'decisoes/046-principios-de-codigo.md')) && (v[0] > 31 || (v[0] === 31 && v[1] >= 1)), versao); }
}

// 31.2.0 (decisão 047): system design, estilos de arquitetura e escolha da stack, decididos em cada projeto
{
  const a47 = ler('modelos/agentes/architect.md');
  const r47 = ler('modelos/referencias/architect.md');
  const sd47 = (a47.split('### 3. Faça o system design')[1] || '').split('\n### ')[0];
  const est47 = (a47.split('### 4. Escolha o estilo e a stack')[1] || '').split('\n### ')[0];
  checar('047: o Architect faz o system design com requisitos não funcionais em números', sd47.length > 0 && ['latência', 'disponibilidade', 'consistência', 'SLO', 'estimativa', 'cache', 'fila', 'banco', 'backup'].every((t) => sd47.includes(t)) && /escalável/.test(sd47));
  checar('047: o catálogo de estilos diz quando usar e quando evitar cada um', ['Monolito modular', 'Microsserviços', 'Orientado a eventos', 'CQRS', 'Web, fila e worker'].every((t) => est47.includes(`| **${t}`)) && est47.includes('| Estilo | Quando usar | Quando evitar |'));
  checar('047: cada projeto decide o estilo e a stack num ADR, com quando revisitar', /cada projeto decide/i.test(est47) && est47.includes('ADR') && /revisitar/.test(est47));
  checar('047: a stack se escolhe por critérios e vai para a linha Stack', ['suporte de longo prazo', 'documentação oficial', 'custo', 'linha `Stack:`'].every((t) => est47.includes(t)) && /^- \*\*Stack:\*\*/m.test(ler('modelos/CLAUDE-projeto.md')));
  checar('047: os padrões de resiliência entram pelo catálogo', ['Retry', 'Circuit Breaker', 'Cache-Aside', 'Queue-Based Load Leveling', 'Saga', 'Strangler Fig'].every((t) => a47.includes(t)));
  checar('047: o modelo de requisitos tem os requisitos não funcionais', /## Requisitos não funcionais/.test(ler('modelos/modelo-requisitos.md')));
  checar('047: a Fase 2 traz o system design, o estilo e a stack', /system design/.test((fluxo.split('## Fase 2 · Desenho e spec')[1] || '').split('\n## ')[0]) && fluxo.includes('047-system-design-e-stack.md'));
  for (const url of ['https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/', 'https://learn.microsoft.com/en-us/azure/architecture/patterns/', 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html', 'https://sre.google/sre-book/service-level-objectives/', 'https://sre.google/sre-book/addressing-cascading-failures/', 'https://alistair.cockburn.us/hexagonal-architecture/', 'https://martinfowler.com/articles/microservices.html', 'https://martinfowler.com/bliki/MonolithFirst.html', 'https://martinfowler.com/bliki/CQRS.html', 'https://12factor.net/'])
    checar(`047: a referência do Architect cita ${url}`, r47.includes(url));
  checar('047: a referência cita Designing Data-Intensive Applications', r47.includes('*Designing Data-Intensive Applications*'));
  const v = versao.split('.').map(Number);
  checar('047: decisão registrada e VERSION 31.2.0 ou maior', existsSync(join(RAIZ, 'decisoes/047-system-design-e-stack.md')) && (v[0] > 31 || (v[0] === 31 && v[1] >= 2)), versao);
}

// 33.0.0 (decisão 050): a project-showcase faz três documentos (README, documentação técnica e a de quem usa), na identidade do projeto, e a documentação entra no plano
{
  const B = 'skills/project-showcase';
  const t50 = (p) => (existsSync(join(RAIZ, p)) ? ler(p) : '');
  const sk = t50(`${B}/SKILL.md`), rd = t50(`${B}/references/readme.md`), tc = t50(`${B}/references/technical.md`), us = t50(`${B}/references/user.md`), wr = t50(`${B}/references/writing.md`);
  checar('050: a skill tem uma referência por documento (readme, technical e user)', rd !== '' && tc !== '' && us !== '');
  checar('050: o escopo da skill tem a frente user e aponta para as três referências', /\| `user` \|/.test(sk) && ['references/readme.md', 'references/technical.md', 'references/user.md'].every((r) => sk.includes(r)) && /argument-hint: .*\buser\b/.test(sk));
  checar('050: o README segue as perguntas do GitHub e a ordem do Standard Readme', rd.includes('https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes') && rd.includes('https://github.com/RichardLitt/standard-readme') && rd.includes('## Ordem do README'));
  checar('050: o README responde as perguntas sem deixá-las explícitas', /nunca aparecem no README/.test(rd) && /título, rótulo/.test(rd));
  checar('050: o README mantém imagens, GIFs e vídeos', ['## Imagens, GIFs e vídeos', 'GIF', 'vídeo', 'diagrama', 'captura'].every((t) => rd.includes(t)) && rd.includes('motion.md') && rd.includes('images.md'));
  checar('050: a documentação técnica traz regras de negócio, arquitetura e decisões importantes', ['## Regras de negócio', '## Arquitetura', '## Decisões importantes'].every((h) => tc.includes(h)));
  checar('050: a documentação técnica cita arc42, C4, ADR e as regras com exemplo', ['https://arc42.org/overview', 'https://c4model.com/', 'https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions', 'https://martinfowler.com/bliki/UbiquitousLanguage.html', 'https://martinfowler.com/bliki/SpecificationByExample.html'].every((u) => tc.includes(u)));
  checar('050: a documentação de quem usa só existe quando faz sentido', /## Quando existe/.test(us) && us.includes('https://www.nngroup.com/articles/help-and-documentation/'));
  checar('050: a documentação de quem usa ensina pelo Diátaxis (primeiros passos e tarefas) em linguagem simples', ['https://diataxis.fr/tutorials/', 'https://diataxis.fr/how-to-guides/', 'https://www.plainlanguage.gov/guidelines/'].every((u) => us.includes(u)));
  checar('050: os três documentos seguem a identidade do projeto', [rd, tc, us].every((x) => x.includes('identity.md')));
  checar('050: o writing.md fica com o que é comum (termos, fluxos, texto) e sem a ordem do README nem a tabela técnica', wr.includes('## Termos técnicos') && wr.includes('## Fluxos') && !wr.includes('## Ordem do README') && !wr.includes('## Documentação técnica'));
  const doc50 = (ler('nucleo/01-fluxo-de-ponta-a-ponta.md').split('### Documentação do produto')[1] || '').split('\n## ')[0];
  checar('050: o núcleo põe a documentação no plano, com os três documentos', /issue do plano/.test(doc50) && ['README', 'documentação técnica', 'documentação de quem usa'].every((x) => doc50.includes(x)));
  checar('050: a Lead planeja a issue de documentação e decide se há a de quem usa', /issue de documentação/.test(ler('modelos/agentes/lead.md')) && ler('modelos/agentes/lead.md').includes('documentação de quem usa'));
  const v = versao.split('.').map(Number);
  checar('050: decisão registrada e VERSION 33.0.0 ou maior', existsSync(join(RAIZ, 'decisoes/050-showcase-tres-documentos.md')) && v[0] >= 33, versao);
}

// 32.0.0 (decisão 049): papéis e sessões coerentes com as sessões em paralelo, caminho sem o Orca e a guarda contra comando destrutivo
{
  const s49 = ler('nucleo/02-sessoes-e-papeis.md');
  checar('049: o núcleo 02 não condiciona a divisão a 20 ou 30 minutos nem ao consumo', !/20 a 30 minutos/.test(s49) && !/aguenta o consumo/.test(s49) && s49.includes('## Quando abrir uma Builder'));
  checar('049: a tabela de modos de falha não fala em Fase A ou Fase B', !/Fase [AB]\b/.test(s49));
  for (const papel of ['builder', 'designer', 'product', 'architect'])
    checar(`049: o harness ${papel} diz como falar com a Lead sem o Orca`, /Sem o Orca/.test(ler(`modelos/agentes/${papel}.md`)) && ler(`modelos/agentes/${papel}.md`).includes('comente na issue'));
  checar('049: a Lead sabe acompanhar as sessões sem o Orca', /Sem o Orca/.test(ler('modelos/agentes/lead.md')) && ler('modelos/agentes/lead.md').includes('gh issue view'));
  checar('049: o núcleo 02 cita a guarda contra comando destrutivo', s49.includes('git reset --hard') && s49.includes('guardar-integracao.mjs'));
  const v = versao.split('.').map(Number);
  checar('049: decisão registrada e VERSION 32.0.0 ou maior', existsSync(join(RAIZ, 'decisoes/049-papeis-e-sessoes.md')) && v[0] >= 32, versao);
}

// 31.3.0 (decisão 048): Clean Code é o princípio principal, separado dos demais, e a Clean Architecture é a base de toda arquitetura
{
  const b48 = ler('modelos/agentes/builder.md');
  const a48 = ler('modelos/agentes/architect.md');
  const sec48 = (b48.split('### 4. Escreva pelos princípios')[1] || '').split('\n### ')[0];
  const cc = sec48.indexOf('#### Clean Code, o principal'), dem = sec48.indexOf('#### Os demais princípios');
  checar('048: o Clean Code tem a sua seção, antes e separada dos demais princípios', cc >= 0 && dem > cc && !/SOLID/.test(sec48.slice(cc, dem)));
  const cc48 = sec48.slice(cc, dem);
  checar('048: o Clean Code segue o livro (escoteiro, Demeter, classes, exceções sem null, F.I.R.S.T.)', ['escoteiro', 'Demeter', 'coesas', '`null`', 'F.I.R.S.T.'].every((t) => cc48.includes(t)));
  checar('048: o Clean Code não conflita com as skills (escopo, código morto, DAMP, tamanho, convenção)', ['Notei, mas não toquei', 'pergunte à Lead antes de apagar', 'DAMP', 'não pelo número de linhas', 'convenção'].every((t) => cc48.includes(t)));
  checar('048: a referência da Builder liga cada regra ao capítulo do livro', ['cap. 1', 'cap. 2', 'cap. 3', 'cap. 4', 'cap. 6', 'cap. 7', 'cap. 9', 'cap. 10'].every((t) => ler('modelos/referencias/builder.md').includes(t)));
  checar('048: os demais princípios ficam enxutos (uma linha cada)', sec48.slice(dem).split('\n').filter((l) => l.startsWith('- ')).length <= 6);
  checar('048: a Builder respeita a regra da dependência no código', /Clean Architecture/.test(sec48.slice(dem)) && /regra da dependência/.test(sec48));
  const est48 = (a48.split('### 4. Escolha o estilo e a stack')[1] || '').split('\n### ')[0];
  checar('048: a Clean Architecture é a base, com os quatro círculos e a regra da dependência', /Clean Architecture/.test(est48) && ['regra da dependência', 'Entidades', 'Casos de uso', 'Adaptadores de interface', 'Frameworks e drivers'].every((t) => est48.includes(t)));
  checar('048: hexagonal e camadas saem do catálogo de estilos', !/\| \*\*(Hexagonal|Camadas)/.test(est48));
  checar('048: a Fase 2 cita a Clean Architecture', /Clean Architecture/.test((fluxo.split('## Fase 2 · Desenho e spec')[1] || '').split('\n## ')[0]));
  checar('048: a referência do Architect cita o artigo da Clean Architecture', ler('modelos/referencias/architect.md').includes('https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html'));
  const v = versao.split('.').map(Number);
  checar('048: decisão registrada e VERSION 31.3.0 ou maior', existsSync(join(RAIZ, 'decisoes/048-clean-code-e-clean-architecture.md')) && (v[0] > 31 || (v[0] === 31 && v[1] >= 3)), versao);
}

// 22.0.0 (decisão 035): a project-showcase entra no plugin, e os hooks dele seguram a documentação atrasada
{
  const t = (a) => (existsSync(join(RAIZ, a)) ? ler(a) : '');
  const base = 'skills/project-showcase';
  const sk = t(`${base}/SKILL.md`);
  checar('035: a skill tem nome e descrição', /^---\nname: project-showcase\ndescription: .{40,}\n/.test(sk));
  checar('035: as sessões podem carregar a skill sozinhas', sk !== '' && !sk.includes('disable-model-invocation: true'));
  for (const a of ['references/writing.md', 'references/style.md', 'references/sync.md', 'references/identity.md', 'scripts/drift.mjs', 'scripts/check.mjs', 'scripts/prose.mjs', 'tests/drift.test.mjs', 'hooks.json'])
    checar(`035: existe ${base}/${a}`, existsSync(join(RAIZ, base, a)));
  const doSkill = existsSync(join(RAIZ, base)) ? todosMd(join(RAIZ, base)).map((f) => readFileSync(f, 'utf8')).join('\n') : '';
  checar('035: a skill não depende da pasta pessoal de quem a escreveu', doSkill !== '' && !doSkill.includes('.claude/skills/project-showcase'));

  let plugin = {}; let cfg = {};
  try { plugin = JSON.parse(t('.claude-plugin/plugin.json')); cfg = JSON.parse(t(`${base}/hooks.json`)); } catch { /* as checagens abaixo acusam */ }
  checar('035: o plugin declara os hooks da documentação', [].concat(plugin.hooks || []).includes(`./${base}/hooks.json`), String(plugin.hooks));
  const comando = (ev) => cfg.hooks?.[ev]?.[0]?.hooks?.[0]?.command || '';
  checar('035: só SessionStart e PreToolUse no Bash', Object.keys(cfg.hooks || {}).sort().join(',') === 'PreToolUse,SessionStart' && cfg.hooks.PreToolUse[0].matcher === 'Bash');
  for (const ev of ['SessionStart', 'PreToolUse']) checar(`035: o hook ${ev} usa a cópia do plugin`, comando(ev).includes('"${CLAUDE_PLUGIN_ROOT}/skills/project-showcase/scripts/drift.mjs"'), comando(ev));

  if (existsSync(join(RAIZ, base, 'tests/drift.test.mjs'))) {
    const r = spawnSync(process.execPath, ['--test', join(RAIZ, base, 'tests/drift.test.mjs')], { encoding: 'utf8' });
    checar('035: os testes do drift.mjs passam', r.status === 0, (r.stdout + r.stderr).slice(-600));
  }
  // Comportamento: os comandos do hooks.json, como o Claude Code os roda, num projeto com código novo e texto velho
  if (comando('PreToolUse') && existsSync(join(RAIZ, base, 'scripts/drift.mjs'))) {
    const proj = mkdtempSync(join(tmpdir(), 'metodo-showcase-'));
    try {
      const git = (...a) => execFileSync('git', ['-C', proj, '-c', 'user.name=t', '-c', 'user.email=t@exemplo.com', ...a], { encoding: 'utf8', stdio: 'pipe' });
      const rodar = (ev, command) => spawnSync('sh', ['-c', comando(ev)], { encoding: 'utf8', cwd: proj, env: { ...process.env, CLAUDE_PLUGIN_ROOT: RAIZ }, input: JSON.stringify({ hook_event_name: ev, tool_name: 'Bash', cwd: proj, tool_input: { command } }) });
      git('init', '-q');
      mkdirSync(join(proj, 'docs'));
      writeFileSync(join(proj, 'a.js'), '1');
      writeFileSync(join(proj, 'README.md'), '# P\n\n## Uso\n\nTexto.\n');
      git('add', '-A'); git('commit', '-qm', 'x');
      let r = rodar('PreToolUse', 'git push');
      checar('035: projeto sem docs/showcase.json não é afetado', r.status === 0 && r.stdout === '', r.stdout + r.stderr);
      writeFileSync(join(proj, 'docs/showcase.json'), JSON.stringify({ watch: ['*.js'], sections: [{ doc: 'README.md#uso', covers: ['a.js'] }] }));
      const visto = spawnSync(process.execPath, [join(RAIZ, base, 'scripts/drift.mjs'), 'seen', '--all'], { cwd: proj, encoding: 'utf8' });
      git('add', '-A'); git('commit', '-qm', 'mapa');
      r = rodar('PreToolUse', 'git push');
      checar('035: documentação em dia deixa o push passar', visto.status === 0 && r.status === 0 && r.stdout === '', visto.stderr + r.stdout + r.stderr);
      writeFileSync(join(proj, 'a.js'), '2'); git('commit', '-qam', 'muda');
      r = rodar('PreToolUse', 'git push');
      checar('035: o hook do plugin recusa o push com a documentação atrasada', r.status === 0 && r.stdout.includes('"permissionDecision":"deny"') && r.stdout.includes('README.md#uso'), r.stdout + r.stderr);
      r = rodar('PreToolUse', 'npm test');
      checar('035: outro comando passa sem conferência', r.status === 0 && r.stdout === '', r.stdout + r.stderr);
      r = rodar('SessionStart');
      checar('035: a sessão começa sabendo o que ficou para trás', r.status === 0 && r.stdout.includes('additionalContext') && r.stdout.includes('README.md#uso'), r.stdout + r.stderr);
    } finally { rmSync(proj, { recursive: true, force: true }); }
  }

  const N = '`metodo:project-showcase`';
  const n1 = t('nucleo/01-fluxo-de-ponta-a-ponta.md');
  const f8 = (n1.split('## Fase 8')[1] || '').split('\n## ')[0];
  checar('035: a Fase 8 cria e mantém a documentação do produto com a skill', [N, 'docs/showcase.json', 'processo/telas/'].every((x) => f8.includes(x)));
  for (const p of ['modelos/agentes/lead.md', 'modelos/agentes/builder.md', 'modelos/CLAUDE-projeto.md', 'README.md', 'skills/consultar/SKILL.md'])
    checar(`035: ${p} cita a skill`, t(p).includes('metodo:project-showcase'));
  for (const p of ['modelos/agentes/lead.md', 'modelos/agentes/builder.md'])
    checar(`035: ${p} não publica sem a documentação por conta própria`, t(p).includes('SHOWCASE_SKIP'));
  checar('035: decisão registrada e apontada pela 030', existsSync(join(RAIZ, 'decisoes/035-project-showcase-no-metodo.md')) && t('decisoes/030-metodo-como-plugin.md').includes('035-project-showcase-no-metodo.md'));
  checar('035: VERSION é 22.0.0 ou maior', Number(versao.split('.')[0]) >= 22, versao);
}

// Resultado
// 33.2.0: as perguntas do roteiro nunca aparecem, e cada documento sai também em PDF
{
  const PERGUNTA = /^#{1,4}\s+(?:como|quem|quanto|quantos|qual|quais|por que|porque|onde|quando)(?![\p{L}])|^#{1,4}\s.*\?\s*$/imu;
  const titulos = readme.split('\n').filter((l) => PERGUNTA.test(l));
  const ordem = ['## Os papéis', '## Do pedido ao produto no ar', '## O caminho de um PR', '## Tecnologias e conceitos', '## Comece aqui', '## Documentação', '## Por dentro', '## Limites, ajuda e contribuição'].map((h) => readme.indexOf(`\n${h}\n`));
  checar('README: segue a ordem da skill (peças, fluxos, conceitos, começo, documentação, por dentro, ajuda)', ordem.every((x, i) => x > 0 && (i === 0 || x > ordem[i - 1])), ordem.join(','));
  const ajuda = (readme.split('## Limites, ajuda e contribuição')[1] || '');
  checar('README: diz onde pedir ajuda e quem mantém', ajuda.includes('https://github.com/ivygabriell/IvyAIDevelopment/issues') && /mantid/.test(ajuda));
  checar('README: nenhum título em forma de pergunta (as perguntas guiam quem escreve)', titulos.length === 0, titulos.join(' | '));
  const comPergunta = readdirSync(join(RAIZ, 'imagens')).filter((f) => f.endsWith('.svg')).filter((f) => {
    const svg = readFileSync(join(RAIZ, 'imagens', f), 'utf8');
    return [...svg.matchAll(/<(?:text|title)\b[^>]*>([^<]*)<\/(?:text|title)>/g)].some(([, x]) => x.includes('?') || /^(?:como|quem|quanto|quantos|qual|quais|por que|onde|quando)(?![\p{L}])/iu.test(x.trim()));
  });
  checar('imagens: nenhuma figura com pergunta no título ou no texto', comPergunta.length === 0, comPergunta.join(', '));
  checar('README: sem história nem passado (sem cena de problema, sem decisões e sem links para decisões)', !/\n## (?:O problema|Três decisões|Decisões)/.test(readme) && !/\]\(decisoes\/\d{3}-/.test(readme) && !/\b(?:Antes|Hoje|Antigamente)\b[^.]*\b(?:era|eram|citavam|ficava|tinha)\b/.test(readme));
  checar('imagens/src: a origem dos PDFs fica junto das figuras', existsSync(join(RAIZ, 'imagens/src/pdfs.mjs')));
  const sk = 'skills/project-showcase';
  checar('project-showcase: a documentação técnica sai também num PDF único, docs/technical/documentacao-tecnica.pdf', ler(`${sk}/references/technical.md`).includes('docs/technical/documentacao-tecnica.pdf') && ler(`${sk}/references/documents.md`).includes('Apresentação do produto'));
  checar('project-showcase: a documentação de quem usa sai também num PDF único, docs/user/documentacao-de-quem-usa.pdf', ler(`${sk}/references/user.md`).includes('docs/user/documentacao-de-quem-usa.pdf'));
  const rdm = ler(`${sk}/references/readme.md`);
  checar('project-showcase: o README mostra como foi feito e como usar, sem história nem passado', rdm.includes('sem história') && !rdm.includes('**O problema.**') && !rdm.includes('**Decisões técnicas.**'));
  const tmp = mkdtempSync(join(tmpdir(), 'prosa-'));
  writeFileSync(join(tmp, 'README.md'), '# Projeto\n\n## Quem faz o quê\n\nA Lead planeja.\n');
  writeFileSync(join(tmp, 'b.md'), '# Projeto\n\n## Os papéis\n\nA Lead planeja.\n');
  const prosa = (f) => spawnSync(process.execPath, [join(RAIZ, sk, 'scripts/prose.mjs'), join(tmp, f)], { encoding: 'utf8' });
  const ra = prosa('README.md');
  checar('project-showcase: prose.mjs acusa título em forma de pergunta', ra.status === 1 && /pergunta/.test(ra.stdout), ra.stdout);
  checar('project-showcase: prose.mjs aceita título afirmativo', prosa('b.md').status === 0);
  rmSync(tmp, { recursive: true, force: true });
}

// 33.4.0 (decisão 053): as pastas da documentação guardam só o PDF, e a fonte cobre cada agente, fluxo e skill
{
  const DOC = { 'docs/technical': 'documentacao-tecnica.pdf', 'docs/user': 'documentacao-de-quem-usa.pdf' };
  for (const [pasta, pdf] of Object.entries(DOC)) {
    const itens = existsSync(join(RAIZ, pasta)) ? readdirSync(join(RAIZ, pasta)) : [];
    checar(`${pasta}: guarda só o PDF da documentação`, itens.length === 1 && itens[0] === pdf, itens.join(', '));
  }
  const fonte = (d) => {
    const out = [];
    const andar = (x) => { if (!existsSync(join(RAIZ, x))) return; for (const e of readdirSync(join(RAIZ, x), { withFileTypes: true })) { if (e.isDirectory()) andar(`${x}/${e.name}`); else if (e.name.endsWith('.md')) out.push(`${x}/${e.name}`); } };
    andar(d);
    return out;
  };
  const tec = fonte('imagens/src/pdf/tecnica'), usu = fonte('imagens/src/pdf/de-quem-usa');
  const textoTec = tec.map((f) => ler(f)).join('\n'), textoUsu = usu.map((f) => ler(f)).join('\n');
  checar('fonte da documentação técnica em imagens/src/pdf/tecnica/', ['apresentacao.md', 'overview.md', 'fluxo.md', 'papeis.md', 'sessoes.md', 'skills-e-testes.md', 'politica-e-hooks.md', 'git-e-ci.md', 'referencias-e-engenharia-reversa.md', 'business-rules.md', 'architecture.md', 'plugin-e-gerador.md', 'documentacao-do-produto.md', 'decisions.md', 'operations.md', 'glossary.md'].every((f) => tec.some((x) => x.endsWith(`/${f}`))), tec.join(', '));
  checar('fonte da documentação de quem usa em imagens/src/pdf/de-quem-usa/', ['apresentacao.md', 'getting-started.md', 'etapas.md', 'comandos-e-frases.md', 'troubleshooting.md', 'glossary.md'].every((f) => usu.some((x) => x.endsWith(`/${f}`))) && usu.filter((x) => x.includes('/how-to/')).length >= 5, usu.join(', '));
  const geraPdf = existsSync(join(RAIZ, 'imagens/src/pdfs.mjs')) ? ler('imagens/src/pdfs.mjs') : '';
  checar('pdfs.mjs: lê as fontes em imagens/src/pdf/ e põe toda página da fonte no PDF', geraPdf.includes('src/pdf') || geraPdf.includes("'pdf'"));
  // Completude: todo agente, fase, skill, hook e decisão aparece na documentação técnica.
  const papeis = ['Lead', 'Designer', 'Builder', 'Product', 'Architect', 'Auditoria'];
  const fases = Array.from({ length: 10 }, (_, i) => `Fase ${i}`);
  const skillsPlugin = ['novo-projeto', 'metodo:lead', 'atualizar-projeto', 'metodo:consultar', 'project-showcase'];
  const hooks = ['guardar-integracao.mjs', 'registrar-aprovacao.mjs', 'registrar-skill.mjs', 'registro.mjs', 'skills-carregadas.mjs', 'politica-de-integracao.mjs', 'drift.mjs'];
  const decisoes = readdirSync(join(RAIZ, 'decisoes')).filter((f) => /^\d{3}-/.test(f)).map((f) => f.slice(0, 3));
  const faltaTec = [...papeis, ...fases, ...skillsPlugin, ...SKILLS_ADDY, 'security-audit', ...hooks].filter((x) => !textoTec.includes(x));
  checar('documentação técnica: cita cada papel, cada fase, cada skill do plugin e das fontes e cada hook', faltaTec.length === 0, faltaTec.join(', '));
  // 007, 010, 012 e 013 tratam de ferramentas que o método tirou e não podem ter link: valem pela linha da tabela.
  const faltaDec = decisoes.filter((n) => !new RegExp(`decisoes/${n}-|^\\| ${n} \\|`, 'm').test(textoTec));
  checar('documentação técnica: cita cada decisão de decisoes/', faltaDec.length === 0, faltaDec.join(', '));
  const faltaUsu = [...fases, 'aprovo o plano', 'aprovo #', '/metodo:novo-projeto', '/metodo:lead', '/metodo:atualizar-projeto', '/metodo:project-showcase', 'Designer', 'Builder'].filter((x) => !textoUsu.includes(x));
  checar('documentação de quem usa: cita cada fase, cada comando e cada frase de aprovação', faltaUsu.length === 0, faltaUsu.join(', '));
  const tituloPergunta = [...tec, ...usu].flatMap((f) => { let cerca = false; return ler(f).split('\n').filter((l) => { if (/^\s*(```|~~~)/.test(l)) cerca = !cerca; return !cerca && /^#{1,6} /.test(l) && (/\?\s*$/.test(l) || /^#{1,6} (como|quem|quanto|qual|quais|por que|onde|quando)\b/i.test(l)); }).map((l) => `${f}: ${l}`); });
  checar('fonte dos PDFs: nenhum título em forma de pergunta', tituloPergunta.length === 0, tituloPergunta.slice(0, 3).join(' | '));
  checar('README: leva aos dois PDFs da documentação, e não às páginas', readme.includes('](docs/technical/documentacao-tecnica.pdf)') && readme.includes('](docs/user/documentacao-de-quem-usa.pdf)') && !/\]\(docs\/(?:technical|user)\/[^)]*\.md/.test(readme));
  const sk2 = 'skills/project-showcase/references';
  checar('project-showcase: a pasta da documentação guarda só o PDF, e o Markdown é a fonte', ['technical.md', 'user.md', 'documents.md'].every((f) => ler(`${sk2}/${f}`).includes('docs/assets/src/documentacao/')));
  checar('project-showcase: a documentação técnica cobre cada agente, fluxo, skill e regra, sem omitir ponto', /todos os pontos/.test(ler(`${sk2}/technical.md`)) && /todos os pontos/.test(ler(`${sk2}/user.md`)));
}

if (falhas.length) {
  console.log(`✗ ${falhas.length} de ${total} verificações falharam:\n`);
  for (const f of falhas.slice(0, 40)) console.log(`  - ${f}`);
  if (falhas.length > 40) console.log(`  ... e mais ${falhas.length - 40}`);
  process.exit(1);
}
console.log(`✓ ${total} verificações passaram.`);
