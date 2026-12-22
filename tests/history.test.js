import assert from 'node:assert/strict';
import test from 'node:test';
import { findSeason, monthlyStats, packHistory, rateMonth } from '../js/history.js';

const spot = { goodDirs: [55, 250], badDirs: [290, 45] };
const limits = { min: 12, max: 20 };

/* One full day per item: [month, wind, direction]. */
function hourly(days) {
  const data = { time: [], wind_speed_10m: [], wind_direction_10m: [], is_day: [] };
  days.forEach(([month, wind, dir], i) => {
    for (let hour = 0; hour < 24; hour++) {
      const pad = (n) => String(n).padStart(2, '0');
      data.time.push(`2024-${pad(month)}-${pad(i + 1)}T${pad(hour)}:00`);
      data.wind_speed_10m.push(wind);
      data.wind_direction_10m.push(dir);
      data.is_day.push(hour >= 7 && hour <= 17 ? 1 : 0);
    }
  });
  return data;
}

test('each day lands in the right month and group', () => {
  const packed = packHistory(
    hourly([
      [1, 15, 90],
      [1, 15, 0],
      [1, 28, 90],
      [1, 5, 90],
      [7, 16, 90],
    ]),
  );
  const months = monthlyStats(spot, packed, limits);
  /* 11 daylight hours, from 7:00 to 17:00 */
  assert.deepEqual(months[0], { good: 25, otherDirection: 25, strong: 25, days: 1, hours: 11, wind: 15 });
  assert.equal(months[6].good, 100);
  assert.equal(months[6].wind, 16);
  assert.equal(months[3].good, 0);
});

test('night hours do not count', () => {
  const data = hourly([[1, 15, 90]]);
  data.is_day = data.is_day.map(() => 0);
  assert.equal(monthlyStats(spot, packHistory(data), limits)[0].good, 0);
});

test('month rating uses the rounded percentage', () => {
  assert.equal(rateMonth(49.6).label, 'great');
  assert.equal(rateMonth(30).label, 'good');
  assert.equal(rateMonth(14.6).label, 'sometimes');
  assert.equal(rateMonth(3).label, 'rare');
});

test('season is the peak and its neighbours above average', () => {
  /* rideable days published by Let's Kite for Garry Point: season March to August, peak in May */
  const days = [12, 13, 17, 21.5, 22, 18.5, 18, 17, 15.5, 15, 11.5, 13.5];
  const season = findSeason(days.map((d) => ({ days: d, hours: d * 7 })));
  assert.deepEqual(season, { peak: 4, from: 2, to: 7, low: 10 });
});

test('season may cross the end of the year', () => {
  const days = [20, 5, 5, 5, 5, 5, 5, 5, 5, 5, 18, 22];
  const { from, to, peak } = findSeason(days.map((d) => ({ days: d, hours: d })));
  assert.deepEqual([from, peak, to], [10, 11, 0]);
});

test('no season without usable wind', () => {
  assert.equal(findSeason(Array(12).fill({ days: 0, hours: 0 })), null);
});
