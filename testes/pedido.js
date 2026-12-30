// Pedido e quantidade no toque, pedido guardado, garagem. Uso: node testes/pedido.js http://localhost:8130
const { chromium, devices } = require('playwright');
const base = process.argv[2] || 'http://localhost:8130';
(async () => {
  const b = await chromium.launch(); const ck = (n, v, d = '') => { console.log(v ? 'ok    ' : 'FALHA ', n, v ? '' : d); if (!v) process.exitCode = 1; };
  const num = t => +t.replace(/[^\d,]/g, '').replace(',', '.');
  await Promise.all([['iPhone SE', devices['iPhone SE']], ['Pixel 7', devices['Pixel 7']], ['computador', { viewport: { width: 1366, height: 800 } }]].map(async ([nome, dev]) => {
    const { defaultBrowserType, ...d } = dev, c = await b.newContext(d), p = await c.newPage(); p.on('pageerror', e => ck(nome + ' sem erro de JS', false, e.message));
    const toca = l => dev.hasTouch ? l.tap() : l.click(), k = (n, v, x) => ck(`${nome}: ${n}`, v, x);
    await p.goto(base + '/catalogo/?medida=205-55-16'); await p.waitForSelector('.item .bt.am');
    const preco = num(await p.locator('.item .preco').first().evaluate(e => e.firstChild.textContent));
    await toca(p.locator('.item .bt.am').first()); if (!await p.isVisible('#pedido')) await toca(p.locator('#barra'));
    const mais = p.locator('.qt button').last(), menos = p.locator('.qt button').first(), q = async () => +(await p.textContent('.qt output'));
    await p.waitForTimeout(350); await mais.evaluate(e => { window.__mais = e; });
    const x = await mais.boundingBox(), tap = (bx) => dev.hasTouch ? p.touchscreen.tap(bx.x + bx.width / 2, bx.y + bx.height / 2) : p.mouse.click(bx.x + bx.width / 2, bx.y + bx.height / 2);
    const t0 = Date.now(); for (let i = 0; i < 10; i++) await tap(x); const ms = (Date.now() - t0) / 10;
    k(`10 toques seguidos somam 10 (${Math.round(ms)} ms por toque)`, await q() === 14, await q());
    k('subtotal e total na hora', num((await p.textContent('.sub')).split('·')[1]) === preco * 14 && num(await p.textContent('#total')) === preco * 14, await p.textContent('.sub'));
    k('botão continua o mesmo elemento', await p.evaluate(() => window.__mais.isConnected));
    k('página não ampliou', await p.evaluate(() => visualViewport.scale) === 1);
    for (let i = 0; i < 12; i++) await tap(x); k('para em 20', await q() === 20 && await mais.isDisabled());
    const y = await menos.boundingBox(); for (let i = 0; i < 25; i++) await tap(y); k('para em 1', await q() === 1 && await menos.isDisabled());
    k('toque sem zoom e 44px', await p.evaluate(() => [...document.querySelectorAll('.qt button')].every(e => getComputedStyle(e).touchAction === 'manipulation' && e.offsetWidth >= 44 && e.offsetHeight >= 44)));
    await tap(x); await p.selectOption('#combo', { index: 1 });
    const total = await p.textContent('#total');
    const [pop] = await Promise.all([c.waitForEvent('page', { timeout: 5000 }), p.evaluate(() => { const a = document.getElementById('enviar'); window.__v = 0; a.addEventListener('click', e => { if (!e.defaultPrevented) window.__v++; }); a.click(); a.click(); })]);
    k('dois toques em enviar abrem uma vez', await p.evaluate(() => window.__v) === 1); const url = decodeURIComponent(pop.url()); await pop.close();
    await p.goto(base + '/catalogo/'); await p.waitForSelector('#barra:not([hidden])');
    await toca(p.locator('#barra')); k('pedido volta depois de recarregar', await p.textContent('#total') === total && await q() === 2, await p.textContent('#total'));
    await toca(p.locator('.pedido li .tirar')); k('remover esvazia e fecha', !await p.isVisible('#pedido') && await p.evaluate(() => localStorage.getItem('ap_pedido')) === null);
    await p.evaluate(() => localStorage.setItem('ap_pedido', JSON.stringify({ em: Date.now() - 8 * 864e5, itens: [['x', 4]] }))); await p.reload(); await p.waitForSelector('.item'); await p.waitForTimeout(200);
    k('pedido de 8 dias é descartado', await p.evaluate(() => localStorage.getItem('ap_pedido')) === null);
    // garagem
    await toca(p.locator('[data-modo=carro]')); await p.fill('#carro', 'onix 2020'); await p.waitForTimeout(250); await p.keyboard.press('Enter'); await p.waitForSelector('#guardar:not([hidden])');
    const res = await p.textContent('#res'); await toca(p.locator('#guardar')); k('carro guardado', /Onix 2020/.test(await p.textContent('#garagem')));
    await p.reload(); await p.waitForSelector('#garagem [data-g]'); await toca(p.locator('#garagem [data-g]')); await p.waitForTimeout(300);
    k('carro guardado refaz a busca', await p.textContent('#res') === res, `${await p.textContent('#res')} x ${res}`);
    k('não oferece guardar de novo', !await p.isVisible('#guardar'));
    await toca(p.locator('#garagem .tirar')); k('remover carro', !await p.isVisible('#garagem') && await p.evaluate(() => JSON.parse(localStorage.getItem('ap_garagem')).length) === 0);
    await p.evaluate(() => { localStorage.setItem('ap_garagem', '{quebrado'); localStorage.setItem('ap_pedido', '[]'); }); await p.reload(); await p.waitForSelector('.item'); k('dado estragado no aparelho não quebra', await p.locator('.item').count() > 0);
    await c.close();
  }));
  await b.close();
})();
