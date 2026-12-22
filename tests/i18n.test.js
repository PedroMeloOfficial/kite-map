import assert from 'node:assert/strict';
import test from 'node:test';
import { LANGUAGES } from '../js/i18n/index.js';
import { SPOTS } from '../js/spots.js';

/* Paths of every text, such as "page.title", so languages can be compared. */
function paths(object, prefix = '') {
  return Object.entries(object).flatMap(([key, value]) =>
    value && typeof value === 'object' ? paths(value, `${prefix}${key}.`) : `${prefix}${key}`,
  );
}

test('every language has the same texts as English', () => {
  for (const [code, texts] of Object.entries(LANGUAGES)) {
    assert.deepEqual(paths(texts).sort(), paths(LANGUAGES.en).sort(), code);
  }
});

test('every spot has texts in every language', () => {
  for (const spot of SPOTS) {
    for (const code of Object.keys(LANGUAGES)) {
      assert.deepEqual(paths(spot.text[code] ?? {}).sort(), paths(spot.text.en).sort(), `${spot.id} ${code}`);
    }
  }
});
