import assert from 'node:assert/strict';
import test from 'node:test';
import {
  altitudeFromPressureMeters,
  compassDirectionLabel,
  convertPressure,
  estimateBoilingPointC,
  formatCoordinatesDms,
  getLunarPosition,
  getSolarPosition,
  pressureFromAltitudeHpa,
  relativeOxygenPercent,
} from './outdoor-astronomy.ts';

test('ISA pressure and altitude conversion roundtrip accurately', () => {
  assert.ok(Math.abs(altitudeFromPressureMeters(1013.25)) < 0.01);
  const p3000 = pressureFromAltitudeHpa(3000);
  assert.ok(Math.abs(p3000 - 701.1) < 0.5, `expected ~701.1 hPa, got ${p3000}`);
  const backToAlt = altitudeFromPressureMeters(p3000);
  assert.ok(Math.abs(backToAlt - 3000) < 0.5);

  const p5000 = pressureFromAltitudeHpa(5000);
  assert.ok(Math.abs(p5000 - 540.2) < 0.6, `expected ~540.2 hPa, got ${p5000}`);
});

test('Pressure unit conversions and mountain conditions stay consistent', () => {
  const inHg = convertPressure(1013.25, 'hPa', 'inHg');
  assert.ok(Math.abs(inHg - 29.92) < 0.02);
  const mmHg = convertPressure(1013.25, 'hPa', 'mmHg');
  assert.ok(Math.abs(mmHg - 760) < 0.2);
  assert.ok(Math.abs(convertPressure(inHg, 'inHg', 'hPa') - 1013.25) < 0.05);

  assert.ok(estimateBoilingPointC(540) < 85);
  assert.ok(relativeOxygenPercent(5000) > 50 && relativeOxygenPercent(5000) < 56);
});

test('Solar position gives sensible elevation and opposite shadow azimuth', () => {
  // Equinox solar noon at equator (0, 0) ~ 2026-03-20T12:07:30Z
  const equinoxNoon = new Date('2026-03-20T12:07:30Z');
  const pos = getSolarPosition(equinoxNoon, 0, 0);
  assert.ok(pos.elevationDeg > 85, `expected near-zenith sun, got ${pos.elevationDeg}`);
  assert.equal(Math.round((pos.azimuthDeg + 180) % 360), Math.round(pos.shadowAzimuthDeg));

  const midnight = new Date('2026-03-20T00:07:30Z');
  const nightPos = getSolarPosition(midnight, 0, 0);
  assert.ok(nightPos.elevationDeg < -80);
  assert.equal(nightPos.shadowRatio, null);
});

test('Lunar position, compass labels and DMS formatting behave within bounds', () => {
  const moon = getLunarPosition(new Date('2026-11-27T12:00:00Z'), 35.6762, 139.6503);
  assert.ok(moon.azimuthDeg >= 0 && moon.azimuthDeg < 360);
  assert.ok(moon.elevationDeg >= -90 && moon.elevationDeg <= 90);
  assert.ok(moon.illuminationPercent >= 0 && moon.illuminationPercent <= 100);
  assert.equal(compassDirectionLabel(0), 'N');
  assert.equal(compassDirectionLabel(90), 'E');
  assert.equal(compassDirectionLabel(225), 'SW');
  assert.equal(formatCoordinatesDms(27.9881, 86.925), '27° 59′ 17.2″ N, 86° 55′ 30.0″ E');
});
