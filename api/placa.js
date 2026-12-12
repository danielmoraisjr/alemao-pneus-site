// Consulta de veículo pela placa — usada no "Descubra o pneu ideal".
//
// Fornecedor: Consulta de Placa (consultadeplaca.net), API v1, POST /lookups.
// A chave NUNCA vai para o navegador: fica só aqui, na variável de ambiente
// CONSULTA_PLACA_KEY (Vercel → projeto → Settings → Environment Variables).
//
// Sem a chave, responde { status: 'desligado' } e o site manda a placa direto
// para o WhatsApp da loja. Ou seja: funciona antes e depois de contratar.
//
// Proteções de custo (cada consulta custa centavos):
//   • só aceita chamadas vindas do próprio site;
//   • limite por visitante (6 a cada 10 min) e teto diário por instância;
//   • guarda o resultado da mesma placa por 24 h (não paga duas vezes).
//   • Recomendado também: limite de gasto diário na própria chave, no painel do fornecedor.

const crypto = require('crypto');

const API = process.env.CONSULTA_PLACA_URL || 'https://consultadeplaca.net/api/v1';
const KEY = process.env.CONSULTA_PLACA_KEY || '';
const LIMITE_DIA = +process.env.CONSULTA_PLACA_LIMITE_DIA || 150;

const PLACA_RE = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;
const ORIGENS = [/^https:\/\/(www\.)?alemaopneusbotucatu\.com\.br$/, /^https:\/\/alemao-pneus-site[a-z0-9-]*\.vercel\.app$/];

const cache = new Map();      // placa -> { exp, body }
const porIp = new Map();      // ip -> [timestamps]
let dia = '', usadasHoje = 0;

const MARCAS = [
  [/CHEV|^GM\b/, 'Chevrolet'], [/VW|VOLKS/, 'Volkswagen'], [/FIAT/, 'Fiat'], [/FORD/, 'Ford'],
  [/HONDA/, 'Honda'], [/HYUNDAI/, 'Hyundai'], [/JEEP/, 'Jeep'], [/NISSAN/, 'Nissan'],
  [/RENAULT/, 'Renault'], [/TOYOTA/, 'Toyota'], [/PEUGEOT/, 'Peugeot'], [/CITRO/, 'Citroën'],
  [/MITSUBISHI/, 'Mitsubishi'], [/KIA/, 'Kia'], [/CAOA|CHERY/, 'Caoa Chery'], [/BYD/, 'BYD'],
];
const titulo = s => String(s || '').toLowerCase().replace(/(^|[\s/-])\p{L}/gu, c => c.toUpperCase());
const marcaBonita = b => { const u = String(b || '').toUpperCase(); const m = MARCAS.find(([re]) => re.test(u)); return m ? m[1] : titulo(u); };

function json(res, code, body) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

function passouLimite(ip) {
  const agora = Date.now(), janela = 10 * 60 * 1000;
  const lista = (porIp.get(ip) || []).filter(t => agora - t < janela);
  if (lista.length >= 6) { porIp.set(ip, lista); return true; }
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

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return json(res, 405, { status: 'erro' }); }

  const origem = req.headers.origin || '';
  if (!ORIGENS.some(re => re.test(origem))) return json(res, 403, { status: 'erro' });

  const corpo = await lerCorpo(req);
  const placa = String(corpo.placa || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!PLACA_RE.test(placa)) return json(res, 422, { status: 'placa_invalida' });

  if (!KEY) return json(res, 200, { status: 'desligado', placa });

  const salvo = cache.get(placa);
  if (salvo && salvo.exp > Date.now()) return json(res, 200, salvo.body);

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'sem-ip';
  if (passouLimite(ip)) return json(res, 429, { status: 'limite', placa });

  const hoje = new Date().toISOString().slice(0, 10);
  if (hoje !== dia) { dia = hoje; usadasHoje = 0; }
  if (usadasHoje >= LIMITE_DIA) return json(res, 200, { status: 'desligado', placa });
  usadasHoje++;

  let r, d;
  try {
    r = await fetch(`${API}/lookups`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${KEY}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'Idempotency-Key': crypto.randomUUID(),
      },
      body: JSON.stringify({ plate: placa }),
      signal: AbortSignal.timeout(15000),
    });
    d = await r.json().catch(() => ({}));
  } catch (e) {
    console.error('consulta-placa: falha de rede', e && e.name);
    return json(res, 200, { status: 'desligado', placa });
  }

  if (!r.ok) {
    // 402 sem saldo, 401/403 chave, 429 limite, 503 fora do ar: o cliente segue pelo WhatsApp.
    console.error('consulta-placa:', r.status, d && d.code, d && d.request_id);
    return json(res, 200, { status: 'desligado', placa });
  }

  let body;
  if (d.result === 'found' && d.vehicle) {
    const v = d.vehicle;
    // Só o necessário para achar o pneu. Nada de cidade, restrições, roubo ou FIPE.
    body = {
      status: 'ok', placa,
      marca: marcaBonita(v.brand),
      modelo: titulo(v.model),
      versao: v.version || '',
      ano: v.model_year || v.manufacture_year || null,
      anoFabricacao: v.manufacture_year || null,
    };
  } else {
    body = { status: 'nao_encontrada', placa };
  }
  cache.set(placa, { exp: Date.now() + 24 * 3600 * 1000, body });
  if (cache.size > 2000) cache.clear();
  return json(res, 200, body);
};
