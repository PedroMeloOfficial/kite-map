/* Wind history: compact format for browser storage and monthly statistics. */

import { FIRST_HOUR, LAST_HOUR, MIN_SESSION_HOURS } from './config.js';
import { directionRating, isAboveMax, isSailable, mean } from './wind.js';

/*
 * Each day becomes a short string: 1 letter for the month and 2 per hour.
 * The first letter of an hour is the wind in 0.5 knot steps; the second is the direction in 16 sectors.
 * Night hours are stored with no wind. That is about 40 KB per spot, against 1 MB in the API response.
 */
const ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
const HOURS_PER_DAY = LAST_HOUR - FIRST_HOUR + 1;
const DAY_LENGTH = 1 + HOURS_PER_DAY * 2;

export function packHistory(hourly) {
  const days = [];
  let row = '';
  hourly.time.forEach((time, i) => {
    const hour = Number(time.slice(11, 13));
    if (hour < FIRST_HOUR || hour > LAST_HOUR) return;
    const wind = hourly.is_day[i] ? hourly.wind_speed_10m[i] || 0 : 0;
    const direction = hourly.wind_direction_10m[i] || 0;
    row += ALPHABET[Math.min(63, Math.floor(wind * 2 + 1e-6))];
    row += ALPHABET[Math.round(direction / 22.5) % 16];
    if (hour === LAST_HOUR) {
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

/* 'good', 'strong', 'otherDirection' or null, plus the wind of the good hours. */
function classifyDay(spot, hours, limits) {
  let goodRun = 0;
  let sailableRun = 0;
  let strongRun = 0;
  let isGood = false;
  let isSailableDay = false;
  let isStrong = false;
  const goodWinds = [];

  for (const { wind, dir } of hours) {
    const sailable = isSailable(wind, limits);
    if (sailable && directionRating(spot, dir) === 'good') {
      goodRun++;
      goodWinds.push(wind);
    } else {
      goodRun = 0;
    }
    sailableRun = sailable ? sailableRun + 1 : 0;
    strongRun = isAboveMax(wind, limits) ? strongRun + 1 : 0;
    isGood ||= goodRun >= MIN_SESSION_HOURS;
    isSailableDay ||= sailableRun >= MIN_SESSION_HOURS;
    isStrong ||= strongRun >= MIN_SESSION_HOURS;
  }

  if (isGood) return { kind: 'good', goodWinds };
  if (isStrong) return { kind: 'strong', goodWinds: [] };
  return { kind: isSailableDay ? 'otherDirection' : null, goodWinds: [] };
}

/*
 * For each month, the % of days of each kind and the mean wind of the good hours:
 * [{ good, otherDirection, strong, wind }, ...]
 */
export function monthlyStats(spot, packed, limits) {
  const months = Array.from({ length: 12 }, () => ({
    days: 0,
    good: 0,
    otherDirection: 0,
    strong: 0,
    winds: [],
  }));
  for (let start = 0; start + DAY_LENGTH <= packed.length; start += DAY_LENGTH) {
    const { month, hours } = readDay(packed, start);
    const { kind, goodWinds } = classifyDay(spot, hours, limits);
    months[month].days++;
    if (kind) months[month][kind]++;
    months[month].winds.push(...goodWinds);
  }
  const percent = (part, total) => (total ? (part / total) * 100 : 0);
  return months.map((m) => ({
    good: percent(m.good, m.days),
    otherDirection: percent(m.otherDirection, m.days),
    strong: percent(m.strong, m.days),
    wind: m.winds.length ? mean(m.winds) : 0,
  }));
}

/* Rates a month by its % of good days. The label is a key in the i18n files. */
export function rateMonth(percentGood) {
  const p = Math.round(percentGood);
  if (p >= 50) return { rating: 'good', label: 'great' };
  if (p >= 30) return { rating: 'good', label: 'good' };
  if (p >= 15) return { rating: 'maybe', label: 'sometimes' };
  return { rating: 'bad', label: 'rare' };
}
