// Campo "digite o seu carro": sugere marca e modelo enquanto a pessoa escreve ("onix 2019", "vw gol", "hb20").
// Uso: buscaCarro(input, carros, (carro, ano) => {...}). Usado na página inicial e no catálogo.
window.buscaCarro = (input, carros, escolher) => {
  const POPULARES = ['Onix', 'HB20', 'Gol', 'Strada', 'Argo', 'Corolla', 'Civic', 'Fiesta'];
  const APELIDOS = { vw: 'volkswagen', volks: 'volkswagen', gm: 'chevrolet', chevy: 'chevrolet', mercedes: 'mercedes benz', mb: 'mercedes benz' };
  const limpo = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const junto = t => limpo(t).replace(/ /g, '');
  const base = carros.map(c => ({ c, m: limpo(c.modelo), mj: junto(c.modelo), marca: limpo(c.marca).split(' '),
    nomes: [c.modelo, ...(c.apelidos || [])].map(n => ({ n, p: limpo(n).split(' '), j: junto(n) })) }));
  const lista = document.createElement('ul');
  lista.id = `${input.id}-lista`; lista.className = 'bc-lista'; lista.hidden = true;
  lista.setAttribute('role', 'listbox'); lista.setAttribute('aria-label', 'Carros encontrados');
  input.closest('.bc').append(lista);
  for (const [k, v] of Object.entries({ role: 'combobox', 'aria-autocomplete': 'list', 'aria-expanded': 'false', 'aria-controls': lista.id })) input.setAttribute(k, v);
  let achados = [], ano = '', pos = -1;

  const casar = ts => {
    const q = ts.join('');
    return base.map(b => {   // casa com o nome ou com um apelido ("crossfox" acha o Fox)
      const via = b.nomes.find(x => ts.every(t => x.p.some(p => p.startsWith(t)) || b.marca.some(p => p.startsWith(t))) || x.j.startsWith(q));
      return via && { ...b, apelido: via.n === b.c.modelo || via.j.startsWith(b.mj) ? '' : via.n };
    }).filter(Boolean)
      .sort((a, b) => (b.mj === q) - (a.mj === q) || !!a.apelido - !!b.apelido || b.m.startsWith(ts[0]) - a.m.startsWith(ts[0]) || a.m.length - b.m.length || a.m.localeCompare(b.m));
  };
  function procurar() {
    const ts = limpo(input.value).split(' ').filter(Boolean).flatMap(t => (APELIDOS[t] || t).split(' '));
    ano = '';
    if (!ts.length) return POPULARES.map(n => base.find(b => b.c.modelo === n)).filter(Boolean);
    let r = casar(ts);   // "Peugeot 2008" é modelo; "Onix 2019" é ano
    if (!r.length && ts.length > 1 && /^(19|20)\d\d$/.test(ts.at(-1))) { ano = ts.pop(); r = casar(ts); }
    return r.slice(0, 8);
  }
  const fechar = () => { lista.hidden = true; pos = -1; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); };
  function marcar(i) {
    pos = i;
    [...lista.querySelectorAll('[role=option]')].forEach((o, k) => { o.setAttribute('aria-selected', k === i); if (k === i) o.scrollIntoView({ block: 'nearest' }); });
    i < 0 ? input.removeAttribute('aria-activedescendant') : input.setAttribute('aria-activedescendant', `${lista.id}-${i}`);
  }
  function pegar(i) {
    const c = achados[i]?.c; if (!c) return;
    input.value = [c.marca, c.modelo, ano].filter(Boolean).join(' ');
    fechar(); input.blur(); escolher(c, ano ? +ano : 0);
  }
  function mostrar() {
    achados = procurar();
    lista.replaceChildren(...achados.map((b, i) => {
      const li = document.createElement('li'), n = document.createElement('b'), s = document.createElement('small');
      li.id = `${lista.id}-${i}`; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false');
      n.textContent = b.c.modelo + (b.apelido ? ` (${b.apelido})` : '') + (ano ? ` ${ano}` : ''); s.textContent = b.c.marca; li.append(n, s);
      li.addEventListener('mousedown', e => e.preventDefault());   // não tira o foco antes do clique
      li.addEventListener('click', () => pegar(i));
      return li;
    }));
    if (!achados.length) {
      const li = document.createElement('li'); li.className = 'nada'; li.setAttribute('role', 'status');
      li.textContent = 'Não achamos esse carro. Confira o nome ou busque pela placa.'; lista.append(li);
    }
    pos = -1; lista.hidden = false; input.setAttribute('aria-expanded', 'true'); input.removeAttribute('aria-activedescendant');
  }
  input.addEventListener('input', mostrar);
  input.addEventListener('focus', () => { input.select(); mostrar(); });
  input.addEventListener('blur', fechar);
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') return fechar();
    if (e.key === 'Enter') { e.preventDefault(); if (!lista.hidden && (pos >= 0 || input.value.trim())) pegar(Math.max(pos, 0)); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault(); if (lista.hidden) mostrar();
    const n = achados.length; if (n) marcar(e.key === 'ArrowDown' ? (pos + 1) % n : (pos <= 0 ? n : pos) - 1);
  });
};
