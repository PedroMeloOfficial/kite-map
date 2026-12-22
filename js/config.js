/* Fixed values used across the site. */

export const LEVELS = [
  { id: 'beginner', maxWind: 20 },
  { id: 'intermediate', maxWind: 25 },
  { id: 'advanced', maxWind: 30 },
];

/* Hours of the day used in the calculations and in the table. */
export const FIRST_HOUR = 7;
export const LAST_HOUR = 20;

/* A session counts as good from 3 hours in a row. */
export const MIN_SESSION_HOURS = 3;

/* History covers the last 4 full years. */
export const LAST_YEAR = new Date().getFullYear() - 1;
export const FIRST_YEAR = LAST_YEAR - 3;
