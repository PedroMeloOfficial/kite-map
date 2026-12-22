/* Wind history: compact format for browser storage and monthly statistics. */

import { HISTORY_FIRST_HOUR, HISTORY_LAST_HOUR, MIN_SESSION_HOURS } from './config.js';
import { directionRating, isAboveMax, isSailable, mean } from './wind.js';

/*
 * Each day becomes a short string: 1 letter for the month and 2 per hour.
 * The first letter of an hour is the wind in 0.5 knot steps; the second is the direction in 16 sectors.
 * Night hours are stored with no wind. That is about 50 KB per spot, against 1 MB in the API response.
 */
const ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
const HOURS_PER_DAY = HISTORY_LAST_HOUR - HISTORY_FIRST_HOUR + 1;
const DAY_LENGTH = 1 + HOURS_PER_DAY * 2;

export function packHistory(hourly) {
  const days = [];
  let row = '';
  hourly.time.forEach((time, i) => {
    const hour = Number(time.slice(11, 13));
    if (hour < HISTORY_FIRST_HOUR || hour > HISTORY_LAST_HOUR) return;
    const wind = hourly.is_day[i] ? hourly.wind_speed_10m[i] || 0 : 0;
    const direction = hourly.wind_direction_10m[i] || 0;
    row += ALPHABET[Math.min(63, Math.floor(wind * 2 + 1e-6))];
    row += ALPHABET[Math.round(direction / 22.5) % 16];
    if (hour === HISTORY_LAST_HOUR) {
      days.push(ALPHABET[Number(time.slice(5, 7))] + row);
      row = '';
    }
  });
  return days.join('');
}

function readDay(packed, start) {
  const month = ALPHABET.indexOf(packed[start]) - 1;
  const hours = [];
  for (let i = 0; i < HOURS_PER_DAY; i++) {
    const at = start + 1 + i * 2;
    hours.push({
      wind: ALPHABET.indexOf(packed[at]) / 2,
      dir: ALPHABET.indexOf(packed[at + 1]) * 22.5,
    });
  }
  return { month, hours };
}

/* 'good', 'strong', 'otherDirection' or null, plus the wind of the usable hours. */
function classifyDay(spot, hours, limits) {
  let goodRun = [];
  let sailableRun = 0;
  let strongRun = 0;
  let isSailableDay = false;
  let isStrong = false;
  const usableWinds = [];

  /* only hours inside a run that is long enough for a session are usable */
  const closeRun = () => {
    if (goodRun.length >= MIN_SESSION_HOURS) usableWinds.push(...goodRun);
    goodRun = [];
  };

  for (const { wind, dir } of hours) {
    const sailable = isSailable(wind, limits);
    if (sailable && directionRating(spot, dir) === 'good') goodRun.push(wind);
    else closeRun();
    sailableRun = sailable ? sailableRun + 1 : 0;
    strongRun = isAboveMax(wind, limits) ? strongRun + 1 : 0;
    isSailableDay ||= sailableRun >= MIN_SESSION_HOURS;
    isStrong ||= strongRun >= MIN_SESSION_HOURS;
  }
  closeRun();

  if (usableWinds.length) return { kind: 'good', usableWinds };
  if (isStrong) return { kind: 'strong', usableWinds };
  return { kind: isSailableDay ? 'otherDirection' : null, usableWinds };
}

/*
 * One item per month:
 *   good, otherDirection, strong   % of the days of each kind
 *   days, hours                    good days and usable hours in an average year
 *   wind                           mean wind of the usable hours, in knots
 */
export function monthlyStats(spot, packed, limits) {
  const months = Array.from({ length: 12 }, () => ({
    total: 0,
    good: 0,
    otherDirection: 0,
    strong: 0,
    winds: [],
  }));
  for (let start = 0; start + DAY_LENGTH <= packed.length; start += DAY_LENGTH) {
    const { month, hours } = readDay(packed, start);
    const { kind, usableWinds } = classifyDay(spot, hours, limits);
    months[month].total++;
    if (kind) months[month][kind]++;
    months[month].winds.push(...usableWinds);
  }
  const years = Math.max(1, Math.round(packed.length / DAY_LENGTH / 365.25));
  const percent = (part, total) => (total ? (part / total) * 100 : 0);
  return months.map((m) => ({
    good: percent(m.good, m.total),
    otherDirection: percent(m.otherDirection, m.total),
    strong: percent(m.strong, m.total),
    days: m.good / years,
    hours: m.winds.length / years,
    wind: m.winds.length ? mean(m.winds) : 0,
  }));
}

/*
 * Season of a spot: the peak month and its neighbours that also have more good days than average.
 * Months are indexes from 0 to 11. Returns null when there is hardly any usable wind.
 */
export function findSeason(months) {
  const days = months.map((m) => m.days);
  const peak = months.reduce((best, m, i) => {
    const current = months[best];
    return m.days > current.days || (m.days === current.days && m.hours > current.hours) ? i : best;
  }, 0);
  if (days[peak] < 1) return null;
  const average = mean(days);
  let from = peak;
  let to = peak;
  let length = 1;
  while (length < 12 && days[(from + 11) % 12] >= average) {
    from = (from + 11) % 12;
    length++;
  }
  while (length < 12 && days[(to + 1) % 12] >= average) {
    to = (to + 1) % 12;
    length++;
  }
  return { peak, from, to, low: days.indexOf(Math.min(...days)) };
}

/* Rates a month by its % of good days. The label is a key in the i18n files. */
export function rateMonth(percentGood) {
  const p = Math.round(percentGood);
  if (p >= 50) return { rating: 'good', label: 'great' };
  if (p >= 30) return { rating: 'good', label: 'good' };
  if (p >= 15) return { rating: 'maybe', label: 'sometimes' };
  return { rating: 'bad', label: 'rare' };
}
