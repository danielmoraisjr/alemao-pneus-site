// Aba "Pneus e produtos". Usa $, api, node, money, refresh e catalog, definidos em gestao/index.html.
//
// Código que começa com LOJA- foi cadastrado aqui: dá para editar tudo e a atualização do Muse não mexe.
// Os outros vêm do Master pelo Muse (api/estoque.js): preço e disponibilidade são de lá; aqui só se escolhe
// se aparecem no site.
(() => {
  const POR_VEZ = 60;
  const daLoja = i => i.master_code.startsWith('LOJA-');
  const semAcento = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let limite = POR_VEZ, editando = null;

  // "1955515", "195 55 15" e "195/55r15" viram "195/55 R15". Medida fora do padrão (31X10.5 R15) fica como foi digitada.
  function medida(v) {
    const t = v.trim().toUpperCase().replace(/\s+/g, ' ');
    const m = t.match(/^(\d{3})[\s/]*(\d{2})[\s/]*Z?R?\s*(\d{2})\s*(C?)$/);
    return m ? `${m[1]}/${m[2]} R${m[3]}${m[4]}` : t;
  }
  // "1.234,50", "1234.5" e "R$ 350" em centavos
  function centavos(v) {
    let t = v.replace(/[R$\s]/gi, '');
    if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
    else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
    return /^\d+(\.\d{1,2})?$/.test(t) ? Math.round(t * 100) : NaN;
  }
  const avisar = (t, erro) => { $('estmsg').className = erro ? 'error' : 'ok'; $('estmsg').textContent = t; };

  // O banco responde lista vazia (ou 42501) quando a conta não tem permissão de gravar.
  async function gravar(caminho, method, corpo) {
    let r;
    try {
      r = await api('/rest/v1/catalog_items' + caminho, { method, headers: { Prefer: 'return=representation' }, ...(corpo ? { body: JSON.stringify(corpo) } : {}) });
    } catch (e) {
      if (/permission|row-level/i.test(e.message)) throw Error('O banco ainda não liberou o cadastro pelo painel. Rode supabase/painel_cadastro.sql no Supabase.');
      if (/foreign key/i.test(e.message)) throw Error('Este item já está em um pedido. Em vez de excluir, tire do site.');
      if (/fetch/i.test(e.message)) throw Error('Sem conexão. Tente de novo.');
      throw e;
    }
    if (!Array.isArray(r) || !r.length) throw Error('Nada foi gravado: o banco ainda não liberou o cadastro pelo painel. Rode supabase/painel_cadastro.sql no Supabase.');
    return r[0];
  }

  function chave(item, campo, nome, travado) {
    const b = node('button', undefined, 'sw');
    b.type = 'button'; b.disabled = travado || !pode('catalogo_editar');
    b.setAttribute('role', 'switch');
    b.setAttribute('aria-checked', item[campo]);
    b.setAttribute('aria-label', `${nome}: ${item.title}`);
    if (travado) b.title = 'Vem do Master';
    b.append(node('i'), node('span', campo === 'published' ? (item.published ? 'No site' : 'Oculto') : (item.available ? 'Disponível' : 'Em falta')));
    b.onclick = async () => {
      b.disabled = true;
      try {
        Object.assign(item, await gravar(`?id=eq.${item.id}`, 'PATCH', { [campo]: !item[campo] }));
        avisar('');
      } catch (e) { avisar(e.message, true); }
      renderCatalog();
      document.querySelector(`#catalog [data-id="${item.id}"] [aria-label^="${nome}"]`)?.focus();
    };
    return b;
  }

  window.renderCatalog = () => {
    $('novo').hidden = !pode('catalogo_editar');
    const termos = semAcento($('search').value).split(/\s+/).filter(Boolean), f = $('filtro').value;
    const passa = { disp: i => i.available, indisp: i => !i.available, oculto: i => !i.published, loja: daLoja, service: i => i.kind === 'service' }[f] || (() => true);
    const lista = catalog.filter(i => {
      const t = semAcento([i.title, i.brand, i.size_label, i.master_code].join(' '));
      return passa(i) && termos.every(p => t.includes(p) || t.replace(/\D/g, ' ').replace(/ +/g, '').includes(p));
    });
    const master = catalog.filter(i => !daLoja(i) && i.synced_at).map(i => Date.parse(i.synced_at));
    $('sync').textContent = master.length ? `Última lista do Master: ${new Date(Math.max(...master)).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}` : 'A lista automática do Master ainda não chegou. Você já pode cadastrar por aqui.';
    $('estcount').textContent = catalog.length ? `${lista.length} ${lista.length === 1 ? 'item' : 'itens'}` : '';
    $('catalog').replaceChildren(...lista.slice(0, limite).map(i => {
      const tr = node('tr'), it = node('td', undefined, 'it'), ed = node('td', undefined, 'ed');
      tr.dataset.id = i.id;
      it.append(node('b', i.size_label || i.title), node('small', `${i.size_label ? i.title + ' · ' : ''}${daLoja(i) ? 'cadastrado aqui' : 'cód. ' + i.master_code}`));
      if (daLoja(i) && pode('catalogo_editar')) {
        const b = node('button', 'Editar', 'secondary');
        b.type = 'button'; b.setAttribute('aria-label', 'Editar ' + i.title); b.onclick = () => abrir(i);
        ed.append(b);
      }
      const disp = node('td'), pub = node('td');
      disp.append(chave(i, 'available', 'Disponível', !daLoja(i)));
      pub.append(chave(i, 'published', 'No site', false));
      const ft = node('td', undefined, 'ft'), src = i.image_url || fotoDoPneu(i.title, i.size_label);
      if (src) { const im = node('img'); im.src = src; im.alt = ''; im.width = im.height = 60; im.loading = 'lazy'; ft.append(im); }
      tr.append(ft, it, node('td', i.price_cents > 0 ? money(i.price_cents) : '—', 'pr'), disp, pub, ed);
      return tr;
    }));
    if (!lista.length) {
      const tr = node('tr'), td = node('td', catalog.length ? 'Nada encontrado com essa busca.' : 'Nenhum item ainda. Toque em "Adicionar item" para começar.', 'vazio muted');
      td.colSpan = 6; tr.append(td); $('catalog').append(tr);
    }
    $('estmais').hidden = lista.length <= limite;
  };

  const tipo = () => $('itemform').elements.tipo.value;
  function ajustar() {
    const t = tipo();
    document.querySelector('.so-pneu').hidden = t !== 'pneu';
    document.querySelector('.nao-servico').hidden = t === 'servico';
    $('lnome').textContent = { pneu: 'Modelo', produto: 'Nome do produto', servico: 'Nome do serviço' }[t];
  }
  function abrir(i) {
    editando = i || null;
    $('itemform').reset(); $('itemmsg').textContent = '';
    $('itemh').textContent = i ? 'Editar item' : 'Adicionar item';
    $('itemdel').hidden = !i; $('itemoutro').hidden = !!i;
    $('marcas').replaceChildren(...[...new Set(catalog.map(x => x.brand).filter(Boolean))].sort().map(m => { const o = node('option'); o.value = m; return o; }));
    if (i) {
      const t = i.kind === 'service' ? 'servico' : i.size_label ? 'pneu' : 'produto';
      $('itemform').elements.tipo.value = t;
      $('fmed').value = i.size_label || ''; $('fmarca').value = i.brand || '';
      const comeco = ['PNEU', i.size_label, i.brand].filter(Boolean).join(' ') + ' ';
      $('fnome').value = t === 'pneu' && i.title.startsWith(comeco) ? i.title.slice(comeco.length) : i.title;
      $('fpreco').value = (i.price_cents / 100).toFixed(2).replace('.', ',');
      $('fdisp').checked = i.available; $('fpub').checked = i.published;
    }
    ajustar();
    $('item').showModal();
    (i ? $('fpreco') : $('fmed')).focus();
  }

  function ler() {
    const t = tipo(), med = t === 'pneu' ? medida($('fmed').value) : '', marca = t === 'servico' ? '' : $('fmarca').value.trim().toUpperCase();
    const nome = $('fnome').value.trim().replace(/\s+/g, ' '), preco = centavos($('fpreco').value);
    const falta = (campo, msg) => { $(campo).focus(); throw Error(msg); };
    if (t === 'pneu' && !/\d.*R\s?\d{1,2}/.test(med)) falta('fmed', 'Confira a medida. Exemplo: 195/55 R15.');
    if (t === 'pneu' && !marca) falta('fmarca', 'Informe a marca do pneu.');
    if (nome.length < 2) falta('fnome', t === 'pneu' ? 'Informe o modelo do pneu.' : 'Informe o nome.');
    if (!(preco > 0 && preco < 1e7)) falta('fpreco', 'Confira o preço. Exemplo: 389,90.');
    return {
      kind: t === 'servico' ? 'service' : 'product', brand: marca || null, size_label: med || null,
      title: t === 'pneu' ? ['PNEU', med, marca, nome.toUpperCase()].join(' ') : nome,
      price_cents: preco, available: $('fdisp').checked, published: $('fpub').checked, synced_at: new Date().toISOString(),
    };
  }

  $('itemform').onsubmit = async e => {
    e.preventDefault();
    const outro = e.submitter?.value === 'outro', botoes = [...$('itemform').querySelectorAll('.acoes button')];
    if (botoes[0].disabled) return;
    $('itemmsg').textContent = '';
    try {
      const dados = ler();
      const igual = catalog.find(x => x !== editando && semAcento(x.title) === semAcento(dados.title));
      if (igual) throw Error(`Esse item já está na lista (${daLoja(igual) ? 'cadastrado aqui' : 'cód. ' + igual.master_code}).`);
      botoes.forEach(b => b.disabled = true);
      if (editando) Object.assign(editando, await gravar(`?id=eq.${editando.id}`, 'PATCH', dados));
      else catalog.push(await gravar('', 'POST', { ...dados, master_code: `LOJA-${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}` }));
      catalog.sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));
      $('countitems').textContent = catalog.length;
      avisar(`Salvo: ${dados.title}`);
      renderCatalog();
      if (outro) {   // mantém tipo, medida e marca: normalmente o próximo é parecido
        $('fnome').value = ''; $('fpreco').value = ''; $('fnome').focus();
        $('itemmsg').className = 'ok'; $('itemmsg').textContent = `Salvo: ${dados.title}`;
      } else $('item').close();
    } catch (err) { $('itemmsg').className = 'error'; $('itemmsg').textContent = err.message; }
    finally { botoes.forEach(b => b.disabled = false); }
  };

  $('itemdel').onclick = async () => {
    if (!editando || !confirm(`Excluir "${editando.title}"? Não dá para desfazer.`)) return;
    try {
      await gravar(`?id=eq.${editando.id}`, 'DELETE');
      catalog.splice(catalog.indexOf(editando), 1);
      $('countitems').textContent = catalog.length;
      avisar(`Excluído: ${editando.title}`); $('item').close(); renderCatalog();
    } catch (err) { $('itemmsg').className = 'error'; $('itemmsg').textContent = err.message; }
  };

  $('tipos').onchange = ajustar;
  $('itemform').oninput = () => { $('itemmsg').textContent = ''; };
  $('fmed').onblur = () => { $('fmed').value = medida($('fmed').value); };
  $('novo').onclick = () => abrir();
  $('itemx').onclick = () => $('item').close();
  $('search').oninput = $('filtro').onchange = () => { limite = POR_VEZ; renderCatalog(); };
  $('estmais').onclick = () => { limite += POR_VEZ; renderCatalog(); };
})();
