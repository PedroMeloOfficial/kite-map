import assert from 'node:assert/strict';
import test from 'node:test';
import { directionRating, kiteSize, longestRun, meanDirection, rateDay } from '../js/wind.js';

const spot = { goodDirs: [55, 250], badDirs: [290, 45] };
const limits = { min: 12, max: 20 };
const day = (winds, extra = {}) =>
  winds.map((wind, i) => ({ hour: 10 + i, wind, gust: wind * 1.2, dir: 90, rain: 0, isDay: true, ...extra }));

test('kite size follows weight and wind', () => {
  assert.ok(Math.abs(kiteSize(100, 22) - 10) < 1e-9);
});

test('mean direction works across north', () => {
  const degrees = meanDirection([350, 10]);
  assert.ok(Math.min(degrees, 360 - degrees) < 1e-6);
});

test('direction ranges may cross north', () => {
  assert.equal(directionRating(spot, 90), 'good');
  assert.equal(directionRating(spot, 350), 'bad');
  assert.equal(directionRating(spot, 20), 'bad');
  assert.equal(directionRating(spot, 270), 'maybe');
});

test('a gap in the hours breaks the window', () => {
  const hours = [10, 11, 14, 15, 16].map((hour) => ({ hour, wind: 15 }));
  assert.deepEqual(
    longestRun(hours, () => true).map((h) => h.hour),
    [14, 15, 16],
  );
});

test('a steady day is good', () => {
  const result = rateDay(spot, day([10, 14, 15, 16, 10]), limits);
  assert.equal(result.verdict, 'good');
  assert.deepEqual(
    result.window.map((h) => h.hour),
    [11, 12, 13],
  );
});

test('wind that shows as the minimum on screen counts', () => {
  assert.equal(rateDay(spot, day([11.5, 11.6, 11.9]), limits).verdict, 'good');
});

test('bad days say why', () => {
  assert.equal(rateDay(spot, day([5, 6, 7]), limits).verdict, 'tooWeak');
  assert.equal(rateDay(spot, day([25, 26, 27]), limits).verdict, 'tooStrong');
  assert.equal(rateDay(spot, day([15, 15, 15], { dir: 0 }), limits).verdict, 'offshore');
  assert.equal(rateDay(spot, [], limits).verdict, 'dayOver');
});

test('gusts, rain and unconfirmed spots are never plain good', () => {
  assert.equal(rateDay(spot, day([14, 14, 14], { gust: 26 }), limits).verdict, 'caution');
  assert.equal(rateDay(spot, day([14, 14, 14], { rain: 70 }), limits).verdict, 'caution');
  assert.equal(rateDay({ ...spot, unconfirmed: true }, day([14, 14, 14]), limits).rating, 'maybe');
});
