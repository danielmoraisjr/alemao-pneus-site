// Página inicial. O que a loja costuma mudar (WhatsApp, horário, campanhas) fica no começo.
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

/* ===== Funcionamento da página ===== */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);
const wa = (msg, num = WHATSAPP) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
document.querySelectorAll('.wa-link[data-msg]').forEach(a => a.href = wa(a.dataset.msg));
$('year').textContent = new Date().getFullYear();

// Menu do celular
const bar = document.querySelector('.bar'), menuBtn = $('menuBtn');
function setMenu(open) {
  bar.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}
menuBtn.addEventListener('click', () => setMenu(!bar.classList.contains('open')));
document.addEventListener('click', e => { if (!bar.contains(e.target)) setMenu(false); });

// Navegação interna (botões, nunca sai da página)
document.addEventListener('click', e => {
  const b = e.target.closest('[data-go]');
  if (!b) return;
  setMenu(false);
  const t = $(b.dataset.go);
  if (!t) return;
  const y = t.getBoundingClientRect().top + scrollY - (b.dataset.go === 'inicio' ? 0 : 76);
  scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' });
});
// Item ativo no menu
const navBtns = [...document.querySelectorAll('#nav [data-go]')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navBtns.forEach(b => b.classList.toggle('on', b.dataset.go === e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
['inicio', 'pneus', 'servicos', 'agendamento', 'sobre', 'avaliacoes', 'contato'].forEach(id => spy.observe($(id)));

// Datas comemorativas: selinho pequeno no topo, só nos dias da data
(() => {
  const hoje = new Date(), Y = hoje.getFullYear();
  const d = (m, dia) => new Date(Y, m - 1, dia);
  const soma = (dt, n) => new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + n);
  const domingo = (m, n) => { const x = d(m, 1); return soma(x, (7 - x.getDay()) % 7 + 7 * (n - 1)); };
  const pascoa = (() => { const a = Y % 19, b = Math.floor(Y / 100), c = Y % 100, e = Math.floor(b / 4), f = b % 4, g = Math.floor((b + 8) / 25), h = Math.floor((b - g + 1) / 3),
    i = (19 * a + b - e - h + 15) % 30, k = Math.floor(c / 4), l = c % 4, L = (32 + 2 * f + 2 * k - i - l) % 7, m = Math.floor((a + 11 * i + 22 * L) / 451);
    const mes = Math.floor((i + L - 7 * m + 114) / 31), dia = ((i + L - 7 * m + 114) % 31) + 1; return new Date(Y, mes - 1, dia); })();
  const DATAS = [
    [d(1, 1), d(1, 2), '🎆', 'Feliz Ano Novo!'],
    [soma(pascoa, -50), soma(pascoa, -47), '🎭', 'Bom Carnaval! Dirija com segurança'],
    [d(3, 8), d(3, 8), '🌷', 'Feliz Dia da Mulher!'],
    [d(4, 14), d(4, 14), '🎉', `Parabéns, Botucatu! ${Y - 1855} anos`],
    [soma(pascoa, -2), pascoa, '🐣', 'Feliz Páscoa!'],
    [d(5, 1), d(5, 1), '👷', 'Feliz Dia do Trabalhador!'],
    [soma(domingo(5, 2), -2), domingo(5, 2), '💐', 'Feliz Dia das Mães!'],
    [d(6, 12), d(6, 12), '❤️', 'Feliz Dia dos Namorados!'],
    [d(7, 25), d(7, 25), '🚗', 'Feliz Dia do Motorista!'],
    [soma(domingo(8, 2), -2), domingo(8, 2), '👔', 'Feliz Dia dos Pais!'],
    [d(9, 7), d(9, 7), '🇧🇷', 'Viva o 7 de Setembro!'],
    [d(10, 12), d(10, 12), '🎈', 'Feliz Dia das Crianças!'],
    [d(12, 20), d(12, 20), '🔧', 'Hoje é Dia do Mecânico!'],
    [d(12, 24), d(12, 25), '🎄', 'Feliz Natal!'],
    [d(12, 31), d(12, 31), '🥂', 'Feliz Ano Novo!'],
  ];
  const t = new Date(Y, hoje.getMonth(), hoje.getDate());
  const festa = DATAS.find(([ini, fim]) => t >= ini && t <= fim);
  if (!festa) return;
  const el = document.createElement('p');
  el.className = 'fest';
  el.innerHTML = `<i aria-hidden="true">${festa[2]}</i>${festa[3]}`;
  document.querySelector('.badges').prepend(el);
})();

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

// Horário / aberto agora
const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const hm = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const fh = s => { const [h, m] = s.split(':'); return +h + 'h' + (m !== '00' ? m : ''); };
function updateHours() {
  const now = new Date(), d = now.getDay(), mins = now.getHours() * 60 + now.getMinutes(), t = HORARIO[d];
  let txt, open = false;
  if (t && mins >= hm(t[0]) && mins < hm(t[1])) { open = true; txt = `Aberto agora · fecha às ${fh(t[1])}`; }
  else if (t && mins < hm(t[0])) txt = `Fechado · abre hoje às ${fh(t[0])}`;
  else {
    txt = 'Fechado';
    for (let i = 1; i <= 7; i++) { const nd = (d + i) % 7, h = HORARIO[nd]; if (h) { txt = `Fechado · abre ${i === 1 ? 'amanhã' : DIAS[nd].toLowerCase()} às ${fh(h[0])}`; break; } }
  }
  $('status').className = 'status ' + (open ? 'open' : 'closed');
  $('status').querySelector('span').textContent = txt;
  $('hoursTable').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(i =>
    `<tr class="${i === d ? 'now' : ''}"><td>${DIAS[i]}</td><td>${HORARIO[i] ? fh(HORARIO[i][0]) + ' às ' + fh(HORARIO[i][1]) : 'Fechado'}</td></tr>`).join('');
}
updateHours(); setInterval(updateHours, 60000);

// Serviços
$('svcGrid').innerHTML = SERVICOS.map((s, i) => `
  <a class="tile" data-i="${i}" href="${wa(`Olá, Alemão! Quero saber sobre ${s.nome.toLowerCase()}${s.tag ? ' ' + s.tag : ''}.`)}" target="_blank" rel="noopener" aria-haspopup="dialog">
    <img class="bg" src="${FOTOS[i]}" alt="" width="720" height="450" loading="lazy" decoding="async">
    <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${s.ic}"/></svg>
    <span>${s.nome}${s.tag ? `<em class="tag3d">${s.tag}</em>` : ''}</span>
  </a>`).join('');

// Detalhes de cada serviço (mesma ordem de SERVICOS): o que é, por que fazer, quando fazer e a mensagem do WhatsApp
const INFO = [
  { o: 'Substituição dos pneus gastos ou danificados por pneus novos, com montagem, válvula nova e balanceamento das rodas.',
    p: ['Pneu com sulco abaixo de 1,6 mm é proibido por lei (CONTRAN) e dá multa grave.', 'Com a borracha gasta, o carro demora mais para frear, principalmente na chuva.', 'Pneu novo segura melhor nas curvas e diminui o risco de aquaplanagem.'],
    q: 'Quando o indicador de desgaste (TWI) aparecer, ou se houver bolha, corte ou ressecamento.',
    m: 'Olá, Alemão! Quero fazer a troca de pneus. Podem me passar o preço e as marcas disponíveis?' },
  { o: 'Ajuste dos ângulos das rodas (convergência, cambagem e cáster) com equipamento 3D, para o carro andar reto e os pneus tocarem o chão do jeito certo.',
    p: ['Evita que o carro "puxe" para um lado e o volante fique torto.', 'Faz os pneus gastarem por igual e durarem mais.', 'Deixa a direção mais firme e segura, inclusive em velocidade.'],
    q: 'A cada 10 mil km, na troca de pneus ou depois de bater a roda em buraco ou guia.',
    m: 'Olá, Alemão! Quero fazer o alinhamento 3D. Qual o valor e quando posso levar o carro?' },
  { o: 'Correção do peso de cada conjunto de roda e pneu em máquina computadorizada, colocando pequenos contrapesos onde é preciso.',
    p: ['Acaba com a trepidação no volante e no banco em velocidade.', 'Evita desgaste irregular dos pneus.', 'Poupa rolamentos, amortecedores e peças da suspensão.'],
    q: 'A cada 10 mil km, na troca ou conserto de pneu, ou se o volante tremer.',
    m: 'Olá, Alemão! Quero fazer o balanceamento das rodas. Qual o valor?' },
  { o: 'Diagnóstico e conserto de motor, câmbio manual e automático, embreagem, arrefecimento e demais sistemas do carro, em todas as marcas.',
    p: ['Um barulho ou luz no painel, quando resolvido cedo, sai bem mais barato.', 'Evita que o carro deixe você na mão na rua ou na estrada.', 'Mantém o consumo de combustível e o desempenho em dia.'],
    q: 'Ao notar barulho diferente, vazamento, luz acesa no painel ou perda de força.',
    m: 'Olá, Alemão! Meu carro está precisando de mecânica. Posso explicar o problema e ver um orçamento?' },
  { o: 'Revisão e troca de pastilhas, lonas, discos, tambores e fluido de freio.',
    p: ['Freio em dia é o que faz o carro parar a tempo, sem susto.', 'Pastilha gasta risca o disco e deixa o conserto mais caro.', 'Fluido velho absorve umidade e perde eficiência na frenagem.'],
    q: 'Revisar a cada 10 mil km, ou ao ouvir chiado, sentir o pedal baixo ou o carro puxar ao frear.',
    m: 'Olá, Alemão! Quero revisar os freios do meu carro. Qual o valor?' },
  { o: 'Troca do óleo do motor e dos filtros de óleo, ar, combustível e cabine, seguindo o que o manual do carro pede.',
    p: ['O óleo lubrifica e protege o motor contra desgaste.', 'Óleo vencido perde a proteção e pode causar danos sérios ao motor.', 'Filtros limpos ajudam no consumo e no ar dentro do carro.'],
    q: 'Conforme o manual do veículo, normalmente entre 5 e 10 mil km ou uma vez por ano.',
    m: 'Olá, Alemão! Quero fazer a troca de óleo e filtros. Qual o valor para o meu carro?' },
  { o: 'Teste da bateria e do sistema de carga (alternador) e troca da bateria quando necessário.',
    p: ['Evita que o carro não dê partida na hora que você mais precisa.', 'Uma bateria fraca pode prejudicar a parte elétrica e os módulos.', 'O teste mostra se o problema é a bateria ou o alternador.'],
    q: 'A partir de 2 anos de uso, ou se a partida estiver mais fraca.',
    m: 'Olá, Alemão! Quero testar ou trocar a bateria do meu carro. Qual o valor?' },
  { o: 'Revisão de buchas, pivôs, terminais, bandejas, caixa de direção e demais peças que ligam as rodas ao carro.',
    p: ['Deixa o carro estável nas curvas e na frenagem.', 'Acaba com barulhos e folgas nas lombadas e buracos.', 'Peças boas evitam desgaste irregular dos pneus.'],
    q: 'Ao ouvir barulhos ao passar em buracos, sentir folga no volante ou o carro instável.',
    m: 'Olá, Alemão! Quero revisar a suspensão e a direção do meu carro. Qual o valor?' },
  { o: 'Limpeza, higienização, carga de gás e conserto do sistema de ar-condicionado.',
    p: ['Ar gelando de verdade nos dias quentes de Botucatu.', 'A higienização elimina fungos, bactérias e mau cheiro.', 'Um sistema em dia gasta menos combustível para gelar.'],
    q: 'Higienização e filtro de cabine uma vez por ano, ou se o ar não gelar ou tiver cheiro.',
    m: 'Olá, Alemão! Quero fazer a manutenção do ar-condicionado. Qual o valor?' },
  { o: 'Conserto e troca de escapamento, silencioso, catalisador e coxins.',
    p: ['Acaba com o barulho alto e vibrações embaixo do carro.', 'Evita que gases entrem na cabine.', 'Escapamento furado pode dar multa e prejudicar o desempenho.'],
    q: 'Se o ronco aumentar, aparecer barulho de lata solta ou cheiro de fumaça.',
    m: 'Olá, Alemão! Quero ver o escapamento do meu carro. Podem fazer um orçamento?' },
  { o: 'Verificação geral do carro: óleo, filtros, freios, suspensão, pneus, bateria, luzes e fluidos, em um único check-up.',
    p: ['Encontra pequenos problemas antes de virarem um prejuízo grande.', 'Ideal antes de viajar ou de vender o carro.', 'Ajuda a manter o valor do carro na hora da revenda.'],
    q: 'Uma vez por ano ou a cada 10 mil km, e sempre antes de viagens.',
    m: 'Olá, Alemão! Quero fazer uma revisão completa no meu carro. Qual o valor?' },
  { o: 'Diagnóstico com scanner, limpeza de bicos injetores e conserto do sistema que controla a mistura de ar e combustível.',
    p: ['Acaba com falhas, trancos e marcha lenta irregular.', 'Melhora o consumo de combustível.', 'Apaga a luz de injeção resolvendo a causa, não só o sintoma.'],
    q: 'Quando a luz da injeção acender, o carro falhar ou o consumo aumentar.',
    m: 'Olá, Alemão! Meu carro está com problema na injeção eletrônica. Podem fazer o diagnóstico?' },
  { o: 'Diagnóstico e reparo de módulos eletrônicos (injeção, ABS, airbag, painel e outros), sem precisar trocar a peça inteira.',
    p: ['O reparo costuma sair bem mais barato que um módulo novo.', 'Resolve luzes no painel e funções que pararam de funcionar.', 'Devolve o funcionamento correto dos sistemas de segurança.'],
    q: 'Quando aparecerem luzes de alerta, falhas elétricas ou funções que pararam.',
    m: 'Olá, Alemão! Preciso de reparo em módulo eletrônico. Podem avaliar?' },
  { o: 'Reparo de furos e pequenos danos no pneu, com remendo feito por dentro, no lugar certo.',
    p: ['Um furo bem consertado deixa o pneu seguro de novo.', 'Economiza a compra de um pneu novo.', 'Evita perder pressão aos poucos e estragar o pneu rodando murcho.'],
    q: 'Assim que notar prego, parafuso ou o pneu baixando de pressão.',
    m: 'Olá, Alemão! Meu pneu furou e quero consertar. Posso levar agora?' },
  { o: 'Desempeno e reparo de rodas amassadas ou tortas, de ferro ou de liga leve.',
    p: ['Roda torta faz o carro trepidar e gasta pneu.', 'Pode causar vazamento de ar no pneu.', 'O reparo sai mais barato que uma roda nova.'],
    q: 'Depois de bater em buraco ou guia, ou se o volante trepidar mesmo com balanceamento.',
    m: 'Olá, Alemão! Minha roda amassou ou entortou. Podem avaliar o conserto?' },
  { o: 'Troca dos pneus de posição entre as rodas da frente e de trás, para gastarem por igual.',
    p: ['Os pneus da frente gastam mais rápido; o rodízio equilibra isso.', 'Aumenta a vida útil do jogo de pneus.', 'Permite trocar os quatro juntos, mantendo o carro equilibrado.'],
    q: 'A cada 8 a 10 mil km, ou como indica o manual do carro.',
    m: 'Olá, Alemão! Quero fazer o rodízio dos pneus. Qual o valor?' },
  { o: 'Avaliação e troca de amortecedores, molas, batentes e coxins.',
    p: ['Amortecedor bom mantém o pneu colado no chão.', 'Reduz a distância de frenagem e evita que o carro balance.', 'Deixa o carro mais confortável nas ruas e na estrada.'],
    q: 'Avaliar a cada 10 mil km; trocar quando houver vazamento, barulho ou o carro balançar muito.',
    m: 'Olá, Alemão! Quero avaliar os amortecedores do meu carro. Qual o valor?' },
  { o: 'Reparo de cortes e danos maiores no pneu com borracha vulcanizada a quente, que se une ao pneu.',
    p: ['Recupera pneus que não teriam conserto com remendo simples.', 'O reparo fica firme e durável.', 'Economia em relação a um pneu novo, quando o dano permite.'],
    q: 'Quando o pneu tiver corte ou dano que precise de um reparo mais forte.',
    m: 'Olá, Alemão! Preciso de vulcanização em um pneu. Podem avaliar?' },
  { o: 'Todos os serviços de pneu em um só lugar: montagem, desmontagem, conserto, válvulas, calibragem e câmaras.',
    p: ['Resolve tudo de pneu de uma vez, com rapidez.', 'Equipamento certo evita danos à roda e ao pneu.', 'Equipe experiente, há mais de 40 anos em Botucatu.'],
    q: 'Sempre que precisar de qualquer serviço no pneu.',
    m: 'Olá, Alemão! Preciso de um serviço de borracharia. Posso levar o carro?' },
  { o: 'Pneus novos das principais marcas, para carros, SUVs e caminhonetes, com a medida certa para o seu veículo.',
    p: ['Opções para todo bolso, do econômico ao premium.', 'A medida certa garante segurança e o velocímetro correto.', 'Você sai com o pneu montado, balanceado e alinhado.'],
    q: 'Na hora de trocar os pneus, compare as opções com a gente.',
    m: 'Olá, Alemão! Quero ver as marcas e preços de pneus para o meu carro.' },
  { o: 'Verificação e ajuste da pressão dos pneus, inclusive o estepe, conforme o indicado pela montadora.',
    p: ['Pneu murcho gasta mais combustível e desgasta nas bordas.', 'Pressão certa melhora a frenagem e a estabilidade.', 'Aumenta a vida útil dos pneus.'],
    q: 'A cada 15 dias, sempre com o pneu frio, e antes de viajar.',
    m: 'Olá, Alemão! Quero calibrar os pneus. Posso passar aí?' },
  { o: 'Buscamos você em casa ou no trabalho. E, se você não tiver tempo de vir até a loja, buscamos e entregamos o seu carro.',
    p: ['Você não precisa parar o seu dia para levar o carro à oficina.', 'Ideal para quem não tem tempo de vir até a loja.', 'Grátis em Botucatu, para qualquer serviço. Fora do município há uma taxa, a consultar.'],
    q: 'Sempre que não puder vir até a loja: é só combinar pelo WhatsApp.',
    m: 'Olá! Quero combinar o leva e traz.' },
];
// Ao tocar num serviço: abre a explicação com a foto e o botão de solicitar
(() => {
  const dlg = $('svcDlg'), img = $('sdImg'), grid = $('svcGrid'); let last = null, teclado = false, pos = 0;
  const abrir = i => {
    const s = SERVICOS[i], d = INFO[i]; if (!s || !d) return;
    last = document.activeElement; pos = grid.scrollLeft;
    img.src = FOTOS[i];
    const hd = new Image(); hd.onload = () => { if (dlg.dataset.i == i) img.src = hd.src; }; hd.src = `img/servicos/${String(i).padStart(2, '0')}.webp`;
    dlg.dataset.i = i;
    $('sdIco').setAttribute('d', s.ic);
    $('sdTitle').textContent = s.nome + (s.tag ? ' ' + s.tag : '');
    $('sdO').textContent = d.o;
    $('sdP').innerHTML = ''; d.p.forEach(t => { const li = document.createElement('li'); li.textContent = t; $('sdP').append(li); });
    $('sdQ').textContent = d.q;
    $('sdBtn').href = wa(d.m);
    dlg.hidden = false;
    dlg.querySelector('.sd-card').scrollTop = 0;
    requestAnimationFrame(() => requestAnimationFrame(() => dlg.classList.add('on')));
    if (teclado) dlg.querySelector('.sd-x').focus({ preventScroll: true });
  };
  const fechar = () => {
    dlg.classList.remove('on');
    setTimeout(() => { dlg.hidden = true; if (grid.scrollLeft !== pos) grid.scrollLeft = pos; }, calm ? 0 : 300);
    if (teclado && last) last.focus({ preventScroll: true });
    else if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  };
  $('svcGrid').addEventListener('click', e => {
    const t = e.target.closest('.tile'); if (!t) return;
    e.preventDefault(); teclado = e.detail === 0; abrir(+t.dataset.i);
  });
  dlg.addEventListener('click', e => { if (e.target.closest('[data-close]')) fechar(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !dlg.hidden) fechar(); });
})();

// Carrossel de serviços: efeito 3D ao deslizar, setas, barra e "ver todos"
(() => {
  const g = $('svcGrid'), wrap = g.parentElement, bar = $('svcBar');
  const page = () => g.clientWidth * (innerWidth >= 1000 ? 1 : .75);
  $('svcPrev').addEventListener('click', () => g.scrollBy({ left: -page(), behavior: calm ? 'auto' : 'smooth' }));
  $('svcNext').addEventListener('click', () => g.scrollBy({ left: page(), behavior: calm ? 'auto' : 'smooth' }));
  let raf = 0;
  const fx = () => {
    raf = 0;
    const max = g.scrollWidth - g.clientWidth;
    bar.style.width = Math.max(14, g.clientWidth / g.scrollWidth * 100) + '%';
    bar.style.transform = `translateX(${max > 0 ? g.scrollLeft / max * (100 / (g.clientWidth / g.scrollWidth) - 100) : 0}%)`;
    if (calm || wrap.classList.contains('all')) return;
    const r = g.getBoundingClientRect(), c = r.left + r.width / 2;
    g.querySelectorAll('.tile').forEach(t => {
      const b = t.getBoundingClientRect(), d = (b.left + b.width / 2 - c) / (r.width / 2);
      const k = Math.max(-1.4, Math.min(1.4, d));
      t.style.setProperty('--ry', (k * -16).toFixed(1) + 'deg');
      t.style.setProperty('--sc', (1 - Math.min(Math.abs(k), 1.2) * .06).toFixed(3));
      t.style.setProperty('--to', k > 0 ? 'left center' : 'right center');
    });
  };
  g.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(fx); }, { passive: true });
  addEventListener('resize', () => { if (!raf) raf = requestAnimationFrame(fx); });
  $('svcAll').addEventListener('click', e => {
    const on = wrap.classList.toggle('all');
    e.currentTarget.textContent = on ? 'Ver em carrossel' : 'Ver todos os serviços';
    e.currentTarget.setAttribute('aria-pressed', on);
    $('svcPrev').hidden = $('svcNext').hidden = on;
    if (!on) { g.scrollLeft = 0; } fx();
  });
  fx();
})();

// Itens do carro: pela placa (api/placa.js) ou por marca → modelo → ano (medidas de pneu em data/medidas-pneus.js)
const AV = '<span class="av"><span class="lg"></span></span>';
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const MP = Array.isArray(window.MEDIDAS_PNEUS) ? window.MEDIDAS_PNEUS : [];
const OUTRO = '__outro';
const fMarca = $('fMarca'), fModelo = $('fModelo'), fAno = $('fAno');
const opt = (v, label = v) => `<option value="${esc(v)}">${esc(label)}</option>`;
const MSG_FOTO = 'Olá, Alemão! Não achei meu carro na lista do site. Vou mandar uma foto da lateral do pneu para vocês verem a medida.';
const anosDe = m => { const ys = new Set(); m.faixas.forEach(f => { for (let y = f.de; y <= f.ate; y++) ys.add(y); }); return [...ys].sort((a, b) => b - a); };
const modeloSel = () => MP.find(m => m.marca === fMarca.value && m.modelo === fModelo.value);
const medidasDe = (m, ano) => { if (m?.geral) return m.geral.map(x => [x, true, '']); const f = m && m.faixas.find(x => ano >= x.de && ano <= x.ate); return f ? [...f.medidas.map(x => [x, false]), ...f.conferir.map(x => [x, true])].map(([x, c]) => [x, c, f.det?.[x] || '']) : []; };
const sidewall = (med, conf) => { const m = med.match(/(\d+)\/(\d+) R([\d.]+C?)/);
  if (!m) return `<span class="sidewall${conf ? ' conf' : ''}"><u style="--c:#ffb800">${esc(med)}</u></span>`;   // sem perfil: 185 R14C
  return `<span class="sidewall${conf ? ' conf' : ''}"><u style="--c:#ffb800">${m[1]}</u>/<u style="--c:#6fd3ff">${m[2]}</u>&nbsp;<u style="--c:#34d27b">R${m[3]}</u></span>`; };
const fala = html => { $('fAnswer').innerHTML = AV + `<div class="bubble">${html}</div>`; };
const lista = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' e ' + l.at(-1) : (l[0] || '');
fMarca.innerHTML = opt('', 'Escolha a marca') + [...new Set(MP.map(m => m.marca))].sort((a, b) => a.localeCompare(b, 'pt')).map(m => opt(m)).join('') + opt(OUTRO, 'Outra marca');
function encherModelos() {
  const l = MP.filter(m => m.marca === fMarca.value).map(m => m.modelo).sort((a, b) => a.localeCompare(b, 'pt'));
  fModelo.innerHTML = opt('', 'Escolha o modelo') + l.map(m => opt(m)).join('') + (l.length ? opt(OUTRO, 'Meu modelo não está aqui') : '');
  fModelo.disabled = !l.length;
  fAno.innerHTML = opt('', 'Escolha o ano'); fAno.disabled = true;
}
function encherAnos() {
  const m = modeloSel();
  fAno.innerHTML = m?.geral ? opt('todos', 'Todos os anos') : opt('', 'Escolha o ano') + (m ? anosDe(m).map(y => opt(y)).join('') : '');
  fAno.disabled = !m || !!m.geral;
}

// O que a loja faz e vende (anúncio de vaga e roteiros da loja). Peças com código só vêm do catálogo (api/pecas.js).
const ITENS = [
  { id: 'pneu', nome: 'Pneus', msg: 'pneus' },
  { id: 'alin', nome: 'Alinhamento 3D', det: 'Carro puxando ou volante torto', msg: 'alinhamento' },
  { id: 'bal', nome: 'Balanceamento', det: 'Volante tremendo na estrada', msg: 'balanceamento' },
  { id: 'past', nome: 'Pastilhas de freio', det: 'Freio chiando ou pedal baixo', msg: 'pastilhas de freio' },
  { id: 'disco', nome: 'Discos de freio', det: 'Pedal tremendo na freada', msg: 'discos de freio' },
  { id: 'susp', nome: 'Amortecedores e suspensão', det: 'Barulho no buraco ou carro balançando', msg: 'suspensão' },
  { id: 'oleo', nome: 'Troca de óleo e filtro', det: 'Óleo certo para o motor', msg: 'troca de óleo e filtro' },
];
const itensSel = new Set(['pneu']);
// Itens com catálogo de peças por placa (api/pecas.js). Só consulta quando o cliente marca o item.
const COM_PECAS = new Set(['past', 'disco', 'susp', 'oleo']);
const TITULO_PECAS = { past: 'Pastilhas que servem', disco: 'Discos que servem', susp: 'Amortecedores que servem', oleo: 'Filtros de óleo que servem' };
let pecasOff = false;

// Ficha do carro: carro (ou só a placa) + itens para marcar + um botão que manda tudo no WhatsApp.
function ficha({ placa = '', carro = '', medidas = [], geral = false }) {
  const varias = medidas.length > 1;
  const sub = carro ? (placa ? 'Encontrado pela placa' : !medidas.length ? 'A equipe confirma a medida' : geral ? 'Medidas mais usadas' : 'Medidas de fábrica') : 'A equipe identifica o carro pela placa';
  const pneuExtra = medidas.length
    ? `<p class="it-note">Medida${varias ? 's' : ''} ${geral ? 'mais usada' + (varias ? 's' : '') : 'de fábrica'}${varias ? ', escolha a que está no seu pneu' : geral ? ', confira no seu pneu' : ''}:</p>
       <fieldset class="med-ops"><legend>Medida do pneu</legend>${medidas.map(([x, conf, det]) => `
         <label class="med-op"><input type="radio" name="medida" value="${esc(x)}"${!varias ? ' checked' : ''}>${sidewall(x, conf)}<small${conf ? ' class="conf"' : ''}>Aro ${x.split('R')[1].replace('C', ', carga')}${det ? ' · ' + esc(det) : ''}${conf ? ' · a confirmar' : ''}</small></label>`).join('')}
       </fieldset><a class="ver-cat" href="/catalogo/" hidden></a>`
    : `<p class="it-note">${placa ? 'A medida certa a gente confirma pela placa.' : `Sem a medida aqui. <a href="${wa(MSG_FOTO)}" target="_blank" rel="noopener">Mande uma foto do pneu</a>.`}</p>`;
  fala(`
    <div class="car-card">${placa ? `<span class="mini-plate">${esc(placa)}</span>` : ''}<span><b>${esc(carro || 'Seu carro')}</b><small>${sub}</small></span></div>
    <p class="it-q">O que você quer cotar${carro ? ' para ele' : ''}?</p>
    <ul class="itens">${ITENS.map(it => `
      <li class="it" data-it="${it.id}">
        <label><input type="checkbox" value="${it.id}"${itensSel.has(it.id) ? ' checked' : ''}><span class="it-box" aria-hidden="true"></span>
          <span class="it-txt"><b>${it.nome}</b>${it.det ? `<small>${it.det}</small>` : ''}</span></label>
        ${it.id === 'pneu' ? `<div class="it-extra">${pneuExtra}</div>` : ''}${placa && COM_PECAS.has(it.id) ? '<div class="it-pecas" hidden aria-live="polite"></div>' : ''}
      </li>`).join('')}
    </ul>
    <a class="btn btn-g arrow it-cta" id="itCotar" href="#" target="_blank" rel="noopener">Pedir orçamento no WhatsApp</a>`);
  const box = $('fAnswer');
  const atualizar = () => {
    box.querySelectorAll('.it').forEach(li => li.classList.toggle('on', itensSel.has(li.dataset.it)));
    const ex = box.querySelector('.it-extra'); if (ex) ex.hidden = !itensSel.has('pneu');
    const med = box.querySelector('input[name="medida"]:checked');
    const vc = box.querySelector('.ver-cat');
    if (vc) { vc.hidden = !med; if (med) { vc.href = `/catalogo/?medida=${med.value.replace(/[/ ]R?/g, '-')}`; vc.textContent = `Ver pneus ${med.value} com preço`; } }
    box.querySelectorAll('.it-pecas').forEach(pc => {
      const on = itensSel.has(pc.parentElement.dataset.it);
      pc.hidden = !on || !pc.innerHTML;
      pc.parentElement.classList.toggle('tem-pecas', on && !!pc.querySelector('.pc-ops'));
    });
    const escolhida = id => box.querySelector(`input[name="pc-${id}"]:checked`)?.value;
    const pedidos = ITENS.filter(it => itensSel.has(it.id)).map(it =>
      it.id === 'pneu' && med ? `pneu ${med.value}` : escolhida(it.id) ? `${it.msg} (${escolhida(it.id)})` : it.msg);
    const cta = $('itCotar'), n = pedidos.length;
    cta.classList.toggle('off', !n);
    cta.setAttribute('aria-disabled', !n);
    cta.textContent = n ? `Pedir orçamento de ${n} ${n > 1 ? 'itens' : 'item'} no WhatsApp` : 'Marque o que você quer cotar';
    const quem = carro ? `o meu ${carro}` : 'o meu carro';
    const msg = `Olá, Alemão! Quero orçamento para ${quem}${placa ? ` (placa ${placa})` : ''}: ${lista(pedidos)}.` +
      (itensSel.has('pneu') && !med && medidas.length ? ` Pelo site, a medida ${geral ? 'mais usada' : 'de fábrica'} é ${medidas.map(o => o[0]).join(' ou ')}.` : '');
    cta.href = n ? wa(msg) : '#';
  };
  box.querySelector('.itens').addEventListener('change', e => {
    const c = e.target.closest('input[type="checkbox"]'); if (!c) return;
    c.checked ? itensSel.add(c.value) : itensSel.delete(c.value); atualizar();
    if (c.checked) carregarPecas(c.value);
  });
  box.querySelector('.itens').addEventListener('change', e => { if (e.target.matches('.pc-op input')) atualizar(); });
  // Peças que servem no carro: marca, código e nome do catálogo. Sem preço: o preço vem no orçamento.
  async function carregarPecas(id) {
    const pc = box.querySelector(`.it[data-it="${id}"] .it-pecas`);
    if (!pc || pecasOff || pc.dataset.st) return;
    pc.dataset.st = 'carregando';
    pc.innerHTML = `<p class="it-note">Buscando no catálogo as peças do seu carro<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span></p>`;
    atualizar();
    let d = { status: 'desligado' };
    try {
      const r = await fetch('/api/pecas', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ placa, item: id }) });
      d = await r.json();
    } catch (_) {}
    if (!pc.isConnected) return;
    if (d.status === 'ok' && d.pecas?.length) {
      pc.dataset.st = 'ok';
      pc.innerHTML = `<p class="pc-tit">${TITULO_PECAS[id]} no seu carro <small>Preço no orçamento</small></p>
        <fieldset class="pc-ops"><legend>${TITULO_PECAS[id]}</legend>
          ${d.pecas.map(p => `<label class="pc-op"><input type="radio" name="pc-${id}" value="${esc(`${p.marca} ${p.codigo}`)}">
            <span class="pc-img">${p.imagem ? `<img src="${esc(p.imagem)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ''}<i aria-hidden="true">${esc(p.marca.slice(0, 1))}</i></span>
            <span class="pc-txt"><b>${esc(p.marca)} <code>${esc(p.codigo)}</code></b>${p.nome ? `<small>${esc(p.nome)}</small>` : ''}</span></label>`).join('')}
          <label class="pc-op pc-any"><input type="radio" name="pc-${id}" value="" checked><span class="pc-txt"><b>Sem preferência</b><small>A equipe indica a melhor opção</small></span></label>
        </fieldset>`;
    } else if (d.status === 'desligado' || d.status === 'limite') {
      if (d.status === 'desligado') pecasOff = true;
      delete pc.dataset.st; pc.innerHTML = '';
    } else {
      pc.dataset.st = 'vazio';
      pc.innerHTML = '<p class="it-note">Para este carro, a equipe confirma a peça certa pela placa.</p>';
    }
    atualizar();
  }
  box.addEventListener('error', e => { if (e.target.matches?.('.pc-img img')) e.target.remove(); }, true);   // foto do catálogo que não abriu
  itensSel.forEach(id => COM_PECAS.has(id) && carregarPecas(id));
  box.querySelector('.med-ops')?.addEventListener('change', atualizar);
  $('itCotar').addEventListener('click', e => { if ($('itCotar').classList.contains('off')) e.preventDefault(); });
  atualizar();
}

let anoDigitado = 0;   // ano escrito na busca, para carros sem medida separada por ano
function responder() {
  if (!MP.length || fMarca.value === OUTRO || fModelo.value === OUTRO)
    return fala(`Não achou o seu carro? <b>Mande uma foto da lateral do pneu</b> no WhatsApp que a gente identifica a medida na hora.<a class="btn btn-g arrow" href="${wa(MSG_FOTO)}" target="_blank" rel="noopener">Mandar foto do pneu no WhatsApp</a>`);
  if (!fMarca.value) return fala('Oi! 👋 Escolha a <b>marca</b>, o <b>modelo</b> e o <b>ano</b> do seu carro que eu mostro os itens para ele.');
  if (!fModelo.value) return fala(`Boa! Agora escolha o <b>modelo</b> do seu ${esc(fMarca.value)}.`);
  if (!fAno.value) return fala(`Show! Agora o <b>ano</b> do seu ${esc(fModelo.value)}.`);
  const m = modeloSel(), ano = +fAno.value || 0;
  ficha({ carro: [m.marca, m.modelo, ano || anoDigitado].filter(Boolean).join(' '), medidas: medidasDe(m, ano), geral: !!m.geral });
}
fMarca.addEventListener('change', () => { $('fCarro').value = ''; anoDigitado = 0; encherModelos(); responder(); });
fModelo.addEventListener('change', () => { $('fCarro').value = ''; anoDigitado = 0; encherAnos(); responder(); });
window.buscaCarro?.($('fCarro'), MP, (c, ano) => {
  fMarca.value = c.marca; encherModelos(); fModelo.value = c.modelo; encherAnos(); anoDigitado = ano;
  if (ano && !c.geral) fAno.value = ano;
  responder();
  if (fAno.value) mostrarResposta(); else { fAno.value = ''; fAno.focus(); }
});
fAno.addEventListener('change', responder);
[['Chevrolet', 'Onix'], ['Hyundai', 'HB20'], ['Volkswagen', 'Gol'], ['Fiat', 'Strada'], ['Fiat', 'Argo'], ['Renault', 'Kwid'], ['Toyota', 'Corolla'], ['Toyota', 'Hilux']]
  .filter(([ma, mo]) => MP.some(m => m.marca === ma && m.modelo === mo)).forEach(([ma, mo]) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = mo;
    b.addEventListener('click', () => { $('fCarro').value = ''; anoDigitado = 0; fMarca.value = ma; encherModelos(); fModelo.value = mo; encherAnos(); responder(); fAno.focus(); });
    $('quickCars').append(b);
  });
const mostrarResposta = () => document.querySelector('.finder-out').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
$('finderForm').addEventListener('submit', e => { e.preventDefault(); responder(); mostrarResposta(); });

// Placa: sem a chave da consulta ligada (ou sem saldo), a ficha abre só com a placa e a equipe identifica o carro.
const fPlaca = $('fPlaca'), plateBox = fPlaca.closest('.plate');
let ultimaPlaca = '';
const PLACA_RE = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;
const norm = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();
fPlaca.addEventListener('input', () => {
  const v = fPlaca.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7);
  if (fPlaca.value !== v) fPlaca.value = v;
  plateBox.classList.remove('bad');
  if (PLACA_RE.test(v) && v !== ultimaPlaca) $('plateForm').requestSubmit();   // placa completa: busca sozinho
  else if (v.length < 7) ultimaPlaca = '';
});
// Modelo da tabela de medidas: o nome mais longo que aparece no modelo/versão da placa (Onix Plus antes de Onix).
const acharModelo = d => { const alvo = ` ${norm(d.modelo)} ${norm(d.versao)} `;
  return MP.filter(m => norm(m.marca) === norm(d.marca)).map(m => [m, Math.max(0, ...[m.modelo, ...(m.apelidos || [])].filter(n => alvo.includes(` ${norm(n)} `)).map(n => n.length))]).filter(x => x[1]).sort((a, b) => b[1] - a[1])[0]?.[0]; };
async function buscarPlaca(placa) {
  fala(`Consultando a placa <b>${esc(placa)}</b><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>`);
  let d = { status: 'desligado' };
  try {
    const r = await fetch('/api/placa', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ placa }) });
    d = await r.json();
  } catch (_) {}
  if (placa !== ultimaPlaca) return;   // a pessoa já digitou outra placa
  if (d.status === 'ok') {
    const m = acharModelo(d);
    ficha({ placa, carro: [d.marca, d.versao || d.modelo, d.ano].filter(Boolean).join(' '), medidas: m ? medidasDe(m, +d.ano) : [], geral: !!m?.geral });
  } else if (d.status === 'nao_encontrada') {
    fala(`Não encontrei a placa <b>${esc(placa)}</b>. Confere as letras e os números, ou busque por <button type="button" class="med-alt" data-ir-carro>nome do carro</button>.`);
  } else {
    ficha({ placa });
  }
}
$('plateForm').addEventListener('submit', e => {
  e.preventDefault();
  const placa = fPlaca.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!PLACA_RE.test(placa)) {
    plateBox.classList.remove('bad'); void plateBox.offsetWidth; plateBox.classList.add('bad');
    fala(placa ? 'Essa placa parece incompleta. O formato é <b>ABC1D23</b> (Mercosul) ou <b>ABC1234</b> (antiga).' : 'Digite a <b>placa</b> do seu carro para começar.');
    fPlaca.focus(); return;
  }
  fPlaca.blur();
  if (placa === ultimaPlaca) return mostrarResposta();
  ultimaPlaca = placa;
  buscarPlaca(placa);
  mostrarResposta();
});
function modo(qual) {
  const placa = qual === 'placa', carro = qual === 'carro', medida = qual === 'medida';
  $('modePlaca').setAttribute('aria-pressed', placa); $('modeCarro').setAttribute('aria-pressed', carro); $('modeMedida').setAttribute('aria-pressed', medida);
  $('plateForm').hidden = $('plateHint').hidden = !placa;
  $('finderForm').hidden = $('quickCars').hidden = !carro;
  $('medForm').hidden = !medida;
  if (medida) fala('A medida está gravada na <b>lateral do pneu</b>. Digite os números e eu abro o catálogo com foto e preço.');
  else if (placa) fala('Oi! 👋 Digite a <b>placa</b> do seu carro e escolha o que quer cotar: pneus, alinhamento, freios, suspensão ou óleo.'); else responder();
}
$('modePlaca').addEventListener('click', () => { modo('placa'); fPlaca.focus(); });
$('modeCarro').addEventListener('click', () => { modo('carro'); $('fCarro').focus(); });
$('modeMedida').addEventListener('click', () => { modo('medida'); $('fMedida').focus(); });
$('fMedida').addEventListener('input', e => {   // 2055516 vira 205/55 R16
  if (e.inputType?.startsWith('delete')) return;
  const n = e.target.value.replace(/\D/g, '').slice(0, 7);
  e.target.value = n.slice(0, 3) + (n.length > 3 ? '/' + n.slice(3, 5) : '') + (n.length > 5 ? ' R' + n.slice(5) : '');
});
$('medForm').addEventListener('submit', e => {
  e.preventDefault();
  const n = $('fMedida').value.replace(/\D/g, '');
  if (n.length !== 7) { $('medHint').textContent = 'Faltam números. Exemplo: 205/55 R16.'; return $('fMedida').focus(); }
  location.href = `/catalogo/?medida=${n.slice(0, 3)}-${n.slice(3, 5)}-${n.slice(5)}`;
});
$('fAnswer').addEventListener('click', e => { if (e.target.closest('[data-ir-carro]')) { modo('carro'); $('fCarro').focus(); } });
modo('placa');

// Agendamento
const picked = new Set();
$('bookSvc').innerHTML = ['Reparo de pneus', 'Troca de pneus', 'Serviços mecânicos'].map(n => `<button type="button" class="chip" aria-pressed="false">${n}</button>`).join('');
$('bookSvc').addEventListener('click', e => {
  const c = e.target.closest('.chip'); if (!c) return;
  const on = c.getAttribute('aria-pressed') !== 'true';
  c.setAttribute('aria-pressed', on);
  on ? picked.add(c.textContent) : picked.delete(c.textContent);
  updateBook();
});
const days = [];
for (let i = 0; days.length < 30 && i < 60; i++) {
  const d = new Date(); d.setDate(d.getDate() + i);
  if (!HORARIO[d.getDay()]) continue;
  const label = i === 0 ? 'Hoje' : i === 1 ? 'Amanhã' : `${DIAS[d.getDay()]}, ${d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}`;
  days.push(opt(label));
}
$('bDia').innerHTML = days.join('');
['bDia', 'bPer'].forEach(id => $(id).addEventListener('change', updateBook));
$('bCarro').addEventListener('input', updateBook);
function updateBook() {
  const lines = ['Olá, Alemão! Quero levar meu carro aí.',
    'Serviços: ' + (picked.size ? [...picked].join(', ') : '(escolha acima)'),
    `Quando: ${$('bDia').value} · ${$('bPer').value}`];
  if ($('bCarro').value.trim()) lines.push('Carro: ' + $('bCarro').value.trim());
  const msg = lines.join('\n');
  $('bPreview').textContent = msg;
  $('bSend').href = wa(msg);
}
updateBook();

// Nossa história: a barra abre o texto. Valores: os traços correm quando a pessoa chega.
(() => {
  const b = $('histBtn'), box = $('histBox');
  b.addEventListener('click', () => {
    const on = box.classList.toggle('on');
    b.setAttribute('aria-expanded', on); box.inert = !on;
  });
  if (COMUNIDADE) { $('btnComunidade').href = COMUNIDADE; $('btnComunidade').hidden = false; }
  if (calm) return;
  const v = document.querySelector('.valores');
  v.querySelectorAll('dl > div').forEach((d, i) => d.style.setProperty('--i', i));
  v.classList.add('espera');
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); v.classList.add('vai'); } }, { threshold: .25 }).observe(v);
})();

// Entrada suave das seções
/* Marcas: no computador a Dunlop começa a ~30% da faixa; no celular, no começo, para caber Dunlop e Roadking inteiras.
   A faixa espera a pessoa chegar, segura 2s e então rola */
(() => { const t = document.querySelector('.track'); if (!t) return; const DUR = 55;
  const posiciona = () => { const half = t.scrollWidth / 2, L = t.parentElement.clientWidth, x = L < 600 ? -22 : L * .3 - 42;
    if (half > 0) t.style.animationDelay = `-${(DUR * (1 - x / half) % DUR).toFixed(2)}s`; };
  posiciona();
  const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { o.disconnect(); posiciona(); setTimeout(() => t.classList.add('go'), 2000); } }, { threshold: .5 });
  o.observe(t.closest('.brands') || t); })();
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Vercel Web Analytics (contagem de páginas, sem cookies)
window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };

