import assert from 'node:assert/strict';
import test from 'node:test';
import { clockTime, cloudAt, duration, gradeAt, hours, moonlightAt, peak, scoreAt } from './night-profile.ts';

test('preview preserves the app examples across midnight', () => {
  assert.deepEqual(
    [2, 4, 6].map(time => [clockTime(time), scoreAt(time), cloudAt(time), moonlightAt(time)]),
    [['20:00', 58, 47, 0], ['22:00', 92, 6, 1], ['00:00', 76, 25, 2]]
  );
  assert.equal(clockTime(peak), '22:00');
  assert.equal(clockTime(5.75), '23:45');
  assert.equal(clockTime(duration), '06:00');
});

test('chart interpolation stays within neighbouring hourly readings', () => {
  for (let hour = 0; hour < duration; hour++) {
    for (let frame = 0; frame <= 60; ++frame) {
      const t = hour + frame / 60;
      for (const field of ['score', 'cloud'] as const) {
        const value = field === 'score' ? scoreAt(t) : cloudAt(t);
        const start = hours[hour]![field], end = hours[hour + 1]![field];
        assert.ok(value >= Math.min(start, end) && value <= Math.max(start, end));
      }
      assert.ok(scoreAt(t) <= scoreAt(peak));
    }
  }
});

test('rating boundaries follow WeatherCard', () => {
  assert.deepEqual([90, 89, 75, 74, 60, 59, 40, 39].map(gradeAt), [0, 1, 1, 2, 2, 3, 3, 4]);
});
