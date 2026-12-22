/* Fixed values used across the site. */

export const LEVELS = [
  { id: 'beginner', maxWind: 20 },
  { id: 'intermediate', maxWind: 25 },
  { id: 'advanced', maxWind: 30 },
];

/* Hours of the day shown in the forecast table. */
export const FIRST_HOUR = 7;
export const LAST_HOUR = 20;

/* Hours of the day kept in the wind history; the ones without daylight do not count. */
export const HISTORY_FIRST_HOUR = 5;
export const HISTORY_LAST_HOUR = 21;

/* A day counts as good from 2 hours in a row. */
export const MIN_SESSION_HOURS = 2;

/*
 * Where the wind of each spot is read:
 *   global    9 km model, read at sea
 *   regional  2.5 km Canadian model, read at the spot itself
 */
export const MODELS = {
  global: { cell: 'sea' },
  regional: { cell: 'land' },
};

/* Each year costs about 26 calls per spot, and Open-Meteo allows 600 per minute. */
const HISTORY_YEARS = 2;

/* First and last full years of history. */
export function historyRange() {
  const last = new Date().getFullYear() - 1;
  return { from: last - HISTORY_YEARS + 1, to: last };
}
