import assert from 'node:assert/strict';
import test from 'node:test';
import { eventClock, upcoming } from './observing-calendar.ts';
import { astroEvents } from '../data/eventsData.ts';

test('the calendar rolls forward after the six-hour grace period, even without a rebuild', () => {
  const first = Date.parse('2026-12-14T14:00:00Z');
  const next = (now: number) => upcoming(astroEvents, now).slice(0,3).map(event => event.slug);
  assert.deepEqual(next(first+6*3600000), [
    'geminids-meteor-shower-2026', 'ursids-meteor-shower-2026', 'quadrantids-meteor-shower-2027',
  ]);
  assert.deepEqual(next(first+6*3600000+1), [
    'ursids-meteor-shower-2026','quadrantids-meteor-shower-2027','annular-solar-eclipse-february-2027',
  ]);
  assert.deepEqual(next(Date.parse('2028-01-01T00:00:00Z')), []);
});

test('the selected clock controls the hour and date together', () => {
  const peak = '2027-01-03T21:00:00Z';
  const local = eventClock('zh-CN','Asia/Shanghai')(peak);
  const utc = eventClock('zh-CN','UTC')(peak);
  assert.deepEqual([local.day, local.month, local.time], ['04','2027年1月','05:00']);
  assert.deepEqual([utc.day,utc.time,utc.zone], ['03','21:00','UTC']);
  const west = eventClock('en-US','America/Los_Angeles')('2027-01-01T06:30:00Z');
  assert.deepEqual([west.day,west.month,west.time],['31','Dec 2026','22:30']);
});
