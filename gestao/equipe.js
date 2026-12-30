// Entrada em duas etapas, papéis da equipe e histórico. Usa $, api, node, money, refresh, updateMetrics e logout de painel.js.
// O que cada papel pode é decidido no banco (supabase/painel_equipe.sql). Aqui só se esconde o que a pessoa não usaria.
const PAPEIS = {
  proprietario: { nome: 'Proprietário', faz: 'Tudo, inclusive mudar outros proprietários.' },
  administrador: { nome: 'Administrador', faz: 'Tudo, menos mexer em proprietário.' },
  financeiro: { nome: 'Financeiro', faz: 'Vê pedidos, valores e números do site.', pode: ['catalogo', 'pedidos', 'metricas'] },
  vendedor: { nome: 'Vendedor', faz: 'Vê catálogo, pedidos e clientes.', pode: ['catalogo', 'pedidos', 'clientes'] },
  estoquista: { nome: 'Estoquista', faz: 'Cadastra e edita os itens da loja.', pode: ['catalogo', 'catalogo_editar'] },
  marketing: { nome: 'Marketing', faz: 'Vê visitas e medidas procuradas, sem faturamento.', pode: ['catalogo', 'metricas'] },
  desenvolvedor: { nome: 'Desenvolvedor', faz: 'Vê integração e histórico, sem dados de clientes.', pode: ['catalogo', 'metricas', 'integracao', 'historico'] },
};
const ABAS = { overview: 'metricas', orders: 'pedidos', clients: 'clientes', marketing: 'metricas', test: 'equipe', team: 'equipe', history: 'historico' };
let papel = '', semEquipe = false;
const pode = acao => !!PAPEIS[papel] && (!PAPEIS[papel].pode || PAPEIS[papel].pode.includes(acao));

function definirPapel(p) {
  papel = p;
  const abas = [...document.querySelectorAll('[data-tab]')];
  abas.forEach(b => { b.hidden = !!ABAS[b.dataset.tab] && !pode(ABAS[b.dataset.tab]); });
  if (token === 'demo') document.querySelector('[data-tab=test]').hidden = true;   // depende do estoque em tempo real
  (abas.find(b => b.classList.contains('active') && !b.hidden) || abas.find(b => !b.hidden)).click();
}

/* ===== Código do aplicativo autenticador ===== */
let fatorNovo = null;   // aparelho em cadastro na primeira entrada
const imagemQr = q => q.startsWith('data:') ? q : 'data:image/svg+xml;utf-8,' + encodeURIComponent(q);
const criarFator = nome => api('/auth/v1/factors', { method: 'POST', body: JSON.stringify({ factor_type: 'totp', friendly_name: nome, issuer: 'Alemão Pneus' }) });
async function conferirCodigo(fator, code) {
  const c = await api(`/auth/v1/factors/${fator}/challenge`, { method: 'POST', body: '{}' });
  try { return await api(`/auth/v1/factors/${fator}/verify`, { method: 'POST', body: JSON.stringify({ challenge_id: c.id, code }) }); }
  catch (e) { throw Error(/invalid|expired/i.test(e.message) ? 'Código incorreto ou vencido. Use o que está aparecendo agora no aplicativo.' : e.message); }
}
function encerrarEtapas() {   // chamado ao sair
  papel = ''; fatorNovo = null; $('mfaform').hidden = true; $('mfaform').reset(); $('mfaimg').removeAttribute('src'); $('mfachave').textContent = '';
  $('fatorform').hidden = true; $('fatorimg').removeAttribute('src'); $('fatorchave').textContent = '';
  $('loginform').hidden = false; $('eqrows').replaceChildren(); $('histrows').replaceChildren(); $('clientrows').replaceChildren();
}
async function pedirCodigo(user) {
  const totp = (user.factors || []).filter(f => f.factor_type === 'totp'), prontos = totp.filter(f => f.status === 'verified');
  if (!prontos.length) {
    for (const f of totp) await api('/auth/v1/factors/' + f.id, { method: 'DELETE' });   // cadastro que ficou pela metade
    fatorNovo = await criarFator('Celular principal');
    $('mfaimg').src = imagemQr(fatorNovo.totp.qr_code); $('mfachave').textContent = fatorNovo.totp.secret;
  }
  $('mfah').textContent = fatorNovo ? 'Proteja a sua conta' : 'Verificação em duas etapas';
  $('mfatxt').textContent = fatorNovo ? 'Abra um aplicativo autenticador no celular (Google Authenticator, Microsoft Authenticator ou o app Senhas do iPhone), leia o código abaixo e digite os 6 números que aparecerem.' : 'Digite os 6 números que aparecem no seu aplicativo autenticador.';
  $('mfaqr').hidden = !fatorNovo; $('mfaqual').hidden = prontos.length < 2;
  $('mfafator').replaceChildren(...prontos.map(f => new Option(f.friendly_name || 'Aparelho', f.id)));
  $('loginform').hidden = true; $('mfaform').hidden = false; $('mfacode').focus();
}
$('mfavoltar').onclick = () => { logout(); $('loginerror').textContent = ''; };
$('mfaform').onsubmit = async e => {
  e.preventDefault(); const b = e.submitter || e.target.querySelector('.yellow'); b.disabled = true; $('loginerror').textContent = '';
  try {
    const s = await conferirCodigo(fatorNovo ? fatorNovo.id : $('mfafator').value, $('mfacode').value);
    token = s.access_token; renovar = s.refresh_token;
    await entrar(s.user);
  } catch (err) { $('mfacode').value = ''; $('loginerror').textContent = err.message; $('mfacode').focus(); }
  finally { b.disabled = false; }
};
async function entrar(user) {
  let eu; semEquipe = false;
  try { [eu] = await api(`/rest/v1/equipe?select=nome,papel,ativo&user_id=eq.${user.id}`); }
  catch (e) {   // banco ainda sem painel_equipe.sql: vale o papel antigo
    if (!/schema cache|does not exist/i.test(e.message)) throw e;
    semEquipe = true; if (user.app_metadata?.alemao_role === 'admin') eu = { papel: 'administrador', ativo: true };
  }
  if (!eu?.ativo) { logout(); throw Error('Esta conta não tem acesso ao painel.'); }
  $('mfaform').hidden = true; $('login').hidden = true; $('app').hidden = false;
  definirPapel(eu.papel); await refresh(); await updateMetrics();
}
// 30 minutos sem mexer: sai sozinho
let mexeu = Date.now();
['pointerdown', 'keydown'].forEach(t => addEventListener(t, () => { mexeu = Date.now(); }, { passive: true }));
setInterval(() => { if (token && token !== 'demo' && Date.now() - mexeu > 30 * 60000) { logout(); $('loginerror').textContent = 'Você saiu por ficar 30 minutos sem usar.'; } }, 30000);

/* ===== Segundo aparelho ===== */
let fatorExtra = null;
const recado = (id, t, ok) => { $(id).className = ok ? 'ok' : 'error'; $(id).textContent = t; };
async function mostrarFatores() {
  $('fatores').replaceChildren(); $('fatornovo').hidden = $('sairtudo').hidden = token === 'demo';
  if (token === 'demo') return $('fatores').append(node('p', 'Na demonstração não há conta para proteger.', 'muted'));
  try {
    const fs = ((await api('/auth/v1/user')).factors || []).filter(f => f.status === 'verified');
    $('fatores').replaceChildren(...fs.map(f => {
      const l = node('div', undefined, 'report-row'), b = node('button', 'Remover', 'secondary');
      b.type = 'button'; b.disabled = fs.length < 2; if (b.disabled) b.title = 'Cadastre outro aparelho antes de remover este';
      b.onclick = async () => { if (!confirm(`Remover "${f.friendly_name}"?`)) return; try { await api('/auth/v1/factors/' + f.id, { method: 'DELETE' }); mostrarFatores(); } catch (e) { recado('fatormsg', e.message); } };
      l.append(node('span', `${f.friendly_name || 'Aparelho'}, desde ${new Date(f.created_at).toLocaleDateString('pt-BR')}`), b); return l;
    }));
    if (fs.length === 1) $('fatores').append(node('p', 'Só um aparelho cadastrado. Se ele for perdido, será preciso recuperar o acesso pelo Supabase.', 'notice'));
  } catch (e) { recado('fatormsg', e.message); }
}
$('fatornovo').onclick = async () => {
  try {
    fatorExtra = await criarFator('Aparelho reserva ' + new Date().toLocaleDateString('pt-BR') + ' ' + Math.random().toString(36).slice(2, 5));
    $('fatorimg').src = imagemQr(fatorExtra.totp.qr_code); $('fatorchave').textContent = fatorExtra.totp.secret; $('fatorform').hidden = false; $('fatorcode').focus();
  } catch (e) { recado('fatormsg', e.message); }
};
$('fatorform').onsubmit = async e => {
  e.preventDefault();
  try {
    const s = await conferirCodigo(fatorExtra.id, $('fatorcode').value); token = s.access_token; renovar = s.refresh_token;
    $('fatorform').hidden = true; $('fatorform').reset(); $('fatorimg').removeAttribute('src'); $('fatorchave').textContent = ''; recado('fatormsg', 'Aparelho cadastrado.', true); mostrarFatores();
  } catch (err) { recado('fatormsg', err.message); }
};
$('sairtudo').onclick = async () => { try { await api('/auth/v1/logout?scope=global', { method: 'POST' }); } catch {} logout(); $('loginerror').textContent = 'Você saiu de todos os aparelhos.'; };

/* ===== Equipe ===== */
const FALTA = 'O banco ainda não tem a equipe. Rode supabase/painel_equipe.sql no Supabase.';
const opcoesPapel = () => Object.entries(PAPEIS).filter(([v]) => papel === 'proprietario' || v !== 'proprietario').map(([v, p]) => new Option(p.nome, v));
async function mostrarEquipe() {
  $('eqpapel').replaceChildren(...opcoesPapel()); $('eqpapel').value = 'vendedor';
  $('papeis').replaceChildren(...Object.values(PAPEIS).map(p => { const l = node('p'); l.append(node('b', p.nome), document.createElement('br'), node('span', p.faz, 'muted')); return l; }));
  if (semEquipe) return recado('eqmsg', FALTA);
  try {
    const gente = await api('/rest/v1/equipe?select=user_id,nome,papel,ativo&order=nome');
    $('eqrows').replaceChildren(...gente.map(g => {
      const tr = node('tr'), sel = node('select'), b = node('button', undefined, 'sw'), travado = g.papel === 'proprietario' && papel !== 'proprietario';
      sel.append(...(travado ? [new Option('Proprietário', 'proprietario')] : opcoesPapel())); sel.value = g.papel; sel.disabled = b.disabled = travado; sel.setAttribute('aria-label', 'Função de ' + g.nome);
      b.type = 'button'; b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', g.ativo); b.setAttribute('aria-label', 'Acesso de ' + g.nome); b.append(node('i'), node('span', g.ativo ? 'Liberado' : 'Desligado'));
      const mudar = async (dados, feito) => {
        try { const r = await api('/rest/v1/equipe?user_id=eq.' + g.user_id, { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: JSON.stringify(dados) }); if (!r.length) throw Error('Sem permissão.'); recado('eqmsg', feito, true); }
        catch (e) { recado('eqmsg', e.message); }
        await mostrarEquipe();
      };
      sel.onchange = () => confirm(`Mudar a função de ${g.nome} para ${PAPEIS[sel.value].nome}?`) ? mudar({ papel: sel.value }, 'Função alterada.') : (sel.value = g.papel);
      b.onclick = () => (!g.ativo || confirm(`Desligar o acesso de ${g.nome}? Vale na hora.`)) && mudar({ ativo: !g.ativo }, g.ativo ? 'Acesso desligado.' : 'Acesso liberado.');
      [node('b', g.nome), sel, b].forEach(x => { const td = node('td'); td.append(x); tr.append(td); }); return tr;
    }));
  } catch (e) { recado('eqmsg', e.message); }
}

$('eqform').onsubmit = async e => {
  e.preventDefault(); const b = e.submitter || e.target.querySelector('button'); b.disabled = true;
  try {
    await api('/rest/v1/rpc/equipe_adicionar', { method: 'POST', body: JSON.stringify({ p_email: $('eqemail').value, p_nome: $('eqnome').value, p_papel: $('eqpapel').value }) });
    const nome = $('eqnome').value; $('eqform').reset(); await mostrarEquipe(); recado('eqmsg', `${nome} entrou na equipe.`, true);
  } catch (err) { recado('eqmsg', semEquipe ? FALTA : err.message); }
  finally { b.disabled = false; }
};

/* ===== Histórico ===== */
const CAMPOS = { price_cents: 'Preço', available: 'Disponível', published: 'No site', title: 'Nome', brand: 'Marca', size_label: 'Medida', status: 'Situação', papel: 'Função', ativo: 'Acesso', nome: 'Nome', total_cents: 'Total', master_reference: 'Referência Master' };
const SITUACAO = { pending_master: 'Aguardando Master', confirmed: 'Confirmado', cancelled: 'Cancelado', completed: 'Concluído' };
const valor = (c, v) => v == null ? 'vazio' : /_cents$/.test(c) ? money(v) : typeof v === 'boolean' ? (v ? 'sim' : 'não') : c === 'papel' ? PAPEIS[v]?.nome || v : c === 'status' ? SITUACAO[v] || v : String(v);
let histDe = 0;
async function mostrarHistorico(mais) {
  histDe = mais ? histDe + 50 : 0; recado('histmsg', '');
  if (semEquipe) return recado('histmsg', FALTA);
  try {
    const t = $('histtipo').value, l = await api(`/rest/v1/historico?select=*&order=id.desc&limit=50&offset=${histDe}${t ? '&tabela=eq.' + t : ''}`);
    const linhas = l.map(h => {
      const tr = node('tr'), oque = node('td');
      if (h.acao !== 'UPDATE') oque.append(node('b', h.acao === 'INSERT' ? (h.tabela === 'equipe' ? 'Entrou na equipe' : h.tabela === 'orders' ? 'Pedido criado' : 'Cadastrado') : 'Excluído'));
      else Object.keys(CAMPOS).filter(c => c in (h.depois || {})).forEach(c => { const p = node('div', CAMPOS[c] + ': '); p.append(node('del', valor(c, h.antes?.[c])), ' → ', node('ins', valor(c, h.depois[c]))); oque.append(p); });
      if (!oque.childNodes.length) oque.append(node('span', 'Outros dados do cadastro', 'muted'));
      tr.append(node('td', new Date(h.em).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })), node('td', h.quem_nome), node('td', h.registro), oque); return tr;
    });
    mais ? $('histrows').append(...linhas) : $('histrows').replaceChildren(...linhas);
    $('histmais').hidden = l.length < 50;
    if (!mais && !l.length) recado('histmsg', 'Nada registrado ainda.', true);
  } catch (e) { recado('histmsg', e.message); }
}
$('histtipo').onchange = () => mostrarHistorico(); $('histmais').onclick = () => mostrarHistorico(true);
window.abrirAba = aba => ({ team: mostrarEquipe, history: () => mostrarHistorico(), settings: mostrarFatores })[aba]?.();
