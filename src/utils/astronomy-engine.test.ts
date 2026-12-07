import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeAnnualLocationProfile,
  computeDailySolarEvents,
  computeFovAndExposure,
  computeMonthlyMilkyWaySummary,
  computeTargetNightSummary,
  findNextLunarPhases,
  GALACTIC_CORE_DEC_DEG,
  GALACTIC_CORE_RA_HOURS,
  getLunarDetails,
} from './astronomy-engine.ts';

test('Equinox solar sunrise and sunset azimuths align near 90° and 270°', () => {
  const solar = computeDailySolarEvents(2027, 3, 20, 0, 0, 0);
  assert.ok(solar.sunrise && solar.sunset, 'expected valid sunrise and sunset on equinox');
  assert.ok(
    solar.sunriseAzimuthDeg !== null && Math.abs(solar.sunriseAzimuthDeg - 90) <= 3,
    `expected sunrise azimuth near 90°, got ${solar.sunriseAzimuthDeg}`
  );
  assert.ok(
    solar.sunsetAzimuthDeg !== null && Math.abs(solar.sunsetAzimuthDeg - 270) <= 3,
    `expected sunset azimuth near 270°, got ${solar.sunsetAzimuthDeg}`
  );
  assert.ok(solar.darkHours >= 9 && solar.darkHours <= 11.5, `unexpected dark hours ${solar.darkHours}`);
});

test('Galactic Core max altitude matches latitude geometry in Sydney vs Beijing', () => {
  const sydney = computeTargetNightSummary(2026, 7, 15, -33.8688, 151.2093, 10, GALACTIC_CORE_RA_HOURS, GALACTIC_CORE_DEC_DEG);
  assert.ok(sydney.maxAltitudeDeg > 80, `expected Sydney core altitude > 80°, got ${sydney.maxAltitudeDeg}`);

  const beijing = computeTargetNightSummary(2026, 7, 15, 39.9042, 116.4074, 8, GALACTIC_CORE_RA_HOURS, GALACTIC_CORE_DEC_DEG);
  assert.ok(
    beijing.maxAltitudeDeg >= 18 && beijing.maxAltitudeDeg <= 25,
    `expected Beijing core altitude 18..25°, got ${beijing.maxAltitudeDeg}`
  );
});

test('Lunar phase illumination and next phase crossings behave accurately', () => {
  const nearNewMoon = getLunarDetails(new Date('2026-12-09T01:00:00Z'));
  assert.ok(nearNewMoon.illuminationPercent < 5, `expected near New Moon (<5%), got ${nearNewMoon.illuminationPercent}`);

  const nearFullMoon = getLunarDetails(new Date('2026-12-24T01:30:00Z'));
  assert.ok(nearFullMoon.illuminationPercent > 95, `expected near Full Moon (>95%), got ${nearFullMoon.illuminationPercent}`);

  const start = new Date('2026-12-07T00:00:00Z');
  const next = findNextLunarPhases(start);
  const maxEnd = start.getTime() + 31 * 86400000;
  for (const [label, dt] of Object.entries(next)) {
    assert.ok(dt.getTime() > start.getTime() && dt.getTime() <= maxEnd, `${label} out of 31d range: ${dt.toISOString()}`);
  }
});

test('FOV, NPF exposure rule, monthly Milky Way, and annual location profile behave sensibly', () => {
  const fov = computeFovAndExposure(36, 24, 50, 1.8, 5.9, 0);
  assert.ok(Math.abs(fov.fovWidthDeg - 39.6) < 0.3, `expected ~39.6° width, got ${fov.fovWidthDeg}`);
  assert.equal(fov.rule500Sec, 10);
  assert.ok(fov.npfSec > 0 && fov.npfSec < fov.rule500Sec, `expected NPF < 500 rule, got ${fov.npfSec}`);

  const juneAtacama = computeMonthlyMilkyWaySummary(2026, 6, -22.9087, -68.1997, -4);
  assert.equal(juneAtacama.length, 30);
  assert.ok(juneAtacama.some((d) => d.bestNight), 'expected prime Milky Way nights in Atacama June');

  const profile = computeAnnualLocationProfile(2026, 28.43, 100.28, 8, 3800);
  assert.equal(profile.months.length, 12);
  assert.ok(profile.pressureHpa >= 620 && profile.pressureHpa <= 645, `unexpected 3800m pressure ${profile.pressureHpa}`);
});
