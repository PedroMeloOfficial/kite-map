import assert from 'node:assert/strict';
import test from 'node:test';
import { monthlyStats, packHistory, rateMonth } from '../js/history.js';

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
  assert.deepEqual(months[0], { good: 25, otherDirection: 25, strong: 25, wind: 15 });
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
