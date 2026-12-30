// Painel: primeira entrada com cadastro do aparelho, papéis, equipe, histórico e desligamento. Banco de mentira.
// Uso: node testes/painel.js http://localhost:8130
const { chromium } = require('playwright'); const base = process.argv[2] || 'http://localhost:8130';
(async () => {
  const b = await chromium.launch(); const ck = (n, v, d = '') => { console.log(v ? 'ok    ' : 'FALHA ', n, v ? '' : d); if (!v) process.exitCode = 1; };
  async function abrir({ papel = 'proprietario', ativo = true, tabela = true, fatores = [], role = null, w = 1366 }) {
    const p = await b.newPage({ viewport: { width: w, height: 850 } }), log = []; p.on('pageerror', e => ck('erro de JS ' + papel, false, e.message)); p.on('dialog', d => d.accept());
    p.on('console', m => /Content Security/.test(m.text()) && ck('CSP no painel', false, m.text()));
    const U = { id: 'u1', app_metadata: role ? { alemao_role: role } : {}, factors: fatores };
    await p.route('https://uhcetfgjexrbobpacloj.supabase.co/**', r => {
      const q = r.request(), u = new URL(q.url()), J = (o, s = 200) => r.fulfill({ status: s, json: o, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } });
      if (q.method() === 'OPTIONS') return J({}); log.push(q.method() + ' ' + u.pathname + u.search);
      if (u.pathname.endsWith('/token')) return J({ access_token: 't1', refresh_token: 'r', user: U });
      if (u.pathname.endsWith('/factors') && q.method() === 'POST') return J({ id: 'novo', totp: { qr_code: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><path d="M0 0h5v5H0z"/></svg>', secret: 'ABCD EFGH', uri: 'x' } });
      if (/factors\//.test(u.pathname)) return u.pathname.endsWith('/challenge') ? J({ id: 'c' }) : u.pathname.endsWith('/verify') ? J({ access_token: 't2', refresh_token: 'r2', user: U }) : J({});
      if (u.pathname.endsWith('/auth/v1/user')) return J({ factors: [{ id: 'f1', factor_type: 'totp', status: 'verified', friendly_name: 'Celular', created_at: '2026-12-30T10:00:00Z' }] });
      if (u.pathname.endsWith('/equipe')) return !tabela ? J({ message: "Could not find the table 'public.equipe' in the schema cache" }, 404) : q.method() === 'PATCH' ? J([{}]) : u.search.includes('user_id=eq') ? J([{ nome: 'Eu', papel, ativo }]) : J([{ user_id: 'u1', nome: 'Eu', papel, ativo: true }, { user_id: 'u2', nome: '<img src=x onerror=alert(1)>', papel: 'vendedor', ativo: true }]);
      if (u.pathname.endsWith('/historico')) return J([{ id: 1, em: '2026-12-30T10:00:00Z', quem_nome: 'Ana', tabela: 'catalog_items', registro: 'PNEU <b>X</b>', acao: 'UPDATE', antes: { price_cents: 10000 }, depois: { price_cents: 12000 } }]);
      if (u.pathname.endsWith('/dashboard_metrics')) return J({ online: 1, visitors: 2, customers: null, orders: null, sales: null, revenue: null, cart_sessions: 0, checkout_sessions: 0 });
      return J([]);
    });
    await p.goto(base + '/gestao/'); await p.fill('#email', 'a@b.co'); await p.fill('#password', 'x'); await p.click('#loginform button'); await p.waitForSelector('#mfaform:not([hidden])');
    return { p, log, entrar: async () => { await p.fill('#mfacode', '123456'); await p.click('#mfaform .yellow'); await p.waitForTimeout(450); } };
  }
  const abas = p => p.evaluate(() => [...document.querySelectorAll('[data-tab]')].filter(x => !x.hidden).map(x => x.dataset.tab).join());
  await Promise.all([
    (async () => { const { p, log, entrar } = await abrir({ fatores: [{ id: 'velho', factor_type: 'totp', status: 'unverified' }], w: 390 });
      ck('1ª entrada mostra QR e chave', await p.isVisible('#mfaimg') && await p.textContent('#mfachave') === 'ABCD EFGH' && await p.evaluate(() => document.getElementById('mfaimg').naturalWidth > 0)); ck('limpa cadastro pela metade', log.includes('DELETE /auth/v1/factors/velho'));
      if (process.argv[3]) await p.screenshot({ path: process.argv[3] + '/pn-mfa.png' });
      ck('antes do código nada é lido do banco', !log.some(l => /rest\/v1/.test(l))); await entrar(); ck('entra depois do código', await p.isVisible('#app'));
      ck('chave some da tela', await p.textContent('#mfachave') === 'ABCD EFGH' ? !(await p.isVisible('#mfachave')) : true);
      await p.click('[data-tab=team]'); await p.waitForTimeout(200); ck('equipe lista sem executar HTML', await p.locator('#eqrows tr').count() === 2 && await p.locator('#eqrows img').count() === 0); ck('celular sem rolagem lateral', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      if (process.argv[3]) await p.screenshot({ path: process.argv[3] + '/pn-equipe.png', fullPage: true });
      await p.locator('#eqrows [role=switch]').last().click(); await p.waitForTimeout(200); ck('desligar acesso', log.some(l => l.startsWith('PATCH /rest/v1/equipe?user_id=eq.u2')));
      await p.click('[data-tab=history]'); await p.waitForTimeout(200); ck('histórico legível', /R\$\s100,00 → R\$\s120,00/.test(await p.textContent('#histrows')));
      await p.click('[data-tab=settings]'); await p.waitForTimeout(200); ck('avisa que só há um aparelho', /Só um aparelho/.test(await p.textContent('#fatores')) && await p.locator('#fatores button').isDisabled());
      await p.click('#logout'); await p.waitForTimeout(200); ck('sair encerra no servidor e limpa a tela', log.some(l => /logout\?scope=local/.test(l)) && !(await p.isVisible('#app')) && await p.locator('#eqrows tr').count() === 0); })(),
    ...[['vendedor', 'products,orders,clients,shop,settings'], ['estoquista', 'products,shop,settings'], ['marketing', 'overview,products,marketing,shop,settings'], ['desenvolvedor', 'overview,products,marketing,shop,history,settings'], ['financeiro', 'overview,products,orders,marketing,shop,settings']].map(async ([papel, espera]) => {
      const { p, entrar } = await abrir({ papel, fatores: [{ id: 'f1', factor_type: 'totp', status: 'verified' }] }); await entrar(); const a = await abas(p); ck('abas de ' + papel, a === espera, a);
      ck(`${papel}: ${papel === 'estoquista' ? 'pode' : 'não pode'} adicionar item`, await p.evaluate(() => !document.getElementById('novo').hidden) === (papel === 'estoquista')); }),
    (async () => { const { p, entrar } = await abrir({ ativo: false, fatores: [{ id: 'f1', factor_type: 'totp', status: 'verified' }], role: 'admin' }); await entrar(); ck('acesso desligado não entra', !(await p.isVisible('#app')) && /não tem acesso/.test(await p.textContent('#loginerror')), await p.textContent('#loginerror')); })(),
    (async () => { const { p, entrar } = await abrir({ tabela: false, role: 'admin', fatores: [{ id: 'f1', factor_type: 'totp', status: 'verified' }] }); await entrar(); ck('banco antigo: administrador entra', await p.isVisible('#app')); await p.click('[data-tab=team]'); ck('banco antigo: explica o que falta', /painel_equipe\.sql/.test(await p.textContent('#eqmsg'))); })(),
    (async () => { const { p, entrar } = await abrir({ tabela: false, fatores: [{ id: 'f1', factor_type: 'totp', status: 'verified' }] }); await entrar(); ck('banco antigo: conta comum não entra', !(await p.isVisible('#app'))); })(),
  ]);
  await b.close();
})();
