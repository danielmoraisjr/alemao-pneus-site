// Laboratório: Chrome emulando celular intermediário (CPU 4x mais lenta, 4G lento 1,6 Mbps / 150 ms). Mediana de 3.
// Não é dado de usuário real. Uso: node testes/velocidade.js http://localhost:8130
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:8130';
const med = a => a.sort((x, y) => x - y)[a.length >> 1];
(async () => {
  const b = await chromium.launch();
  for (const [modo, w, h, cpu, kb, lat] of [['celular', 390, 844, 4, 200, 150], ['computador', 1366, 850, 1, 1280, 40]]) for (const rota of ['/', '/catalogo/']) {
    const v = [];
    for (let i = 0; i < 3; i++) {
      const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: modo === 'celular', hasTouch: modo === 'celular' }), p = await c.newPage(), s = await c.newCDPSession(p);
      await s.send('Network.enable'); await s.send('Network.emulateNetworkConditions', { offline: false, latency: lat, downloadThroughput: kb * 1024, uploadThroughput: 90 * 1024 });
      await s.send('Emulation.setCPUThrottlingRate', { rate: cpu });
      let bytes = 0, req = 0; s.on('Network.loadingFinished', e => { bytes += e.encodedDataLength; req++; });
      await p.addInitScript(() => { window.__m = { lcp: 0, cls: 0, tbt: 0 };
        new PerformanceObserver(l => l.getEntries().forEach(e => __m.lcp = e.startTime)).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) __m.cls += e.value; })).observe({ type: 'layout-shift', buffered: true });
        new PerformanceObserver(l => l.getEntries().forEach(e => __m.tbt += Math.max(0, e.duration - 50))).observe({ type: 'longtask', buffered: true }); });
      await p.goto(base + rota, { waitUntil: 'load' }); await p.waitForTimeout(1200);
      const m = await p.evaluate(() => ({ ...__m, fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime }));
      v.push({ ...m, kb: bytes / 1024, req }); await c.close();
    }
    const g = k => med(v.map(x => x[k]));
    console.log(`${modo} ${rota} FCP ${(g('fcp') / 1000).toFixed(2)}s LCP ${(g('lcp') / 1000).toFixed(2)}s CLS ${g('cls').toFixed(3)} TBT ${Math.round(g('tbt'))}ms ${Math.round(g('kb'))}KB ${g('req')} req`);
  }
  await b.close();
})();
