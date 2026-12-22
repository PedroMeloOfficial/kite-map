/*
 * Talks to Open-Meteo (https://open-meteo.com). No API key needed.
 * Error messages are keys in the i18n files.
 */

import { historyRange, MODELS } from './config.js';
import { packHistory } from './history.js';
import { SPOTS } from './spots.js';
import { state, store } from './state.js';

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
/* The regional model is only in the archive of past forecasts. */
const HISTORY_URL = {
  global: 'https://archive-api.open-meteo.com/v1/archive',
  regional: 'https://historical-forecast-api.open-meteo.com/v1/forecast',
};
const RETRY_AFTER_MS = 61_000;
const MAX_RETRIES = 2;

const buildUrl = (base, params) =>
  `${base}?${Object.entries({ wind_speed_unit: 'kn', ...params })
    .map(([key, value]) => `${key}=${value}`)
    .join('&')}`;

async function getJson(url) {
  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error('offline');
  }
  if (response.status === 429) {
    const { reason = '' } = await response.json().catch(() => ({}));
    if (/daily/i.test(reason)) {
      throw new Error('dailyLimit');
    }
    const error = new Error('rateLimit');
    error.canRetry = true;
    throw error;
  }
  if (!response.ok) {
    throw new Error('serverError');
  }
  return response.json();
}

function parseForecast({ hourly, current, utc_offset_seconds: offset }) {
  /* local time at the spot, in the same format as the API */
  const now = new Date(Date.now() + offset * 1000).toISOString().slice(0, 13);
  const days = new Map();
  hourly.time.forEach((time, i) => {
    const wind = hourly.wind_speed_10m[i];
    const dir = hourly.wind_direction_10m[i];
    if (wind == null || dir == null) return;
    const date = time.slice(0, 10);
    if (!days.has(date)) days.set(date, { date, hours: [] });
    days.get(date).hours.push({
      hour: Number(time.slice(11, 13)),
      wind,
      dir,
      gust: hourly.wind_gusts_10m?.[i],
      rain: hourly.precipitation_probability?.[i],
      temp: hourly.temperature_2m?.[i],
      isDay: Boolean(hourly.is_day[i]),
      isPast: time.slice(0, 13) < now,
    });
  });
  return { days: [...days.values()], current };
}

/* 7-day forecast of the spots that share a model, in a single request. */
async function fetchForecast(model) {
  const spots = SPOTS.filter((s) => s.model === model);
  const url = buildUrl(FORECAST_URL, {
    latitude: spots.map((s) => s.windPoint[0]),
    longitude: spots.map((s) => s.windPoint[1]),
    hourly:
      'wind_speed_10m,wind_gusts_10m,wind_direction_10m,precipitation_probability,temperature_2m,is_day',
    current: 'wind_speed_10m,wind_direction_10m',
    timezone: 'auto',
    forecast_days: 7,
    cell_selection: MODELS[model].cell,
  });
  /* the API returns a list, or a single object when there is only one spot */
  const places = [await getJson(url)].flat();
  return places.map((place, i) => [spots[i].id, parseForecast(place)]);
}

export async function loadForecast(onChange) {
  state.forecastError = '';
  try {
    const models = [...new Set(SPOTS.map((s) => s.model))];
    const entries = await Promise.all(models.map(fetchForecast));
    state.forecast = Object.fromEntries(entries.flat());
    state.forecastAt = Date.now();
  } catch (error) {
    state.forecastError = error.message;
  }
  onChange();
}

async function loadHistory(spot) {
  const { from, to } = historyRange();
  const key = `kite.h2.${spot.id}.${from}-${to}`;
  let packed = store.get(key);
  if (!packed) {
    const url = buildUrl(HISTORY_URL[spot.model], {
      latitude: spot.windPoint[0],
      longitude: spot.windPoint[1],
      start_date: `${from}-01-01`,
      end_date: `${to}-12-31`,
      hourly: 'wind_speed_10m,wind_direction_10m,is_day',
      timezone: spot.timezone,
      cell_selection: MODELS[spot.model].cell,
      ...(spot.model === 'global' && { models: 'ecmwf_ifs' }),
    });
    packed = packHistory((await getJson(url)).hourly);
    store.set(key, packed);
  }
  state.history[spot.id] = packed;
}

let isLoadingHistory = false;

/* One spot at a time, to respect the API limit per minute: the open one, its region, then the others. */
export async function loadAllHistory(onChange) {
  if (isLoadingHistory) return;
  isLoadingHistory = true;
  state.historyError = '';
  let retries = 0;
  for (;;) {
    const sameRegion = SPOTS.filter((s) => s.region === state.spot.region);
    const next = [state.spot, ...sameRegion, ...SPOTS].find((s) => !s.modelBlind && !state.history[s.id]);
    if (!next) break;
    try {
      await loadHistory(next);
      onChange();
    } catch (error) {
      if (error.canRetry && retries++ < MAX_RETRIES) {
        await new Promise((resolve) => setTimeout(resolve, RETRY_AFTER_MS));
        continue;
      }
      state.historyError = error.message;
      break;
    }
  }
  isLoadingHistory = false;
  onChange();
}
