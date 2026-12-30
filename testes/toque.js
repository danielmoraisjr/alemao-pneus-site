// Áreas de toque menores que 44px, campos com letra menor que 16px (o iPhone dá zoom) e estouro lateral.
// Uso: node testes/toque.js http://localhost:8130
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:8130';
(async () => {
  const b = await chromium.launch();
  for (const w of [320, 390]) for (const rota of ['/', '/catalogo/?medida=205-55-16', '/privacidade/', '/termos/', '/gestao/', '/nao-existe']) {
    const p = await b.newPage({ viewport: { width: w, height: 844 }, hasTouch: true, isMobile: true });
    await p.goto(base + rota); await p.waitForTimeout(700);
    if (rota.startsWith('/catalogo')) { await p.locator('.item .bt.am').first().click(); await p.waitForTimeout(400); }
    const r = await p.evaluate(() => {
      const nome = e => (e.id ? '#' + e.id : e.tagName.toLowerCase() + '.' + String(e.className.baseVal ?? e.className).split(' ')[0]) + ' "' + (e.getAttribute('aria-label') || e.textContent || e.placeholder || '').trim().slice(0, 24) + '"';
      const ve = e => { const x = e.getBoundingClientRect(); return x.width && x.height && getComputedStyle(e).visibility !== 'hidden'; };
      const solto = e => getComputedStyle(e).display === 'inline' && e.closest('p,li,dd,.fine');   // link no meio do texto: regra não se aplica
      return {
        estouro: document.documentElement.scrollWidth - innerWidth,
        pequenos: [...document.querySelectorAll('a,button,select,input:not([type=radio]):not([type=checkbox]),[role=button]')].filter(e => ve(e) && !solto(e)).map(e => [e, e.getBoundingClientRect()]).filter(([, x]) => x.height < 43.5 || x.width < 43.5).map(([e, x]) => `${nome(e)} ${Math.round(x.width)}x${Math.round(x.height)}`),
        letra: [...document.querySelectorAll('input,select,textarea')].filter(e => parseFloat(getComputedStyle(e).fontSize) < 16 && !/radio|checkbox/.test(e.type)).map(e => `${nome(e)} ${getComputedStyle(e).fontSize}`),
        semToque: [...document.querySelectorAll('a,button,select,input')].filter(e => ve(e) && !/manipulation|none/.test(getComputedStyle(e).touchAction)).length,
      };
    });
    console.log(w, rota, JSON.stringify(r)); await p.close();
  }
  await b.close();
})();
