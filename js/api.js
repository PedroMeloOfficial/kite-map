/*
 * Talks to Open-Meteo (https://open-meteo.com). No API key needed.
 * Error messages are keys in the i18n files.
 */

import { FIRST_YEAR, LAST_YEAR } from './config.js';
import { packHistory } from './history.js';
import { SPOTS } from './spots.js';
import { state, store } from './state.js';

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const ARCHIVE_URL = 'https://archive-api.open-meteo.com/v1/archive';
const RETRY_AFTER_MS = 61_000;
const MAX_RETRIES = 2;

/* cell_selection=sea makes Open-Meteo read a grid cell over water instead of land. */
const buildUrl = (base, params) =>
  `${base}?${Object.entries({ wind_speed_unit: 'kn', cell_selection: 'sea', ...params })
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

/* 7-day forecast for every spot in a single request. */
export async function loadForecast(onChange) {
  state.forecastError = '';
  const url = buildUrl(FORECAST_URL, {
    latitude: SPOTS.map((s) => s.windPoint[0]),
    longitude: SPOTS.map((s) => s.windPoint[1]),
    hourly:
      'wind_speed_10m,wind_gusts_10m,wind_direction_10m,precipitation_probability,temperature_2m,is_day',
    current: 'wind_speed_10m,wind_direction_10m',
    timezone: 'auto',
    forecast_days: 7,
  });
  try {
    const places = await getJson(url);
    state.forecast = Object.fromEntries(places.map((place, i) => [SPOTS[i].id, parseForecast(place)]));
    state.forecastAt = Date.now();
  } catch (error) {
    state.forecastError = error.message;
  }
  onChange();
}

async function loadHistory(spot) {
  const key = `kite.h1.${spot.id}.${FIRST_YEAR}-${LAST_YEAR}`;
  let packed = store.get(key);
  if (!packed) {
    const url = buildUrl(ARCHIVE_URL, {
      latitude: spot.windPoint[0],
      longitude: spot.windPoint[1],
      start_date: `${FIRST_YEAR}-01-01`,
      end_date: `${LAST_YEAR}-12-31`,
      hourly: 'wind_speed_10m,wind_direction_10m,is_day',
      timezone: spot.timezone,
      models: 'ecmwf_ifs',
    });
    packed = packHistory((await getJson(url)).hourly);
    store.set(key, packed);
  }
  state.history[spot.id] = packed;
}

let isLoadingHistory = false;

/* One spot at a time, starting with the open one, to respect the API limit per minute. */
export async function loadAllHistory(onChange) {
  if (isLoadingHistory) return;
  isLoadingHistory = true;
  state.historyError = '';
  let retries = 0;
  for (;;) {
    const next = [state.spot, ...SPOTS].find((s) => !s.modelBlind && !state.history[s.id]);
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
