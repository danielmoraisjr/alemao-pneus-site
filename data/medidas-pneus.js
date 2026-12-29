// Medidas de pneu originais por marca, modelo e ano. Usadas na página inicial e no catálogo.
//
// Como editar:
//   • Cada modelo tem 'faixas' de ano (de/ate), sem repetir ano. Em cada faixa:
//       medidas:  confirmadas em manual, montadora ou duas fontes; aparecem normalmente no site;
//       conferir: encontradas em uma fonte só; aparecem com o aviso "a confirmar";
//       det:      versões que usam a medida, ou "na frente"/"atrás" quando os eixos são diferentes.
//   • 'apelidos' são outros nomes que a pessoa pode digitar na busca.
//   • Pneu de carga leva o C no fim ('225/75 R16C') e só mostra pneu de carga no catálogo.
//
// Fontes: pesquisa de 10/2026 (pneus.org × Pneufree) + lista do Muse de 28/12/2026 (ferramentas/importar-muse.js).
window.MEDIDAS_PNEUS = [
  { marca: 'BYD', modelo: 'Dolphin', apelidos: ['Dolphin GS', 'Dolphin Plus'], faixas: [
    { de: 2023, ate: 2026, medidas: ['195/60 R16', '205/50 R17'], conferir: [], det: { '195/60 R16': 'GS', '205/50 R17': 'Plus' } },
  ] },
  { marca: 'BYD', modelo: 'Dolphin Mini', apelidos: ['Seagull'], faixas: [
    { de: 2024, ate: 2026, medidas: ['175/55 R16'], conferir: [], det: { '175/55 R16': 'GL, GS' } },
  ] },
  { marca: 'BYD', modelo: 'King', apelidos: ['King DM-i', 'BYD King'], faixas: [
    { de: 2024, ate: 2026, medidas: ['215/55 R17'], conferir: [], det: { '215/55 R17': 'GL, GS' } },
  ] },
  { marca: 'BYD', modelo: 'Shark', apelidos: ['Shark GS', 'BYD Shark'], faixas: [
    { de: 2024, ate: 2026, medidas: ['265/65 R18'], conferir: [], det: { '265/65 R18': 'GS' } },
  ] },
  { marca: 'BYD', modelo: 'Song Plus', apelidos: ['Song Plus DM-i', 'Song Premium', 'Song Plus Premium'], faixas: [
    { de: 2022, ate: 2026, medidas: ['235/50 R19'], conferir: [], det: { '235/50 R19': 'GS, Premium' } },
  ] },
  { marca: 'BYD', modelo: 'Song Pro', apelidos: ['Song Pro DM-i'], faixas: [
    { de: 2024, ate: 2026, medidas: ['225/60 R18'], conferir: [], det: { '225/60 R18': 'GL, GS' } },
  ] },
  { marca: 'BYD', modelo: 'Yuan Plus', apelidos: ['Atto 3', 'Yuan Plus EV'], faixas: [
    { de: 2023, ate: 2024, medidas: ['215/55 R18'], conferir: [], det: { '215/55 R18': 'EV, GL, AWD' } },
    { de: 2025, ate: 2026, medidas: ['215/55 R18'], conferir: ['215/60 R17'], det: { '215/60 R17': 'GL', '215/55 R18': 'EV, GL, AWD' } },
  ] },
  { marca: 'Caoa Chery', modelo: 'Arrizo 6', apelidos: ['Arrizo 6 Pro', 'Arrizo 6 GSX'], faixas: [
    { de: 2020, ate: 2026, medidas: ['205/50 R17'], conferir: [], det: { '205/50 R17': 'GSX, Pro, Pro Hybrid' } },
  ] },
  { marca: 'Caoa Chery', modelo: 'Tiggo 5X', apelidos: ['Tiggo 5x Pro', 'Tiggo 5x Sport'], faixas: [
    { de: 2019, ate: 2021, medidas: ['215/60 R17', '225/55 R18'], conferir: [], det: { '215/60 R17': 'T', '225/55 R18': 'TXS' } },
    { de: 2022, ate: 2026, medidas: ['215/60 R17', '225/55 R18'], conferir: [], det: { '215/60 R17': 'Sport', '225/55 R18': 'Pro, Pro Hybrid, Pro Hybrid Max Drive' } },
  ] },
  { marca: 'Caoa Chery', modelo: 'Tiggo 7', apelidos: ['Tiggo 7 Pro', 'Tiggo 7 Sport', 'Tiggo 7 Pro Max Drive'], faixas: [
    { de: 2020, ate: 2021, medidas: ['225/65 R17', '225/60 R18'], conferir: [], det: { '225/65 R17': 'T', '225/60 R18': 'TXS' } },
    { de: 2022, ate: 2025, medidas: ['225/60 R18'], conferir: [], det: { '225/60 R18': 'Sport, Pro, Pro Max Drive' } },
    { de: 2026, ate: 2026, medidas: ['225/60 R18'], conferir: ['225/55 R19'], det: { '225/60 R18': 'Sport, Pro, Pro Max Drive', '225/55 R19': 'Pro 1.6 TGDI' } },
  ] },
  { marca: 'Caoa Chery', modelo: 'Tiggo 8', apelidos: ['Tiggo 8 Pro', 'Tiggo 8 Pro PHEV', 'Tiggo 8 TXS'], faixas: [
    { de: 2020, ate: 2024, medidas: ['235/55 R18'], conferir: [], det: { '235/55 R18': 'TXS, Pro Plug-in Hybrid' } },
    { de: 2025, ate: 2026, medidas: ['235/50 R19'], conferir: [], det: { '235/50 R19': 'Pro, Pro PHEV' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Astra', apelidos: ['Astra hatch', 'Astra sedan', 'Astra GSi', 'Astra Advantage', 'Astra GL', 'Astra GLS', 'Astra Elegance', 'Astra SS'], faixas: [
    { de: 1995, ate: 1997, medidas: [], conferir: ['185/65 R14'], det: { '185/65 R14': 'GLS importado' } },
    { de: 1998, ate: 1998, medidas: ['185/65 R14'], conferir: [], det: { '185/65 R14': 'GLS importado, GL, GLS 2.0 8V' } },
    { de: 1999, ate: 2000, medidas: ['185/65 R14', '195/60 R15'], conferir: [], det: { '185/65 R14': 'GL, GLS 2.0 8V', '195/60 R15': 'GLS 2.0 16V, CD, Elegance' } },
    { de: 2001, ate: 2004, medidas: ['185/65 R14', '195/60 R15', '205/55 R16'], conferir: [], det: { '185/65 R14': 'GL, GLS 2.0 8V', '195/60 R15': 'GLS 2.0 16V, CD, Elegance', '205/55 R16': 'GSi' } },
    { de: 2005, ate: 2011, medidas: ['195/60 R15', '205/55 R16'], conferir: [], det: { '195/60 R15': 'GLS 2.0 16V, CD, Elegance', '205/55 R16': 'GSi' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Blazer EV', apelidos: ['Chevrolet Blazer EV'], faixas: [
    { de: 2024, ate: 2026, medidas: ['275/45 R21'], conferir: [], det: { '275/45 R21': 'RS' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Celta', faixas: [
    { de: 2000, ate: 2015, medidas: ['165/70 R13', '175/65 R14'], conferir: [], det: { '175/65 R14': 'Super, Spirit' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Chevette', apelidos: ['Chevette Hatch', 'Chevette SL', 'Chevette DL', 'Chevette Junior', 'Chevette L', 'Marajo'], faixas: [
    { de: 1990, ate: 1991, medidas: [], conferir: ['175/70 R13'], det: { '175/70 R13': 'SL' } },
    { de: 1992, ate: 1993, medidas: [], conferir: ['145/80 R13', '175/70 R13'], det: { '145/80 R13': 'Junior 1.0', '175/70 R13': 'DL, L' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Chevy 500', apelidos: ['Chevy', 'Chevy 500 DL', 'Chevy 500 SL', 'Chevy 500 SL/E'], faixas: [
    { de: 1990, ate: 1995, medidas: ['175/70 R13'], conferir: [] },
  ] },
  { marca: 'Chevrolet', modelo: 'Cobalt', faixas: [
    { de: 2011, ate: 2020, medidas: ['195/65 R15'], conferir: [], det: { '195/65 R15': 'LS, LT, LTZ' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Corsa', apelidos: ['Novo Corsa', 'Corsa Classic', 'Classic', 'Corsa Sedan', 'Corsa Hatch'], faixas: [
    { de: 1994, ate: 2001, medidas: [], conferir: ['145/80 R13', '165/70 R13', '185/60 R14'], det: { '145/80 R13': 'Wind, GL', '165/70 R13': 'Super, GLS', '185/60 R14': 'GSi' } },
    { de: 2002, ate: 2002, medidas: ['175/65 R14'], conferir: ['165/70 R13', '185/60 R14'], det: { '175/65 R14': 'Premium, Maxx' } },
    { de: 2003, ate: 2012, medidas: ['175/65 R14'], conferir: ['165/70 R13', '185/60 R14'], det: { '165/70 R13': 'Classic', '175/65 R14': 'Premium, Maxx, Classic' } },
    { de: 2013, ate: 2016, medidas: [], conferir: ['165/70 R13', '175/65 R14'], det: { '165/70 R13': 'Classic', '175/65 R14': 'Classic' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Cruze', faixas: [
    { de: 2017, ate: 2023, medidas: ['215/50 R17', '225/50 R17'], conferir: [] },
  ] },
  { marca: 'Chevrolet', modelo: 'D20', apelidos: ['D20 Custom', 'D20 Custom De Luxe', 'D20 Conquest', 'D20 El Camino', 'D20 Champ'], faixas: [
    { de: 1990, ate: 1996, medidas: ['255/75 R15'], conferir: [] },
  ] },
  { marca: 'Chevrolet', modelo: 'Equinox', apelidos: ['Chevrolet Equinox', 'Equinox EV'], faixas: [
    { de: 2018, ate: 2023, medidas: ['225/60 R18', '235/50 R19'], conferir: [], det: { '225/60 R18': 'LT', '235/50 R19': 'Premier, Midnight, RS' } },
    { de: 2024, ate: 2024, medidas: ['225/60 R18', '235/50 R19', '245/55 R19'], conferir: [], det: { '225/60 R18': 'LT', '235/50 R19': 'Premier, Midnight, RS', '245/55 R19': 'Equinox EV, LT' } },
    { de: 2025, ate: 2026, medidas: ['235/55 R19', '245/55 R19', '235/50 R20'], conferir: [], det: { '235/55 R19': 'Activ', '245/55 R19': 'Equinox EV, LT', '235/50 R20': 'RS' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Ipanema', apelidos: ['Ipanema GL', 'Ipanema GLS', 'Ipanema SL/E', 'Ipanema Flair', 'Ipanema Wave', 'Ipanema Sol'], faixas: [
    { de: 1990, ate: 1993, medidas: [], conferir: ['165/70 R13'], det: { '165/70 R13': 'SL' } },
    { de: 1995, ate: 1997, medidas: ['185/70 R13'], conferir: [], det: { '185/70 R13': 'GL' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Kadett', apelidos: ['Kadett GSi', 'Kadett GS', 'Kadett SL/E', 'Kadett GL', 'Kadett GLS', 'Kadett Sport', 'Kadett Turim', 'Kadett Lite', 'Kadett Conversivel'], faixas: [
    { de: 1990, ate: 1990, medidas: ['165/70 R13'], conferir: ['185/60 R14', '185/65 R14'], det: { '165/70 R13': 'SL', '185/60 R14': 'GS', '185/65 R14': 'GS' } },
    { de: 1991, ate: 1995, medidas: ['185/65 R14'], conferir: ['165/70 R13'], det: { '165/70 R13': 'SL, GL, GLS', '185/65 R14': 'GSi, GSi Conversivel, Sport' } },
    { de: 1996, ate: 1998, medidas: ['185/65 R14'], conferir: ['165/70 R13', '175/70 R13', '185/70 R13'], det: { '165/70 R13': 'GL 1.8', '185/65 R14': 'GL 2.0, GLS, Sport' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Meriva', apelidos: ['Meriva Joy', 'Meriva Maxx', 'Meriva Premium', 'Meriva Expression', 'Meriva CD', 'Meriva SS', 'Meriva Collection'], faixas: [
    { de: 2003, ate: 2012, medidas: ['175/70 R14', '185/60 R15'], conferir: [], det: { '175/70 R14': 'Joy, Expression, Joy 1.4', '185/60 R15': 'Maxx, Premium, CD' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Montana', apelidos: ['Montana antiga', 'Nova Montana', 'Montana Premier', 'Montana LS', 'Montana Sport', 'Montana Conquest'], faixas: [
    { de: 2003, ate: 2010, medidas: ['175/70 R14'], conferir: [], det: { '175/70 R14': 'Conquest, Sport, Arena' } },
    { de: 2011, ate: 2021, medidas: ['175/70 R14', '185/60 R15'], conferir: ['185/65 R15', '195/55 R16'], det: { '175/70 R14': 'LS', '185/60 R15': 'LS, Sport', '195/55 R16': 'Sport' } },
    { de: 2023, ate: 2026, medidas: ['215/60 R16', '215/55 R17'], conferir: [], det: { '215/60 R16': 'MT, LT', '215/55 R17': 'LTZ, Premier, RS' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Monza', apelidos: ['Monza Classic', 'Monza SL/E', 'Monza GLS', 'Monza GL', 'Monza Club', 'Monza 500 EF', 'Monza Tubarao', 'Monza Hi-Tech'], faixas: [
    { de: 1990, ate: 1993, medidas: ['185/70 R13'], conferir: [], det: { '185/70 R13': 'SL' } },
    { de: 1994, ate: 1996, medidas: ['185/70 R13', '185/65 R14'], conferir: [], det: { '185/70 R13': 'GL, Club', '185/65 R14': 'GLS, Classic SE' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Onix', apelidos: ['Onix Joy', 'Onix Activ', 'Novo Onix'], faixas: [
    { de: 2013, ate: 2015, medidas: ['175/70 R14', '185/70 R14', '185/65 R15'], conferir: [], det: { '175/70 R14': 'LS', '185/70 R14': 'LS, LT', '185/65 R15': 'LTZ, Effect' } },
    { de: 2016, ate: 2018, medidas: ['175/70 R14', '185/70 R14', '185/65 R15', '195/65 R15'], conferir: [], det: { '175/70 R14': 'LS', '185/70 R14': 'LS, LT', '185/65 R15': 'LTZ, Effect', '195/65 R15': 'Activ' } },
    { de: 2019, ate: 2019, medidas: ['175/70 R14', '185/70 R14', '185/65 R15', '195/65 R15', '195/55 R16'], conferir: [], det: { '175/70 R14': 'LS', '185/70 R14': 'LS, LT', '185/65 R15': 'LTZ, Effect', '195/65 R15': 'Activ' } },
    { de: 2020, ate: 2020, medidas: ['185/70 R14', '185/65 R15', '195/65 R15', '195/55 R16'], conferir: [], det: { '185/70 R14': '1.0 MT', '185/65 R15': 'LT, LTZ', '195/55 R16': 'Premier, RS, LTZ Turbo' } },
    { de: 2021, ate: 2026, medidas: ['185/70 R14', '185/65 R15', '195/55 R16'], conferir: [], det: { '185/70 R14': '1.0 MT', '185/65 R15': 'LT, LTZ', '195/55 R16': 'Premier, RS, LTZ Turbo' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Onix Plus', apelidos: ['Onix Plus Sedan', 'Onix Sedã', 'Novo Onix Plus'], faixas: [
    { de: 2019, ate: 2019, medidas: ['185/70 R14', '185/65 R15', '195/55 R16'], conferir: [], det: { '185/70 R14': '1.0, LT', '185/65 R15': 'LT, LTZ', '195/55 R16': 'Premier, RS' } },
    { de: 2020, ate: 2020, medidas: ['185/70 R14', '185/65 R15', '195/55 R16'], conferir: ['195/65 R15'], det: { '185/70 R14': '1.0, LT', '185/65 R15': 'LT, LTZ', '195/55 R16': 'Premier, RS' } },
    { de: 2021, ate: 2026, medidas: ['185/70 R14', '185/65 R15', '195/55 R16'], conferir: [], det: { '185/70 R14': '1.0, LT', '185/65 R15': 'LT, LTZ', '195/55 R16': 'Premier, RS' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Opala', apelidos: ['Opala Diplomata', 'Diplomata', 'Opala Comodoro', 'Comodoro', 'Caravan', 'Opala Caravan', 'Opala SL', 'Diplomata Collector', 'Opala Collectors'], faixas: [
    { de: 1990, ate: 1990, medidas: ['195/70 R14'], conferir: [], det: { '195/70 R14': 'Diplomata, Comodoro' } },
    { de: 1991, ate: 1992, medidas: ['195/65 R15'], conferir: ['175/80 R14'], det: { '175/80 R14': 'SL 2.5', '195/65 R15': 'Diplomata, Comodoro, SL 4.1' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Prisma', apelidos: ['Novo Prisma', 'Prisma Joy'], faixas: [
    { de: 2006, ate: 2012, medidas: [], conferir: ['165/70 R13', '175/65 R14'] },
    { de: 2013, ate: 2013, medidas: ['175/65 R14', '185/70 R14', '185/65 R15'], conferir: [], det: { '185/70 R14': 'LT 1.0', '185/65 R15': 'LT 1.4, LTZ 1.4' } },
    { de: 2014, ate: 2019, medidas: ['185/70 R14', '185/65 R15'], conferir: [], det: { '185/70 R14': 'LT 1.0', '185/65 R15': 'LT 1.4, LTZ 1.4' } },
  ] },
  { marca: 'Chevrolet', modelo: 'S10', apelidos: ['S10 Cabine Dupla', 'S10 Cabine Simples', 'S10 High Country', 'S10 Z71', 'S10 LTZ', 'Blazer'], faixas: [
    { de: 1995, ate: 2001, medidas: ['235/75 R15'], conferir: ['205/75 R15', '225/75 R15'], det: { '235/75 R15': 'DeLuxe, Executive' } },
    { de: 2002, ate: 2011, medidas: [], conferir: ['225/75 R15', '235/75 R15', '235/70 R16'], det: { '235/70 R16': 'Advantage, Executive' } },
    { de: 2012, ate: 2012, medidas: ['245/70 R16', '255/65 R17'], conferir: [], det: { '245/70 R16': 'LS, LT', '255/65 R17': 'LTZ' } },
    { de: 2013, ate: 2013, medidas: ['245/70 R16', '255/65 R17'], conferir: ['225/75 R15', '235/70 R16', '265/60 R18'], det: { '245/70 R16': 'LS, LT', '255/65 R17': 'LTZ' } },
    { de: 2014, ate: 2014, medidas: ['245/70 R16', '255/65 R17'], conferir: ['265/60 R18'], det: { '245/70 R16': 'LS, LT', '255/65 R17': 'LTZ' } },
    { de: 2015, ate: 2015, medidas: ['245/70 R16', '255/65 R17', '265/60 R18'], conferir: [], det: { '245/70 R16': 'LS, LT', '255/65 R17': 'LTZ' } },
    { de: 2016, ate: 2017, medidas: ['245/70 R16', '265/60 R18'], conferir: ['255/65 R17'], det: { '245/70 R16': 'LS, LT, WT', '265/60 R18': 'LTZ, High Country, Z71' } },
    { de: 2018, ate: 2024, medidas: ['245/70 R16', '265/60 R18'], conferir: [], det: { '245/70 R16': 'LS, LT, WT', '265/60 R18': 'LTZ, High Country, Z71' } },
    { de: 2025, ate: 2026, medidas: ['265/60 R18'], conferir: ['245/70 R16'], det: { '245/70 R16': 'LS, LT, WT', '265/60 R18': 'LTZ, High Country, Z71' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Silverado', apelidos: ['Chevrolet Silverado', 'Silverado 1500'], faixas: [
    { de: 2023, ate: 2026, medidas: [], conferir: ['275/60 R20'], det: { '275/60 R20': 'High Country' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Spin', apelidos: ['Spin Activ', 'Nova Spin'], faixas: [
    { de: 2012, ate: 2024, medidas: ['195/65 R15', '205/60 R16'], conferir: [], det: { '195/65 R15': 'LS, LT, LTZ', '205/60 R16': 'Activ, Premier' } },
    { de: 2025, ate: 2026, medidas: ['205/60 R16'], conferir: ['195/65 R15'], det: { '195/65 R15': 'LT', '205/60 R16': 'LTZ, Premier' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Tracker', apelidos: ['Novo Tracker', 'Tracker 4x4'], faixas: [
    { de: 2001, ate: 2009, medidas: [], conferir: ['235/60 R16'], det: { '235/60 R16': '2.0 4x4, TD 4x4' } },
    { de: 2013, ate: 2019, medidas: [], conferir: ['205/70 R16', '215/55 R18'], det: { '205/70 R16': 'LT, LTZ', '215/55 R18': 'Premier, LTZ' } },
    { de: 2020, ate: 2020, medidas: ['215/55 R17'], conferir: ['205/70 R16', '215/60 R16', '215/55 R18'], det: { '205/70 R16': 'LT, LTZ', '215/60 R16': 'LT', '215/55 R17': 'LTZ, Premier, RS', '215/55 R18': 'Premier, LTZ' } },
    { de: 2021, ate: 2025, medidas: ['215/60 R16', '215/55 R17'], conferir: ['215/55 R18'], det: { '215/60 R16': 'LT', '215/55 R17': 'LTZ, Premier, RS' } },
    { de: 2026, ate: 2026, medidas: ['215/55 R17'], conferir: ['215/60 R16'], det: { '215/60 R16': 'LT', '215/55 R17': 'LTZ, Premier, RS' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Vectra', apelidos: ['Vectra GT', 'Vectra GTX', 'Vectra GT-X', 'Vectra Elite', 'Vectra Next Edition', 'Vectra GLS', 'Vectra CD', 'Vectra Elegance', 'Vectra Expression'], faixas: [
    { de: 1993, ate: 1995, medidas: [], conferir: ['185/65 R14'], det: { '185/65 R14': 'GLS, CD' } },
    { de: 1996, ate: 1996, medidas: ['195/65 R15'], conferir: ['185/65 R14', '185/70 R14', '195/60 R15'], det: { '185/65 R14': 'GLS, CD', '195/65 R15': 'Comfort' } },
    { de: 1997, ate: 1999, medidas: ['195/65 R15'], conferir: ['185/70 R14'], det: { '195/65 R15': 'Comfort' } },
    { de: 2000, ate: 2002, medidas: ['195/65 R15'], conferir: ['185/70 R14', '205/55 R16'], det: { '195/65 R15': 'Comfort' } },
    { de: 2003, ate: 2004, medidas: ['195/65 R15'], conferir: ['205/55 R16'], det: { '195/65 R15': 'Comfort' } },
    { de: 2005, ate: 2005, medidas: ['195/60 R15', '195/65 R15', '205/55 R16', '215/45 R17'], conferir: ['225/45 R17'], det: { '195/60 R15': 'Expression', '195/65 R15': 'Comfort', '205/55 R16': 'Elegance', '215/45 R17': 'Elite, GT-X' } },
    { de: 2006, ate: 2011, medidas: ['195/60 R15', '205/55 R16', '215/45 R17'], conferir: ['225/45 R17'], det: { '195/60 R15': 'Expression', '205/55 R16': 'Elegance', '215/45 R17': 'Elite, GT-X' } },
  ] },
  { marca: 'Chevrolet', modelo: 'Zafira', apelidos: ['Zafira Elite', 'Zafira Elegance', 'Zafira Comfort', 'Zafira CD', 'Zafira Expression', 'Zafira Collection'], faixas: [
    { de: 2001, ate: 2005, medidas: ['195/65 R15'], conferir: [], det: { '195/65 R15': 'CD, Comfort, Elegance' } },
    { de: 2006, ate: 2012, medidas: ['195/65 R15', '205/55 R16'], conferir: [], det: { '195/65 R15': 'CD, Comfort, Elegance', '205/55 R16': 'Elite' } },
  ] },
  { marca: 'Citroën', modelo: 'C3', apelidos: ['Novo C3', 'C3 Bolinha', 'C3 Urban Trail'], faixas: [
    { de: 2003, ate: 2012, medidas: ['185/60 R15'], conferir: ['185/65 R14'], det: { '185/60 R15': 'GLX, Exclusive, XTR' } },
    { de: 2013, ate: 2021, medidas: ['195/60 R15', '195/55 R16'], conferir: [], det: { '195/60 R15': 'Origine, Attraction, Tendance', '195/55 R16': 'Exclusive, Urban Trail' } },
    { de: 2022, ate: 2024, medidas: ['195/65 R15'], conferir: [], det: { '195/65 R15': 'Live, Live Pack, Feel' } },
    { de: 2025, ate: 2026, medidas: ['195/65 R15'], conferir: ['205/60 R15'], det: { '195/65 R15': 'Live, Live Pack, Feel', '205/60 R15': 'XTR' } },
  ] },
  { marca: 'Citroën', modelo: 'C4', apelidos: ['C4 Pallas', 'C4 Hatch', 'C4 VTR', 'C4 Lounge'], faixas: [
    { de: 2007, ate: 2012, medidas: [], conferir: ['195/65 R15', '205/55 R16', '205/50 R17'], det: { '205/50 R17': 'VTR, VTS' } },
    { de: 2013, ate: 2014, medidas: ['205/55 R16', '225/45 R17'], conferir: ['195/65 R15', '205/50 R17'], det: { '205/55 R16': 'C4 Lounge Origine', '205/50 R17': 'VTR, VTS', '225/45 R17': 'C4 Lounge Tendance, C4 Lounge Exclusive' } },
    { de: 2015, ate: 2020, medidas: ['205/55 R16', '225/45 R17'], conferir: [], det: { '205/55 R16': 'C4 Lounge Origine', '225/45 R17': 'C4 Lounge Tendance, C4 Lounge Exclusive' } },
  ] },
  { marca: 'Citroën', modelo: 'Jumper', faixas: [
    { de: 2009, ate: 2020, medidas: [], conferir: ['205/75 R16C'] },
    { de: 2021, ate: 2026, medidas: [], conferir: ['225/75 R16C'] },
  ] },
  { marca: 'Citroën', modelo: 'Xsara Picasso', faixas: [
    { de: 2001, ate: 2012, medidas: ['185/65 R15'], conferir: [] },
  ] },
  { marca: 'Fiat', modelo: 'Argo', apelidos: ['Argo Drive', 'Argo Trekking', 'Argo HGT', 'Argo S-Design'], faixas: [
    { de: 2017, ate: 2017, medidas: ['175/65 R14', '185/60 R15', '195/55 R16'], conferir: ['205/50 R17'], det: { '175/65 R14': '1.0, Drive 1.0', '185/60 R15': 'Drive, Precision', '195/55 R16': 'Precision, HGT', '205/50 R17': 'HGT' } },
    { de: 2018, ate: 2018, medidas: ['175/65 R14', '185/60 R15', '195/55 R16', '205/50 R17'], conferir: [], det: { '175/65 R14': '1.0, Drive 1.0', '185/60 R15': 'Drive, Precision', '195/55 R16': 'Precision, HGT', '205/50 R17': 'HGT' } },
    { de: 2019, ate: 2022, medidas: ['175/65 R14', '185/60 R15', '205/60 R15', '195/55 R16', '205/50 R17'], conferir: [], det: { '175/65 R14': '1.0', '185/60 R15': 'Drive, S-Design', '205/60 R15': 'Trekking', '195/55 R16': 'Precision, HGT', '205/50 R17': 'HGT' } },
    { de: 2023, ate: 2025, medidas: ['175/65 R14', '185/60 R15', '205/60 R15', '195/55 R16'], conferir: ['205/50 R17'], det: { '175/65 R14': '1.0', '185/60 R15': 'Drive, S-Design', '205/60 R15': 'Trekking', '195/55 R16': 'Precision, HGT', '205/50 R17': 'HGT' } },
    { de: 2026, ate: 2026, medidas: ['175/65 R14', '185/60 R15', '195/55 R16'], conferir: ['205/60 R15', '205/50 R17'], det: { '175/65 R14': '1.0', '185/60 R15': 'Drive, S-Design', '205/60 R15': 'Trekking', '195/55 R16': 'Precision, HGT', '205/50 R17': 'HGT' } },
  ] },
  { marca: 'Fiat', modelo: 'Brava', apelidos: ['Brava HGT'], faixas: [
    { de: 1999, ate: 2003, medidas: ['195/55 R15'], conferir: ['185/65 R14'], det: { '185/65 R14': 'SX, ELX', '195/55 R15': 'HGT' } },
  ] },
  { marca: 'Fiat', modelo: 'Bravo', apelidos: ['Bravo T-Jet', 'Bravo Blackmotion', 'Bravo Sporting', 'Bravo Absolute'], faixas: [
    { de: 2010, ate: 2016, medidas: ['205/55 R16', '215/45 R17'], conferir: [], det: { '205/55 R16': 'Essence', '215/45 R17': 'Sporting, Blackmotion, T-Jet' } },
  ] },
  { marca: 'Fiat', modelo: 'Cronos', apelidos: ['Cronos Sedan'], faixas: [
    { de: 2018, ate: 2027, medidas: ['185/60 R15', '195/55 R16', '205/45 R17'], conferir: [], det: { '185/60 R15': 'Drive, Like', '195/55 R16': 'Precision', '205/45 R17': 'HGT, Precision' } },
  ] },
  { marca: 'Fiat', modelo: 'Doblò', apelidos: ['Doblo Adventure', 'Doblo Cargo', 'Doblo furgão'], faixas: [
    { de: 2001, ate: 2002, medidas: ['175/70 R14'], conferir: ['205/60 R16'], det: { '175/70 R14': 'ELX, HLX, 1.4' } },
    { de: 2003, ate: 2020, medidas: ['175/70 R14', '205/70 R15'], conferir: ['205/60 R16'], det: { '175/70 R14': 'ELX, HLX, 1.4', '205/70 R15': 'Adventure, Adventure Locker, Adventure Xingu' } },
    { de: 2021, ate: 2021, medidas: ['175/70 R14', '185/60 R15'], conferir: ['205/60 R16'], det: { '175/70 R14': 'ELX, HLX, 1.4', '185/60 R15': 'Cargo' } },
  ] },
  { marca: 'Fiat', modelo: 'Ducato', faixas: [
    { de: 1997, ate: 2017, medidas: [], conferir: ['205/70 R15C', '205/75 R16C'] },
    { de: 2018, ate: 2018, medidas: [], conferir: ['205/70 R15C', '205/75 R16C', '215/75 R16C'] },
    { de: 2019, ate: 2022, medidas: [], conferir: ['215/75 R16C'] },
    { de: 2023, ate: 2026, medidas: [], conferir: ['225/75 R16C'] },
  ] },
  { marca: 'Fiat', modelo: 'Fastback', apelidos: ['Fastback Audace', 'Fastback Impetus', 'Fastback Limited Edition', 'Fastback Limited Edition Powered by Abarth', 'Fastback Abarth'], faixas: [
    { de: 2022, ate: 2026, medidas: ['205/50 R17', '215/45 R18'], conferir: [], det: { '205/50 R17': 'Audace, T200, Smart Drive', '215/45 R18': 'Impetus, Limited Edition, Limited Edition Powered by Abarth' } },
  ] },
  { marca: 'Fiat', modelo: 'Fiorino', apelidos: ['Fiorino Furgão', 'Fiorino Endurance'], faixas: [
    { de: 1990, ate: 2013, medidas: ['165/70 R13'], conferir: [], det: { '165/70 R13': 'Fiorino Furgão' } },
    { de: 2014, ate: 2026, medidas: ['175/70 R14'], conferir: [], det: { '175/70 R14': 'Fiorino Furgão, Fiorino Endurance' } },
  ] },
  { marca: 'Fiat', modelo: 'Idea', apelidos: ['Idea Adventure', 'Idea Sporting'], faixas: [
    { de: 2005, ate: 2005, medidas: ['175/70 R14'], conferir: ['195/60 R15', '205/55 R16'], det: { '175/70 R14': 'ELX', '195/60 R15': 'HLX, ELX' } },
    { de: 2006, ate: 2009, medidas: ['175/70 R14', '205/70 R15'], conferir: ['195/60 R15', '205/55 R16'], det: { '175/70 R14': 'ELX', '195/60 R15': 'HLX, ELX', '205/70 R15': 'Adventure, Adventure Locker' } },
    { de: 2010, ate: 2010, medidas: ['175/70 R14', '195/60 R15', '205/70 R15', '195/55 R16'], conferir: ['205/55 R16'], det: { '175/70 R14': 'ELX', '195/60 R15': 'HLX, ELX, Attractive, Essence', '205/70 R15': 'Adventure, Adventure Locker', '195/55 R16': 'Sporting' } },
    { de: 2011, ate: 2016, medidas: ['195/60 R15', '205/70 R15', '195/55 R16'], conferir: [], det: { '195/60 R15': 'Attractive, Essence', '205/70 R15': 'Adventure, Adventure Locker', '195/55 R16': 'Sporting' } },
  ] },
  { marca: 'Fiat', modelo: 'Linea', apelidos: ['Linea T-Jet', 'Linea Absolute'], faixas: [
    { de: 2008, ate: 2016, medidas: ['195/65 R15', '205/55 R16', '205/50 R17'], conferir: [], det: { '195/65 R15': 'LX, HLX, Essence', '205/55 R16': 'HLX, Absolute, Essence', '205/50 R17': 'T-Jet, Absolute, Essence' } },
  ] },
  { marca: 'Fiat', modelo: 'Marea', apelidos: ['Marea Weekend', 'Marea Turbo'], faixas: [
    { de: 1998, ate: 2007, medidas: ['185/65 R14', '195/55 R15', '195/60 R15'], conferir: [], det: { '195/55 R15': 'HLX', '195/60 R15': 'SX, ELX, HLX' } },
  ] },
  { marca: 'Fiat', modelo: 'Mobi', apelidos: ['Mobi Like', 'Mobi Trekking', 'Mobi Easy', 'Mobi Drive', 'Mobi Way'], faixas: [
    { de: 2016, ate: 2018, medidas: ['165/70 R13', '175/65 R14'], conferir: [], det: { '165/70 R13': 'Easy', '175/65 R14': 'Easy On, Like, Drive' } },
    { de: 2019, ate: 2025, medidas: ['175/65 R14'], conferir: ['165/70 R13'], det: { '175/65 R14': 'Like, Drive, Trekking' } },
    { de: 2026, ate: 2026, medidas: ['175/65 R14'], conferir: [], det: { '175/65 R14': 'Like, Drive, Trekking' } },
  ] },
  { marca: 'Fiat', modelo: 'Palio', apelidos: ['Palio Fire', 'Palio Fire Way', 'Novo Palio', 'Palio Attractive', 'Palio Sporting', 'Palio 1.8R'], faixas: [
    { de: 1996, ate: 2011, medidas: ['175/65 R14', '185/60 R14'], conferir: ['165/70 R13', '175/70 R13'], det: { '165/70 R13': 'Fire, ELX 1.0', '175/65 R14': 'ELX, HLX, Weekend', '185/60 R14': '1.8R, Sporting' } },
    { de: 2012, ate: 2013, medidas: ['175/65 R14', '175/70 R14', '185/65 R14', '185/60 R15', '205/70 R15', '195/55 R16'], conferir: ['165/70 R13'], det: { '175/65 R14': 'Attractive 1.0, Attractive 1.4', '185/60 R15': 'Essence 1.6', '195/55 R16': 'Sporting 1.6' } },
    { de: 2014, ate: 2016, medidas: ['165/70 R13', '175/65 R14', '175/70 R14', '185/65 R14', '185/60 R15', '195/55 R16'], conferir: [], det: { '165/70 R13': 'Fire', '175/65 R14': 'Attractive 1.0, Attractive 1.4, Fire, Fire Way', '185/60 R15': 'Essence 1.6', '195/55 R16': 'Sporting 1.6' } },
    { de: 2017, ate: 2017, medidas: ['165/70 R13', '175/65 R14', '185/60 R15', '195/55 R16'], conferir: ['175/70 R14'], det: { '165/70 R13': 'Fire', '175/65 R14': 'Attractive 1.0, Attractive 1.4, Fire, Fire Way', '185/60 R15': 'Essence 1.6', '195/55 R16': 'Sporting 1.6' } },
  ] },
  { marca: 'Fiat', modelo: 'Palio Weekend', apelidos: ['Weekend', 'Palio Weekend Adventure', 'Palio Adventure', 'Weekend Adventure', 'Weekend Trekking'], faixas: [
    { de: 1997, ate: 1998, medidas: ['175/65 R14'], conferir: [], det: { '175/65 R14': 'Weekend' } },
    { de: 1999, ate: 2004, medidas: ['175/65 R14', '175/80 R14'], conferir: [], det: { '175/65 R14': 'Weekend', '175/80 R14': 'Adventure' } },
    { de: 2005, ate: 2007, medidas: ['175/70 R14', '175/80 R14'], conferir: ['185/65 R14'], det: { '175/70 R14': 'ELX, Trekking, Attractive', '175/80 R14': 'Adventure' } },
    { de: 2008, ate: 2008, medidas: ['175/70 R14', '175/80 R14', '205/70 R15'], conferir: ['185/65 R14'], det: { '175/70 R14': 'ELX, Trekking, Attractive', '175/80 R14': 'Adventure', '205/70 R15': 'Adventure, Adventure Locker' } },
    { de: 2009, ate: 2014, medidas: ['175/70 R14', '205/70 R15'], conferir: ['185/65 R14'], det: { '175/70 R14': 'ELX, Trekking, Attractive', '205/70 R15': 'Adventure, Adventure Locker' } },
    { de: 2015, ate: 2016, medidas: ['175/70 R14', '205/60 R16'], conferir: ['185/65 R14'], det: { '175/70 R14': 'ELX, Trekking, Attractive', '205/60 R16': 'Adventure' } },
    { de: 2017, ate: 2020, medidas: ['205/60 R16'], conferir: ['175/70 R14'], det: { '175/70 R14': 'Attractive, Trekking', '205/60 R16': 'Adventure' } },
  ] },
  { marca: 'Fiat', modelo: 'Pulse', apelidos: ['Pulse Drive', 'Pulse Audace', 'Pulse Impetus', 'Pulse Abarth'], faixas: [
    { de: 2021, ate: 2021, medidas: ['195/60 R16', '205/50 R17'], conferir: [], det: { '195/60 R16': 'Drive, Audace', '205/50 R17': 'Impetus' } },
    { de: 2022, ate: 2023, medidas: ['195/60 R16', '205/50 R17', '215/50 R17'], conferir: [], det: { '195/60 R16': 'Drive, Audace', '205/50 R17': 'Impetus', '215/50 R17': 'Pulse Abarth' } },
    { de: 2024, ate: 2026, medidas: ['195/60 R16', '205/50 R17', '215/45 R18'], conferir: ['215/50 R17'], det: { '195/60 R16': 'Drive, Audace', '205/50 R17': 'Impetus', '215/50 R17': 'Pulse Abarth', '215/45 R18': 'Pulse Abarth' } },
  ] },
  { marca: 'Fiat', modelo: 'Punto', apelidos: ['Punto T-Jet', 'Punto Blackmotion', 'Punto Sporting'], faixas: [
    { de: 2007, ate: 2012, medidas: ['205/50 R17'], conferir: ['195/60 R15', '195/55 R16'], det: { '195/60 R15': 'Essence, ELX, HLX', '195/55 R16': 'Sporting, HLX', '205/50 R17': 'T-Jet' } },
    { de: 2013, ate: 2017, medidas: ['185/60 R15', '195/60 R15', '195/55 R16', '205/50 R17'], conferir: [], det: { '185/60 R15': 'Attractive', '195/60 R15': 'Essence', '195/55 R16': 'Sporting, Blackmotion, Essence', '205/50 R17': 'T-Jet' } },
  ] },
  { marca: 'Fiat', modelo: 'Scudo', faixas: [
    { de: 2022, ate: 2026, medidas: [], conferir: ['215/65 R16C'] },
  ] },
  { marca: 'Fiat', modelo: 'Siena', apelidos: ['Grand Siena', 'Siena Fire', 'Siena EL'], faixas: [
    { de: 1997, ate: 2011, medidas: ['175/65 R14'], conferir: ['165/70 R13', '185/65 R14'], det: { '165/70 R13': 'Fire', '185/65 R14': 'EL, HLX' } },
    { de: 2012, ate: 2012, medidas: ['175/65 R14'], conferir: ['165/70 R13', '185/65 R14', '185/60 R15', '195/55 R16'], det: { '165/70 R13': 'Fire', '175/65 R14': 'Grand Siena Attractive', '185/65 R14': 'EL, HLX, Grand Siena', '185/60 R15': 'Grand Siena Essence', '195/55 R16': 'Grand Siena Essence' } },
    { de: 2013, ate: 2021, medidas: [], conferir: ['175/65 R14', '185/65 R14', '185/60 R15', '195/55 R16'], det: { '175/65 R14': 'Grand Siena Attractive', '185/65 R14': 'Grand Siena', '185/60 R15': 'Grand Siena Essence', '195/55 R16': 'Grand Siena Essence' } },
  ] },
  { marca: 'Fiat', modelo: 'Stilo', apelidos: ['Stilo Abarth', 'Stilo Sporting', 'Stilo Blackmotion'], faixas: [
    { de: 2002, ate: 2010, medidas: ['195/65 R15', '205/55 R16', '215/50 R17'], conferir: ['205/55 R17'], det: { '195/65 R15': 'Attractive, 1.8', '205/55 R16': '1.8 Flex, Attractive, Abarth', '215/50 R17': 'Sporting, Blackmotion' } },
  ] },
  { marca: 'Fiat', modelo: 'Strada', apelidos: ['Strada Working', 'Strada Trekking', 'Strada Adventure', 'Strada Sporting', 'Nova Strada', 'Strada Freedom', 'Strada Volcano', 'Strada Ranch'], faixas: [
    { de: 1998, ate: 2007, medidas: ['175/70 R14'], conferir: ['175/80 R14'], det: { '175/70 R14': 'Working, Trekking' } },
    { de: 2008, ate: 2009, medidas: ['175/70 R14'], conferir: ['175/80 R14', '205/70 R15'], det: { '175/70 R14': 'Working, Trekking', '205/70 R15': 'Adventure, Adventure Locker' } },
    { de: 2010, ate: 2012, medidas: ['175/70 R14'], conferir: ['175/80 R14', '205/70 R15', '185/55 R16'], det: { '175/70 R14': 'Working, Trekking', '205/70 R15': 'Adventure, Adventure Locker', '185/55 R16': 'Sporting' } },
    { de: 2013, ate: 2013, medidas: ['175/70 R14'], conferir: ['175/80 R14', '205/70 R15'], det: { '175/70 R14': 'Working, Trekking', '205/70 R15': 'Adventure, Adventure Locker' } },
    { de: 2014, ate: 2019, medidas: ['175/70 R14', '205/70 R15'], conferir: ['175/80 R14', '205/60 R16'], det: { '175/70 R14': 'Working, Trekking', '205/70 R15': 'Adventure, Adventure Locker' } },
    { de: 2020, ate: 2020, medidas: ['175/70 R14', '205/60 R15', '205/70 R15', '205/55 R16'], conferir: ['175/80 R14', '195/65 R15', '205/60 R16'], det: { '175/70 R14': 'Working, Trekking', '195/65 R15': 'Freedom', '205/60 R15': 'Endurance, Freedom, Volcano', '205/70 R15': 'Adventure, Adventure Locker', '205/55 R16': 'Volcano', '205/60 R16': 'Ranch, Ultra' } },
    { de: 2021, ate: 2021, medidas: ['175/70 R14', '205/60 R15', '205/55 R16', '205/60 R16'], conferir: ['195/65 R15', '205/70 R15'], det: { '195/65 R15': 'Freedom', '205/60 R15': 'Endurance, Freedom, Volcano', '205/55 R16': 'Volcano', '205/60 R16': 'Ranch, Ultra' } },
    { de: 2022, ate: 2022, medidas: ['205/60 R15', '205/55 R16', '205/60 R16'], conferir: ['175/70 R14', '195/65 R15', '205/70 R15'], det: { '195/65 R15': 'Freedom', '205/60 R15': 'Endurance, Freedom, Volcano', '205/55 R16': 'Volcano', '205/60 R16': 'Ranch, Ultra' } },
    { de: 2023, ate: 2024, medidas: ['205/60 R15', '205/55 R16'], conferir: ['175/70 R14', '195/65 R15', '205/60 R16'], det: { '195/65 R15': 'Freedom', '205/60 R15': 'Endurance, Freedom, Volcano', '205/55 R16': 'Volcano', '205/60 R16': 'Ranch, Ultra' } },
    { de: 2025, ate: 2026, medidas: ['205/60 R15', '205/55 R16'], conferir: ['195/65 R15', '205/60 R16'], det: { '195/65 R15': 'Freedom', '205/60 R15': 'Endurance, Freedom, Volcano', '205/55 R16': 'Volcano', '205/60 R16': 'Ranch, Ultra' } },
  ] },
  { marca: 'Fiat', modelo: 'Tempra', apelidos: ['Tempra Turbo', 'Tempra SW', 'Tempra Stile'], faixas: [
    { de: 1991, ate: 1999, medidas: ['185/65 R14', '195/60 R14', '195/55 R15'], conferir: ['195/60 R15'], det: { '185/65 R14': '8v, 16v, SW', '195/60 R14': 'Turbo, 16v', '195/55 R15': 'Stile Turbo, HLX 16v, 16v' } },
  ] },
  { marca: 'Fiat', modelo: 'Tipo', apelidos: ['Tipo 1.6', 'Tipo SLX', 'Sedicivalvole'], faixas: [
    { de: 1993, ate: 1993, medidas: ['175/65 R14'], conferir: [], det: { '175/65 R14': '1.6 i.e., 1.6 mpi' } },
    { de: 1994, ate: 1996, medidas: ['175/65 R14', '185/65 R14', '195/60 R14'], conferir: [], det: { '175/65 R14': '1.6 i.e., 1.6 mpi', '185/65 R14': 'SLX 2.0', '195/60 R14': '2.0 16v, Sedicivalvole' } },
    { de: 1997, ate: 1997, medidas: ['175/65 R14'], conferir: [], det: { '175/65 R14': '1.6 i.e., 1.6 mpi' } },
  ] },
  { marca: 'Fiat', modelo: 'Toro', apelidos: ['Toro Endurance', 'Toro Freedom', 'Toro Volcano', 'Toro Ranch', 'Toro Ultra'], faixas: [
    { de: 2016, ate: 2020, medidas: ['215/65 R16', '225/70 R16', '225/60 R17', '225/65 R17', '225/60 R18'], conferir: [], det: { '215/65 R16': 'Endurance', '225/70 R16': 'Freedom diesel, Volcano diesel', '225/60 R17': 'Freedom', '225/65 R17': 'Ranch, Ultra', '225/60 R18': 'Volcano' } },
    { de: 2021, ate: 2021, medidas: ['215/65 R16', '225/60 R17', '225/65 R17', '225/60 R18'], conferir: ['225/70 R16'], det: { '215/65 R16': 'Endurance', '225/60 R17': 'Freedom', '225/65 R17': 'Ranch, Ultra', '225/60 R18': 'Volcano' } },
    { de: 2022, ate: 2026, medidas: ['215/65 R16', '225/60 R17', '225/65 R17', '225/60 R18'], conferir: [], det: { '215/65 R16': 'Endurance', '225/60 R17': 'Freedom', '225/65 R17': 'Ranch, Ultra', '225/60 R18': 'Volcano' } },
  ] },
  { marca: 'Fiat', modelo: 'Uno', apelidos: ['Uno Mille', 'Mille Fire', 'Mille Economy', 'Uno Way', 'Novo Uno', 'Uno Vivace', 'Uno Sporting', 'Uno Drive'], faixas: [
    { de: 1990, ate: 1995, medidas: [], conferir: ['155/70 R13'] },
    { de: 1996, ate: 2009, medidas: ['145/80 R13', '165/70 R13', '175/70 R13'], conferir: [], det: { '145/80 R13': 'Uno', '165/70 R13': 'Mille Fire, Mille Economy', '175/70 R13': 'Mille Way, Way' } },
    { de: 2010, ate: 2013, medidas: ['145/80 R13', '165/70 R13', '175/70 R13', '175/65 R14', '175/70 R14', '185/60 R15'], conferir: [], det: { '145/80 R13': 'Uno', '165/70 R13': 'Mille Fire, Mille Economy, Vivace 1.0', '175/70 R13': 'Mille Way, Way', '175/65 R14': 'Attractive, Vivace', '175/70 R14': 'Way 1.0, Way 1.4', '185/60 R15': 'Sporting 1.4' } },
    { de: 2014, ate: 2015, medidas: ['175/65 R14', '175/70 R14', '185/60 R15'], conferir: ['165/70 R13', '175/70 R13'], det: { '165/70 R13': 'Vivace 1.0', '175/65 R14': 'Attractive, Vivace', '175/70 R14': 'Way 1.0, Way 1.4', '185/60 R15': 'Sporting 1.4' } },
    { de: 2016, ate: 2016, medidas: ['175/65 R14', '175/70 R14', '185/60 R15'], conferir: ['165/70 R13'], det: { '165/70 R13': 'Vivace 1.0', '175/65 R14': 'Attractive, Vivace', '175/70 R14': 'Way 1.0, Way 1.4', '185/60 R15': 'Sporting 1.4' } },
    { de: 2017, ate: 2021, medidas: ['175/65 R14', '175/70 R14', '185/60 R15'], conferir: ['165/70 R13'], det: { '175/65 R14': 'Drive 1.0, Attractive, Ciao', '175/70 R14': 'Way 1.0, Way 1.3', '185/60 R15': 'Sporting 1.3' } },
  ] },
  { marca: 'Ford', modelo: 'Belina', apelidos: ['Belina II', 'Del Rey Belina', 'Belina Ghia', 'Belina Scala'], faixas: [
    { de: 1990, ate: 1991, medidas: [], conferir: ['185/70 R13', '195/60 R14'], det: { '195/60 R14': 'Ghia, GLX' } },
  ] },
  { marca: 'Ford', modelo: 'Bronco Sport', apelidos: ['Bronco', 'Novo Bronco Sport'], faixas: [
    { de: 2021, ate: 2026, medidas: ['225/65 R17'], conferir: [], det: { '225/65 R17': 'Wildtrak, Badlands' } },
  ] },
  { marca: 'Ford', modelo: 'Del Rey', apelidos: ['Del Rey Ghia', 'Del Rey GLX', 'Del Rey Ouro'], faixas: [
    { de: 1990, ate: 1991, medidas: [], conferir: ['185/70 R13', '195/60 R14'], det: { '185/70 R13': 'L, GL', '195/60 R14': 'GLX, Ghia' } },
  ] },
  { marca: 'Ford', modelo: 'Escort', apelidos: ['Escort Hobby', 'Escort Zetec', 'Escort SW', 'Escort XR3', 'Escort Ghia', 'Escort conversível'], faixas: [
    { de: 1990, ate: 1992, medidas: ['155 R13', '175/70 R13', '185/60 R14'], conferir: [], det: { '155 R13': 'L', '175/70 R13': 'GL', '185/60 R14': 'Ghia' } },
    { de: 1993, ate: 1996, medidas: [], conferir: ['175/70 R13', '185/60 R14'], det: { '175/70 R13': 'L, GL, Ghia', '185/60 R14': 'XR3' } },
    { de: 1997, ate: 2003, medidas: ['185/65 R14'], conferir: [], det: { '185/65 R14': 'GL, GLX, SW' } },
  ] },
  { marca: 'Ford', modelo: 'F-150', apelidos: ['Ford F-150'], faixas: [
    { de: 2023, ate: 2024, medidas: [], conferir: ['275/60 R20', '275/65 R20'], det: { '275/60 R20': 'Lariat, Platinum', '275/65 R20': 'Lariat, Platinum' } },
  ] },
  { marca: 'Ford', modelo: 'Fiesta', apelidos: ['Fiesta Rocam', 'Fiesta Sedan', 'New Fiesta', 'Fiesta Titanium', 'Fiesta Street'], faixas: [
    { de: 1996, ate: 2001, medidas: [], conferir: ['165/70 R13', '175/70 R13'] },
    { de: 2002, ate: 2007, medidas: ['175/65 R14'], conferir: ['165/70 R13', '175/70 R13', '195/50 R15', '195/45 R16'], det: { '175/65 R14': '1.0 Rocam, 1.6 Rocam, Sedan', '195/50 R15': 'Class, Trail' } },
    { de: 2008, ate: 2010, medidas: ['175/65 R14'], conferir: ['195/50 R15', '195/45 R16'], det: { '175/65 R14': '1.0 Rocam, 1.6 Rocam, Sedan', '195/50 R15': 'Class, Trail' } },
    { de: 2011, ate: 2014, medidas: ['175/65 R14', '195/55 R15', '195/50 R16'], conferir: ['185/60 R15', '185/65 R15', '195/50 R15', '195/45 R16'], det: { '175/65 R14': '1.0 Rocam, 1.6 Rocam, Sedan', '185/65 R15': 'S', '195/50 R15': 'Class, Trail', '195/55 R15': 'SE, Sedan SE', '195/50 R16': 'Titanium' } },
    { de: 2015, ate: 2019, medidas: ['195/55 R15', '195/50 R16'], conferir: ['185/60 R15', '185/65 R15'], det: { '185/65 R15': 'S', '195/55 R15': 'SE, Sedan SE', '195/50 R16': 'Titanium' } },
  ] },
  { marca: 'Ford', modelo: 'Ka', apelidos: ['Ka Sedan', 'Novo Ka', 'Ka Freestyle'], faixas: [
    { de: 1997, ate: 2007, medidas: ['165/70 R13'], conferir: ['185/60 R14'], det: { '185/60 R14': 'XR, GL Image 1.6' } },
    { de: 2008, ate: 2013, medidas: ['165/70 R13', '175/65 R14'], conferir: [] },
    { de: 2014, ate: 2014, medidas: ['175/65 R14', '195/55 R15'], conferir: ['185/60 R15'], det: { '175/65 R14': 'S, SE', '195/55 R15': 'SEL, Titanium' } },
    { de: 2015, ate: 2015, medidas: ['175/65 R14', '195/55 R15'], conferir: ['165/70 R13', '185/60 R15'], det: { '175/65 R14': 'S, SE', '195/55 R15': 'SEL, Titanium' } },
    { de: 2016, ate: 2020, medidas: ['175/65 R14', '195/55 R15'], conferir: ['165/70 R14', '185/60 R15'], det: { '175/65 R14': 'S, SE', '195/55 R15': 'SEL, Titanium' } },
    { de: 2021, ate: 2021, medidas: ['175/65 R14', '195/55 R15'], conferir: ['185/60 R15'], det: { '175/65 R14': 'S, SE', '195/55 R15': 'SEL, Titanium' } },
  ] },
  { marca: 'Ford', modelo: 'Maverick', apelidos: ['Maverick Lariat', 'Maverick Tremor', 'Maverick Hybrid'], faixas: [
    { de: 2022, ate: 2024, medidas: ['225/65 R17', '225/60 R18'], conferir: [], det: { '225/65 R17': 'Lariat FX4', '225/60 R18': 'Lariat Hybrid' } },
    { de: 2025, ate: 2026, medidas: ['225/65 R17', '235/65 R17', '225/55 R19'], conferir: [], det: { '225/65 R17': 'Lariat Black', '235/65 R17': 'Tremor', '225/55 R19': 'Hybrid, Lariat Black' } },
  ] },
  { marca: 'Ford', modelo: 'Pampa', faixas: [
    { de: 1990, ate: 1997, medidas: [], conferir: ['165/70 R13', '175/70 R13'], det: { '165/70 R13': 'L', '175/70 R13': 'GL, S, 4x4' } },
  ] },
  { marca: 'Ford', modelo: 'Ranger', apelidos: ['Ranger Cabine Dupla', 'Ranger XL', 'Ranger XLS', 'Ranger XLT', 'Ranger Limited', 'Ranger Raptor', 'Nova Ranger'], faixas: [
    { de: 1998, ate: 2003, medidas: [], conferir: ['225/70 R14', '235/75 R15'], det: { '235/75 R15': 'XL, XLT' } },
    { de: 2004, ate: 2011, medidas: [], conferir: ['235/75 R15', '245/70 R16'], det: { '235/75 R15': 'XL', '245/70 R16': 'XLT, Limited' } },
    { de: 2012, ate: 2012, medidas: ['255/70 R16', '265/65 R17'], conferir: ['235/75 R15', '245/70 R16'], det: { '235/75 R15': 'XL', '245/70 R16': 'XLT, Limited', '255/70 R16': 'XL', '265/65 R17': 'XLS, XLT' } },
    { de: 2013, ate: 2013, medidas: ['245/70 R16', '255/70 R16', '265/65 R17'], conferir: ['235/75 R15'], det: { '255/70 R16': 'XL', '265/65 R17': 'XLS, XLT' } },
    { de: 2014, ate: 2015, medidas: ['255/70 R16', '265/65 R17'], conferir: ['235/75 R15', '245/70 R16'], det: { '255/70 R16': 'XL', '265/65 R17': 'XLS, XLT' } },
    { de: 2016, ate: 2022, medidas: ['255/70 R16', '265/65 R17', '265/60 R18'], conferir: [], det: { '255/70 R16': 'XL', '265/65 R17': 'XLS, XLT', '265/60 R18': 'Limited, Storm' } },
    { de: 2023, ate: 2023, medidas: ['255/70 R16', '265/65 R17', '265/60 R18'], conferir: ['255/55 R20'], det: { '255/70 R16': 'XL', '265/65 R17': 'XLS, XLT', '265/60 R18': 'Limited, Storm' } },
    { de: 2024, ate: 2026, medidas: [], conferir: ['255/70 R17', '285/70 R17', '255/65 R18', '255/55 R20'], det: { '255/70 R17': 'XL, XLS', '285/70 R17': 'Raptor', '255/65 R18': 'XLT', '255/55 R20': 'Limited' } },
  ] },
  { marca: 'Ford', modelo: 'Royale', apelidos: ['Royale GL', 'Royale Ghia', 'Versailles Royale'], faixas: [
    { de: 1992, ate: 1996, medidas: [], conferir: ['185/65 R14', '195/60 R14'] },
  ] },
  { marca: 'Ford', modelo: 'Territory', apelidos: ['Novo Territory'], faixas: [
    { de: 2020, ate: 2023, medidas: ['235/55 R17', '235/50 R18'], conferir: [], det: { '235/55 R17': 'SEL', '235/50 R18': 'Titanium' } },
    { de: 2024, ate: 2026, medidas: ['235/50 R19'], conferir: [], det: { '235/50 R19': 'Titanium' } },
  ] },
  { marca: 'Ford', modelo: 'Transit', faixas: [
    { de: 2009, ate: 2014, medidas: [], conferir: ['215/75 R16C'] },
    { de: 2022, ate: 2026, medidas: ['235/65 R16C'], conferir: [], det: { '235/65 R16C': 'Minibus, Furgão' } },
  ] },
  { marca: 'Ford', modelo: 'Verona', apelidos: ['Verona LX', 'Verona GLX', 'Verona Ghia', 'Verona S'], faixas: [
    { de: 1990, ate: 1992, medidas: [], conferir: ['175/70 R13'], det: { '175/70 R13': 'LX, GLX' } },
    { de: 1994, ate: 1996, medidas: ['175/70 R13', '185/60 R14'], conferir: [], det: { '175/70 R13': 'GL, LX, GLX', '185/60 R14': 'Ghia, S' } },
  ] },
  { marca: 'Ford', modelo: 'Versailles', apelidos: ['Versailles GL', 'Versailles Ghia'], faixas: [
    { de: 1991, ate: 1996, medidas: ['185/65 R14', '195/60 R14'], conferir: [], det: { '185/65 R14': 'GL', '195/60 R14': 'GL 2.0, Ghia' } },
  ] },
  { marca: 'GAC', modelo: 'GS3', apelidos: ['GAC GS3'], faixas: [
    { de: 2025, ate: 2026, medidas: ['225/55 R18', '235/45 R19'], conferir: [], det: { '225/55 R18': 'Premium', '235/45 R19': 'Elite' } },
  ] },
  { marca: 'GAC', modelo: 'GS4', apelidos: ['GAC GS4', 'GS4 Hybrid'], faixas: [
    { de: 2025, ate: 2026, medidas: ['235/60 R18', '235/55 R19'], conferir: [], det: { '235/60 R18': 'Premium, Hybrid Premium', '235/55 R19': 'Elite, Hybrid Elite' } },
  ] },
  { marca: 'GWM', modelo: 'Haval H6', apelidos: ['Haval H6 HEV', 'Haval H6 PHEV', 'Haval H6 GT', 'H6 GT'], faixas: [
    { de: 2023, ate: 2025, medidas: ['225/55 R19', '235/55 R19'], conferir: [], det: { '225/55 R19': 'HEV, HEV One, PHEV19', '235/55 R19': 'PHEV34, Premium PHEV AWD, GT' } },
    { de: 2026, ate: 2026, medidas: ['225/60 R18', '235/55 R19'], conferir: [], det: { '225/60 R18': 'HEV2', '235/55 R19': 'PHEV19, PHEV35, GT' } },
  ] },
  { marca: 'GWM', modelo: 'Haval H9', apelidos: ['Haval H9 Exclusive'], faixas: [
    { de: 2025, ate: 2026, medidas: ['265/55 R19'], conferir: [], det: { '265/55 R19': 'Exclusive' } },
  ] },
  { marca: 'Honda', modelo: 'City', apelidos: ['City Hatch', 'City Hatchback', 'Novo City', 'City Touring'], faixas: [
    { de: 2009, ate: 2014, medidas: [], conferir: ['175/65 R15', '185/55 R16'], det: { '175/65 R15': 'LX, LXL', '185/55 R16': 'EX, EXL' } },
    { de: 2015, ate: 2021, medidas: [], conferir: ['185/60 R15', '185/55 R16'], det: { '185/60 R15': 'DX, LX', '185/55 R16': 'EX, EXL' } },
    { de: 2022, ate: 2026, medidas: ['185/55 R16'], conferir: [], det: { '185/55 R16': 'EX, EXL, Touring' } },
  ] },
  { marca: 'Honda', modelo: 'Civic', apelidos: ['Civic G6', 'Civic G7', 'Civic G8', 'Civic G9', 'Civic G10', 'Civic G11', 'Civic Si', 'Civic Type R', 'Civic Touring', 'Civic hibrido', 'New Civic'], faixas: [
    { de: 1996, ate: 2000, medidas: [], conferir: ['175/70 R14', '185/65 R14', '195/55 R15'], det: { '175/70 R14': 'LX', '185/65 R14': 'LX, LXL', '195/55 R15': 'EX' } },
    { de: 2001, ate: 2003, medidas: [], conferir: ['185/65 R15'], det: { '185/65 R15': 'LX, LXL, EX' } },
    { de: 2004, ate: 2005, medidas: ['195/60 R15'], conferir: [], det: { '195/60 R15': 'LX, LXL, EX' } },
    { de: 2006, ate: 2006, medidas: ['195/60 R15', '205/55 R16'], conferir: ['215/45 R17'], det: { '195/60 R15': 'LX, LXL, EX', '205/55 R16': 'LXS, LXL, EXS', '215/45 R17': 'Si' } },
    { de: 2007, ate: 2011, medidas: ['205/55 R16'], conferir: ['215/45 R17'], det: { '205/55 R16': 'LXS, LXL, EXS', '215/45 R17': 'Si' } },
    { de: 2012, ate: 2016, medidas: ['205/55 R16'], conferir: ['205/50 R17', '225/40 R18'], det: { '205/55 R16': 'LXS, LXR', '205/50 R17': 'LXR, EXR', '225/40 R18': 'Si' } },
    { de: 2017, ate: 2017, medidas: ['205/55 R16', '205/50 R17', '215/50 R17', '225/40 R18'], conferir: ['235/40 R18'], det: { '215/50 R17': 'Sport, EX, EXL', '235/40 R18': 'Si' } },
    { de: 2018, ate: 2021, medidas: ['215/50 R17', '235/40 R18'], conferir: [], det: { '215/50 R17': 'Sport, EX, EXL', '235/40 R18': 'Si' } },
    { de: 2023, ate: 2026, medidas: ['215/50 R17'], conferir: ['265/30 R19'], det: { '215/50 R17': 'Touring e:HEV', '265/30 R19': 'Type R' } },
  ] },
  { marca: 'Honda', modelo: 'Fit', apelidos: ['Old Fit', 'Fit Twist', 'Fit Personal', 'Novo Fit'], faixas: [
    { de: 2003, ate: 2008, medidas: [], conferir: ['175/65 R14'], det: { '175/65 R14': 'LX, LXL' } },
    { de: 2009, ate: 2014, medidas: [], conferir: ['175/65 R15', '185/55 R16'], det: { '175/65 R15': 'LX, LXL', '185/55 R16': 'EX, EXL, Twist' } },
    { de: 2015, ate: 2021, medidas: [], conferir: ['185/60 R15', '185/55 R16'], det: { '185/60 R15': 'DX, LX, Personal', '185/55 R16': 'EX, EXL' } },
  ] },
  { marca: 'Honda', modelo: 'HR-V', apelidos: ['New HR-V', 'Novo HR-V', 'HR-V Touring'], faixas: [
    { de: 2015, ate: 2022, medidas: ['215/60 R16', '215/55 R17'], conferir: [], det: { '215/60 R16': 'LX', '215/55 R17': 'EX, EXL, Touring' } },
    { de: 2023, ate: 2026, medidas: ['215/60 R17'], conferir: [], det: { '215/60 R17': 'EX, EXL, Advance' } },
  ] },
  { marca: 'Hyundai', modelo: 'Creta', apelidos: ['Novo Creta', 'Creta N Line'], faixas: [
    { de: 2017, ate: 2020, medidas: ['205/65 R16', '215/60 R17'], conferir: [], det: { '205/65 R16': 'Attitude, Pulse, Smart Plus', '215/60 R17': 'Pulse Plus, Prestige' } },
    { de: 2021, ate: 2021, medidas: ['205/65 R16', '215/60 R17'], conferir: ['215/55 R18'], det: { '205/65 R16': 'Attitude, Pulse, Smart Plus', '215/60 R17': 'Pulse Plus, Prestige' } },
    { de: 2022, ate: 2026, medidas: ['205/65 R16', '215/60 R17', '215/55 R18'], conferir: [], det: { '205/65 R16': 'Comfort, Limited, Action', '215/60 R17': 'Platinum, N Line', '215/55 R18': 'Ultimate' } },
  ] },
  { marca: 'Hyundai', modelo: 'HB20', apelidos: ['HB20S', 'Novo HB20', 'HB20X'], faixas: [
    { de: 2012, ate: 2018, medidas: ['175/70 R14', '185/60 R15'], conferir: [], det: { '175/70 R14': 'Comfort, 1.0', '185/60 R15': 'Comfort Plus, Premium, 1.6' } },
    { de: 2019, ate: 2019, medidas: ['175/70 R14', '185/60 R15', '195/55 R16'], conferir: [], det: { '175/70 R14': 'Comfort, 1.0, Sense', '185/60 R15': 'Comfort Plus, Premium, 1.6, Evolution', '195/55 R16': 'Platinum, Platinum Plus' } },
    { de: 2020, ate: 2020, medidas: ['175/70 R14', '185/60 R15', '195/55 R16'], conferir: [], det: { '175/70 R14': 'Sense, Comfort', '185/60 R15': 'Comfort Plus, Evolution', '195/55 R16': 'Platinum, Platinum Plus' } },
    { de: 2021, ate: 2025, medidas: ['175/70 R14', '185/60 R15', '195/55 R16'], conferir: ['195/60 R16'], det: { '175/70 R14': 'Sense, Comfort', '185/60 R15': 'Comfort Plus, Evolution', '195/55 R16': 'Platinum, Platinum Plus' } },
    { de: 2026, ate: 2026, medidas: ['175/70 R14', '185/60 R15', '195/55 R16'], conferir: [], det: { '175/70 R14': 'Sense, Comfort', '185/60 R15': 'Comfort Plus, Evolution', '195/55 R16': 'Platinum, Platinum Plus' } },
  ] },
  { marca: 'Hyundai', modelo: 'HR', apelidos: ['Hyundai HR', 'H-100 Truck'], faixas: [
    { de: 2005, ate: 2009, medidas: ['155 R12C', '195/70 R15C'], conferir: [], det: { '155 R12C': 'atrás', '195/70 R15C': 'na frente' } },
    { de: 2010, ate: 2020, medidas: [], conferir: ['155 R12C', '205/70 R15C'], det: { '155 R12C': 'atrás', '205/70 R15C': 'na frente' } },
    { de: 2021, ate: 2026, medidas: [], conferir: ['155 R12C', '195/70 R15C'], det: { '155 R12C': 'atrás', '195/70 R15C': 'na frente' } },
  ] },
  { marca: 'Iveco', modelo: 'Daily', apelidos: ['Iveco Daily', 'EcoDaily', 'Daily Hi-Matic'], faixas: [
    { de: 1998, ate: 2001, medidas: [], conferir: ['195/75 R16C', '205/75 R16C'] },
    { de: 2002, ate: 2003, medidas: [], conferir: ['195/75 R16C', '205/75 R16C', '225/75 R16C'] },
    { de: 2004, ate: 2005, medidas: [], conferir: ['195/75 R16C', '205/75 R16C', '225/75 R16C', '215/75 R17.5'] },
    { de: 2006, ate: 2007, medidas: [], conferir: ['195/75 R16C', '205/75 R16C', '215/75 R17.5'] },
    { de: 2008, ate: 2008, medidas: [], conferir: ['195/75 R16C', '205/75 R16C', '225/75 R16C', '215/75 R17.5'], det: { '225/75 R16C': '35S14, 35-150, 35-160' } },
    { de: 2009, ate: 2009, medidas: [], conferir: ['195/75 R16C', '205/75 R16C', '225/75 R16C'], det: { '225/75 R16C': '35S14, 35-150, 35-160' } },
    { de: 2010, ate: 2017, medidas: [], conferir: ['225/75 R16C'], det: { '225/75 R16C': '35S14, 35-150, 35-160' } },
    { de: 2018, ate: 2026, medidas: [], conferir: ['205/75 R16C', '225/75 R16C'], det: { '225/75 R16C': '35S14, 35-150, 35-160' } },
  ] },
  { marca: 'Jeep', modelo: 'Commander', apelidos: ['Jeep Commander'], faixas: [
    { de: 2021, ate: 2026, medidas: ['235/55 R18', '235/50 R19'], conferir: [], det: { '235/55 R18': 'Longitude, Limited', '235/50 R19': 'Overland' } },
  ] },
  { marca: 'Jeep', modelo: 'Compass', apelidos: ['Compass Trailhawk', 'Compass Serie S', 'Compass Blackhawk', 'Novo Compass'], faixas: [
    { de: 2012, ate: 2015, medidas: [], conferir: ['215/60 R17', '215/55 R18'], det: { '215/60 R17': 'Sport, Longitude', '215/55 R18': 'Limited' } },
    { de: 2016, ate: 2016, medidas: ['225/60 R17'], conferir: ['215/60 R17', '215/55 R18', '225/55 R18', '235/45 R19'], det: { '215/60 R17': 'Sport, Longitude', '225/60 R17': 'Sport, Trailhawk', '215/55 R18': 'Limited', '225/55 R18': 'Longitude, Limited', '235/45 R19': 'Limited, Serie S, Blackhawk' } },
    { de: 2017, ate: 2017, medidas: ['225/60 R17', '215/55 R18', '225/55 R18', '235/45 R19'], conferir: [], det: { '225/60 R17': 'Sport, Trailhawk', '225/55 R18': 'Longitude, Limited', '235/45 R19': 'Limited, Serie S, Blackhawk' } },
    { de: 2018, ate: 2025, medidas: ['225/60 R17', '225/55 R18', '235/45 R19'], conferir: [], det: { '225/60 R17': 'Sport, Trailhawk', '225/55 R18': 'Longitude, Limited', '235/45 R19': 'Limited, Serie S, Blackhawk' } },
    { de: 2026, ate: 2026, medidas: ['225/60 R17'], conferir: ['225/55 R18', '235/45 R19'], det: { '225/60 R17': 'Sport, Trailhawk', '225/55 R18': 'Longitude, Limited', '235/45 R19': 'Limited, Serie S, Blackhawk' } },
  ] },
  { marca: 'Jeep', modelo: 'Renegade', apelidos: ['Renegade Trailhawk', 'Renegade Willys', 'Renegade Sahara', 'Renegade S'], faixas: [
    { de: 2015, ate: 2015, medidas: ['215/65 R16', '215/60 R17', '225/55 R18'], conferir: [], det: { '215/65 R16': 'Sport', '215/60 R17': 'Longitude, Trailhawk', '225/55 R18': 'Longitude, Limited' } },
    { de: 2016, ate: 2019, medidas: ['215/65 R16', '215/60 R17', '225/55 R18'], conferir: ['235/45 R19'], det: { '215/65 R16': 'Sport', '215/60 R17': 'Longitude, Trailhawk', '225/55 R18': 'Longitude, Limited' } },
    { de: 2020, ate: 2021, medidas: ['215/65 R16', '215/60 R17', '225/55 R18', '235/45 R19'], conferir: [], det: { '215/65 R16': 'Sport', '215/60 R17': 'Longitude, Trailhawk', '225/55 R18': 'Longitude, Limited' } },
    { de: 2022, ate: 2022, medidas: ['215/60 R17', '225/55 R18', '235/45 R19'], conferir: ['215/65 R16'], det: { '215/60 R17': 'Sport, Trailhawk', '225/55 R18': 'Longitude, Sahara', '235/45 R19': 'S, Serie S' } },
    { de: 2023, ate: 2023, medidas: ['215/60 R17', '225/55 R18', '235/45 R19'], conferir: [], det: { '215/60 R17': 'Sport, Trailhawk', '225/55 R18': 'Longitude, Sahara', '235/45 R19': 'S, Serie S' } },
    { de: 2024, ate: 2024, medidas: ['215/60 R17', '225/55 R18', '235/45 R19'], conferir: ['225/65 R17'], det: { '215/60 R17': 'Sport, Trailhawk', '225/55 R18': 'Longitude, Sahara', '235/45 R19': 'S, Serie S' } },
    { de: 2025, ate: 2025, medidas: ['215/60 R17', '225/65 R17', '225/55 R18', '235/45 R19'], conferir: [], det: { '215/60 R17': 'Sport, Trailhawk', '225/65 R17': 'Willys', '225/55 R18': 'Longitude, Sahara', '235/45 R19': 'S' } },
    { de: 2026, ate: 2026, medidas: ['215/60 R17'], conferir: ['225/65 R17', '225/55 R18', '235/45 R19'], det: { '215/60 R17': 'Sport, Trailhawk', '225/65 R17': 'Willys', '225/55 R18': 'Longitude, Sahara', '235/45 R19': 'S' } },
  ] },
  { marca: 'Kia', modelo: 'Bongo K2500', apelidos: ['K2500/Bongo', 'K2500', 'Bongo', 'Kia Bongo', 'Kia K2500'], faixas: [
    { de: 2015, ate: 2026, medidas: ['195 R15'], conferir: [], det: { '195 R15': 'Rodeiro simples' } },
  ] },
  { marca: 'Mercedes-Benz', modelo: 'Sprinter', faixas: [
    { de: 1997, ate: 2012, medidas: ['195/70 R15C', '225/70 R15C'], conferir: [], det: { '195/70 R15C': '413 CDI', '225/70 R15C': '311 CDI, 313 CDI' } },
    { de: 2013, ate: 2019, medidas: [], conferir: ['195/75 R16C', '205/75 R16C', '225/75 R16C'], det: { '205/75 R16C': '415 CDI, 515 CDI' } },
  ] },
  { marca: 'Mitsubishi', modelo: 'L200 Triton', apelidos: ['L200', 'Triton', 'L200 Triton Sport', 'Nova Triton', 'Triton Sport'], faixas: [
    { de: 2007, ate: 2016, medidas: ['265/70 R16'], conferir: [], det: { '265/70 R16': 'HPE, GLS, GLX' } },
    { de: 2017, ate: 2019, medidas: ['225/75 R16', '265/70 R16', '265/65 R17'], conferir: [], det: { '225/75 R16': 'GL, GLX', '265/70 R16': 'GLS, HPE', '265/65 R17': 'HPE-S' } },
    { de: 2020, ate: 2024, medidas: ['225/75 R16', '265/70 R16', '265/65 R17', '265/60 R18'], conferir: [], det: { '225/75 R16': 'GL, GLX', '265/70 R16': 'GLS, HPE', '265/65 R17': 'HPE-S', '265/60 R18': 'HPE, HPE-S, GLS' } },
    { de: 2025, ate: 2025, medidas: ['225/75 R16', '265/70 R16', '265/65 R17', '265/60 R18'], conferir: [], det: { '225/75 R16': 'GL, GLX', '265/70 R16': 'GLS, HPE', '265/65 R17': 'HPE-S, GLS', '265/60 R18': 'HPE, HPE-S, GLS, Katana' } },
    { de: 2026, ate: 2026, medidas: ['265/65 R17', '265/60 R18'], conferir: [], det: { '265/65 R17': 'GLS', '265/60 R18': 'HPE, HPE-S, Katana' } },
  ] },
  { marca: 'Mitsubishi', modelo: 'Pajero Dakar', apelidos: ['Dakar'], faixas: [
    { de: 2009, ate: 2017, medidas: ['265/65 R17'], conferir: [], det: { '265/65 R17': 'Dakar, Dakar HPE' } },
  ] },
  { marca: 'Mitsubishi', modelo: 'Pajero Full', apelidos: ['Pajero', 'Full'], faixas: [
    { de: 2000, ate: 2006, medidas: [], conferir: ['265/70 R16', '265/65 R17'], det: { '265/70 R16': 'GLS, HPE', '265/65 R17': 'GLS, HPE' } },
    { de: 2007, ate: 2012, medidas: ['265/65 R17', '265/60 R18'], conferir: [], det: { '265/65 R17': 'GLS', '265/60 R18': 'HPE' } },
    { de: 2013, ate: 2020, medidas: ['265/60 R18', '265/50 R20'], conferir: [], det: { '265/60 R18': 'HPE', '265/50 R20': 'HPE' } },
  ] },
  { marca: 'Mitsubishi', modelo: 'Pajero Sport', apelidos: ['Pajero', 'Sport'], faixas: [
    { de: 2000, ate: 2011, medidas: [], conferir: ['265/70 R16'], det: { '265/70 R16': 'HPE' } },
    { de: 2019, ate: 2020, medidas: ['265/60 R18'], conferir: [], det: { '265/60 R18': 'HPE, HPE-S' } },
    { de: 2021, ate: 2025, medidas: ['265/60 R18', '265/50 R20'], conferir: [], det: { '265/60 R18': 'HPE, HPE-S', '265/50 R20': 'Legend' } },
  ] },
  { marca: 'Nissan', modelo: 'Frontier', apelidos: ['Frontier Attack', 'Frontier Pro-4X'], faixas: [
    { de: 2017, ate: 2022, medidas: ['255/70 R16', '255/60 R18'], conferir: [], det: { '255/70 R16': 'S, Attack, SE', '255/60 R18': 'XE, LE' } },
    { de: 2023, ate: 2025, medidas: ['255/65 R17', '255/60 R18'], conferir: [], det: { '255/65 R17': 'S, SE, Attack', '255/60 R18': 'XE, Platinum' } },
  ] },
  { marca: 'Nissan', modelo: 'Kicks', apelidos: ['Kicks Play', 'Novo Kicks'], faixas: [
    { de: 2017, ate: 2024, medidas: ['205/60 R16', '205/55 R17'], conferir: [], det: { '205/60 R16': 'S, Sense', '205/55 R17': 'Advance, Exclusive' } },
    { de: 2025, ate: 2025, medidas: ['205/60 R16', '205/55 R17', '215/60 R17', '225/45 R19'], conferir: [], det: { '205/60 R16': 'S, Sense', '205/55 R17': 'Advance, Exclusive', '215/60 R17': 'Sense, Advance', '225/45 R19': 'Exclusive, Platinum' } },
    { de: 2026, ate: 2026, medidas: ['215/60 R17', '225/45 R19'], conferir: [], det: { '215/60 R17': 'Sense, Advance', '225/45 R19': 'Exclusive, Platinum' } },
  ] },
  { marca: 'Nissan', modelo: 'Versa', faixas: [
    { de: 2021, ate: 2024, medidas: ['185/65 R15', '195/65 R15', '195/55 R16', '205/55 R16', '205/50 R17'], conferir: [] },
    { de: 2025, ate: 2025, medidas: ['195/65 R15', '195/55 R16', '205/55 R16', '205/50 R17'], conferir: ['185/65 R15'] },
  ] },
  { marca: 'Omoda & Jaecoo', modelo: 'Jaecoo 7', faixas: [
    { de: 2025, ate: 2026, medidas: ['235/50 R19'], conferir: [], det: { '235/50 R19': 'Luxury, Prestige' } },
  ] },
  { marca: 'Omoda & Jaecoo', modelo: 'Omoda 5', apelidos: ['Omoda E5'], faixas: [
    { de: 2024, ate: 2026, medidas: ['215/55 R18'], conferir: [] },
  ] },
  { marca: 'Peugeot', modelo: '206', apelidos: ['206 SW', '206 Escapade', '206 CC'], faixas: [
    { de: 1999, ate: 2010, medidas: [], conferir: ['175/65 R14', '175/70 R14', '185/65 R14', '185/60 R15', '195/55 R15'], det: { '175/70 R14': 'SW, Escapade' } },
  ] },
  { marca: 'Peugeot', modelo: '207', apelidos: ['207 Passion', '207 Sedan', '207 SW', '207 Hoggar', 'Hoggar'], faixas: [
    { de: 2008, ate: 2009, medidas: [], conferir: ['175/65 R14', '175/70 R14', '185/65 R14', '185/60 R15', '205/45 R17'], det: { '175/70 R14': 'SW', '185/60 R15': 'SW' } },
    { de: 2010, ate: 2014, medidas: ['175/65 R14', '175/70 R14', '185/65 R15'], conferir: ['185/65 R14', '185/60 R15', '205/45 R17'], det: { '175/65 R14': 'Hoggar X-Line', '175/70 R14': 'SW, Hoggar XR', '185/60 R15': 'SW', '185/65 R15': 'Hoggar Escapade' } },
  ] },
  { marca: 'Peugeot', modelo: '208', apelidos: ['Novo 208', '208 GT', 'e-208'], faixas: [
    { de: 2013, ate: 2019, medidas: ['195/55 R16', '205/45 R17'], conferir: ['185/65 R15', '195/60 R15'], det: { '185/65 R15': 'Active', '195/55 R16': 'Allure, Griffe', '205/45 R17': 'GT' } },
    { de: 2020, ate: 2026, medidas: ['185/65 R15', '195/55 R16', '205/45 R17'], conferir: [], det: { '185/65 R15': 'Like, Active', '195/55 R16': 'Allure, Style, Roadtrip', '205/45 R17': 'GT' } },
  ] },
  { marca: 'Peugeot', modelo: 'Boxer', faixas: [
    { de: 1998, ate: 2017, medidas: [], conferir: ['205/70 R15C', '205/75 R16C'] },
    { de: 2019, ate: 2026, medidas: ['225/75 R16C'], conferir: [], det: { '225/75 R16C': 'Minibus, Cargo, Business L3H2' } },
  ] },
  { marca: 'Ram', modelo: '1500', apelidos: ['RAM 1500'], faixas: [
    { de: 2021, ate: 2024, medidas: ['275/65 R18'], conferir: [], det: { '275/65 R18': 'Rebel' } },
    { de: 2025, ate: 2026, medidas: ['275/55 R20', '285/45 R22'], conferir: [], det: { '275/55 R20': 'Laramie', '285/45 R22': 'Laramie Night Edition' } },
  ] },
  { marca: 'Ram', modelo: '2500', apelidos: ['RAM 2500'], faixas: [
    { de: 2016, ate: 2026, medidas: ['275/70 R18'], conferir: [], det: { '275/70 R18': 'Laramie' } },
  ] },
  { marca: 'Renault', modelo: 'Clio', apelidos: ['Clio Sedan', 'Clio Symbol'], faixas: [
    { de: 1996, ate: 1999, medidas: [], conferir: ['175/70 R13'] },
    { de: 2000, ate: 2012, medidas: ['165/70 R14', '175/65 R14', '185/60 R14', '185/55 R15'], conferir: [], det: { '165/70 R14': '1.0' } },
  ] },
  { marca: 'Renault', modelo: 'Duster', apelidos: ['Duster Oroch', 'Oroch', 'Duster Iconic', 'Duster 4x4'], faixas: [
    { de: 2011, ate: 2019, medidas: ['215/65 R16'], conferir: [], det: { '215/65 R16': 'Expression, Dynamique, Oroch' } },
    { de: 2020, ate: 2020, medidas: ['215/65 R16', '215/60 R17'], conferir: [], det: { '215/65 R16': 'Expression, Dynamique, Oroch, Zen', '215/60 R17': 'Iconic' } },
    { de: 2021, ate: 2026, medidas: ['215/65 R16', '215/60 R17'], conferir: [], det: { '215/65 R16': 'Zen, Intense', '215/60 R17': 'Iconic' } },
  ] },
  { marca: 'Renault', modelo: 'Kwid', apelidos: ['Kwid Zen', 'Kwid Intense', 'Kwid Outsider', 'Kwid E-Tech', 'Kwid elétrico'], faixas: [
    { de: 2017, ate: 2021, medidas: ['165/70 R14'], conferir: [], det: { '165/70 R14': 'Zen, Intense, Outsider' } },
    { de: 2022, ate: 2026, medidas: ['165/70 R14', '175/70 R14'], conferir: [], det: { '165/70 R14': 'Zen, Intense, Outsider', '175/70 R14': 'E-Tech' } },
  ] },
  { marca: 'Renault', modelo: 'Logan', apelidos: ['Logan Stepway', 'Logan Intens', 'Logan Zen'], faixas: [
    { de: 2007, ate: 2013, medidas: [], conferir: ['185/70 R14', '185/65 R15'], det: { '185/70 R14': 'Authentique', '185/65 R15': 'Expression, Privilège' } },
    { de: 2014, ate: 2014, medidas: ['185/65 R15', '205/55 R16'], conferir: [], det: { '185/65 R15': 'Life, Zen, Intens', '205/55 R16': 'Intens, Iconic' } },
    { de: 2015, ate: 2015, medidas: ['185/70 R14', '185/65 R15', '205/55 R16'], conferir: [], det: { '185/65 R15': 'Life, Zen, Intens', '205/55 R16': 'Intens, Iconic' } },
    { de: 2016, ate: 2017, medidas: ['185/65 R15', '205/55 R16'], conferir: ['185/70 R14'], det: { '185/65 R15': 'Life, Zen, Intens', '205/55 R16': 'Intens, Iconic' } },
    { de: 2018, ate: 2022, medidas: ['185/65 R15', '205/55 R16'], conferir: [], det: { '185/65 R15': 'Life, Zen, Intens', '205/55 R16': 'Intens, Iconic' } },
    { de: 2023, ate: 2023, medidas: ['185/65 R15', '205/55 R16'], conferir: [] },
  ] },
  { marca: 'Renault', modelo: 'Mégane', apelidos: ['Mégane Sedan', 'Mégane Grand Tour'], faixas: [
    { de: 1998, ate: 2005, medidas: [], conferir: ['175/70 R14', '185/65 R14', '185/60 R15'] },
    { de: 2006, ate: 2006, medidas: ['195/65 R15', '205/55 R16'], conferir: ['175/70 R14', '185/65 R14', '185/60 R15'], det: { '195/65 R15': '1.6 16V, 2.0 16V, Sedan', '205/55 R16': '1.6 16V, 2.0 16V, Sedan' } },
    { de: 2007, ate: 2013, medidas: ['195/65 R15', '205/55 R16'], conferir: [], det: { '195/65 R15': '1.6 16V, 2.0 16V, Sedan', '205/55 R16': '1.6 16V, 2.0 16V, Sedan' } },
  ] },
  { marca: 'Renault', modelo: 'Sandero', apelidos: ['Sandero Stepway', 'Stepway', 'Sandero RS', 'Sandero R.S.', 'Sandero GT Line'], faixas: [
    { de: 2007, ate: 2013, medidas: ['185/70 R14', '185/65 R15', '195/60 R16'], conferir: [], det: { '185/70 R14': 'Authentique, Expression', '185/65 R15': 'Expression, Privilège', '195/60 R16': 'Stepway' } },
    { de: 2014, ate: 2014, medidas: ['185/70 R14', '185/65 R15', '195/55 R16', '195/60 R16', '205/55 R16', '205/45 R17'], conferir: [], det: { '185/70 R14': 'Authentique, Expression', '185/65 R15': 'Expression, Privilège, Life, Zen', '195/55 R16': 'GT Line, R.S.', '195/60 R16': 'Stepway', '205/55 R16': 'Stepway', '205/45 R17': 'R.S.' } },
    { de: 2015, ate: 2015, medidas: ['185/70 R14', '185/65 R15', '195/55 R16', '205/55 R16', '205/45 R17'], conferir: [], det: { '185/65 R15': 'Life, Zen, Expression', '195/55 R16': 'GT Line, R.S.', '205/55 R16': 'Stepway', '205/45 R17': 'R.S.' } },
    { de: 2016, ate: 2020, medidas: ['185/65 R15', '195/55 R16', '205/55 R16', '205/45 R17'], conferir: ['185/70 R14'], det: { '185/65 R15': 'Life, Zen, Expression', '195/55 R16': 'GT Line, R.S.', '205/55 R16': 'Stepway', '205/45 R17': 'R.S.' } },
    { de: 2021, ate: 2022, medidas: ['185/65 R15', '195/55 R16', '205/55 R16', '205/45 R17'], conferir: [], det: { '185/65 R15': 'Life, Zen, Expression', '195/55 R16': 'GT Line, R.S.', '205/55 R16': 'Stepway', '205/45 R17': 'R.S.' } },
  ] },
  { marca: 'Renault', modelo: 'Scénic', apelidos: ['Mégane Scénic'], faixas: [
    { de: 1999, ate: 2010, medidas: ['185/65 R15', '195/60 R15'], conferir: [], det: { '185/65 R15': '1.6 16V', '195/60 R15': '2.0 16V' } },
  ] },
  { marca: 'Toyota', modelo: 'Corolla', apelidos: ['Corolla Brad Pitt', 'Corolla GLi', 'Corolla XEi', 'Corolla Altis', 'Novo Corolla'], faixas: [
    { de: 1998, ate: 2001, medidas: ['175/65 R14', '185/65 R14'], conferir: [], det: { '185/65 R14': 'GLi 1.6' } },
    { de: 2002, ate: 2002, medidas: ['175/65 R14', '185/65 R14'], conferir: ['185/70 R14', '195/60 R15'], det: { '185/65 R14': 'GLi 1.6', '185/70 R14': 'XLi', '195/60 R15': 'XEi, SE-G' } },
    { de: 2003, ate: 2007, medidas: [], conferir: ['185/70 R14', '195/60 R15'], det: { '185/70 R14': 'XLi', '195/60 R15': 'XEi, SE-G' } },
    { de: 2008, ate: 2008, medidas: ['195/65 R15', '205/55 R16'], conferir: ['185/70 R14', '195/60 R15'], det: { '185/70 R14': 'XLi', '195/60 R15': 'XEi, SE-G', '195/65 R15': 'GLi, XLi', '205/55 R16': 'XEi, Altis' } },
    { de: 2009, ate: 2014, medidas: ['195/65 R15', '205/55 R16'], conferir: [], det: { '195/65 R15': 'GLi, XLi', '205/55 R16': 'XEi, Altis' } },
    { de: 2015, ate: 2016, medidas: ['195/65 R15', '205/55 R16'], conferir: [], det: { '195/65 R15': 'GLi', '205/55 R16': 'XEi, Altis' } },
    { de: 2017, ate: 2018, medidas: ['195/65 R15', '205/55 R16', '215/50 R17'], conferir: [], det: { '195/65 R15': 'GLi', '205/55 R16': 'XEi', '215/50 R17': 'Altis' } },
    { de: 2019, ate: 2019, medidas: ['195/65 R15', '205/55 R16', '215/50 R17', '225/45 R17'], conferir: [], det: { '195/65 R15': 'GLi, versões de entrada', '205/55 R16': 'XEi, GLi', '215/50 R17': 'Altis', '225/45 R17': 'Altis, Altis Premium, GR-S' } },
    { de: 2020, ate: 2021, medidas: ['195/65 R15', '205/55 R16', '215/50 R17', '225/45 R17'], conferir: [], det: { '195/65 R15': 'versões de entrada', '205/55 R16': 'GLi, XEi', '225/45 R17': 'Altis, Altis Premium, GR-S' } },
    { de: 2022, ate: 2022, medidas: ['195/65 R15', '205/55 R16', '225/45 R17'], conferir: ['215/50 R17'], det: { '195/65 R15': 'versões de entrada', '205/55 R16': 'GLi, XEi', '225/45 R17': 'Altis, Altis Premium, GR-S' } },
    { de: 2023, ate: 2025, medidas: ['195/65 R15', '205/55 R16', '225/45 R17'], conferir: ['215/50 R17', '235/40 R18'], det: { '195/65 R15': 'versões de entrada', '205/55 R16': 'GLi, XEi', '225/45 R17': 'Altis, Altis Premium, GR-S' } },
    { de: 2026, ate: 2026, medidas: ['195/65 R15', '205/55 R16', '225/45 R17'], conferir: [], det: { '195/65 R15': 'versões de entrada', '205/55 R16': 'GLi, XEi', '225/45 R17': 'Altis, Altis Premium, GR-S' } },
  ] },
  { marca: 'Toyota', modelo: 'Corolla Cross', apelidos: ['Cross'], faixas: [
    { de: 2021, ate: 2026, medidas: ['215/60 R17', '225/50 R18'], conferir: [], det: { '215/60 R17': 'XR', '225/50 R18': 'XRE, XRV Hybrid, XRX Hybrid' } },
  ] },
  { marca: 'Toyota', modelo: 'Etios', apelidos: ['Etios Sedan', 'Etios Hatch', 'Etios Cross', 'Etios Platinum'], faixas: [
    { de: 2012, ate: 2021, medidas: ['175/65 R14', '185/60 R15'], conferir: ['185/65 R15'], det: { '175/65 R14': 'X, XS', '185/60 R15': 'XLS, X-Plus, Cross', '185/65 R15': 'Platinum, Cross' } },
  ] },
  { marca: 'Toyota', modelo: 'Hilux', apelidos: ['Hilux Pitbull', 'Hilux SR', 'Hilux SRV', 'Hilux SRX', 'Hilux STD', 'Nova Hilux'], faixas: [
    { de: 1996, ate: 2004, medidas: [], conferir: ['235/75 R15', '215/80 R16', '225/75 R16'] },
    { de: 2005, ate: 2005, medidas: ['255/70 R15C', '205 R16C'], conferir: ['235/75 R15', '215/80 R16', '225/75 R16'], det: { '255/70 R15C': 'SR, SRV', '205 R16C': 'Cabine Simples, Chassi' } },
    { de: 2006, ate: 2007, medidas: ['255/70 R15C', '205 R16C'], conferir: [], det: { '255/70 R15C': 'SR, SRV', '205 R16C': 'Cabine Simples, Chassi' } },
    { de: 2008, ate: 2011, medidas: ['255/70 R15C', '265/70 R16', '205 R16C'], conferir: [], det: { '255/70 R15C': 'SR, SRV', '265/70 R16': 'SRV, SR', '205 R16C': 'Cabine Simples, Chassi' } },
    { de: 2012, ate: 2015, medidas: ['255/70 R15C', '265/70 R16', '205 R16C', '265/65 R17'], conferir: [], det: { '255/70 R15C': 'SR, SRV', '265/70 R16': 'SRV, SR', '205 R16C': 'Cabine Simples, Chassi', '265/65 R17': 'SRV' } },
    { de: 2016, ate: 2017, medidas: ['265/70 R16', '205 R16C', '265/65 R17', '225/70 R17C', '265/60 R18'], conferir: [], det: { '205 R16C': 'Cabine Simples, Chassi', '265/65 R17': 'SR, SRV', '225/70 R17C': 'STD, Power Pack', '265/60 R18': 'SRX, SRV' } },
    { de: 2018, ate: 2026, medidas: ['205 R16C', '265/65 R17', '225/70 R17C', '265/60 R18'], conferir: [], det: { '205 R16C': 'Cabine Simples, Chassi', '265/65 R17': 'SR, SRV', '225/70 R17C': 'STD, Power Pack', '265/60 R18': 'SRX, SRV' } },
    { de: 2027, ate: 2027, medidas: ['265/65 R17', '265/60 R18'], conferir: [], det: { '265/65 R17': 'Chassi, Cabine Simples, STD Power Pack', '265/60 R18': 'SRV, SRX' } },
  ] },
  { marca: 'Toyota', modelo: 'SW4', apelidos: ['Hilux SW4', 'Fortuner'], faixas: [
    { de: 1996, ate: 2002, medidas: ['225/75 R15', '265/70 R16'], conferir: [], det: { '265/70 R16': 'SR5, Limited' } },
    { de: 2005, ate: 2008, medidas: [], conferir: ['265/70 R16'], det: { '265/70 R16': 'SR, SRV' } },
    { de: 2009, ate: 2015, medidas: ['265/65 R17'], conferir: [], det: { '265/65 R17': 'SRV, SRV Limited' } },
    { de: 2016, ate: 2026, medidas: ['265/65 R17', '265/60 R18'], conferir: [], det: { '265/65 R17': 'SR, SRV, SRL', '265/60 R18': 'SRX, Diamond, GR-S' } },
  ] },
  { marca: 'Toyota', modelo: 'Yaris', apelidos: ['Yaris Hatch', 'Yaris Sedan', 'Yaris Sedã'], faixas: [
    { de: 2018, ate: 2020, medidas: ['185/60 R15'], conferir: [], det: { '185/60 R15': 'XL, XS, XLS' } },
    { de: 2021, ate: 2025, medidas: ['185/60 R15'], conferir: ['195/50 R16'], det: { '185/60 R15': 'XL, XS, XLS' } },
  ] },
  { marca: 'Volkswagen', modelo: 'Amarok', apelidos: ['Amarok V6', 'Amarok Extreme', 'Amarok Highline', 'Amarok Comfortline', 'Amarok Trendline', 'Amarok Cabine Simples', 'Amarok Cabine Dupla'], faixas: [
    { de: 2010, ate: 2017, medidas: ['245/70 R16', '245/65 R17', '255/60 R18'], conferir: ['205 R16', '215/80 R16'], det: { '205 R16': 'S, Cabine Simples, Cabine Dupla base', '245/70 R16': 'Trendline, Cabine Simples, Cabine Dupla', '245/65 R17': 'Comfortline, Highline Pack', '255/60 R18': 'Highline' } },
    { de: 2018, ate: 2024, medidas: ['245/70 R16', '245/65 R17', '255/60 R18', '255/50 R20'], conferir: ['255/55 R19'], det: { '245/70 R16': 'Trendline 2.0', '245/65 R17': 'Comfortline 2.0, V6 Comfortline', '255/60 R18': 'Highline 2.0, V6 Highline', '255/50 R20': 'V6 Extreme' } },
    { de: 2025, ate: 2026, medidas: ['255/50 R20'], conferir: ['245/65 R17', '255/60 R18'], det: { '245/65 R17': 'V6 Comfortline', '255/60 R18': 'V6 Highline', '255/50 R20': 'V6 Extreme' } },
  ] },
  { marca: 'Volkswagen', modelo: 'Apollo', apelidos: ['Apollo GL', 'Apollo GLS', 'Apollo VIP'], faixas: [
    { de: 1990, ate: 1992, medidas: ['175/70 R13'], conferir: [] },
  ] },
  { marca: 'Volkswagen', modelo: 'Fox', apelidos: ['CrossFox', 'Fox Pepper', 'Novo Fox'], faixas: [
    { de: 2003, ate: 2004, medidas: ['195/55 R15'], conferir: ['175/65 R14', '185/60 R14'] },
    { de: 2005, ate: 2009, medidas: ['195/55 R15', '205/60 R15'], conferir: ['175/65 R14', '185/60 R14', '195/55 R16'], det: { '205/60 R15': 'CrossFox', '195/55 R16': 'CrossFox' } },
    { de: 2010, ate: 2010, medidas: ['175/65 R14', '195/55 R15', '205/60 R15'], conferir: ['185/60 R14', '195/55 R16'], det: { '205/60 R15': 'CrossFox', '195/55 R16': 'CrossFox' } },
    { de: 2011, ate: 2011, medidas: ['195/55 R15', '205/60 R15'], conferir: ['175/65 R14', '185/60 R14', '195/55 R16'], det: { '205/60 R15': 'CrossFox', '195/55 R16': 'CrossFox' } },
    { de: 2012, ate: 2013, medidas: ['175/70 R14', '195/55 R15', '205/60 R15'], conferir: ['175/65 R14', '185/60 R14', '195/55 R16'], det: { '205/60 R15': 'CrossFox', '195/55 R16': 'CrossFox' } },
    { de: 2014, ate: 2014, medidas: ['175/70 R14', '195/55 R15', '205/60 R15'], conferir: ['175/65 R14', '185/60 R14', '195/50 R16', '195/55 R16'], det: { '205/60 R15': 'CrossFox', '195/55 R16': 'CrossFox' } },
    { de: 2015, ate: 2018, medidas: ['175/70 R14', '195/55 R15', '205/60 R15'], conferir: ['195/50 R16', '195/55 R16'], det: { '175/70 R14': 'Trendline', '195/55 R15': 'Comfortline, Highline', '205/60 R15': 'CrossFox', '195/50 R16': 'Pepper, Highline', '195/55 R16': 'CrossFox' } },
    { de: 2019, ate: 2019, medidas: ['195/55 R15', '205/60 R15'], conferir: ['175/70 R14', '195/50 R16', '195/55 R16'], det: { '175/70 R14': 'Trendline', '195/55 R15': 'Comfortline, Highline', '205/60 R15': 'CrossFox', '195/50 R16': 'Pepper, Highline', '195/55 R16': 'CrossFox' } },
    { de: 2020, ate: 2021, medidas: ['195/55 R15'], conferir: ['175/70 R14', '195/50 R16'], det: { '175/70 R14': 'Trendline', '195/55 R15': 'Comfortline, Highline', '195/50 R16': 'Pepper, Highline' } },
  ] },
  { marca: 'Volkswagen', modelo: 'Fusca', apelidos: ['Fusca Itamar', 'Fusca 1600', 'Fusca Série Ouro'], faixas: [
    { de: 1993, ate: 1996, medidas: ['165/80 R15'], conferir: [], det: { '165/80 R15': '1600, Série Ouro' } },
  ] },
  { marca: 'Volkswagen', modelo: 'Gol', apelidos: ['Gol G1', 'Gol G2', 'Gol Bolinha', 'Gol G3', 'Gol G4', 'Gol G5', 'Gol G6', 'Gol G7', 'Gol Track', 'Gol quadrado'], faixas: [
    { de: 1995, ate: 1999, medidas: [], conferir: ['175/70 R13', '185/60 R14', '195/50 R15'], det: { '175/70 R13': '1.0, 1.6', '185/60 R14': 'GL, TSi, 1.0 16V', '195/50 R15': 'GTI 16V' } },
    { de: 2000, ate: 2004, medidas: [], conferir: ['175/70 R13', '185/60 R14'], det: { '175/70 R13': '1.0', '185/60 R14': 'Power, Rallye' } },
    { de: 2005, ate: 2005, medidas: ['175/70 R13', '185/60 R14'], conferir: [], det: { '175/70 R13': '1.0, City, Plus', '185/60 R14': 'Power, Rallye, City' } },
    { de: 2006, ate: 2007, medidas: ['175/70 R13', '185/60 R14'], conferir: [], det: { '175/70 R13': 'City, Plus', '185/60 R14': 'City, Power' } },
    { de: 2008, ate: 2008, medidas: ['175/70 R13', '185/60 R14'], conferir: ['175/70 R14', '195/55 R15', '195/50 R16'], det: { '175/70 R13': 'City, Plus', '175/70 R14': '1.0, 1.6', '185/60 R14': 'City, Power' } },
    { de: 2009, ate: 2012, medidas: [], conferir: ['175/70 R14', '185/60 R14', '195/55 R15', '195/50 R16'], det: { '175/70 R14': '1.0, 1.6' } },
    { de: 2013, ate: 2013, medidas: ['175/70 R14', '185/60 R14', '185/65 R14', '195/55 R15'], conferir: ['165/70 R13', '175/70 R13', '205/55 R15', '195/50 R16'], det: { '175/70 R14': '1.0, 1.6' } },
    { de: 2014, ate: 2014, medidas: ['175/70 R14', '185/60 R14', '185/65 R14', '195/55 R15'], conferir: ['165/70 R13', '175/70 R13', '195/50 R16'], det: { '175/70 R14': '1.0, 1.6' } },
    { de: 2015, ate: 2015, medidas: ['175/70 R14', '185/65 R14', '195/55 R15', '195/50 R16'], conferir: ['175/70 R13', '185/60 R14'], det: { '175/70 R14': '1.0, 1.6' } },
    { de: 2016, ate: 2016, medidas: ['175/70 R14', '185/65 R14', '195/55 R15', '195/50 R16'], conferir: ['185/60 R14'], det: { '175/70 R14': '1.0, 1.6' } },
    { de: 2017, ate: 2018, medidas: ['175/70 R14', '185/65 R14', '195/55 R15', '195/50 R16'], conferir: [], det: { '175/70 R14': 'Trendline, 1.0, 1.6', '195/55 R15': 'Track, Comfortline, Highline' } },
    { de: 2019, ate: 2020, medidas: ['175/70 R14', '185/65 R14', '195/55 R15'], conferir: ['195/50 R16'], det: { '175/70 R14': 'Trendline, 1.0, 1.6', '195/55 R15': 'Track, Comfortline, Highline' } },
    { de: 2021, ate: 2023, medidas: ['175/70 R14', '185/65 R14', '195/55 R15'], conferir: ['185/65 R15'], det: { '175/70 R14': 'Trendline, 1.0, 1.6', '195/55 R15': 'Track, Comfortline, Highline' } },
  ] },
  { marca: 'Volkswagen', modelo: 'Kombi', apelidos: ['Kombi Furgão', 'Kombi Standard', 'Kombi Carat', 'Kombi Last Edition', 'Kombi refrigerada a água'], faixas: [
    { de: 1990, ate: 2005, medidas: [], conferir: ['185 R14C'], det: { '185 R14C': 'Standard, Furgão' } },
    { de: 2006, ate: 2013, medidas: ['185 R14C'], conferir: [], det: { '185 R14C': 'Standard, Furgão, Last Edition' } },
  ] },
  { marca: 'Volkswagen', modelo: 'Logus', apelidos: ['Logus Wolfsburg'], faixas: [
    { de: 1993, ate: 1997, medidas: [], conferir: ['175/70 R13', '185/60 R14'], det: { '175/70 R13': '1.6, CL, GL', '185/60 R14': 'GLSi, Wolfsburg Edition' } },
  ] },
  { marca: 'Volkswagen', modelo: 'Nivus', apelidos: ['Nivus GTS', 'Nivus Comfortline', 'Nivus Highline', 'Novo Nivus'], faixas: [
    { de: 2020, ate: 2024, medidas: ['205/60 R16', '205/55 R17'], conferir: [], det: { '205/60 R16': 'Comfortline 200 TSI', '205/55 R17': 'Highline 200 TSI' } },
    { de: 2025, ate: 2026, medidas: ['205/60 R16', '205/55 R17', '215/45 R18'], conferir: [], det: { '205/60 R16': 'Comfortline 200 TSI', '205/55 R17': 'Highline 200 TSI, GTS 250 TSI', '215/45 R18': 'GTS 250 TSI' } },
  ] },
  { marca: 'Volkswagen', modelo: 'Parati', apelidos: ['Parati G1', 'Parati G2', 'Parati Bolinha', 'Parati G3', 'Parati G4', 'Parati GTI', 'Parati Crossover', 'Parati Track & Field', 'Parati Surf'], faixas: [
    { de: 1990, ate: 1995, medidas: ['175/70 R13'], conferir: ['185/60 R14'], det: { '175/70 R13': 'GL, CL', '185/60 R14': 'GLS' } },
    { de: 1996, ate: 1996, medidas: ['175/70 R13', '185/60 R14', '195/50 R15'], conferir: [], det: { '175/70 R13': '1.0 16V, Plus', '185/60 R14': 'GLS', '195/50 R15': 'GTI 2.0 16V' } },
    { de: 1997, ate: 1998, medidas: ['175/70 R13', '185/60 R14', '195/50 R15'], conferir: ['175/70 R14'], det: { '175/70 R13': '1.0 16V, Plus', '185/60 R14': 'GLS', '195/50 R15': 'GTI 2.0 16V' } },
    { de: 1999, ate: 2000, medidas: ['175/70 R13', '185/60 R14', '195/50 R15'], conferir: [], det: { '175/70 R13': '1.0 16V, Plus', '185/60 R14': 'GLS', '195/50 R15': 'GTI 2.0 16V' } },
    { de: 2001, ate: 2001, medidas: ['175/70 R13', '185/60 R14'], conferir: [], det: { '175/70 R13': '1.0 16V, Plus', '185/60 R14': 'GLS' } },
    { de: 2002, ate: 2002, medidas: ['175/70 R13', '185/60 R14', '195/55 R15'], conferir: ['195/60 R15'], det: { '175/70 R13': '1.0 16V, Plus', '185/60 R14': 'GLS', '195/55 R15': 'Crossover, Track & Field, Surf' } },
    { de: 2003, ate: 2003, medidas: ['175/70 R13', '185/60 R14', '195/55 R15'], conferir: ['195/60 R15', '195/65 R15'], det: { '175/70 R13': '1.0 16V, Plus', '185/60 R14': 'GLS', '195/55 R15': 'Crossover, Track & Field, Surf' } },
    { de: 2004, ate: 2005, medidas: ['175/70 R13', '185/60 R14', '195/55 R15'], conferir: ['185/65 R14'], det: { '175/70 R13': '1.0 16V, Plus', '185/60 R14': 'GLS', '195/55 R15': 'Crossover, Track & Field, Surf' } },
    { de: 2006, ate: 2010, medidas: ['175/70 R13', '185/60 R14', '195/55 R15'], conferir: [], det: { '175/70 R13': '1.0 16V, Plus', '185/60 R14': 'GLS', '195/55 R15': 'Crossover, Track & Field, Surf' } },
    { de: 2011, ate: 2011, medidas: ['185/60 R14', '195/55 R15'], conferir: [], det: { '185/60 R14': 'GLS', '195/55 R15': 'Crossover, Track & Field, Surf' } },
    { de: 2012, ate: 2012, medidas: ['185/60 R14'], conferir: [], det: { '185/60 R14': 'GLS' } },
  ] },
  { marca: 'Volkswagen', modelo: 'Pointer', apelidos: ['Pointer GTi'], faixas: [
    { de: 1994, ate: 1996, medidas: ['175/70 R13', '185/60 R14'], conferir: [], det: { '175/70 R13': 'CLi, GLi 1.8', '185/60 R14': 'GLi 2.0, GTi' } },
  ] },
  { marca: 'Volkswagen', modelo: 'Polo', apelidos: ['Polo antigo', 'Polo Hatch', 'Polo Sedan', 'Novo Polo', 'Polo Track', 'Polo Robust', 'Polo GTS', 'Polo MSI', 'Polo Comfortline', 'Polo Highline'], faixas: [
    { de: 2002, ate: 2015, medidas: ['185/60 R14'], conferir: ['165/70 R14', '195/55 R15', '205/55 R16'], det: { '185/60 R14': '1.0, 1.6, Hatch', '195/55 R15': 'Hatch, Sedan' } },
    { de: 2018, ate: 2019, medidas: ['185/65 R15', '195/55 R16', '205/50 R17'], conferir: [], det: { '185/65 R15': 'MPI, MSI, Comfortline 200 TSI', '195/55 R16': 'Highline 200 TSI', '205/50 R17': 'Highline 200 TSI, GTS 250 TSI 2020-2022' } },
    { de: 2020, ate: 2022, medidas: ['185/65 R15', '195/55 R16', '205/50 R17'], conferir: ['205/45 R18'], det: { '185/65 R15': 'MPI, MSI, Comfortline 200 TSI', '195/55 R16': 'Highline 200 TSI', '205/50 R17': 'Highline 200 TSI, GTS 250 TSI 2020-2022' } },
    { de: 2023, ate: 2025, medidas: ['185/65 R15', '195/55 R16', '205/50 R17', '205/45 R18'], conferir: [], det: { '185/65 R15': 'Track, Robust, MPI', '195/55 R16': 'Comfortline, Highline', '205/50 R17': 'Highline', '205/45 R18': 'GTS 250 TSI' } },
    { de: 2026, ate: 2026, medidas: ['185/65 R15', '205/45 R18'], conferir: ['195/55 R16', '205/50 R17'], det: { '185/65 R15': 'Track, Robust, MPI', '195/55 R16': 'Comfortline, Highline', '205/50 R17': 'Highline', '205/45 R18': 'GTS 250 TSI' } },
  ] },
  { marca: 'Volkswagen', modelo: 'Santana', apelidos: ['Quantum', 'Santana GLS', 'Santana Executivo', 'Santana Evidence', 'Santana Exclusiv', 'Quantum GLSi'], faixas: [
    { de: 1990, ate: 1995, medidas: ['185/70 R13', '195/60 R14'], conferir: [], det: { '185/70 R13': 'CD, GLS, Quantum GLS', '195/60 R14': 'GLS, GLSi, Executivo' } },
    { de: 1996, ate: 2006, medidas: ['185/65 R14', '195/60 R14'], conferir: [], det: { '185/65 R14': 'Evidence, Exclusiv, Quantum', '195/60 R14': '2.0 Mi' } },
  ] },
  { marca: 'Volkswagen', modelo: 'Saveiro', apelidos: ['Saveiro Cross', 'Saveiro quadrada', 'Saveiro G5', 'Saveiro G6', 'Saveiro G7', 'Saveiro Robust', 'Saveiro Pepper', 'Saveiro Cabine Dupla', 'Saveiro Summer', 'Saveiro Sunset'], faixas: [
    { de: 1990, ate: 1997, medidas: ['175/70 R13', '185/60 R14'], conferir: [], det: { '175/70 R13': 'CL, GL', '185/60 R14': 'Summer, Sunset' } },
    { de: 1998, ate: 2008, medidas: [], conferir: ['175/70 R13', '185/60 R14', '185/65 R14', '195/50 R15'], det: { '175/70 R13': 'básicas' } },
    { de: 2009, ate: 2009, medidas: ['175/70 R14', '205/60 R15'], conferir: ['175/70 R13', '185/60 R14', '185/65 R14', '195/50 R15'], det: { '175/70 R13': 'básicas', '175/70 R14': 'Startline, Trendline', '205/60 R15': 'Cross, Highline' } },
    { de: 2010, ate: 2013, medidas: ['175/70 R14', '205/60 R15'], conferir: [], det: { '175/70 R14': 'Startline, Trendline', '205/60 R15': 'Cross, Highline' } },
    { de: 2014, ate: 2014, medidas: ['175/70 R14', '205/60 R15'], conferir: ['195/55 R15'], det: { '175/70 R14': 'Startline, Trendline', '205/60 R15': 'Cross, Highline' } },
    { de: 2015, ate: 2016, medidas: ['175/70 R14', '195/55 R15', '205/60 R15'], conferir: [], det: { '175/70 R14': 'Startline, Trendline', '195/55 R15': 'Pepper', '205/60 R15': 'Cross, Highline' } },
    { de: 2017, ate: 2019, medidas: ['175/70 R14', '205/60 R15'], conferir: [], det: { '175/70 R14': 'Robust', '205/60 R15': 'Trendline, Cross, Extreme' } },
    { de: 2020, ate: 2025, medidas: ['205/60 R15'], conferir: ['175/70 R14'], det: { '175/70 R14': 'Robust', '205/60 R15': 'Trendline, Cross, Extreme' } },
    { de: 2026, ate: 2026, medidas: [], conferir: ['175/70 R14', '205/60 R15'], det: { '175/70 R14': 'Robust', '205/60 R15': 'Trendline, Cross, Extreme' } },
  ] },
  { marca: 'Volkswagen', modelo: 'T-Cross', apelidos: ['T-Cross Sense', 'T-Cross Highline', 'T-Cross Extreme'], faixas: [
    { de: 2019, ate: 2019, medidas: [], conferir: ['205/60 R16', '205/55 R17'], det: { '205/60 R16': 'Sense, 200 TSI', '205/55 R17': 'Comfortline, Highline, 250 TSI' } },
    { de: 2020, ate: 2025, medidas: ['205/60 R16', '205/55 R17'], conferir: [], det: { '205/60 R16': 'Sense, 200 TSI', '205/55 R17': 'Comfortline, Highline, 250 TSI' } },
    { de: 2026, ate: 2026, medidas: [], conferir: ['205/60 R16', '205/55 R17'], det: { '205/60 R16': 'Sense, 200 TSI', '205/55 R17': 'Comfortline, Highline, 250 TSI' } },
  ] },
  { marca: 'Volkswagen', modelo: 'up!', apelidos: ['Up TSI', 'Cross Up', 'Novo Up'], faixas: [
    { de: 2014, ate: 2021, medidas: ['165/80 R13', '175/70 R14', '185/60 R15'], conferir: [], det: { '165/80 R13': 'Take up!', '175/70 R14': 'Move up!, Move TSI', '185/60 R15': 'High up!, Cross up!, Connect' } },
  ] },
  { marca: 'Volkswagen', modelo: 'Virtus', apelidos: ['Virtus GTS', 'Virtus Exclusive', 'Virtus Comfortline', 'Virtus Highline', 'Virtus MSI', 'Virtus Sense'], faixas: [
    { de: 2018, ate: 2022, medidas: ['195/65 R15', '205/55 R16', '205/50 R17'], conferir: [], det: { '195/65 R15': 'MSI, Comfortline', '205/55 R16': 'Comfortline 200 TSI, Highline 200 TSI', '205/50 R17': 'GTS 250 TSI' } },
    { de: 2023, ate: 2026, medidas: ['195/65 R15', '205/55 R16', '205/50 R17'], conferir: ['205/45 R18'], det: { '195/65 R15': '170 TSI, Sense, TSI', '205/55 R16': 'Comfortline 200 TSI', '205/50 R17': 'Highline 200 TSI', '205/45 R18': 'Exclusive 250 TSI' } },
  ] },
  { marca: 'Volkswagen', modelo: 'Voyage', apelidos: ['Voyage Quadrado', 'Novo Voyage', 'Voyage Sedan'], faixas: [
    { de: 1990, ate: 1996, medidas: ['175/70 R13'], conferir: [], det: { '175/70 R13': 'LS, GL, GLS' } },
    { de: 2008, ate: 2011, medidas: ['195/55 R15'], conferir: ['175/70 R14'], det: { '175/70 R14': '1.0, 1.6', '195/55 R15': 'Trend, Comfortline, Highline' } },
    { de: 2012, ate: 2017, medidas: ['185/65 R14', '195/55 R15'], conferir: ['175/70 R14', '195/50 R16'], det: { '175/70 R14': '1.0, 1.6', '185/65 R14': '1.0, Trend', '195/55 R15': 'Comfortline, Highline', '195/50 R16': 'Highline' } },
    { de: 2018, ate: 2022, medidas: ['185/65 R14', '195/55 R15'], conferir: ['195/50 R16'], det: { '185/65 R14': '1.0, 1.6', '195/55 R15': '1.6, 1.6 AT', '195/50 R16': 'Highline' } },
  ] },
  { marca: 'Volvo', modelo: 'XC40', apelidos: ['Volvo XC40'], faixas: [
    { de: 2018, ate: 2026, medidas: ['235/55 R18', '235/50 R19', '255/45 R19', '235/45 R20', '245/45 R20', '255/40 R20', '245/40 R21'], conferir: [], det: { '235/50 R19': 'na frente, Recharge Pure Electric', '255/45 R19': 'atrás, Recharge Pure Electric', '235/45 R20': 'na frente, Recharge Pure Electric', '255/40 R20': 'atrás, Recharge Pure Electric' } },
  ] },
  { marca: 'Volvo', modelo: 'XC60', apelidos: ['Volvo XC60'], faixas: [
    { de: 2018, ate: 2026, medidas: ['235/60 R18', '235/55 R19', '255/45 R20', '255/40 R21', '265/35 R22'], conferir: [] },
  ] },
];
