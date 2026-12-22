const directions = ['norte', 'nordeste', 'leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste'];

export default {
  name: 'Português',
  locale: 'pt-BR',
  compass8: ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'],
  months: [
    'janeiro',
    'fevereiro',
    'março',
    'abril',
    'maio',
    'junho',
    'julho',
    'agosto',
    'setembro',
    'outubro',
    'novembro',
    'dezembro',
  ],
  monthsShort: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],

  page: {
    title: 'Mapa de kite',
    regionAll: 'Todos',
    regionNe: 'Nordeste',
    regionRj: 'Rio',
    regionBc: 'BC',
    tabNow: 'Agora',
    tabSeason: 'Melhor época',
    settings: 'Seu ajuste',
    settingsNote: 'Fica salvo só neste navegador.',
    weight: 'Peso',
    minWind: 'Vento mínimo',
    level: 'Nível',
    language: 'Idioma',
    beforeYouGo: 'Antes de ir',
    rulesNote:
      'As faixas de direção vêm das fontes citadas e da posição da praia no mapa. Regras mudam: confirme no local.',
    windData: 'Dados de vento:',
    disclaimer:
      'O kite sugerido é uma estimativa por peso e vento; prancha, rajada e nível mudam a escolha. Confirme no pico, com a escola ou com quem veleja lá, antes de entrar na água.',
  },
  regions: { rj: 'Rio', ne: 'Nordeste', bc: 'BC' },
  levels: { beginner: 'Iniciante', intermediate: 'Intermediário', advanced: 'Avançado' },
  knots: (n) => `${n} nós`,
  upToKnots: (n) => `até ${n} nós`,

  mapError: 'O mapa não carregou. Escolha o pico na lista.',
  warning: 'Atenção.',
  loadError: 'Não carregou.',
  retry: 'Tentar de novo',
  errors: {
    offline: 'Sem conexão com o Open-Meteo. Confira a internet e tente de novo.',
    dailyLimit: 'O limite diário gratuito do Open-Meteo acabou nesta rede. Volte amanhã.',
    rateLimit: 'Muitas consultas seguidas ao Open-Meteo. Espere um minuto e tente de novo.',
    serverError: 'O Open-Meteo respondeu com erro. Tente de novo daqui a pouco.',
  },

  kiteLabel: (size) => `Kite de cerca de ${size} metros quadrados`,
  forWeight: (kg) => `para ${kg} kg`,

  loadingForecast: 'Buscando a previsão…',
  today: 'Hoje',
  dayDate: (day, month) => `${day}/${month}`,
  verdicts: {
    good: 'Dá velejo',
    caution: 'Dá, com atenção',
    short: 'Janela curta',
    dayOver: 'O dia já acabou',
    tooStrong: 'Vento forte demais',
    offshore: 'Direção ruim',
    tooWeak: 'Vento fraco',
    gustsOnly: 'Só na rajada',
  },
  windowText: ({ from, to, wind, direction }) =>
    `Das ${from}h às ${to}h, uns ${wind} nós de ${directions[direction]}`,
  cautionText: (list) => `. Cuidado: ${list}`,
  cautions: {
    direction: () => 'a direção pede atenção',
    gusts: (n) => `rajadas de até ${n} nós`,
    rain: (n) => `chuva provável (${n}%)`,
  },
  noWindowText: {
    dayOver: () => 'Escolha outro dia abaixo.',
    tooStrong: ({ max }) => `Passa de ${max} nós, o limite do seu nível.`,
    offshore: () => 'Tem vento, mas ele sopra para fora da praia.',
    gustsOnly: ({ from, to, gust, peak, min }) =>
      `A rajada chega a ${gust} nós das ${from}h às ${to}h, mas o vento firme fica em ${peak}. Você pediu pelo menos ${min}.`,
    tooWeak: ({ peak, min, isToday }) =>
      `O máximo ${isToday ? 'que resta hoje' : 'do dia'} é ${peak} nós. Você pediu pelo menos ${min}.`,
  },
  dayLabel: ({ day, peak, gust, verdict }) =>
    `${day}, vento de até ${peak} nós, rajada de até ${gust}, ${verdict}`,
  gustShort: (n) => `R ${n}`,
  dayHint:
    'Número grande = vento firme máximo; R = rajada máxima, em nós. Hoje, só o que resta do dia. Horário local.',
  hourByHour: (day) => `${day}, hora a hora`,
  hourTable: 'Tabela hora a hora',
  hourLabel: ({ hour, wind, gust, direction }) => `${hour}h: ${wind} nós, rajada ${gust}, ${direction}`,
  rows: { hour: 'Hora', wind: 'Vento', gust: 'Rajada', from: 'Vem de', rain: 'Chuva %', temp: '°C' },
  legend: {
    window: 'melhor janela',
    rest: 'resto do dia',
    gust: 'traço cheio: rajada',
    min: 'tracejado: seu mínimo',
  },
  direction: 'Direção',
  compassLabel: (spot) => `Direções do vento em ${spot}`,
  windNow: (wind, direction) => `Agora: <b>${wind} nós</b> de ${directions[direction]}`,
  goodDirection: (text) => `Boa: ${text}`,
  badDirection: 'Ruim: sopra para fora da praia',
  fetchedAt: (time) => `Previsão buscada às ${time}. Depois do terceiro dia, trate como tendência.`,

  loadingHistory: (years) => `Lendo ${years} anos de vento, hora a hora. Só demora na primeira vez.`,
  seasonLabel: (months) => `Temporada: ${months}`,
  localSeason: (season) => `Temporada: ${season}`,
  localSeasonNote: (source) =>
    `Fonte: ${source}. Aqui não mostramos o histórico do modelo, porque ele não enxerga o vento térmico e daria tudo como ruim.`,
  seasonPeak: 'Pico da temporada',
  peakMonth: (month, days) => `de vento bom em ${month}, em ${days} dias de velejo`,
  seasonSummary: ({ from, to, low, lowDays }) => {
    const weakest = `O mês mais fraco é ${low}, com ${lowDays} dias bons.`;
    if (!from) return `Tem vento o ano todo. ${weakest}`;
    return `A temporada ${from === to ? `é ${from}` : `vai de ${from} a ${to}`}. ${weakest}`;
  },
  noSeason: 'Quase não há vento bom com esse ajuste',
  goodDaysPerMonth: 'Dias bons por mês',
  chartNote: ({ hours, min, max, from, to }) =>
    `% dos dias com pelo menos ${hours} horas seguidas entre ${min} e ${max} nós, de dia. Anos de ${from} a ${to}.`,
  chartLegend: {
    good: 'direção boa (o número)',
    other: 'vento com outra direção',
    strong: 'forte demais pro seu nível',
    season: (source) => `temporada segundo ${source}`,
  },
  monthLabel: ({ month, good, other, strong }) =>
    `${month}: ${good}% dos dias com direção boa, ${other}% com outra direção, ${strong}% com vento acima do seu limite`,
  monthRatings: { great: 'ótimo', good: 'bom', sometimes: 'às vezes', rare: 'raro' },
  monthText: ({ days, hours, wind }) =>
    `Uns ${days} dias bons e ${hours} horas de vento bom${wind ? `, com ${wind} nós em média` : ''}.`,
  whereToGo: (month) => `Pra onde ir em ${month}?`,
  whereToGoHint: 'Toque em outro mês no gráfico para comparar.',
  inSeason: 'na temporada',
  offSeason: 'fora da época',
  noData: 'sem dados',
  loading: 'lendo…',
};
