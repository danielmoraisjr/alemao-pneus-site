// O que a loja costuma mudar na página inicial: WhatsApp, horário, serviços e campanhas do ano.
// Carrega antes do resto para a faixa de campanha já nascer no lugar, sem empurrar a página.
const WHATSAPP = '5514997987912';
const COMUNIDADE = '';             // link do convite da comunidade no WhatsApp; vazio = botão não aparece
// Horário: [abre, fecha] por dia (0 = domingo … 6 = sábado); null = fechado
const HORARIO = {
  0: null,
  1: ['07:00', '19:00'],
  2: ['07:00', '19:00'],
  3: ['07:00', '19:00'],
  4: ['07:00', '19:00'],
  5: ['07:00', '19:00'],
  6: ['07:00', '14:00'],
};
const FOTOS = ['/assets/optimized/v1-23.webp', '/assets/optimized/v1-24.webp', '/assets/optimized/v1-25.webp', '/assets/optimized/v1-26.webp', '/assets/optimized/v1-27.webp', '/assets/optimized/v1-28.webp', '/assets/optimized/v1-29.webp', '/assets/optimized/v1-30.webp', '/assets/optimized/v1-31.webp', '/assets/optimized/v1-32.webp', '/assets/optimized/v1-33.webp', '/assets/optimized/v1-34.webp', '/assets/optimized/v1-35.webp', '/assets/optimized/v1-36.webp', '/assets/optimized/v1-37.webp', '/assets/optimized/v1-38.webp', '/assets/optimized/v1-39.webp', '/assets/optimized/v1-40.webp', '/assets/optimized/v1-41.webp', '/assets/optimized/v1-42.webp', '/assets/optimized/v1-43.webp', '/assets/optimized/v1-44.webp'];
const SERVICOS = [
  { nome: 'Troca de pneus', ic: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 3v5M12 16v5M3 12h5M16 12h5' },
  { nome: 'Alinhamento', tag: '3D', ic: 'M4 6h5v12H4zM15 6h5v12h-5zM9 12h6M12 3v3M12 18v3' },
  { nome: 'Balanceamento computadorizado', ic: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM4 20l3-3M20 4l-3 3' },
  { nome: 'Mecânica e câmbio', ic: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-.4-.4-2.6z' },
  { nome: 'Freios', ic: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM5 7a9 9 0 0 1 4-3.5M19 7a9 9 0 0 0-4-3.5' },
  { nome: 'Troca de óleo e filtros', ic: 'M4 10h9l4-3 3 2-3 3v6H4zM7 10V7h4M20 14c0 1.5-1 2.5-1 3.5a1 1 0 0 0 2 0c0-1-1-2-1-3.5z' },
  { nome: 'Bateria', ic: 'M3 8h18v12H3zM7 5h3v3H7zM14 5h3v3h-3zM7 14h4M15 12v4M13 14h4' },
  { nome: 'Suspensão e direção', ic: 'M9 3h6v4H9zM10 7v2l4 2-4 2 4 2-4 2 4 2v1M9 21h6' },
  { nome: 'Ar-condicionado', ic: 'M12 2v20M4 7l16 10M20 7L4 17M9 3l3 3 3-3M9 21l3-3 3 3' },
  { nome: 'Escapamentos', ic: 'M2 12h10l3-3h4a3 3 0 0 1 0 6h-4l-3-3M19 12h.01M6 12v3' },
  { nome: 'Revisão completa', ic: 'M9 4h6v3H9zM6 6h3M15 6h3v15H6V6M9 12l2 2 4-4M9 17h6' },
  { nome: 'Injeção eletrônica', ic: 'M4 9h10v8H4zM14 11h3l3-3v10l-3-3h-3M7 9V6h4v3' },
  { nome: 'Reparo em módulos', ic: 'M5 5h14v14H5zM9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3' },
  { nome: 'Conserto de pneus', ic: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM16 4l4 4' },
  { nome: 'Conserto de rodas', ic: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 3v7M12 14v7M3 12h7M14 12h7' },
  { nome: 'Rodízio de pneus', ic: 'M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4' },
  { nome: 'Amortecedores', ic: 'M9 3h6v4H9zM12 7v3M8 10h8v6H8zM12 16v5M9 21h6' },
  { nome: 'Vulcanização', ic: 'M12 3c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z' },
  { nome: 'Borracharia completa', ic: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-.4-.4-2.6z' },
  { nome: 'Pneus multimarcas', ic: 'M7 4h10v4H7zM5 10h14v4H5zM7 16h10v4H7z' },
  { nome: 'Calibragem', ic: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 12l4-3M12 12v.01' },
  { nome: 'Leva e traz gratuito', ic: 'M4 16l1.6-4.5h8.8L16 16v3H4zM6.5 19v1.5M13.5 19v1.5M3 16h14M17 6h4M19 4l2 2-2 2' },
];
// Campanhas do ano: a faixa aparece sozinha entre as datas (mês/dia). Para mudar o texto, é só editar aqui.
const CAMPANHAS = [
  { id: 'maio-amarelo', de: '05-01', ate: '05-31', estilo: 'stripes', icone: 'carro',
    titulo: 'Maio Amarelo', texto: 'No trânsito, escolha a vida. Pneu calibrado e freio em dia também salvam vidas.',
    botao: 'Fazer uma revisão', msg: 'Olá, Alemão! Vi a campanha do Maio Amarelo e quero revisar pneus e freios.' },
  { id: 'ferias-julho', de: '07-01', ate: '07-31', c1: '#0b3263', c2: '#0b3263', icone: 'estrada',
    titulo: 'Férias de julho', texto: 'Vai pegar a estrada? Confira pneus, alinhamento e freios antes de viajar.',
    botao: 'Revisar antes de viajar', msg: 'Olá, Alemão! Vou viajar nas férias e quero revisar o carro antes.' },
  { id: 'dia-do-cliente', de: '09-10', ate: '09-15', c1: '#ffb800', c2: '#041a33', tinta: '#041a33', icone: 'mao',
    titulo: '15 de setembro, Dia do Cliente', texto: 'Mais do que clientes, parceiros que fazem nossa história acontecer. Obrigado pela confiança!' },
  { id: 'outubro-rosa', de: '10-01', ate: '10-31', c1: '#d63384', c2: '#b0256b', icone: 'laco',
    titulo: 'Outubro Rosa', texto: 'Cuide de você como cuida do seu carro: faça seus exames em dia.' },
  { id: 'novembro-azul', de: '11-01', ate: '11-30', c1: '#1565c0', c2: '#0d47a1', icone: 'bigode',
    titulo: 'Novembro Azul', texto: 'Revisão preventiva não é só para o carro. Homem, cuide da sua saúde e faça seus exames.' },
  { id: 'fim-de-ano', de: '12-01', ate: '01-15', c1: '#0b3263', c2: '#0b3263', icone: 'estrada',
    titulo: 'Vai viajar nas festas?', texto: 'Antes de pegar a estrada, faça a revisão de pneus, alinhamento e freios. Boas festas!',
    botao: 'Revisar antes de viajar', msg: 'Olá, Alemão! Vou viajar no fim de ano e quero revisar o carro antes.' },
];

const $ = id => document.getElementById(id);
const wa = (msg, num = WHATSAPP) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;

// Faixa de campanha
(() => {
  const ICONES = {
    laco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 13c-2.5-3-4-5.5-4-7.5a4 4 0 0 1 8 0c0 2-1.5 4.5-4 7.5z"/><path d="M12 13l-5 8M12 13l5 8"/></svg>',
    bigode: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 11c-1.6-2.4-5-2.6-6.6-.6-1 1.2-1.8 2-3.4 1.6.6 2.6 3.4 3.8 6 3 2-.6 3.2-1.8 4-2.8.8 1 2 2.2 4 2.8 2.6.8 5.4-.4 6-3-1.6.4-2.4-.4-3.4-1.6-1.6-2-5-1.8-6.6.6z"/></svg>',
    carro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14v-4l-2-5H7l-2 5z"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/></svg>',
    estrada: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 3L4 21M16 3l4 18M12 4v3M12 11v3M12 18v2"/></svg>',
    mao: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12l4-4 4 2 3-3 4 1 3 4-6 6-3-1-3 2-6-5z"/></svg>',
  };
  const hoje = new Date(), md = String(hoje.getMonth() + 1).padStart(2, '0') + '-' + String(hoje.getDate()).padStart(2, '0');
  const ativa = CAMPANHAS.find(c => c.de <= c.ate ? md >= c.de && md <= c.ate : md >= c.de || md <= c.ate);
  if (!ativa) return;
  const chave = 'faixa-' + ativa.id + '-' + hoje.getFullYear();
  try { if (sessionStorage.getItem(chave)) return; } catch (e) {}
  const el = $('campaign');
  if (ativa.estilo) el.classList.add(ativa.estilo);
  if (ativa.c1) el.style.setProperty('--c1', ativa.c1);
  el.style.setProperty('--c2', ativa.c2 || '#041a33');
  if (ativa.tinta) el.style.setProperty('--ink2', ativa.tinta);
  el.innerHTML = `<div class="wrap"><span class="ic" aria-hidden="true">${ICONES[ativa.icone] || ''}</span>
    <p><b>${ativa.titulo}</b>${ativa.texto}</p>
    ${ativa.botao ? `<a class="cta" href="${wa(ativa.msg)}" target="_blank" rel="noopener">${ativa.botao} →</a>` : ''}
    <button class="x" type="button" aria-label="Fechar aviso">×</button></div>`;
  el.hidden = false;
  el.querySelector('.x').addEventListener('click', () => { el.hidden = true; try { sessionStorage.setItem(chave, '1'); } catch (e) {} });
})();
