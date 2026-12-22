/* "Now" tab: 7-day forecast. */

import { FIRST_HOUR, LAST_HOUR } from '../config.js';
import { spotText, t } from '../i18n/index.js';
import { dayResults, selectedDay } from '../results.js';
import { settings, state, windLimits } from '../state.js';
import { directionRating, isSailable } from '../wind.js';
import { capitalize, errorNote, ICONS, legendItem, verdictPanel, warningNote } from './shared.js';

const CHART_HEIGHT = 120;
const round = (value) => (value == null ? '–' : Math.round(value));

export function nowView(spot) {
  if (!state.forecast) {
    const status = state.forecastError
      ? errorNote(state.forecastError, 'forecast')
      : `<p class="note">${t().loadingForecast}</p>`;
    return warningNote(spot) + status;
  }
  const { days, current } = state.forecast[spot.id];
  const results = dayResults(spot);
  const index = selectedDay(results);
  const result = results[index];
  return [
    warningNote(spot),
    verdictPanel(result.rating, t().verdicts[result.verdict], resultText(result, index), result.wind),
    dayPicker(days, results, index),
    hourTable(spot, days[index], result, index),
    directionPanel(spot, current),
    footer(),
  ].join('');
}

/* index in the 8-point compass of the i18n files */
const sector = (degrees) => Math.round(degrees / 45) % 8;

const maxGust = (hours) => Math.round(Math.max(0, ...hours.map((h) => h.gust ?? 0)));

function resultText({ verdict, window, gustHours = [], wind, direction, cautions, peak }, index) {
  if (!window.length) {
    return t().noWindowText[verdict]({
      ...windLimits(),
      ...(gustHours.length && {
        from: gustHours[0].hour,
        to: gustHours[gustHours.length - 1].hour + 1,
        gust: maxGust(gustHours),
      }),
      peak: Math.round(peak),
      isToday: index === 0,
    });
  }
  const text = t().windowText({
    from: window[0].hour,
    to: window[window.length - 1].hour + 1,
    wind: Math.round(wind),
    direction: sector(direction),
  });
  const list = cautions.map(({ type, value }) => t().cautions[type](value)).join(', ');
  return `${text}${list ? t().cautionText(list) : ''}.`;
}

function dayName(date, index, style) {
  if (index === 0) return t().today;
  return new Date(`${date}T12:00Z`)
    .toLocaleDateString(t().locale, { weekday: style, timeZone: 'UTC' })
    .replace('.', '');
}

function dayPicker(days, results, selected) {
  const buttons = days.map(({ date, hours }, i) => {
    const { rating, verdict } = results[i];
    const peak = verdict === 'dayOver' ? '–' : Math.round(results[i].peak);
    const gust = verdict === 'dayOver' ? '–' : maxGust(hours.filter((h) => h.isDay && !h.isPast));
    const label = t().dayLabel({ day: dayName(date, i, 'long'), peak, gust, verdict: t().verdicts[verdict] });
    return `
      <button data-day="${i}" aria-pressed="${i === selected}"
        aria-label="${label}">
        ${dayName(date, i, 'short')}<b>${peak}</b><small>${t().gustShort(gust)}</small><i class="${rating}">${ICONS[rating]}</i>
      </button>`;
  });
  return `
    <div class="days">${buttons.join('')}</div>
    <p class="small hint">${t().dayHint}</p>`;
}

function hourTable(spot, day, result, index) {
  const hours = day.hours.filter((h) => h.hour >= FIRST_HOUR && h.hour <= LAST_HOUR);
  const top = Math.max(24, ...hours.map((h) => h.gust || h.wind));
  const [, month, dayOfMonth] = day.date.split('-');
  const title = `${capitalize(dayName(day.date, index, 'long'))}, ${t().dayDate(dayOfMonth, month)}`;
  const { rows, legend } = t();
  const inWindow = new Set(result.window.map((h) => h.hour));

  const label = (h) =>
    t().hourLabel({
      hour: h.hour,
      wind: Math.round(h.wind),
      gust: round(h.gust),
      direction: t().compass8[sector(h.dir)],
    });
  const row = (name, cell) =>
    `<tr><th scope="row">${name}</th>${hours.map((h) => `<td>${cell(h)}</td>`).join('')}</tr>`;
  /* highlights the hours in which the steady wind reaches the visitor's range */
  const mark = (wind) =>
    isSailable(wind, windLimits()) ? `<mark>${Math.round(wind)}</mark>` : Math.round(wind);
  const percent = (value) => `${(value / top) * 100}%`;
  const bar = (h) => `
    <td class="${h.isPast ? 'past' : ''}"
      title="${label(h)}">
      <span class="min" style="bottom:${percent(settings.minWind)}"></span>
      ${h.gust ? `<span class="gust" style="bottom:${percent(h.gust)}"></span>` : ''}
      <span class="bar ${inWindow.has(h.hour) ? 'in' : ''}" style="height:${(h.wind / top) * CHART_HEIGHT}px"></span>
    </td>`;

  return `
    <h2>${t().hourByHour(title)}</h2>
    <div class="scroll" tabindex="0" aria-label="${t().hourTable}">
      <table class="hours">
        <tr><th scope="row">${rows.hour}</th>${hours.map((h) => `<th scope="col">${h.hour}</th>`).join('')}</tr>
        <tr class="bars" aria-hidden="true"><th></th>${hours.map(bar).join('')}</tr>
        ${row(rows.wind, (h) => mark(h.wind)).replace('<tr>', '<tr class="v">')}
        ${row(rows.gust, (h) => round(h.gust)).replace('<tr>', '<tr class="gusts">')}
        ${row(rows.from, (h) => arrow(h.dir, directionRating(spot, h.dir)) + t().compass8[sector(h.dir)])}
        ${row(rows.rain, (h) => h.rain ?? '–')}
        ${row(rows.temp, (h) => round(h.temp))}
      </table>
    </div>
    <div class="legend">
      ${legendItem('sea', legend.window)}${legendItem('mute', legend.rest)}
      <span>${legend.gust}</span><span>${legend.min}</span>
    </div>`;
}

/* The arrow points where the wind goes; the degrees say where it comes from. */
const arrow = (degrees, rating) => `
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path transform="rotate(${degrees + 180} 10 10)" d="M10 1 16 10H12V19H8V10H4Z" fill="var(--${rating})"/>
  </svg>`;

function directionPanel(spot, current) {
  const now = current
    ? `<li>${t().windNow(Math.round(current.wind_speed_10m), sector(current.wind_direction_10m))}</li>`
    : '';
  return `
    <h2>${t().direction}</h2>
    <div class="dirs">
      ${compass(spot, current?.wind_direction_10m)}
      <ul>${now}
        <li>${legendItem('good', t().goodDirection(spotText(spot).good))}</li>
        <li>${legendItem('bad', t().badDirection)}</li>
      </ul>
    </div>`;
}

function compass(spot, windDirection) {
  const point = (degrees, radius) => {
    const angle = (degrees * Math.PI) / 180;
    return [75 + radius * Math.sin(angle), 75 - radius * Math.cos(angle)].map((n) => n.toFixed(1));
  };
  const arc = ([from, to], color) => {
    const end = to < from ? to + 360 : to;
    return `<path d="M${point(from, 56).join(' ')}A56 56 0 ${end - from > 180 ? 1 : 0} 1 ${point(end, 56).join(' ')}"
      fill="none" stroke="var(--${color})" stroke-width="12"/>`;
  };
  const letters = [0, 90, 180, 270].map((degrees) => {
    const [x, y] = point(degrees, 38);
    return `<text x="${x}" y="${Number(y) + 5}" text-anchor="middle" font-size="14" fill="var(--soft)">${t().compass8[sector(degrees)]}</text>`;
  });
  const needle =
    windDirection == null
      ? ''
      : `<path transform="rotate(${windDirection + 180} 75 75)" d="M75 50 84 74H78V98H72V74H66Z" fill="var(--ink)"/>`;
  return `
    <svg viewBox="0 0 150 150" role="img" aria-label="${t().compassLabel(spot.name)}">
      <circle cx="75" cy="75" r="56" fill="none" stroke="var(--fill)" stroke-width="12"/>
      ${arc(spot.badDirs, 'bad')}${arc(spot.goodDirs, 'good')}${letters.join('')}${needle}
    </svg>`;
}

function footer() {
  if (state.forecastError) return errorNote(state.forecastError, 'forecast');
  const time = new Date(state.forecastAt).toLocaleTimeString(t().locale, {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  return `<p class="small source">${t().fetchedAt(time)}</p>`;
}
