/* Combines loaded data and settings: the rating of each day and the statistics of each month. */

import { monthlyStats } from './history.js';
import { state, windLimits } from './state.js';
import { rateDay } from './wind.js';

/* Rating of every forecast day. For today, only the hours still ahead count. */
export function dayResults(spot) {
  return state.forecast[spot.id].days.map(({ hours }) =>
    rateDay(
      spot,
      hours.filter((h) => !h.isPast),
      windLimits(),
    ),
  );
}

/* Day picked by the visitor or, by default, the first one with daylight left. */
export function selectedDay(results) {
  const firstUseful = Math.max(
    0,
    results.findIndex((r) => r.verdict !== 'dayOver'),
  );
  return Math.min(state.day ?? firstUseful, results.length - 1);
}

const cache = new Map();

/* Statistics per month, or null while the history has not arrived. */
export function spotMonths(spot) {
  const packed = state.history[spot.id];
  if (!packed) return null;
  const limits = windLimits();
  const key = `${spot.id},${limits.min},${limits.max}`;
  if (!cache.has(key)) cache.set(key, monthlyStats(spot, packed, limits));
  return cache.get(key);
}
