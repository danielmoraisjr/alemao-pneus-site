// Medição de visitas automática e anônima: não usa cookie, nome, placa, e-mail nem localização.
// O identificador é sorteado e some quando a aba é fechada. Quem não quiser ser contado desliga em /privacidade/.
(() => {
  const URL_EVENTOS = 'https://uhcetfgjexrbobpacloj.supabase.co/rest/v1/site_events';
  const CHAVE = 'sb_publishable_3Ezxb6N8FpIRHeP9GXOLfw_Rfgfiq3L';
  const guardar = (k, v) => { try { if (v !== undefined) localStorage.setItem(k, v); return localStorage.getItem(k); } catch { return null; } };
  const ligada = () => guardar('ap_analytics') !== 'no' && !navigator.globalPrivacyControl;
  const oficial = /(^|\.)alemaopneusbotucatu\.com\.br$/.test(location.hostname);   // prévia e teste não entram na conta

  let host = '';
  try { host = new URL(document.referrer).hostname; } catch { /* acesso direto */ }
  const origem = !host || host.endsWith('alemaopneusbotucatu.com.br') ? 'direto'
    : /google\./.test(host) ? 'google' : /instagram\./.test(host) ? 'instagram' : /facebook\.|fb\./.test(host) ? 'facebook' : /bing\./.test(host) ? 'bing' : 'outro';

  let sessao;
  try { sessao = sessionStorage.getItem('ap_sid') || crypto.randomUUID(); sessionStorage.setItem('ap_sid', sessao); } catch { sessao = crypto.randomUUID?.(); }

  function enviar(tipo, medida) {
    if (!oficial || !sessao || !ligada()) return;
    fetch(URL_EVENTOS, {
      method: 'POST', keepalive: true,
      headers: { apikey: CHAVE, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ session_id: sessao, event_type: tipo, source: origem, measure: medida || null }),
    }).catch(() => {});
  }
  window.apTrack = enviar;
  enviar('visit');
  setInterval(() => { if (document.visibilityState === 'visible') enviar('heartbeat'); }, 120000);
  document.addEventListener('change', e => {
    if (!e.target.matches('input[name="medida"]')) return;
    const v = e.target.value.toUpperCase();
    if (/^\d{3}\/\d{2,3} ?R\d{2}$/.test(v)) enviar('measure', v);
  });

  const botao = document.getElementById('medicao');   // só existe em /privacidade/
  if (botao) {
    const mostrar = () => { botao.textContent = ligada() ? 'Não quero ser contado nas visitas' : 'Voltar a ser contado nas visitas'; };
    botao.onclick = () => { guardar('ap_analytics', ligada() ? 'no' : 'yes'); mostrar(); };
    mostrar();
  }
})();
