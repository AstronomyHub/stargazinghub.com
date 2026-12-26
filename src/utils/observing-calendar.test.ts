import assert from 'node:assert/strict';
import test from 'node:test';
import { eventClock, upcoming } from './observing-calendar.ts';
import { astroEvents } from '../data/eventsData.ts';
import { BIG_THREE_SHOWERS } from '../data/bigThreeShowers.ts';
import { METEOR_SHOWERS_2027 } from '../data/meteorShowers2027.ts';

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
  const peak = '2027-01-04T03:22:00Z';
  const local = eventClock('zh-CN','Asia/Shanghai')(peak);
  const utc = eventClock('zh-CN','UTC')(peak);
  assert.deepEqual([local.day, local.month, local.time], ['04','2027年1月','11:22']);
  assert.deepEqual([utc.day,utc.time,utc.zone], ['04','03:22','UTC']);
  const west = eventClock('en-US','America/Los_Angeles')('2027-01-01T06:30:00Z');
  assert.deepEqual([west.day,west.month,west.time],['31','Dec 2026','22:30']);
});

test('Quadrantids 2027 peakUtc stays aligned across eventsData, meteorShowers2027, and bigThreeShowers', () => {
  const expected = '2027-01-04T03:22:00Z';
  const ev = astroEvents.find((item) => item.slug === 'quadrantids-meteor-shower-2027');
  const shower = METEOR_SHOWERS_2027.find((item) => item.code === 'QUA');
  const bigThree = BIG_THREE_SHOWERS.find((item) => item.slug === 'quadrantids');
  assert.equal(ev?.peakUtc, expected);
  assert.equal(shower?.peakUtc, expected);
  assert.equal(bigThree?.primaryModel.peakUtc, expected);
});
