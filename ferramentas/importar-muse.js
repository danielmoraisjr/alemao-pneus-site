// Importa os arquivos do Muse para o site.
//   node ferramentas/importar-muse.js carros.json pneus.json
// carros.json → data/medidas-pneus.js (junta com o que já está conferido lá) e enxuga data/carros-extra.js
// pneus.json  → data/pneus.json (com estoque: preço; sem estoque: só nome e medida, sem preço)
const fs = require('fs'), path = require('path'), vm = require('vm');
const RAIZ = path.join(__dirname, '..'), D = f => path.join(RAIZ, 'data', f);
const [arqCarros, arqPneus] = process.argv.slice(2).map(f => JSON.parse(fs.readFileSync(f, 'utf8')));
const chave = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, '');
const ordem = (a, b) => a.localeCompare(b, 'pt', { numeric: true });
const lerJs = f => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(D(f), 'utf8'), c); return c.window.MEDIDAS_PNEUS; };

/* ===== Carros ===== */
const MARCA = { 'CAOA Chery': 'Caoa Chery', RAM: 'Ram', Jaecoo: 'Omoda & Jaecoo', Omoda: 'Omoda & Jaecoo' };
const NOME = { 'Omoda & Jaecoo|7': 'Jaecoo 7', 'Omoda & Jaecoo|5': 'Omoda 5', 'Volkswagen|Up': 'up!', 'Kia|K2500/Bongo': 'Bongo K2500', 'Fiat|Doblo': 'Doblò', 'Caoa Chery|Tiggo 5x': 'Tiggo 5X', 'Toyota|Hilux SW4': 'SW4' };
const medida = t => String(t).replace(/,/g, '.').replace(/\s*-\s*8PR$/, '').replace(/\s+/g, ' ').trim();
// "confirmado" vale com manual/montadora ou duas fontes; uma fonte só continua "a confirmar"
const certa = m => m.confirmado === true && (/manual|montadora|release|etiqueta|ficha t[eé]cnica|fichas t[eé]cnicas|Volvo Cars/i.test(m.fonte) || /[+;]/.test(m.fonte));

const carros = new Map();   // marca|modelo -> { marca, modelo, apelidos, anos: ano -> medida -> { ok, det } }
const pegar = (marca, modelo) => {
  const k = `${marca}|${chave(modelo)}`;
  if (!carros.has(k)) carros.set(k, { marca, modelo, apelidos: new Set(), anos: new Map() });
  return carros.get(k);
};
const por = (c, de, ate, med, ok, det) => {
  for (let a = de; a <= ate; a++) {
    if (!c.anos.has(a)) c.anos.set(a, new Map());
    const m = c.anos.get(a), x = m.get(med) || { ok: false, det: [] };
    x.ok ||= ok; x.det = [...new Set([...x.det, ...det])]; m.set(med, x);
  }
};
for (const c of lerJs('medidas-pneus.js')) {
  const x = pegar(c.marca, c.modelo); (c.apelidos || []).forEach(a => x.apelidos.add(a));
  for (const f of c.faixas) for (const [l, ok] of [[f.medidas, true], [f.conferir, false]]) for (const m of l) por(x, f.de, f.ate, m, ok, f.det?.[m]?.split(', ') || []);
}
for (const c of arqCarros?.carros || []) {
  const marca = MARCA[c.marca] || c.marca, modelo = NOME[`${marca}|${c.modelo}`] || c.modelo, x = pegar(marca, modelo);
  [c.modelo, ...(c.apelidos || [])].map(a => a.replace(/\s*\(.*\)/, '').trim()).filter(a => a.length > 2 && chave(a) !== chave(modelo)).forEach(a => x.apelidos.add(a));
  for (const f of c.faixas) for (const m of f.medidas) {
    const det = (m.versoes || []).map(v => v.replace(/\s*\(.*\)/, '').trim()).filter(v => v && !/[/,]|global|externo/.test(v)).slice(0, 3);
    if (/dianteiro|traseiro/.test(m.eixo)) det.unshift(m.eixo === 'dianteiro' ? 'na frente' : 'atrás');
    por(x, f.de, f.ate, medida(m.medida), certa(m), det);
  }
}
// apelido que já é nome de outro carro da mesma marca confunde: sai
const lista = [...carros.values()].sort((a, b) => ordem(a.marca, b.marca) || ordem(a.modelo, b.modelo));
const nomes = new Set(lista.map(c => `${c.marca}|${chave(c.modelo)}`));
const q = s => `'${String(s).replace(/'/g, "\\'")}'`, arr = l => `[${l.map(q).join(', ')}]`;
let blocos = '', faixas = 0, medidas = 0, oks = 0;
for (const c of lista) {
  const ap = [...c.apelidos].filter(a => !nomes.has(`${c.marca}|${chave(a)}`) && !(c.modelo === 'Blazer EV' && a === 'Blazer'));
  c.ap = ap;
  const fs2 = [];
  for (const ano of [...c.anos.keys()].sort((a, b) => a - b)) {
    const l = [...c.anos.get(ano)].sort((a, b) => a[0].replace(/.*R/, '').localeCompare(b[0].replace(/.*R/, ''), 'pt', { numeric: true }) || ordem(a[0], b[0]));
    const det = l.filter(([, x]) => x.det.length).map(([m, x]) => `${q(m)}: ${q(x.det.slice(0, 4).join(', '))}`);
    const t = `medidas: ${arr(l.filter(x => x[1].ok).map(x => x[0]))}, conferir: ${arr(l.filter(x => !x[1].ok).map(x => x[0]))}${det.length ? `, det: { ${det.join(', ')} }` : ''}`;
    const u = fs2.at(-1);
    if (u && u.t === t && u.ate === ano - 1) u.ate = ano; else { fs2.push({ de: ano, ate: ano, t }); }
    if (fs2.at(-1).de === ano) { faixas++; medidas += l.length; oks += l.filter(x => x[1].ok).length; }
  }
  blocos += `  { marca: ${q(c.marca)}, modelo: ${q(c.modelo)},${ap.length ? ` apelidos: ${arr(ap)},` : ''} faixas: [\n${fs2.map(f => `    { de: ${f.de}, ate: ${f.ate}, ${f.t} },`).join('\n')}\n  ] },\n`;
}
const TOPO = `// Medidas de pneu originais por marca, modelo e ano. Usadas na página inicial e no catálogo.
//
// Como editar:
//   • Cada modelo tem 'faixas' de ano (de/ate), sem repetir ano. Em cada faixa:
//       medidas:  confirmadas em manual, montadora ou duas fontes; aparecem normalmente no site;
//       conferir: encontradas em uma fonte só; aparecem com o aviso "a confirmar";
//       det:      versões que usam a medida, ou "na frente"/"atrás" quando os eixos são diferentes.
//   • 'apelidos' são outros nomes que a pessoa pode digitar na busca.
//   • Pneu de carga leva o C no fim ('225/75 R16C') e só mostra pneu de carga no catálogo.
//
// Fontes: pesquisa de 10/2026 (pneus.org × Pneufree) + lista do Muse de 28/12/2026 (ferramentas/importar-muse.js).
`;
const extra = lerJsExtra();
if (arqCarros) {
  fs.writeFileSync(D('medidas-pneus.js'), `${TOPO}window.MEDIDAS_PNEUS = [\n${blocos}];\n`);
  // Sai da lista sem ano quem já ganhou medida por ano (pelo nome ou apelido) e o "(antigo)" de modelo coberto
  const cobertos = new Set(lista.flatMap(c => [c.modelo, ...c.ap].map(n => `${c.marca}|${chave(n)}`)));
  const ficam = extra.filter(c => !cobertos.has(`${c.marca}|${chave(c.modelo)}`) && !(/\(antig[oa]\)/.test(c.modelo) && cobertos.has(`${c.marca}|${chave(c.modelo.replace(/\(.*/, ''))}`)));
  const s = fs.readFileSync(D('carros-extra.js'), 'utf8');
  fs.writeFileSync(D('carros-extra.js'), s.slice(0, s.indexOf('.push(') + 6) + '\n' + ficam.map(c => `  { marca: ${q(c.marca)}, modelo: ${q(c.modelo)}, faixas: [], geral: ${arr(c.geral)} },`).join('\n') + '\n);\n');
  console.log(`carros por ano: ${lista.length} | faixas ${faixas} | medidas ${medidas} (${oks} confirmadas) | sem ano: ${ficam.length} | marcas: ${new Set([...lista, ...ficam].map(c => c.marca)).size}`);
}
function lerJsExtra() { return lerJs('carros-extra.js'); }

/* ===== Pneus ===== */
const MARCAS = ['NEREUS', 'COMPASAL', 'LANDSPIDER', 'MINERVA', 'NANKANG', 'SUMITOMO', 'BARUM', 'KINGBOSS', 'DYNAMO', 'FARROAD', 'BFGOODRICH', 'VITOUR', 'DOUBLEKING', 'ONYX', 'YEADA'];
if (arqPneus) {
  const fora = { usado: 0, 'sem medida legível': 0, 'moto/caminhão/outros sem estoque': 0 }, out = [];
  for (const p of arqPneus.produtos) {
    const t = p.descricao.replace(/\s+/g, ' ').trim();
    if (/USADO/i.test(t)) { fora.usado++; continue; }
    if (!p.disponivel && !/^\d{3}\/\d{2} R\d{2}C?$|^\d{3} R\d{2}C?$|^\d{2}X\d/.test(p.medida_fmt)) { fora['sem medida legível']++; continue; }
    if (!p.disponivel && /moto|caminhao|outros/.test(p.tipo)) { fora['moto/caminhão/outros sem estoque']++; continue; }
    if (p.disponivel && !(p.preco > 0)) throw Error(`sem preço e com estoque: ${p.codigo}`);
    const x = { id: p.codigo, title: t, brand: p.marca || MARCAS.find(m => t.toUpperCase().includes(m)) || null, size_label: p.medida_fmt || null, available: p.disponivel };
    if (p.disponivel) x.price_cents = Math.round(p.preco * 100);
    out.push(x);
  }
  out.sort((a, b) => b.available - a.available);
  fs.writeFileSync(D('pneus.json'), `{"gerado_em":${JSON.stringify(arqPneus.gerado_em)},"produtos":[\n${out.map(x => JSON.stringify(x)).join(',\n')}\n]}\n`);
  console.log(`pneus: ${out.length} | com estoque ${out.filter(x => x.available).length} | de fora:`, fora);
}
