/* Screen state, the visitor's settings and browser storage. */

import { LEVELS } from './config.js';
import { SPOTS } from './spots.js';

/* localStorage may be blocked or full; the site works without it. */
export const store = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* carry on without saving */
    }
  },
};

const SETTINGS_KEY = 'kite.settings';
const browserLanguage = globalThis.navigator?.language?.startsWith('pt') ? 'pt' : 'en';

/* weight in kg, minWind in knots, level is an index in LEVELS */
export const settings = {
  weight: 70,
  minWind: 12,
  level: 0,
  language: browserLanguage,
  ...store.get(SETTINGS_KEY),
};

export function saveSettings() {
  store.set(SETTINGS_KEY, settings);
}

/* Wind range the rider accepts, in knots. */
export function windLimits() {
  return { min: settings.minWind, max: LEVELS[settings.level].maxWind };
}

export const state = {
  spot: SPOTS[0],
  tab: 'now',
  day: null /* null: today, or tomorrow once today's daylight is over */,
  month: new Date().getMonth(),
  forecast: null,
  forecastError: '',
  forecastAt: 0,
  history: {},
  historyError: '',
};
