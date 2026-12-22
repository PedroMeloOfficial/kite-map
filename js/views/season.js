/* "Best season" tab: good months of each spot and comparison between spots. */

import { historyRange, MIN_SESSION_HOURS } from '../config.js';
import { findSeason, rateMonth } from '../history.js';
import { spotText, t } from '../i18n/index.js';
import { spotMonths } from '../results.js';
import { SPOTS } from '../spots.js';
import { state, windLimits } from '../state.js';
import { capitalize, errorNote, legendItem, verdictPanel, warningNote } from './shared.js';

const PIXELS_PER_PERCENT = 1.2;

export function seasonView(spot) {
  if (spot.modelBlind) return localSeason(spot) + ranking(spot);
  const months = spotMonths(spot);
  return (months ? monthChart(spot, months) : loadingNote()) + warningNote(spot) + ranking(spot);
}

function loadingNote() {
  if (state.historyError) return errorNote(state.historyError, 'history');
  const { from, to } = historyRange();
  return `<p class="note">${t().loadingHistory(to - from + 1)}</p>`;
}

const sourceLink = ({ source: [name, url] }) => `<a href="${url}">${name}</a>`;

function seasonStrip({ season }) {
  if (!season) return '';
  const cells = t().months.map((_, i) => `<span class="${season.includes(i + 1) ? 'on' : ''}"></span>`);
  const names = season.map((month) => t().months[month - 1]).join(', ');
  return `<div class="season" role="img" aria-label="${t().seasonLabel(names)}">${cells.join('')}</div>`;
}

/* For spots where the model cannot see the wind, only the season from the local source counts. */
function localSeason(spot) {
  const buttons = t().months.map(
    (name, i) => `
      <button data-month="${i}" aria-pressed="${i === state.month}" aria-label="${name}">
        <span class="m plain">${t().monthsShort[i]}</span>
      </button>`,
  );
  return `
    <h2>${t().localSeason(spotText(spot).season)}</h2>
    <p class="small">${t().localSeasonNote(sourceLink(spot))}</p>
    <div class="months">${buttons.join('')}</div>${seasonStrip(spot)}`;
}

/* Headline of the tab: how much usable wind the best month has, and when the season is. */
function seasonPeak(months) {
  const season = findSeason(months);
  if (!season) return `<h2>${t().noSeason}</h2>`;
  const { peak, from, to, low } = season;
  const names = t().months;
  const summary = t().seasonSummary({
    from: from === (to + 1) % 12 ? null : names[from],
    to: names[to],
    low: names[low],
    lowDays: Math.round(months[low].days),
  });
  return `
    <section class="peak">
      <h2>${t().seasonPeak}</h2>
      <p class="peak-hours">${Math.round(months[peak].hours)} h</p>
      <p class="peak-month">${t().peakMonth(names[peak], Math.round(months[peak].days))}</p>
      <p class="small">${summary}</p>
    </section>`;
}

function monthChart(spot, months) {
  const { chartLegend, months: monthNames } = t();
  const selected = months[state.month];
  const { rating, label } = rateMonth(selected.good);
  const wind = Math.round(selected.wind);
  const note = t().chartNote({ hours: MIN_SESSION_HOURS, ...windLimits(), ...historyRange() });
  const monthText = t().monthText({
    days: Math.round(selected.days),
    hours: Math.round(selected.hours),
    wind,
  });
  return `
    ${seasonPeak(months)}
    <h2>${t().goodDaysPerMonth}</h2>
    <p class="small">${note}</p>
    <div class="months">${months.map(monthColumn).join('')}</div>${seasonStrip(spot)}
    <div class="legend">
      ${legendItem('sea', chartLegend.good)}${legendItem('mute', chartLegend.other)}
      ${months.some((m) => m.strong >= 1) ? legendItem('maybe', chartLegend.strong) : ''}
      ${spot.season ? legendItem('kite', chartLegend.season(sourceLink(spot))) : ''}
    </div>
    ${verdictPanel(rating, `${capitalize(monthNames[state.month])}: ${t().monthRatings[label]}`, monthText, selected.wind)}`;
}

function monthColumn({ good, otherDirection, strong }, i) {
  /* from top to bottom; slices under 1% are hidden */
  const parts = [
    ['other', otherDirection],
    ['strong', strong],
    ['good-days', good],
  ].filter(([, percent]) => percent >= 1);
  const label = t().monthLabel({
    month: t().months[i],
    good: Math.round(good),
    other: Math.round(otherDirection),
    strong: Math.round(strong),
  });
  const bars = parts.map(
    ([kind, percent], position) =>
      `<span class="${kind} ${position === 0 ? 'top' : ''}" style="height:${percent * PIXELS_PER_PERCENT}px"></span>`,
  );
  return `
    <button data-month="${i}" aria-pressed="${i === state.month}"
      aria-label="${label}">
      <span class="col"><span class="n">${Math.round(good)}</span>${bars.join('')}</span>
      <span class="m">${t().monthsShort[i]}</span>
    </button>`;
}

/* "Where to go" list: every spot in the chosen month, from best to worst. */
function ranking(currentSpot) {
  const rows = SPOTS.map((spot) => rankingRow(spot)).sort((a, b) => b.order - a.order);
  const items = rows.map(
    ({ spot, percent, label }) => `
      <li><button data-spot="${spot.id}" aria-current="${spot === currentSpot}">
        <span>${spot.name}</span>
        <span class="t">${percent == null ? '' : `<i style="width:${percent}%"></i>`}</span>
        <span class="r">${label}</span>
      </button></li>`,
  );
  return `
    <h2>${t().whereToGo(t().months[state.month])}</h2>
    <p class="small">${t().whereToGoHint}</p>
    <ul class="rank">${items.join('')}</ul>`;
}

function rankingRow(spot) {
  if (spot.modelBlind) {
    const inSeason = spot.season.includes(state.month + 1);
    return { spot, order: inSeason ? 101 : -1, label: inSeason ? t().inSeason : t().offSeason };
  }
  const months = spotMonths(spot);
  if (!months) return { spot, order: -2, label: state.historyError ? t().noData : t().loading };
  const { good } = months[state.month];
  return {
    spot,
    order: good,
    percent: good,
    label: `${Math.round(good)}% ${t().monthRatings[rateMonth(good).label]}`,
  };
}
