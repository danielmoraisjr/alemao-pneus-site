// Nenhuma página estoura a largura, de 320 a 2560. Uso: node testes/larguras.js http://localhost:8130
const { chromium } = require('playwright'); const base = process.argv[2] || 'http://localhost:8130';
(async () => { const b = await chromium.launch(); let n = 0;
  await Promise.all([[320, 360, 375, 390], [393, 414, 430, 768], [1024, 1366, 1440], [1920, 2560, 3440]].map(async ws => { const p = await b.newPage(); p.on('pageerror', e => { console.log('FALHA JS', e.message); process.exitCode = 1; });
    p.on('console', m => { if (/Content Security/.test(m.text())) { console.log('FALHA CSP', m.text().slice(0, 200)); process.exitCode = 1; } });
    for (const w of ws) for (const r of ['/', '/catalogo/', '/catalogo/?medida=225-45-18', '/catalogo/?medida=175-65-14', '/privacidade/', '/termos/', '/gestao/', '/nada']) {
      await p.setViewportSize({ width: w, height: 850 }); await p.goto(base + r); await p.waitForTimeout(250);
      const x = await p.evaluate(() => { const l = document.documentElement.scrollWidth - innerWidth; return l > 0 ? l + ' ' + [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).slice(0, 4).map(e => e.tagName + '.' + e.className) : ''; });
      if (x) { console.log('FALHA', w, r, x); process.exitCode = 1; } else n++; } }));
  console.log('ok', n, 'combinações sem estouro'); await b.close(); })();
