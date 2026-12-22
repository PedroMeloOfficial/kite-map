const directions = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'];

export default {
  name: 'English',
  locale: 'en-CA',
  compass8: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'],
  months: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
  monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],

  /* fixed texts, used by data-i18n in index.html */
  page: {
    title: 'Kite map',
    regionAll: 'All',
    regionNe: 'Northeast',
    regionRj: 'Rio',
    regionBc: 'BC',
    tabNow: 'Now',
    tabSeason: 'Best season',
    settings: 'Your settings',
    settingsNote: 'Saved only in this browser.',
    weight: 'Weight',
    minWind: 'Minimum wind',
    level: 'Level',
    language: 'Language',
    beforeYouGo: 'Before you go',
    rulesNote:
      'Direction ranges come from the sources cited and from the position of the beach on the map. Rules change: check locally.',
    windData: 'Wind data:',
    disclaimer:
      'The suggested kite is an estimate from weight and wind; board, gusts and level change the choice. Check at the spot, with a school or local riders, before going in the water.',
  },
  regions: { rj: 'Rio', ne: 'Northeast', bc: 'BC' },
  levels: { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' },
  knots: (n) => `${n} knots`,
  upToKnots: (n) => `up to ${n} knots`,

  mapError: 'The map did not load. Pick a spot from the list.',
  warning: 'Heads up.',
  loadError: 'It did not load.',
  retry: 'Try again',
  errors: {
    offline: 'No connection to Open-Meteo. Check your internet and try again.',
    dailyLimit: 'The free daily Open-Meteo limit is used up on this network. Come back tomorrow.',
    rateLimit: 'Too many requests to Open-Meteo in a row. Wait a minute and try again.',
    serverError: 'Open-Meteo answered with an error. Try again in a little while.',
  },

  kiteLabel: (size) => `Kite of about ${size} square metres`,
  forWeight: (kg) => `for ${kg} kg`,

  loadingForecast: 'Fetching the forecast…',
  today: 'Today',
  dayDate: (day, month) => `${month}/${day}`,
  verdicts: {
    good: 'Good to go',
    caution: 'Rideable, with care',
    short: 'Short window',
    dayOver: 'The day is over',
    tooStrong: 'Too much wind',
    offshore: 'Bad direction',
    tooWeak: 'Not enough wind',
    gustsOnly: 'Gusts only',
  },
  windowText: ({ from, to, wind, direction }) =>
    `From ${from}:00 to ${to}:00, about ${wind} knots from the ${directions[direction]}`,
  cautionText: (list) => `. Watch out: ${list}`,
  cautions: {
    direction: () => 'the direction needs care',
    gusts: (n) => `gusts up to ${n} knots`,
    rain: (n) => `rain likely (${n}%)`,
  },
  noWindowText: {
    dayOver: () => 'Pick another day below.',
    tooStrong: ({ max }) => `It goes over ${max} knots, the limit for your level.`,
    offshore: () => 'There is wind, but it blows away from the beach.',
    gustsOnly: ({ from, to, gust, peak, min }) =>
      `Gusts reach ${gust} knots from ${from}:00 to ${to}:00, but the steady wind stays at ${peak}. You asked for at least ${min}.`,
    tooWeak: ({ peak, min, isToday }) =>
      `The most ${isToday ? 'left for today' : 'for the day'} is ${peak} knots. You asked for at least ${min}.`,
  },
  dayLabel: ({ day, peak, gust, verdict }) =>
    `${day}, wind up to ${peak} knots, gusts up to ${gust}, ${verdict}`,
  gustShort: (n) => `G ${n}`,
  dayHint:
    'Large number = strongest steady wind; G = strongest gust, in knots. For today, only the hours left. Local time.',
  hourByHour: (day) => `${day}, hour by hour`,
  hourTable: 'Hour by hour table',
  hourLabel: ({ hour, wind, gust, direction }) => `${hour}:00: ${wind} knots, gusts ${gust}, ${direction}`,
  rows: { hour: 'Hour', wind: 'Wind', gust: 'Gusts', from: 'From', rain: 'Rain %', temp: '°C' },
  legend: {
    window: 'best window',
    rest: 'rest of the day',
    gust: 'solid line: gusts',
    min: 'dashed line: your minimum',
  },
  direction: 'Direction',
  compassLabel: (spot) => `Wind directions at ${spot}`,
  windNow: (wind, direction) => `Now: <b>${wind} knots</b> from the ${directions[direction]}`,
  goodDirection: (text) => `Good: ${text}`,
  badDirection: 'Bad: blows away from the beach',
  fetchedAt: (time) => `Forecast fetched at ${time}. After the third day, treat it as a trend.`,

  loadingHistory: (years) => `Reading ${years} years of wind, hour by hour. Only slow the first time.`,
  seasonLabel: (months) => `Season: ${months}`,
  localSeason: (season) => `Season: ${season}`,
  localSeasonNote: (source) =>
    `Source: ${source}. The model history is hidden here because it cannot see the thermal wind and would rate every month as bad.`,
  seasonPeak: 'Season peak',
  peakMonth: (month, days) => `of usable wind in ${month}, over ${days} good days`,
  seasonSummary: ({ from, to, low, lowDays }) => {
    const weakest = `The weakest month is ${low}, with ${lowDays} good days.`;
    if (!from) return `There is wind all year round. ${weakest}`;
    return `The season ${from === to ? `is ${from}` : `runs from ${from} to ${to}`}. ${weakest}`;
  },
  noSeason: 'Hardly any usable wind with these settings',
  goodDaysPerMonth: 'Good days per month',
  chartNote: ({ hours, min, max, from, to }) =>
    `% of days with at least ${hours} hours in a row between ${min} and ${max} knots, in daylight. Years ${from} to ${to}.`,
  chartLegend: {
    good: 'good direction (the number)',
    other: 'wind from another direction',
    strong: 'too strong for your level',
    season: (source) => `season according to ${source}`,
  },
  monthLabel: ({ month, good, other, strong }) =>
    `${month}: ${good}% of days with good direction, ${other}% from another direction, ${strong}% above your limit`,
  monthRatings: { great: 'great', good: 'good', sometimes: 'sometimes', rare: 'rare' },
  monthText: ({ days, hours, wind }) =>
    `About ${days} good days and ${hours} hours of usable wind${wind ? `, averaging ${wind} knots` : ''}.`,
  whereToGo: (month) => `Where to go in ${month}?`,
  whereToGoHint: 'Tap another month in the chart to compare.',
  inSeason: 'in season',
  offSeason: 'off season',
  noData: 'no data',
  loading: 'reading…',
};
