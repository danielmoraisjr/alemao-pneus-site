// Servidor local que imita a Vercel: mesmos cabeçalhos do vercel.json, compressão, 404.html e as funções de api/.
// Uso: node ferramentas/servidor.js [porta] [pasta]
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const porta = +process.argv[2] || 8130, raiz = path.resolve(process.argv[3] || path.join(__dirname, '..'));
const TIPOS = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', xml: 'application/xml', txt: 'text/plain; charset=utf-8', ico: 'image/x-icon' };
const regras = JSON.parse(fs.readFileSync(path.join(raiz, 'vercel.json'))).headers;

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x'), rota = decodeURIComponent(url.pathname);
  for (const r of regras) if (!r.has && new RegExp(`^${r.source}$`).test(rota)) r.headers.forEach(h => res.setHeader(h.key, h.value));
  const api = /^\/api\/([a-z]+)$/.exec(rota);
  if (api && fs.existsSync(path.join(raiz, 'api', api[1] + '.js'))) return require(path.join(raiz, 'api', api[1] + '.js'))(req, res);
  let arq = path.join(raiz, path.normalize(rota)), codigo = 200;
  if (!arq.startsWith(raiz)) { res.statusCode = 400; return res.end(); }
  if (fs.existsSync(arq) && fs.statSync(arq).isDirectory()) arq = path.join(arq, 'index.html');
  if (!fs.existsSync(arq)) { codigo = 404; arq = path.join(raiz, '404.html'); if (!fs.existsSync(arq)) { res.statusCode = 404; return res.end('404'); } }
  const ext = path.extname(arq).slice(1), corpo = fs.readFileSync(arq);
  res.statusCode = codigo; res.setHeader('Content-Type', TIPOS[ext] || 'application/octet-stream');
  if (/^(html|js|css|json|svg|xml|txt)$/.test(ext) && /gzip/.test(req.headers['accept-encoding'] || '')) { res.setHeader('Content-Encoding', 'gzip'); return res.end(zlib.gzipSync(corpo)); }
  res.end(corpo);
}).listen(porta, () => console.log(`http://localhost:${porta}`));
