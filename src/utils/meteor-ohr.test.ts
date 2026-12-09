import assert from 'node:assert/strict';
import test from 'node:test';
import {
  bortleToNelm,
  computeBortleComparisonMatrix,
  computeGlobalCitySnapshots,
  computeInstantOhr,
  computeInstantZhr,
  computeMoonLimitingMagPenalty,
  computeShowerNightForecast,
  type MeteorShowerModelParams,
} from './meteor-ohr.ts';

const GEM_2026: MeteorShowerModelParams = {
  code: 'GEM',
  peakUtc: '2026-12-14T14:00:00Z',
  peakZhr: 150,
  populationIndexR: 2.6,
  radiantRaHours: 7.47,
  radiantDecDeg: 33.0,
  fwhmBeforeHours: 24,
  fwhmAfterHours: 14,
};

const GEM_2027: MeteorShowerModelParams = {
  ...GEM_2026,
  peakUtc: '2027-12-14T20:00:00Z',
};

const QUA_2027: MeteorShowerModelParams = {
  code: 'QUA',
  peakUtc: '2027-01-04T03:30:00Z',
  peakZhr: 110,
  populationIndexR: 2.1,
  radiantRaHours: 15.33,
  radiantDecDeg: 49.0,
  fwhmBeforeHours: 4,
  fwhmAfterHours: 4,
};

const PER_2027: MeteorShowerModelParams = {
  code: 'PER',
  peakUtc: '2027-08-13T08:20:00Z',
  peakZhr: 100,
  populationIndexR: 2.0,
  radiantRaHours: 3.2,
  radiantDecDeg: 58.0,
  fwhmBeforeHours: 16,
  fwhmAfterHours: 14,
};

test('bortleToNelm returns monotonic decreasing limiting magnitudes from dark sky to inner city', () => {
  assert.ok(bortleToNelm(1) > bortleToNelm(3));
  assert.ok(bortleToNelm(3) > bortleToNelm(6));
  assert.ok(bortleToNelm(6) > bortleToNelm(9));
});

test('moon penalty is zero below horizon and highest for high full moon', () => {
  assert.equal(computeMoonLimitingMagPenalty(-5, 100), 0);
  assert.equal(computeMoonLimitingMagPenalty(45, 1), 0);
  const fullHigh = computeMoonLimitingMagPenalty(60, 99);
  const crescentLow = computeMoonLimitingMagPenalty(15, 25);
  assert.ok(fullHigh > 1.5 && fullHigh <= 2.35);
  assert.ok(crescentLow < 0.25);
});

test('instant ZHR peaks at delta=0 and decays to ~50% at FWHM', () => {
  assert.equal(computeInstantZhr(120, 0, 6, 6), 120);
  const atHalf = computeInstantZhr(120, 6, 6, 6);
  assert.ok(Math.abs(atHalf - 60) < 0.1);
  assert.ok(computeInstantZhr(120, -24, 24, 14) > computeInstantZhr(120, 24, 24, 14));
});

test('instant OHR equals ZHR when radiant is at zenith, dark sky NELM=6.5, no moonlight', () => {
  const res = computeInstantOhr({
    zhrInstant: 100,
    radiantAltDeg: 90,
    sunAltDeg: -25,
    moonAltDeg: -30,
    moonIllumPct: 0,
    baseNelm: 6.5,
    populationIndexR: 2.2,
  });
  assert.equal(res.ohr, 100);
  assert.equal(res.moonPenaltyMag, 0);
});

test('Geminids 2026 dark-sky yield dramatically outperforms Full-Moon Geminids 2027', () => {
  const fc2026 = computeShowerNightForecast({
    shower: GEM_2026,
    lat: 39.9042,
    lng: 116.4074,
    utcOffsetHours: 8,
    bortle: 3,
  });
  const fc2027 = computeShowerNightForecast({
    shower: GEM_2027,
    lat: 39.9042,
    lng: 116.4074,
    utcOffsetHours: 8,
    bortle: 3,
  });
  assert.ok(fc2026.maxOhrPerHour > 65, `Expected Geminids 2026 rural OHR > 65, got ${fc2026.maxOhrPerHour}`);
  assert.ok(fc2026.maxOhrPerHour > fc2027.maxOhrPerHour * 3.5, '2026 dark Geminids should far exceed 2027 Full Moon Geminids');
  assert.ok(fc2027.peakMoonIllumPct >= 95);
});

test('Quadrantids 2027 gives strong pre-dawn yield in London/Europe near 03:30 UTC peak', () => {
  const london = computeShowerNightForecast({
    shower: QUA_2027,
    lat: 51.5074,
    lng: -0.1278,
    utcOffsetHours: 0,
    bortle: 3,
  });
  assert.ok(london.maxOhrPerHour >= 45, `Expected London QUA 2027 OHR >= 45, got ${london.maxOhrPerHour}`);
  assert.ok(london.peakMoonIllumPct <= 20);
});

test('Perseids 2027 shows clear moonset improvement in pre-dawn hours', () => {
  const ny = computeShowerNightForecast({
    shower: PER_2027,
    lat: 40.7128,
    lng: -74.006,
    utcOffsetHours: -4,
    bortle: 3,
  });
  assert.ok(ny.maxOhrPerHour >= 30, `Expected NY PER 2027 pre-dawn OHR >= 30, got ${ny.maxOhrPerHour}`);
  assert.ok(ny.moonSetLocal !== null, 'Expected moonset time during Perseids 2027 night');
});

test('Bortle matrix shows monotonic decline and global city snapshots cover all 7 reference cities', () => {
  const matrix = computeBortleComparisonMatrix(GEM_2026, 39.9042, 116.4074, 8);
  assert.equal(matrix.length, 4);
  assert.equal(matrix[0]!.retentionPercent, 100);
  assert.ok(matrix[0]!.maxOhrPerHour > matrix[1]!.maxOhrPerHour);
  assert.ok(matrix[1]!.maxOhrPerHour > matrix[2]!.maxOhrPerHour);
  assert.ok(matrix[2]!.maxOhrPerHour > matrix[3]!.maxOhrPerHour);

  const cities = computeGlobalCitySnapshots(QUA_2027);
  assert.equal(cities.length, 7);
});
