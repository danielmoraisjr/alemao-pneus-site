// Peças que servem no carro, pela placa: usada na lista "O que você quer cotar?".
//
// Fornecedor: getByte, API de Peças por Placa (catálogo de aplicação, sem preço nem estoque).
//   POST https://gateway.getbyte.co/api/v1/vehicles/parts  { plate, category }
//   Authorization: Bearer <chave>, com a chave na variável de ambiente PECAS_KEY (Vercel).
//   Cobra por consulta respondida (tabela: R$ 0,49). Placa não encontrada e fora do catálogo não são cobradas.
//
// Sem a chave, responde { status: 'desligado' } e o site segue como antes: a equipe confirma as peças pela placa.
// Só consulta quando o cliente MARCA o item (ninguém paga por item que não pediu).
//
// Proteções de custo: só aceita o próprio site; 12 consultas por visitante a cada 10 min;
// teto diário (PECAS_LIMITE_DIA, padrão 60); mesma placa + item fica guardada por 7 dias.

const API = process.env.PECAS_URL || 'https://gateway.getbyte.co/api/v1';
const KEY = process.env.PECAS_KEY || '';
const LIMITE_DIA = +process.env.PECAS_LIMITE_DIA || 60;
const MAX_PECAS = 8;

// Item do site → categoria do catálogo.
const CATEGORIAS = { past: 'pastilha-freio', disco: 'disco-freio', susp: 'amortecedor', oleo: 'filtro-oleo' };

const PLACA_RE = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;
const ORIGENS = [/^https:\/\/(www\.)?alemaopneusbotucatu\.com\.br$/, /^https:\/\/alemao-pneus-site[a-z0-9-]*\.vercel\.app$/];

const cache = new Map();      // placa|item -> { exp, body }
const porIp = new Map();      // ip -> [timestamps]
let dia = '', usadasHoje = 0;

function json(res, code, body) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

function passouLimite(ip) {
  const agora = Date.now(), janela = 10 * 60 * 1000;
  const lista = (porIp.get(ip) || []).filter(t => agora - t < janela);
  if (lista.length >= 12) { porIp.set(ip, lista); return true; }
  lista.push(agora); porIp.set(ip, lista);
  if (porIp.size > 5000) porIp.clear();
  return false;
}

async function lerCorpo(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  let raw = '';
  for await (const ch of req) { raw += ch; if (raw.length > 2000) break; }
  try { return JSON.parse(raw || '{}'); } catch { return {}; }
}

const txt = (v, max = 90) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
const urlImg = v => (typeof v === 'string' && /^https:\/\/[^\s"'<>]+$/.test(v) ? v : '');

// Só o que o cliente precisa ver: marca, código e nome da peça (e a foto, quando o catálogo tem).
function resumir(data) {
  const pecas = Array.isArray(data && data.pecas) ? data.pecas : null;
  if (!pecas) return null;                       // várias versões possíveis: a equipe confirma
  const vistos = new Set();
  const lista = [];
  for (const p of pecas) {
    const marca = txt(p.marca, 40), codigo = txt(p.codigo, 40);
    if (!marca || !codigo) continue;
    const k = `${marca}|${codigo}`.toUpperCase();
    if (vistos.has(k)) continue;
    vistos.add(k);
    lista.push({ marca, codigo, nome: txt(p.nome), imagem: urlImg(p.imagem) });
    if (lista.length >= MAX_PECAS) break;
  }
  return { total: +data.total || pecas.length, pecas: lista };
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return json(res, 405, { status: 'erro' }); }

  const origem = req.headers.origin || '';
  if (!ORIGENS.some(re => re.test(origem))) return json(res, 403, { status: 'erro' });

  const corpo = await lerCorpo(req);
  const placa = String(corpo.placa || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const item = String(corpo.item || '');
  if (!PLACA_RE.test(placa) || !CATEGORIAS[item]) return json(res, 422, { status: 'invalido' });

  if (!KEY) return json(res, 200, { status: 'desligado' });

  const chave = `${placa}|${item}`;
  const salvo = cache.get(chave);
  if (salvo && salvo.exp > Date.now()) return json(res, 200, salvo.body);

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'sem-ip';
  if (passouLimite(ip)) return json(res, 429, { status: 'limite' });

  const hoje = new Date().toISOString().slice(0, 10);
  if (hoje !== dia) { dia = hoje; usadasHoje = 0; }
  if (usadasHoje >= LIMITE_DIA) return json(res, 200, { status: 'desligado' });
  usadasHoje++;

  let r;
  try {
    r = await fetch(`${API}/vehicles/parts`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ plate: placa, category: CATEGORIAS[item] }),
      signal: AbortSignal.timeout(12000),
    });
  } catch (e) {
    console.error('pecas: falha de rede', e && e.name);
    return json(res, 200, { status: 'desligado' });
  }

  let body;
  if (r.status === 404) {
    body = { status: 'sem_catalogo' };
  } else if (!r.ok) {
    console.error('pecas: fornecedor respondeu', r.status);   // 401/402/403/429/503: segue sem catálogo
    return json(res, 200, { status: 'desligado' });
  } else {
    let d = {};
    try { d = await r.json(); } catch (_) {}
    const resumo = resumir(d && d.data);
    body = resumo && resumo.pecas.length ? { status: 'ok', ...resumo } : { status: 'sem_catalogo' };
  }

  cache.set(chave, { exp: Date.now() + 7 * 24 * 3600 * 1000, body });
  if (cache.size > 3000) cache.delete(cache.keys().next().value);
  return json(res, 200, body);
};
