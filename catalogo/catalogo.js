// Catálogo de pneus: busca por medida, carro ou placa (sem login) e pedido pelo WhatsApp.
(() => {
  /* ===== Fácil de editar ===== */
  const WHATSAPP = '5514997987912';
  // Combo oferecido a quem escolhe pneus (valores aprovados pela loja em 25 e 30/12/2026, em centavos).
  const COMBO = { nome: 'Combo na troca dos pneus', itens: 'alinhamento, balanceamento das 4 rodas e troca dos bicos',
    linhas: [{ nome: 'Linha passeio', precoCentavos: 18000 }, { nome: 'SUV, picape e van', precoCentavos: 25000 }] };
  // Pagamento dos pneus (confirmado pela loja em 30/12/2026)
  const PIX = 0.05, VEZES = 5;

  /* ===== Fonte dos produtos: painel (Supabase). A chave é pública, só lê o que está publicado. ===== */
  const API = 'https://uhcetfgjexrbobpacloj.supabase.co/rest/v1/catalog_items';
  const CHAVE = 'sb_publishable_3Ezxb6N8FpIRHeP9GXOLfw_Rfgfiq3L';
  const VALIDADE = 30 * 60 * 1000;   // sem sincronizar há mais que isso, estoque e preço viram "a confirmar"
  // Tabela usada enquanto o painel estiver vazio (cópia do Master). Quando o painel receber os pneus, vale o painel.
  const TABELA = '/data/pneus.json';
  const VALE_TABELA = 30 * 24 * 60 * 60 * 1000;   // preço com mais de 30 dias deixa de aparecer
  const PAGINA = 24;

  const $ = id => document.getElementById(id);
  const brl = c => (c / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const wa = m => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
  const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
  const opcoes = (sel, rotulo, lista, valor = '', conta) => {
    sel.replaceChildren(new Option(rotulo, ''), ...lista.map(v => new Option(conta ? `${v} (${conta(v)})` : v, v)));
    sel.value = lista.map(String).includes(String(valor)) ? valor : '';
  };
  const noPix = c => Math.round(c * (1 - PIX)), parcela = c => Math.ceil(c / VEZES);
  const unicos = l => [...new Set(l)];
  const limpo = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9.]+/g, ' ').trim();
  const lerMedida = t => { const m = String(t || '').match(/(\d{3})\s*\/\s*(\d{2})\s*Z?R\s*(\d{2})(?![\d.,]*\d)(C\b)?/i); return m && { l: +m[1], p: +m[2], a: +m[3], c: !!m[4] }; };   // c = pneu de carga
  const chave = m => `${m.l}/${m.p} R${m.a}${m.c ? 'C' : ''}`;
  // Van que pede pneu de carga (C) só vê pneu de carga. Sem o C na busca, aparecem os dois.
  const serve = x => alvo.some(m => x.rotulo === m || x.rotulo === m + 'C');
  const naUrl = m => m.replace(/[/ ]R?/g, '-');   // '225/75 R16C' <-> '225-75-16C'
  const daUrl = t => { const p = /^(\d{3})(?:-(\d{2}))?-(\d{2}C?)$/.exec(t || ''); return p ? `${p[1]}${p[2] ? '/' + p[2] : ''} R${p[3]}` : ''; };

  const CARROS = Array.isArray(window.MEDIDAS_PNEUS) ? window.MEDIDAS_PNEUS : [];
  const faixa = (c, ano) => c?.geral ? { medidas: [], conferir: c.geral } : (c && c.faixas.find(x => ano >= x.de && ano <= x.ate)) || { medidas: [], conferir: [] };
  const aConferir = (c, ano) => faixa(c, ano).conferir;   // achadas em só uma fonte (ver data/medidas-pneus.js)
  const medidasDoCarro = (c, ano) => [...faixa(c, ano).medidas, ...aConferir(c, ano)];
  const naoSepara = c => !!c?.geral;   // carro de data/carros-extra.js: medidas sem separar por ano

  let produtos = [], estado = 'carregando', limite = PAGINA;
  let alvo = [];          // medidas buscadas, ex.: ['185/65 R15']
  let quem = '';          // carro ou placa, vai na mensagem
  const pedido = new Map();   // id -> { x, n }
  // Pedido e carros ficam só no aparelho da pessoa (ver /privacidade/)
  const guarda = {
    ler: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    por: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  };

  /* ===== Medida ===== */
  const DICA = 'A medida está gravada na lateral do pneu. Exemplo: 205/55 R16.';
  const SEL = ['largura', 'perfil', 'aro'], CAMPO = ['l', 'p', 'a'], GRAV = ['g1', 'g2', 'g3'], EXEMPLO = [205, 55, 16];
  const todas = () => unicos([...produtos.map(x => x.med).filter(Boolean).map(chave), ...CARROS.flatMap(c => [...(c.geral || []), ...c.faixas.flatMap(f => [...f.medidas, ...f.conferir])])]).map(lerMedida).filter(Boolean);
  function montarMedida(vals = SEL.map(id => $(id).value)) {
    let base = todas();
    ['Largura', 'Altura', 'Aro'].forEach((rot, i) => {
      opcoes($(SEL[i]), rot, unicos(base.map(m => m[CAMPO[i]])).sort((a, b) => a - b), vals[i]);
      if ($(SEL[i]).value) base = base.filter(m => m[CAMPO[i]] === +$(SEL[i]).value);
    });
  }
  function gravar(m) {   // escreve a medida na lateral do pneu
    GRAV.forEach((id, i) => {
      const v = m ? m[CAMPO[i]] : $(SEL[i]).value;
      $(id).textContent = (i === 2 ? 'R' : '') + (v || EXEMPLO[i]);
      $(id).classList.toggle('on', !!v);
    });
  }
  SEL.forEach(id => $(id).addEventListener('change', () => {
    montarMedida(); gravar();
    const v = SEL.map(s => $(s).value);
    quem = '';
    buscar(v.every(Boolean) ? [`${v[0]}/${v[1]} R${v[2]}`] : []);
  }));

  /* ===== Carro ===== */
  const carro = () => CARROS.find(c => c.marca === $('marca').value && c.modelo === $('modelo').value);
  opcoes($('marca'), 'Marca', unicos(CARROS.map(c => c.marca)).sort((a, b) => a.localeCompare(b, 'pt')));
  opcoes($('modelo'), 'Modelo', []); opcoes($('ano'), 'Ano', []);
  $('marca').addEventListener('change', () => { $('carro').value = ''; aoTrocarMarca(); });
  $('modelo').addEventListener('change', () => { $('carro').value = ''; aoTrocarModelo(); });
  window.buscaCarro?.($('carro'), CARROS, (c, ano) => {
    $('marca').value = c.marca; aoTrocarMarca(); $('modelo').value = c.modelo; aoTrocarModelo(ano);
    if (naoSepara(c)) return;
    $('ano').value = ano || '';
    if ($('ano').value) $('ano').dispatchEvent(new Event('change')); else { $('ano').value = ''; $('aviso').textContent = `Agora escolha o ano do ${c.modelo}.`; $('ano').focus(); }
  });
  function aoTrocarMarca() {
    opcoes($('modelo'), 'Modelo', CARROS.filter(c => c.marca === $('marca').value).map(c => c.modelo).sort((a, b) => a.localeCompare(b, 'pt')));
    opcoes($('ano'), 'Ano', []);
    $('modelo').disabled = !$('marca').value; $('ano').disabled = true;
    limparBusca();
  }
  function aoTrocarModelo(anoDigitado = 0) {
    const c = carro(), anos = c ? unicos(c.faixas.flatMap(f => Array.from({ length: f.ate - f.de + 1 }, (_, i) => f.de + i))).sort((a, b) => b - a) : [];
    opcoes($('ano'), naoSepara(c) ? 'Todos os anos' : 'Ano', anos); $('ano').disabled = !c || naoSepara(c);
    limparBusca();
    if (naoSepara(c)) mostrarCarro([c.marca, c.modelo, anoDigitado].filter(Boolean).join(' '), c.geral, c.geral);
  }
  $('ano').addEventListener('change', () => {
    const c = carro(), ano = +$('ano').value;
    if (!c || !ano) return limparBusca();
    mostrarCarro(`${c.marca} ${c.modelo} ${ano}`, medidasDoCarro(c, ano), aConferir(c, ano), faixa(c, ano).det);
  });
  function mostrarCarro(nome, meds, conferir, det = {}) {
    quem = nome;
    if (!meds.length) return semMedida(`Ainda não temos a medida do ${nome} aqui.`);
    $('aviso').textContent = meds.length > 1 ? `Medidas usadas no ${nome}. Escolha a que está gravada no seu pneu:` : `Medida do ${nome}:`;
    $('opcoes').replaceChildren(...meds.map(m => {
      const b = el('button', '', m + (conferir.includes(m) ? ' (a confirmar)' : '')); b.type = 'button'; b.setAttribute('aria-pressed', meds.length === 1);
      if (det[m]) b.append(el('small', '', det[m]));
      b.onclick = () => { [...$('opcoes').children].forEach(o => o.setAttribute('aria-pressed', o === b)); gravar(lerMedida(m)); buscar([m]); };
      return b;
    }));
    ofereceGuardar();
    gravar(meds.length === 1 ? lerMedida(meds[0]) : null);
    buscar(meds);
  }
  /* ===== Garagem: carros guardados no aparelho, sem cadastro ===== */
  const MAX_CARROS = 5;
  const garagem = () => (guarda.ler('ap_garagem') || []).filter(g => g && CARROS.some(c => c.marca === g.marca && c.modelo === g.modelo)).slice(0, MAX_CARROS);
  const nomeCarro = g => [g.modelo, g.ano].filter(Boolean).join(' ');
  function escolherCarro(g) {
    document.querySelector('[data-modo=carro]').click();
    $('marca').value = g.marca; aoTrocarMarca(); $('modelo').value = g.modelo; aoTrocarModelo(g.ano);
    if (g.ano && !naoSepara(carro())) { $('ano').value = g.ano; $('ano').dispatchEvent(new Event('change')); }
    $('garagem').querySelector(`[data-g="${CSS.escape(nomeCarro(g))}"]`)?.focus({ preventScroll: true });
  }
  function desenharGaragem() {
    const l = garagem(); $('garagem').hidden = !l.length;
    $('garagem').replaceChildren(...(l.length ? [el('b', '', l.length > 1 ? 'Meus carros' : 'Meu carro')] : []), ...l.map(g => {
      const s = el('span', 'carro'), b = el('button', '', nomeCarro(g)), x = el('button', 'tirar', '×');
      b.type = x.type = 'button'; b.dataset.g = nomeCarro(g); b.onclick = () => escolherCarro(g);
      x.setAttribute('aria-label', `Remover ${nomeCarro(g)}`);
      x.onclick = () => { guarda.por('ap_garagem', garagem().filter(o => nomeCarro(o) !== nomeCarro(g))); desenharGaragem(); ofereceGuardar(); };
      s.append(b, x); return s;
    }));
  }
  function ofereceGuardar() {
    const c = carro(), g = c && !$('f-carro').hidden && { marca: c.marca, modelo: c.modelo, ano: +$('ano').value || 0 }, l = garagem();
    $('guardar').hidden = !g || !quem || l.length >= MAX_CARROS || l.some(o => nomeCarro(o) === nomeCarro(g));
    if (g) { $('guardar').textContent = `Guardar o ${nomeCarro(g)} neste aparelho`; $('guardar').onclick = () => { if (guarda.por('ap_garagem', [...garagem(), g])) desenharGaragem(); $('guardar').hidden = true; }; }
  }

  function semMedida(txt) {
    const a = el('a', '', 'Mande a foto da lateral do pneu no WhatsApp');
    a.href = wa(`Olá, Alemão! Quero ver pneus para ${quem || 'o meu carro'}. Vou mandar uma foto da lateral do pneu.`); a.target = '_blank'; a.rel = 'noopener';
    $('aviso').replaceChildren(txt + ' ', a, ' e a equipe identifica para você.');
    $('opcoes').replaceChildren(); gravar(); buscar([]);
  }

  /* ===== Placa (mesma consulta da página inicial) ===== */
  const norm = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();
  const PLACA = /^[A-Z]{3}\d[A-Z0-9]\d{2}$/;
  let consulta = 0, ultima = '';
  $('placa').addEventListener('input', () => {
    const v = $('placa').value = $('placa').value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7);
    if (PLACA.test(v) && v !== ultima) $('f-placa').requestSubmit();   // placa completa: busca sozinho
    else if (v.length < 7) ultima = '';
  });
  $('f-placa').addEventListener('submit', async e => {
    e.preventDefault();
    const placa = $('placa').value;
    if (placa && placa === ultima) return;   // mesma placa: não consulta de novo
    limparBusca();
    if (!PLACA.test(placa)) { $('aviso').textContent = 'Confira a placa. O formato é ABC1D23 ou ABC1234.'; $('placa').focus(); return; }
    ultima = placa;
    const vez = consulta;
    $('aviso').textContent = 'Consultando a placa…';
    let d = {};
    try { d = await (await fetch('/api/placa', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ placa }) })).json(); } catch { /* segue pelo WhatsApp */ }
    if (vez !== consulta) return;   // a pessoa já mudou a busca
    quem = `o carro de placa ${placa}`;
    if (d.status === 'nao_encontrada') return semMedida('Não encontramos essa placa.');
    if (d.status !== 'ok') return semMedida('Não foi possível identificar o carro pela placa agora.');
    const nomes = ` ${norm(d.modelo)} ${norm(d.versao)} `;
    const c = CARROS.filter(x => norm(x.marca) === norm(d.marca)).map(x => [x, Math.max(0, ...[x.modelo, ...(x.apelidos || [])].filter(n => nomes.includes(` ${norm(n)} `)).map(n => n.length))]).filter(x => x[1]).sort((a, b) => b[1] - a[1])[0]?.[0];
    mostrarCarro([d.marca, d.modelo, d.ano].filter(Boolean).join(' '), medidasDoCarro(c, +d.ano), aConferir(c, +d.ano), faixa(c, +d.ano).det);
  });

  /* ===== Troca de modo ===== */
  function limparBusca() { consulta++; quem = ''; $('aviso').textContent = $('f-medida').hidden ? '' : DICA; $('opcoes').replaceChildren(); $('guardar').hidden = true; gravar({}); buscar([]); }
  document.querySelectorAll('[data-modo]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('[data-modo]').forEach(o => { o.setAttribute('aria-pressed', o === b); $('f-' + o.dataset.modo).hidden = o !== b; });
    ultima = ''; $('f-medida').reset(); $('f-carro').reset(); $('f-placa').reset();
    $('modelo').disabled = $('ano').disabled = true;
    montarMedida(['', '', '']); limparBusca();
  }));

  /* ===== Lista ===== */
  function buscar(meds) {
    alvo = meds; limite = PAGINA; $('filtros').reset();
    const url = new URL(location); meds.length === 1 ? url.searchParams.set('medida', naUrl(meds[0])) : url.searchParams.delete('medida');
    history.replaceState(null, '', url);
    if (meds.length === 1) window.apTrack?.('measure', meds[0]);
    desenhar();
  }
  const dia = x => new Date(x.synced_at).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', timeZone: 'America/Sao_Paulo' });
  // "PNEU 195/50 R15 DUNLOP DIREZZA DZ102 82V" vira "DIREZZA DZ102 82V": medida e marca já aparecem ao lado
  const modelo = x => [/^PNEU\s+/i, x.size_label, x.brand].reduce((t, r) => r ? t.replace(r, '') : t, x.title).replace(/\s+/g, ' ').trim() || x.title;
  const situacao = x => !x.available ? [x.fresco ? 'Sem estoque agora' : `Sem estoque em ${dia(x)}`, 'nao'] : !x.fresco ? ['Disponibilidade a confirmar', ''] : ['Disponível', 'ok'];
  function linha(x) {
    const li = el('li', 'item');
    const src = /^https:\/\//.test(x.image_url || '') ? x.image_url : window.fotoDoPneu?.(x.title, x.size_label);
    if (!x.available) { /* sem estoque: linha curta, sem foto */ }
    else if (src) { const i = el('img'); i.src = src; i.alt = `Pneu ${x.brand || ''} ${modelo(x)}`; i.width = i.height = 320; i.loading = 'lazy'; i.decoding = 'async'; li.append(i); }
    else li.append(el('span', 'sem-foto', 'Foto em breve'));
    const [txt, cls] = situacao(x), nome = el('p', 'nome'), preco = el('p', 'preco');
    nome.append(el('b', '', x.brand || 'Pneu'), el('span', '', modelo(x)));
    if (x.temPreco) preco.append(brl(x.price_cents), el('small', 'pix', `${brl(noPix(x.price_cents))} no Pix`), el('small', '', `${VEZES}x de ${brl(parcela(x.price_cents))} sem juros`)); else preco.append(el('small', '', 'Preço na confirmação'));
    if (!x.available) {   // sem estoque: só consulta
      const a = el('a', 'bt li', 'Consultar'); a.href = wa(`Olá, Alemão! Vocês conseguem o pneu ${x.title.replace(/^PNEU\s+/i, '')}${quem ? ` para ${quem}` : ''}?`); a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', `Consultar no WhatsApp: ${x.title}`); li.classList.add('fora');
      li.append(el('p', 'med', x.rotulo || 'Pneu'), nome, a);
      return li;
    }
    const b = el('button', 'bt am', pedido.has(x.id) ? 'No pedido' : 'Escolher'); b.type = 'button';
    b.setAttribute('aria-label', `${b.textContent}: ${x.brand || ''} ${x.title} ${x.size_label || ''}`);
    b.onclick = () => { if (!pedido.has(x.id)) pedido.set(x.id, { x, n: 4 }); desenhar(); abrir(); };
    li.append(el('p', 'med', x.rotulo || 'Pneu'), preco, nome, ...(x.fresco ? [el('p', 'disp ' + cls, txt)] : []), b);
    return li;
  }
  function divisa(x) {
    const li = el('li', 'divisa'); li.append(el('b', '', 'Fora do estoque'), el('span', '', `${x.fresco ? 'Agora' : `Na lista de ${dia(x)}`} estes estavam em falta. A equipe vê se consegue para você.`)); return li;
  }
  function desenhar() {
    let l = alvo.length ? produtos.filter(serve) : produtos;
    const termos = limpo($('texto').value).split(' ').filter(Boolean);   // "speedmax 175 65", "175/65r14", "dunlop aro 15"
    if (termos.length) l = l.filter(x => termos.every(t => t === 'aro' || t === 'pneu' || x.busca.includes(t) || x.colado.includes(t)));
    const comEstoque = f => l.filter(x => x.available && f(x)).length;
    opcoes($('fAro'), 'Todos', unicos(l.map(x => x.med?.a).filter(Boolean)).sort((a, b) => a - b), $('fAro').value, v => comEstoque(x => x.med?.a === v));
    if ($('fAro').value) l = l.filter(x => x.med?.a === +$('fAro').value);
    const marcas = unicos(l.map(x => x.brand).filter(Boolean)).sort((a, b) => a.localeCompare(b, 'pt'));
    opcoes($('fabricante'), 'Todas', marcas, $('fabricante').value, v => comEstoque(x => x.brand === v));
    if ($('fabricante').value) l = l.filter(x => x.brand === $('fabricante').value);
    const sinal = { menor: 1, maior: -1 }[$('ordem').value];
    if (sinal) l = [...l].sort((a, b) => b.temPreco - a.temPreco || sinal * (a.price_cents - b.price_cents));
    const med = alvo.join(' ou '), refinou = !!(termos.length || $('fAro').value || $('fabricante').value);
    // Com estoque primeiro. Os sem estoque só aparecem quando a pessoa pesquisa algo.
    const disp = l.filter(x => x.available), fora = refinou || alvo.length ? l.filter(x => !x.available) : [], n = disp.length, total = n + fora.length;
    const itens = [...disp, ...fora].slice(0, limite).map(linha);
    if (fora.length && n < limite) itens.splice(n, 0, divisa(fora[0]));
    $('pneus').replaceChildren(...itens); $('pneus').hidden = !total;
    $('mais').hidden = total <= limite; $('vazio').hidden = !!total || estado === 'carregando';
    $('res').textContent = estado === 'carregando' ? 'Carregando os pneus…'
      : n ? `${n} ${n > 1 ? 'opções' : 'opção'}${med ? ' em ' + med : ' de pneu'}`
      : total ? `Pneu ${med || 'sob consulta'}`
      : refinou ? 'Nenhum pneu com essa pesquisa' : med ? `Pneu ${med}` : 'Consulte seu pneu com a equipe';
    const velho = disp.find(x => !x.fresco);
    $('tabela').hidden = !velho; if (velho) $('tabela').textContent = `Preços da tabela de ${dia(velho)}. A equipe confirma o estoque com você no WhatsApp.`;
    if (!total && estado !== 'carregando') {
      const a = el('a', 'bt vd', med ? 'Consultar esta medida no WhatsApp' : 'Consultar no WhatsApp');
      a.href = wa(`Olá, Alemão! Quero preço e disponibilidade de pneus${med ? ' ' + med : ''}${quem ? ` para ${quem}` : ''}.`); a.target = '_blank'; a.rel = 'noopener';
      const limpar = el('button', 'bt li', 'Limpar pesquisa'); limpar.type = 'button'; limpar.onclick = () => { $('filtros').reset(); desenhar(); $('texto').focus(); };
      if (refinou) $('vazio').replaceChildren(el('p', '', 'Tente só a marca ou só a medida. Se preferir, a equipe confere na loja para você.'), limpar, a);
      else $('vazio').replaceChildren(el('p', '', med ? 'Esta medida não aparece no catálogo online agora. A equipe confere na loja e responde com preço e marcas.'
        : 'A lista online está em atualização. Escolha a medida ou o carro acima, e a equipe responde com preço e marcas.'), a);
    }
  }
  $('filtros').addEventListener('input', () => { limite = PAGINA; desenhar(); });
  $('filtros').addEventListener('submit', e => { e.preventDefault(); $('texto').blur(); });
  $('mais').addEventListener('click', () => { limite += PAGINA; desenhar(); });

  /* ===== Pedido ===== */
  $('comboNome').textContent = COMBO.nome;
  $('comboTxt').textContent = `Inclui ${COMBO.itens}. Montagem grátis nos pneus comprados na loja.`;
  $('combo').append(new Option('Sem combo', ''), ...COMBO.linhas.map((l, i) => new Option(`${l.nome}: ${brl(l.precoCentavos)}`, i)));
  const MAX = 20, DIAS_PEDIDO = 7;
  // Troca só o que mudou: os botões continuam os mesmos no meio de toques rápidos (e o iPhone não dá zoom).
  function desenharItens() {
    $('itens').replaceChildren(...[...pedido.values()].map(i => {
      const li = el('li'), t = el('span'), q = el('span', 'qt'), qtd = el('output', '', i.n), sub = el('small', 'sub');
      const linhaDe = () => i.x.temPreco ? `${brl(i.x.price_cents)} cada · ${brl(i.x.price_cents * i.n)}` : 'Preço na confirmação';
      const menos = el('button', '', '−'), mais = el('button', '', '+'), tirar = el('button', 'tirar', 'Remover');
      const mudar = d => { i.n = Math.max(1, Math.min(MAX, i.n + d)); qtd.textContent = i.n; sub.textContent = linhaDe(); menos.disabled = i.n === 1; mais.disabled = i.n === MAX; };
      menos.type = mais.type = tirar.type = 'button';
      [[menos, 'Diminuir'], [mais, 'Aumentar'], [tirar, 'Remover']].forEach(([b, r]) => b.setAttribute('aria-label', `${r}: ${i.x.title}`));
      menos.onclick = () => { mudar(-1); atualizarPedido(); }; mais.onclick = () => { mudar(1); atualizarPedido(); };
      tirar.onclick = () => { pedido.delete(i.x.id); desenharItens(); atualizarPedido(); desenhar(); ($('itens').querySelector('.tirar') || $('fechar')).focus(); };
      mudar(0);
      t.append(el('b', '', `${i.x.brand || ''} ${i.x.rotulo}`.trim()), el('small', '', modelo(i.x)), sub, tirar);
      q.append(menos, qtd, mais); li.append(t, q); return li;
    }));
  }
  function atualizarPedido() {
    const l = [...pedido.values()], n = l.reduce((s, i) => s + i.n, 0), combo = COMBO.linhas[$('combo').value];
    guarda.por('ap_pedido', n ? { em: Date.now(), itens: l.map(i => [i.x.id, i.n]), combo: $('combo').value, quem } : null);
    $('barra').hidden = !n;
    if (!n) { if ($('pedido').open) $('pedido').close(); return; }
    const certo = l.every(i => i.x.temPreco), tabela = l.find(i => i.x.temPreco && !i.x.fresco), pneus = l.reduce((s, i) => s + i.n * i.x.price_cents, 0);
    const soma = pneus + (combo ? combo.precoCentavos : 0);
    $('barraTxt').textContent = `${n} ${n > 1 ? 'pneus' : 'pneu'}${certo ? ` · ${brl(soma)}` : ' no pedido'}`;
    $('confira').hidden = !quem;
    $('totalRot').textContent = certo && tabela ? `Total pela tabela de ${dia(tabela.x)}` : 'Total'; $('total').textContent = certo ? brl(soma) : 'A confirmar';
    const pix = noPix(pneus) + soma - pneus;   // o desconto é nos pneus, o combo não muda
    $('pagar').innerHTML = certo ? `<span>Até ${VEZES}x sem juros no cartão</span><span>Pix, 5% a menos nos pneus: <b>${brl(pix)}</b></span>` : `Pneus em até ${VEZES}x sem juros no cartão ou com 5% de desconto no Pix.`;
    $('enviar').href = wa(['Olá, Alemão! Quero fazer este pedido pelo site:',
      ...l.map(i => `• ${i.n}x ${i.x.brand || ''} ${i.x.title}${i.x.size_label && !i.x.title.includes(i.x.size_label) ? ` ${i.x.size_label}` : ''}${i.x.temPreco ? ` (${brl(i.x.price_cents)} cada)` : ''}`),
      ...(combo ? [`• ${COMBO.nome}, ${combo.nome.toLowerCase().replace('suv', 'SUV')}: ${COMBO.itens} (${brl(combo.precoCentavos)})`] : []),
      ...(certo ? [`Total${tabela ? ` pela tabela de ${dia(tabela.x)}` : ''}: ${brl(soma)}`, `No Pix, com 5% nos pneus: ${brl(pix)}`] : []),
      ...(quem ? [`Para: ${quem}`] : []), 'Retirada na loja. Podem confirmar o estoque?'].join('\n'));
  }
  function abrir() { desenharItens(); atualizarPedido(); if (!$('pedido').open) $('pedido').showModal(); }
  $('barra').addEventListener('click', abrir);
  $('combo').addEventListener('change', atualizarPedido);
  let enviou = 0;   // dois toques seguidos abrem o WhatsApp uma vez só
  $('enviar').addEventListener('click', e => { if (Date.now() - enviou < 1500) e.preventDefault(); else enviou = Date.now(); });
  function voltarPedido() {   // pedido deixado pela metade, com os preços de agora
    const s = guarda.ler('ap_pedido');
    if (!s || Date.now() - s.em > DIAS_PEDIDO * 864e5) return guarda.por('ap_pedido', null);
    for (const [id, n] of s.itens || []) { const x = produtos.find(p => p.id === id && p.available); if (x) pedido.set(id, { x, n: Math.max(1, Math.min(MAX, n | 0)) }); }
    if (COMBO.linhas[s.combo]) $('combo').value = s.combo;
    if (!quem && s.quem) quem = s.quem;
    atualizarPedido();
  }
  $('fechar').addEventListener('click', () => $('pedido').close());
  $('pedido').addEventListener('click', e => { if (e.target === $('pedido')) $('pedido').close(); });

  /* ===== Início ===== */
  const pedida = daUrl(new URLSearchParams(location.search).get('medida')), inicial = lerMedida(pedida);
  montarMedida(); gravar(); $('aviso').textContent = DICA; desenharGaragem();
  if (pedida) alvo = [pedida];
  desenhar();
  (async () => {
    let lista = [];
    try {
      for (let de = 0; de === lista.length; de += 1000) {   // o banco entrega de 1000 em 1000
        const r = await fetch(`${API}?select=id,title,brand,size_label,image_url,price_cents,available,synced_at&kind=eq.product&published=eq.true&order=available.desc,title,id&limit=1000&offset=${de}`, { headers: { apikey: CHAVE }, signal: AbortSignal.timeout(8000) });
        if (!r.ok) break;
        const parte = await r.json(); lista.push(...parte); if (parte.length < 1000) break;
      }
    } catch { /* painel fora do ar: usa a tabela */ }
    try {
      if (!lista.length) { const t = await (await fetch(TABELA)).json(); lista = t.produtos.map(x => ({ ...x, synced_at: t.gerado_em })); }
    } catch { /* sem lista: a página orienta para o WhatsApp */ }
    produtos = lista.map(x => {
      const idade = Date.now() - Date.parse(x.synced_at);
      const med = lerMedida(x.size_label) || (x.size_label ? null : lerMedida(x.title));
      const busca = limpo(`${x.brand || ''} ${x.title} ${x.size_label || ''}`);
      return { ...x, busca, colado: busca.replace(/ /g, ''), med, rotulo: med ? chave(med) : x.size_label || '', fresco: idade < VALIDADE, temPreco: x.available && x.price_cents > 0 && idade < VALE_TABELA };
    }).sort((a, b) => b.available - a.available || (a.med?.a || 99) - (b.med?.a || 99) || (a.med?.l || 0) - (b.med?.l || 0) || (a.med?.p || 0) - (b.med?.p || 0) || a.price_cents - b.price_cents);
    estado = 'pronto';
    montarMedida(inicial && !SEL.some(s => $(s).value) ? [inicial.l, inicial.p, inicial.a] : undefined);
    if (inicial && alvo[0] === pedida) gravar(inicial);
    voltarPedido(); desenhar();
  })();
})();
