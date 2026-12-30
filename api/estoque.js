// Recebe a lista de pneus do Muse (que lê o Master) e grava no painel. O site lê do mesmo lugar.
//
//   Muse ──POST /api/estoque──▶ painel (Supabase, tabela catalog_items) ──▶ site (/catalogo/)
//
// Variáveis de ambiente (Vercel → Settings → Environment Variables). Nunca no código:
//   ESTOQUE_TOKEN          senha longa que só o Muse e a Vercel conhecem (mínimo 32 caracteres)
//   SUPABASE_SERVICE_KEY   chave secreta (service_role) do Supabase da loja
//
// Corpo: { "gerado_em": "2026-12-21T14:32:00-03:00", "produtos": [
//   { "codigo": "02267", "descricao": "PNEU 195/50 R15 ...", "marca": "DUNLOP", "medida_fmt": "195/50 R15", "preco": 431.0, "disponivel": true } ] }
// A lista é sempre COMPLETA: pneu que não vier nela fica "indisponível". Com ?teste=1 só confere, não grava.
//
// Proteções: lista velha ou pela metade é recusada; item escondido no painel continua escondido;
// item cadastrado no painel (código LOJA-…) nunca é alterado; mudança brusca de preço não entra sozinha:
//   - muitos preços mudando de uma vez (sinal de arquivo corrompido): a lista inteira é recusada;
//   - um preço que muda mais de 60%: só aquele pneu é recusado e sai de "disponível".
//   Reajuste de verdade: a loja confere o resumo e o envio é repetido com ?precos=conferidos

const crypto = require('crypto');

const BASE = process.env.SUPABASE_URL || 'https://uhcetfgjexrbobpacloj.supabase.co';
const CHAVE = process.env.SUPABASE_SERVICE_KEY || '';
const TOKEN = process.env.ESTOQUE_TOKEN || '';
const MAX = 3000;
const SALTO = 0.3, SALTO_MAX = 0.6;   // mudança de preço que chama atenção, e a que barra o pneu

function json(res, code, body) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

const hash = t => crypto.createHash('sha256').update(String(t)).digest();
const autorizado = req => TOKEN.length >= 32 && crypto.timingSafeEqual(hash(req.headers.authorization || ''), hash(`Bearer ${TOKEN}`));
const txt = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

async function lerCorpo(req) {
  try {
    if (req.body && typeof req.body === 'object') return req.body;
    let raw = typeof req.body === 'string' ? req.body : '';
    if (!raw) for await (const ch of req) { raw += ch; if (raw.length > 3e6) return null; }
    return JSON.parse(raw);
  } catch { return null; }
}

async function banco(caminho, opcoes = {}) {
  const r = await fetch(`${BASE}/rest/v1/${caminho}`, {
    ...opcoes,
    headers: { apikey: CHAVE, Authorization: `Bearer ${CHAVE}`, 'Content-Type': 'application/json', ...opcoes.headers },
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw new Error(`painel respondeu ${r.status}`);
  return opcoes.method ? null : r.json();
}

async function atuais() {
  const todos = [];
  for (let de = 0; ; de += 1000) {
    const parte = await banco(`catalog_items?select=master_code,kind,available,synced_at,price_cents&order=master_code&limit=1000&offset=${de}`);
    todos.push(...parte);
    if (parte.length < 1000) return todos;
  }
}

// Item com problema é recusado sozinho e volta em "recusados"; os outros seguem.
function conferir(produtos, synced_at) {
  const linhas = new Map(), recusados = [];
  for (const p of produtos) {
    const codigo = txt(p && p.codigo, 61), preco = Number(p && p.preco), titulo = txt(p && p.descricao, 180);
    const erro = !codigo || codigo.length > 60 || /^LOJA-/i.test(codigo) ? 'codigo' : linhas.has(codigo) ? 'codigo repetido' : !titulo ? 'descricao'
      : !(preco > 0 && preco < 100000) ? 'preco' : typeof p.disponivel !== 'boolean' ? 'disponivel' : '';
    if (erro) { recusados.push({ codigo, erro }); continue; }
    const marca = txt(p.marca, 60);
    const linha = { master_code: codigo, kind: 'product', title: titulo, brand: /^outras?$/i.test(marca) ? null : marca || null,
      size_label: txt(p.medida_fmt || p.medida, 40) || null, price_cents: Math.round(preco * 100), available: p.disponivel, synced_at };
    if (/^https:\/\/[^\s"'<>]+$/.test(p.foto || '')) linha.image_url = p.foto;
    linhas.set(codigo, linha);
  }
  return { linhas, recusados };
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return json(res, 405, { erro: 'Use POST.' }); }
  if (!TOKEN || !CHAVE) return json(res, 503, { erro: 'Integração ainda não configurada na Vercel.' });
  if (!autorizado(req)) return json(res, 401, { erro: 'Token inválido.' });

  const corpo = await lerCorpo(req);
  if (!corpo || !Array.isArray(corpo.produtos) || !corpo.produtos.length || corpo.produtos.length > MAX) return json(res, 422, { erro: `Envie "produtos" com 1 a ${MAX} itens.` });
  const gerado = Date.parse(corpo.gerado_em);
  if (!gerado || !/(Z|[+-]\d{2}:\d{2})$/.test(corpo.gerado_em) || gerado > Date.now() + 5 * 60000) return json(res, 422, { erro: '"gerado_em" deve ser a hora da leitura do Master, com fuso. Ex.: 2026-12-21T14:32:00-03:00' });

  const synced_at = new Date(gerado).toISOString();
  const { linhas, recusados } = conferir(corpo.produtos, synced_at);

  try {
    const antes = await atuais();
    const tipo = new Map(antes.map(x => [x.master_code, x.kind]));
    for (const c of [...linhas.keys()]) if (tipo.has(c) && tipo.get(c) !== 'product') { linhas.delete(c); recusados.push({ codigo: c, erro: 'codigo ja usado por um servico' }); }

    const variacao = [];
    for (const x of antes) {
      const l = linhas.get(x.master_code);
      if (l && x.price_cents > 0) variacao.push({ codigo: x.master_code, antes: x.price_cents / 100, agora: l.price_cents / 100, mudou: Math.abs(l.price_cents / x.price_cents - 1) });
    }
    const saltos = variacao.filter(v => v.mudou > SALTO), conferidos = /[?&]precos=conferidos\b/.test(req.url || '');
    if (!conferidos && saltos.length >= 5 && saltos.length > variacao.length * .1) {
      return json(res, 409, { erro: `${saltos.length} de ${variacao.length} preços mudaram mais de ${SALTO * 100}%. Nada foi alterado. Confira com a loja antes de reenviar com ?precos=conferidos`, exemplos: saltos.slice(0, 10).map(({ mudou, ...v }) => v) });
    }
    if (!conferidos) for (const v of variacao) if (v.mudou > SALTO_MAX) { linhas.delete(v.codigo); recusados.push({ codigo: v.codigo, erro: `preco mudou demais (${v.antes} -> ${v.agora})` }); }

    const pneus = antes.filter(x => x.kind === 'product' && !x.master_code.startsWith('LOJA-'));
    if (pneus.some(x => Date.parse(x.synced_at) > gerado)) return json(res, 409, { erro: 'O painel já tem uma lista mais nova que esta.' });
    const noAr = pneus.filter(x => x.available).length;
    if (!linhas.size || (noAr >= 20 && linhas.size < noAr / 2)) return json(res, 409, { erro: `Lista incompleta: ${linhas.size} pneus válidos, e o painel tem ${noAr} disponíveis. Nada foi alterado.`, recusados });

    // Item recusado também sai de "disponível": melhor confirmar com a loja do que vender com dado velho.
    const sairam = pneus.filter(x => x.available && !linhas.has(x.master_code)).map(x => x.master_code);
    const novos = [...linhas.keys()].filter(c => !tipo.has(c)).length;
    const resumo = { recebidos: corpo.produtos.length, novos, atualizados: linhas.size - novos, indisponiveis: sairam.length, recusados };
    if (/[?&]teste=1\b/.test(req.url || '')) return json(res, 200, { ok: true, teste: true, ...resumo });

    // Novo entra publicado. Nos que já existem, "published" não é enviado: vale o que está no painel.
    const lotes = new Map();
    for (const l of linhas.values()) {
      const linha = tipo.has(l.master_code) ? l : { ...l, published: true };
      const k = Object.keys(linha).join();   // o banco exige as mesmas colunas em cada envio
      lotes.set(k, [...(lotes.get(k) || []), linha]);
    }
    for (const lote of lotes.values()) {
      await banco('catalog_items?on_conflict=master_code', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(lote) });
    }
    for (let i = 0; i < sairam.length; i += 100) {
      const lista = sairam.slice(i, i + 100).map(c => `"${c.replace(/["\\]/g, '\\$&')}"`).join(',');
      await banco(`catalog_items?kind=eq.product&master_code=in.(${encodeURIComponent(lista)})`, { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ available: false, synced_at }) });
    }
    return json(res, 200, { ok: true, ...resumo });
  } catch (e) {
    console.error('estoque:', e && e.message);
    return json(res, 502, { erro: 'Não foi possível gravar no painel. Tente de novo em alguns minutos.' });
  }
};
