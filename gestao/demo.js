// Demonstração do painel, sem e-mail nem senha. Só aparece na prévia (*.vercel.app), nunca no site oficial.
// Pneus: tabela real do Master (data/pneus.json). Clientes, pedidos e números: fictícios. Nada é gravado.
(() => {
  if (!/\.vercel\.app$|^localhost$/.test(location.hostname)) return;
  const dia = n => { const d = new Date(Date.now() - n * 86400000); return d.toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' }); };
  const clientes = ['A', 'B', 'C', 'D'].map((l, i) => ({ user_id: 'c' + i, name: `Cliente exemplo ${l}`, created_at: dia(i * 3) + 'T12:00:00Z' }));
  const pedidos = [['pending_master', 119600], ['confirmed', 177200], ['completed', 142600], ['completed', 94800]]
    .map(([status, total_cents], i) => ({ id: `exemplo${i + 1}-0000`, customer_name: clientes[i].name, total_cents, status, master_reference: null }));
  const numeros = {
    online: 3, visitors: 48, customers: 4, orders: 4, sales: 2, revenue: 237400, cart_sessions: 11, checkout_sessions: 5,
    sources: [['google', 121], ['instagram', 86], ['direto', 54]].map(([source, total]) => ({ source, total })),
    measures: [['195/55 R15', 22], ['175/70 R14', 17], ['205/55 R16', 14]].map(([measure, total]) => ({ measure, total })),
    daily: [31, 38, 35, 44, 52, 41, 48].map((total, i) => ({ event_day: dia(6 - i), total })),
  };
  const equipe = [['Proprietário exemplo', 'proprietario'], ['Vendedor exemplo', 'vendedor'], ['Estoquista exemplo', 'estoquista'], ['Marketing exemplo', 'marketing']]
    .map(([nome, papel], i) => ({ user_id: 'e' + i, nome, papel, ativo: true }));
  const historico = [
    ['Integração do Master', 'catalog_items', 'PNEU 195/55 R15 EXEMPLO', 'UPDATE', { price_cents: 38000 }, { price_cents: 39500 }],
    ['Estoquista exemplo', 'catalog_items', 'PNEU 175/70 R14 EXEMPLO', 'UPDATE', { published: true }, { published: false }],
    ['Proprietário exemplo', 'equipe', 'Vendedor exemplo', 'INSERT', null, { papel: 'vendedor', ativo: true }],
    ['Vendedor exemplo', 'orders', 'exemplo2', 'UPDATE', { status: 'pending_master' }, { status: 'confirmed' }],
  ].map(([quem_nome, tabela, registro, acao, antes, depois], i) => ({ id: 9 - i, em: new Date(Date.now() - i * 5400000).toISOString(), quem_nome, tabela, registro, acao, antes, depois }));
  let itens = [], n = 9;

  async function apiDemo(caminho, { method = 'GET', body } = {}) {
    const [rota, busca = ''] = caminho.split('?');
    if (rota.endsWith('/catalog_items')) {
      if (method === 'GET') return +new URLSearchParams(busca).get('offset') ? [] : itens.map(i => ({ ...i }));
      if (method === 'POST') { const x = { id: 'demo' + n++, ...JSON.parse(body) }; itens.push(x); return [{ ...x }]; }
      const x = itens.find(i => i.id === new URLSearchParams(busca).get('id').slice(3));
      if (method === 'PATCH') Object.assign(x, JSON.parse(body)); else itens = itens.filter(i => i !== x);
      return [{ ...x }];
    }
    if (rota.endsWith('/equipe_adicionar')) { const d = JSON.parse(body); equipe.push({ user_id: 'e' + n++, nome: d.p_nome, papel: d.p_papel, ativo: true }); return {}; }
    if (rota.endsWith('/equipe')) {
      if (method === 'PATCH') { const x = equipe.find(e => e.user_id === new URLSearchParams(busca).get('user_id').slice(3)); Object.assign(x, JSON.parse(body)); return [{ ...x }]; }
      return equipe.map(e => ({ ...e }));
    }
    if (rota.endsWith('/historico')) { const t = new URLSearchParams(busca).get('tabela'); return t ? historico.filter(h => 'eq.' + h.tabela === t) : historico; }
    if (rota.endsWith('/orders')) return pedidos;
    if (rota.endsWith('/customer_profiles')) return clientes;
    if (rota.endsWith('/customer_vehicles')) return clientes.map(c => ({ user_id: c.user_id }));
    if (rota.endsWith('/dashboard_metrics')) return numeros;
    if (rota.endsWith('/integration_jobs')) return [];
    throw Error('Não funciona na demonstração.');
  }

  const caixa = node('div', undefined, 'demo'), b = node('button', 'Entrar na demonstração'), erro = node('p', '', 'error');
  b.type = 'button'; erro.setAttribute('role', 'status');
  caixa.append(node('p', 'Só quer conhecer o painel? Entre sem e-mail e sem senha.'), b, erro);
  $('login').append(caixa);
  b.onclick = async () => {
    b.disabled = true;
    try {
      const t = await (await fetch('/data/pneus.json')).json();
      itens = t.produtos.map(({ id, ...x }) => ({ id: 'm' + id, master_code: id, kind: 'product', published: true, synced_at: t.gerado_em, ...x }));
    } catch { erro.textContent = 'Não carregou. Confira a internet e tente de novo.'; b.disabled = false; return; }
    api = apiDemo; token = 'demo';
    document.querySelector('.notice').textContent = `Demonstração: clientes, pedidos e números são fictícios. Os pneus são da tabela do Master de ${new Date(itens[0].synced_at).toLocaleDateString('pt-BR')}. Pode mexer à vontade, nada é salvo.`;
    document.querySelector('[data-tab=test]').hidden = true;   // depende do estoque em tempo real
    $('logout').onclick = () => location.reload();
    // Mostra como o painel fica para cada função
    const ver = node('label', 'Ver o painel como'), sel = node('select');
    sel.append(...Object.entries(PAPEIS).map(([v, p]) => { const o = node('option', p.nome); o.value = v; return o; }));
    sel.onchange = async () => { definirPapel(sel.value); await refresh(); await updateMetrics(); };
    ver.append(sel); ver.style.maxWidth = '260px'; document.querySelector('#app .notice').after(ver);
    definirPapel('proprietario');
    $('login').hidden = true; $('app').hidden = false;
    await refresh(); await updateMetrics();
    document.querySelector('[data-tab=products]').click();
  };
})();
