// Prova as travas de api/estoque.js contra um banco de mentira. Uso: node testes/estoque.js
const http = require('http');
process.env.ESTOQUE_TOKEN = 'x'.repeat(40); process.env.SUPABASE_SERVICE_KEY = 'teste'; process.env.SUPABASE_URL = 'http://localhost:8199';
let banco = [], gravou = 0;
const srv = http.createServer(async (q, r) => {
  let b = ''; for await (const c of q) b += c;
  if (q.method === 'GET') return r.end(JSON.stringify(/offset=0/.test(q.url) ? banco : []));
  gravou++; const d = JSON.parse(b);
  if (q.method === 'POST') d.forEach(x => { const o = banco.find(y => y.master_code === x.master_code); o ? Object.assign(o, x) : banco.push(x); });
  else { const c = decodeURIComponent(q.url).match(/in\.\((.*)\)/)[1].split(',').map(s => s.slice(1, -1)); banco.filter(x => c.includes(x.master_code)).forEach(x => Object.assign(x, d)); }
  r.end();
}).listen(8199, async () => {
  const fn = require('../api/estoque.js');
  const chamar = (corpo, { url = '/api/estoque', token = 'x'.repeat(40), method = 'POST' } = {}) => new Promise(ok => {
    const res = { setHeader() {}, end(t) { ok({ s: this.statusCode, ...JSON.parse(t) }); } }; fn({ method, url, headers: { authorization: 'Bearer ' + token }, body: corpo }, res);
  });
  const hora = m => new Date(Date.now() - m * 60000).toISOString();
  const lista = (n, preco = () => 400) => Array.from({ length: n }, (_, i) => ({ codigo: String(i).padStart(5, '0'), descricao: 'PNEU ' + i, marca: 'X', medida_fmt: '195/55 R15', preco: preco(i), disponivel: true }));
  const ck = (n, v, d) => { console.log(v ? 'ok    ' : 'FALHA ', n, v ? '' : JSON.stringify(d).slice(0, 300)); if (!v) process.exitCode = 1; };
  let r = await chamar({ gerado_em: hora(60), produtos: lista(100) }); ck('primeira lista entra', r.ok && r.novos === 100, r);
  r = await chamar({}, { token: 'errado' }); ck('token errado', r.s === 401, r);
  r = await chamar({}, { method: 'GET' }); ck('GET recusado', r.s === 405, r);
  const antes = gravou;
  r = await chamar({ gerado_em: hora(50), produtos: lista(100, () => 40) }); ck('todos os preços caem 90%: nada muda', r.s === 409 && gravou === antes && banco[0].price_cents === 40000 && r.exemplos.length === 10, r);
  r = await chamar({ gerado_em: hora(50), produtos: lista(100, i => i < 11 ? 540 : 400) }); ck('11% dos preços sobem 35%: barra', r.s === 409 && gravou === antes, r);
  r = await chamar({ gerado_em: hora(50), produtos: lista(30) }); ck('lista pela metade: barra', r.s === 409 && gravou === antes, r);
  r = await chamar({ gerado_em: hora(90), produtos: lista(100) }); ck('lista mais velha que a do painel: barra', r.s === 409 && gravou === antes, r);
  r = await chamar({ gerado_em: hora(50), produtos: lista(100, () => 420) }, { url: '/api/estoque?teste=1' }); ck('modo teste não grava', r.ok && gravou === antes, r);
  r = await chamar({ gerado_em: hora(40), produtos: lista(100, () => 420) }); ck('reajuste de 5% em tudo passa', r.ok && banco[5].price_cents === 42000, r);
  r = await chamar({ gerado_em: hora(30), produtos: lista(100, i => i === 7 ? 42 : 420) }); ck('um preço com vírgula errada: só ele sai do ar, com o preço antigo', r.ok && !banco[7].available && banco[7].price_cents === 42000 && banco[8].available, r);
  r = await chamar({ gerado_em: hora(20), produtos: lista(100, () => 700) }, { url: '/api/estoque?precos=conferidos' }); ck('reajuste grande conferido pela loja passa', r.ok && banco[5].price_cents === 70000 && banco[7].available, r);
  r = await chamar({ gerado_em: '2026-12-30 10:00', produtos: lista(100) }); ck('hora sem fuso', r.s === 422, r);
  srv.close();
});
