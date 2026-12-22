/* Screen pieces used by both tabs. */

import { spotText, t } from '../i18n/index.js';
import { settings } from '../state.js';
import { kiteSize } from '../wind.js';

export const ICONS = { good: '✓', maybe: '!', bad: '✕' };

export const capitalize = (text) => text[0].toUpperCase() + text.slice(1);

export const legendItem = (color, text) =>
  `<span><span class="key" style="background:var(--${color})"></span>${text}</span>`;

export function warningNote(spot) {
  const { warning } = spotText(spot);
  return warning ? `<p class="note"><b>${t().warning}</b> ${warning}</p>` : '';
}

export const errorNote = (error, retryAction) => `
  <div class="note"><b>${t().loadError}</b> ${t().errors[error] ?? t().errors.serverError}<br>
    <button class="retry" data-action="${retryAction}">${t().retry}</button>
  </div>`;

export const verdictPanel = (rating, title, text, wind) => `
  <div class="verdict ${wind ? '' : 'no-kite'}">
    <div><strong class="${rating}">${ICONS[rating]} ${title}</strong><p>${text}</p></div>
    ${kiteFigure(wind)}
  </div>`;

/* Drawing of the kite, which grows with the suggested size. */
function kiteFigure(wind) {
  if (!wind) return '';
  const size = kiteSize(settings.weight, wind);
  const rounded = Math.round(size);
  const scale = Math.min(1.12, Math.sqrt(Math.min(size, 17) / 14));
  const left = 100 - 84 * scale;
  const right = 100 + 84 * scale;
  const tipY = 46 + 12 * scale;
  return `
    <div class="kite">
      <svg viewBox="0 0 200 96" role="img" aria-label="${t().kiteLabel(rounded)}">
        <g transform="translate(100 46) scale(${scale}) translate(-100 -46)">
          <path d="M12 58C28-4 172-4 188 58 160 26 40 26 12 58Z" fill="var(--kite)"/>
          <path d="M57 18 62 34M100 11V33M143 18 138 34" stroke="var(--bg)" stroke-width="3"/>
        </g>
        <path d="M${left} ${tipY} 100 94 ${right} ${tipY}" fill="none" stroke="var(--soft)"/>
      </svg>
      <output>${size > 17 ? '17+' : rounded} m²</output>
      <span class="small">${t().forWeight(settings.weight)}</span>
    </div>`;
}
