/* Entry point: draws the panel and answers taps. */

import { loadAllHistory, loadForecast } from './api.js';
import { LEVELS } from './config.js';
import { LANGUAGES, spotText, t } from './i18n/index.js';
import { focusSpot, initMap, showRegion, updatePins } from './map.js';
import { SPOTS } from './spots.js';
import { saveSettings, settings, state } from './state.js';
import { nowView } from './views/now.js';
import { seasonView } from './views/season.js';

const REFRESH_AFTER_MS = 30 * 60_000;
const $ = (id) => document.getElementById(id);

/* ---------- drawing ---------- */

function render() {
  const restore = rememberPosition();
  const { spot } = state;

  renderFixedTexts();
  $('spots').innerHTML = SPOTS.map(
    (s) => `<button data-spot="${s.id}" aria-pressed="${s === spot}">${s.name}</button>`,
  ).join('');
  $('name').textContent = spot.name;
  $('place').textContent = spotText(spot).place;
  for (const tab of ['now', 'season']) $(`tab-${tab}`).setAttribute('aria-selected', state.tab === tab);
  $('view').innerHTML = state.tab === 'now' ? nowView(spot) : seasonView(spot);
  $('tips').innerHTML = spotText(spot)
    .tips.map((tip) => `<li>${tip}</li>`)
    .join('');
  renderSettings();

  restore();
  updatePins();
}

/* Texts marked with data-i18n in index.html. */
function renderFixedTexts() {
  document.documentElement.lang = t().locale;
  document.title = t().page.title;
  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = t().page[element.dataset.i18n];
  }
}

function renderSettings() {
  $('weight').value = settings.weight;
  $('min-wind').value = settings.minWind;
  $('weight-value').textContent = `${settings.weight} kg`;
  $('min-wind-value').textContent = t().knots(settings.minWind);
  $('language').value = settings.language;
  $('level').innerHTML = LEVELS.map(
    ({ id, maxWind }, i) => `
      <button data-level="${i}" aria-pressed="${i === settings.level}">${t().levels[id]}<br>
        <span class="small">${t().upToKnots(maxWind)}</span>
      </button>`,
  ).join('');
}

/* Redrawing replaces the buttons; this restores keyboard focus and the table scroll. */
function rememberPosition() {
  const focused = document.activeElement;
  const container = focused?.closest?.('#view, #spots, #level');
  const attribute = ['data-day', 'data-month', 'data-spot', 'data-level'].find((name) =>
    focused?.hasAttribute?.(name),
  );
  const value = attribute && focused.getAttribute(attribute);
  const scrollLeft = document.querySelector('.scroll')?.scrollLeft ?? 0;
  return () => {
    const table = document.querySelector('.scroll');
    if (table) table.scrollLeft = scrollLeft;
    if (container && attribute) {
      container.querySelector(`[${attribute}="${value}"]`)?.focus({ preventScroll: true });
    }
  };
}

/* ---------- actions ---------- */

function pickSpot(id, fromMap = false) {
  const spot = SPOTS.find((s) => s.id === id);
  if (!spot) return;
  state.spot = spot;
  if (window.location.hash.slice(1) !== id) window.history.replaceState(null, '', `#${id}`);
  focusSpot(spot, fromMap);
  render();
  $('panel').scrollTop = 0;
  $('spots').querySelector('[aria-pressed=true]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  if (state.tab === 'season') loadAllHistory(render);
}

function openTab(tab) {
  state.tab = tab;
  render();
  if (tab === 'season') loadAllHistory(render);
}

function changeSetting(key, value) {
  settings[key] = value;
  saveSettings();
  render();
}

const RETRY = {
  forecast: () => loadForecast(render),
  history: () => loadAllHistory(render),
};

document.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const { spot, day, month, region, level, tab, action } = button.dataset;
  if (spot) pickSpot(spot);
  else if (region) showRegion(region);
  else if (tab) openTab(tab);
  else if (action) RETRY[action]();
  else if (level) changeSetting('level', Number(level));
  else if (day) {
    state.day = Number(day);
    render();
  } else if (month) {
    state.month = Number(month);
    render();
  }
});

for (const [id, key] of [
  ['weight', 'weight'],
  ['min-wind', 'minWind'],
]) {
  $(id).addEventListener('input', (event) => changeSetting(key, Number(event.target.value)));
}
$('language').addEventListener('change', (event) => changeSetting('language', event.target.value));

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && Date.now() - state.forecastAt > REFRESH_AFTER_MS) loadForecast(render);
});
window.addEventListener('hashchange', () => pickSpot(window.location.hash.slice(1)));

/* ---------- start ---------- */

$('language').innerHTML = Object.entries(LANGUAGES)
  .map(([code, { name }]) => `<option value="${code}">${name}</option>`)
  .join('');
initMap($('map'), (id) => pickSpot(id, true));
render();
pickSpot(window.location.hash.slice(1));
loadForecast(render);
