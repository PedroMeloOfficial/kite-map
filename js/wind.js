/* Wind maths: direction, kite size and daily rating. No access to the screen or the network. */

import { MIN_SESSION_HOURS } from './config.js';

const toRadians = (degrees) => (degrees * Math.PI) / 180;

export const mean = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;

/* Mean of angles: 350 and 10 give 0, not 180. */
export function meanDirection(degrees) {
  const y = mean(degrees.map((d) => Math.sin(toRadians(d))));
  const x = mean(degrees.map((d) => Math.cos(toRadians(d))));
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

/* Ranges may cross north, such as [290, 45]. */
function inRange(degrees, [from, to]) {
  return from <= to ? degrees >= from && degrees <= to : degrees >= from || degrees <= to;
}

/* 'good', 'bad' (blows away from the beach) or 'maybe' (in between). */
export function directionRating(spot, degrees) {
  if (inRange(degrees, spot.goodDirs)) return 'good';
  if (inRange(degrees, spot.badDirs)) return 'bad';
  return 'maybe';
}

/* Common rule of thumb among riders: weight (kg) x 2.2 / wind (knots) = area in square metres. */
export const kiteSize = (weight, wind) => (weight * 2.2) / wind;

/* The screen shows whole knots, so 11.6 counts as 12. */
export const isAboveMin = (wind, limits) => wind >= limits.min - 0.5;
export const isAboveMax = (wind, limits) => wind >= limits.max + 0.5;
export const isSailable = (wind, limits) => isAboveMin(wind, limits) && !isAboveMax(wind, limits);

/* Longest run of consecutive hours that passes the test. On a tie, the windiest wins. */
export function longestRun(hours, test) {
  const averageWind = (run) => mean(run.map((h) => h.wind));
  let best = [];
  let current = [];
  for (const h of hours) {
    if (!test(h)) {
      current = [];
      continue;
    }
    const follows = current.length > 0 && h.hour === current[current.length - 1].hour + 1;
    current = follows ? [...current, h] : [h];
    const isLonger = current.length > best.length;
    const isWindierTie = current.length === best.length && averageWind(current) > averageWind(best);
    if (isLonger || isWindierTie) best = current;
  }
  return best;
}

/*
 * Rates one day at one spot. Returns:
 *   rating    'good', 'maybe' or 'bad'
 *   verdict   key of the title in the i18n files
 *   window    hours of the best window (empty when there is none)
 *   gustHours when only the gusts reach the minimum, the hours in which they do
 *   wind      mean wind of the window, in knots
 *   direction mean direction of the window, in degrees
 *   cautions  [{ type, value }], also keys in the i18n files
 *   peak      strongest wind of the day, in knots
 */
export function rateDay(spot, hours, limits) {
  const daylight = hours.filter((h) => h.isDay);
  const none = { rating: 'bad', window: [], cautions: [], peak: 0 };
  if (!daylight.length) return { ...none, verdict: 'dayOver' };

  const peak = Math.max(...daylight.map((h) => h.wind));
  const window = longestRun(
    daylight,
    (h) => isSailable(h.wind, limits) && directionRating(spot, h.dir) !== 'bad',
  );
  if (!window.length) {
    const verdict = reasonForNoWindow(daylight, limits);
    const gustHours = verdict === 'tooWeak' ? gustWindow(spot, daylight, limits) : [];
    if (gustHours.length < MIN_SESSION_HOURS) return { ...none, verdict, peak };
    return { ...none, rating: 'maybe', verdict: 'gustsOnly', gustHours, peak };
  }

  const wind = mean(window.map((h) => h.wind));
  const direction = meanDirection(window.map((h) => h.dir));
  const gust = Math.max(...window.map((h) => h.gust || 0));
  const rain = Math.max(...window.map((h) => h.rain ?? 0));
  const goodHours = window.filter((h) => directionRating(spot, h.dir) === 'good').length;

  const cautions = [];
  if (goodHours < window.length / 2) cautions.push({ type: 'direction' });
  if (gust > wind * 1.5 || gust > limits.max + 5) cautions.push({ type: 'gusts', value: Math.round(gust) });
  if (rain >= 60) cautions.push({ type: 'rain', value: rain });

  let verdict = 'good';
  if (spot.unconfirmed) verdict = 'unconfirmed';
  else if (window.length < MIN_SESSION_HOURS) verdict = 'short';
  else if (cautions.length) verdict = 'caution';

  const rating = verdict === 'good' ? 'good' : 'maybe';
  return { rating, verdict, window, wind, direction, cautions, peak };
}

/* Longest run in which the gusts, but not the steady wind, reach the minimum. */
const gustWindow = (spot, daylight, limits) =>
  longestRun(daylight, (h) => isAboveMin(h.gust ?? 0, limits) && directionRating(spot, h.dir) !== 'bad');

function reasonForNoWindow(daylight, limits) {
  if (daylight.filter((h) => isAboveMax(h.wind, limits)).length >= 2) return 'tooStrong';
  if (daylight.some((h) => isAboveMin(h.wind, limits))) return 'offshore';
  return 'tooWeak';
}
