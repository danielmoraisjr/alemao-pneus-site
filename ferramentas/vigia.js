// Confere se o site está de pé e com a lista de preços em dia. Só lê páginas públicas.
// Uso: node ferramentas/vigia.js https://www.alemaopneusbotucatu.com.br [--previa]
const base = (process.argv[2] || 'https://www.alemaopneusbotucatu.com.br').replace(/\/$/, ''), previa = process.argv.includes('--previa');
const falhas = [], ok = (n, v, d = '') => { console.log(v ? 'ok    ' : 'FALHA ', n, v ? '' : d); if (!v) falhas.push(n); };
const pegar = async (u, o = {}) => { for (let i = 0; ; i++) try { return await fetch(u, { signal: AbortSignal.timeout(15000), ...o }); } catch (e) { if (i === 2) return { status: 0, headers: new Headers(), text: async () => '', json: async () => ({}), erro: e.message }; await new Promise(r => setTimeout(r, 5000)); } };
(async () => {
  const t0 = Date.now(), home = await pegar(base + '/'), html = await home.text();
  ok(`página inicial abre (${Date.now() - t0} ms)`, home.status === 200 && /Alemão Pneus/.test(html), 'status ' + home.status);
  if (home.status !== 200) process.exit(1);
  ok('WhatsApp da loja na página', /5514997987912/.test(html + await (await pegar(base + '/assets/loja.js')).text()));
  for (const h of ['strict-transport-security', 'content-security-policy', 'x-content-type-options']) ok('proteção ' + h, home.headers.has(h));
  const indexa = !/noindex/.test(home.headers.get('x-robots-tag') || '');
  ok(previa ? 'prévia fora do Google' : 'site aparece no Google', previa ? !indexa : indexa);
  for (const r of ['/catalogo/', '/catalogo/catalogo.js', '/data/medidas-pneus.js', '/privacidade/', '/termos/', '/sitemap.xml', '/robots.txt']) { const x = await pegar(base + r); ok(r, x.status === 200, 'status ' + x.status); }
  for (const r of ['/CLAUDE.md', '/supabase/email-setup.md', '/docs/OPERACAO.md', '/.git/config']) { const x = await pegar(base + r); ok('não expõe ' + r, x.status === 404 || x.status === 403, 'status ' + x.status); }
  const t = await (await pegar(base + '/data/pneus.json')).json().catch(() => ({})), dias = (Date.now() - Date.parse(t.gerado_em)) / 864e5;
  ok(`lista de preços com ${Math.floor(dias)} dias (some aos 30)`, dias < 25, 'peça uma lista nova');
  console.log(falhas.length ? `\n${falhas.length} problema(s): ${falhas.join('; ')}` : '\nTudo certo.'); process.exit(falhas.length ? 1 : 0);
})();
