import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BORTLE_PROFILES,
  calculateFromSqm,
  clampSqm,
  getBortleProfile,
  sqmToBortleClass,
} from './bortleCalculator.ts';

test('covers all 9 Bortle classes in order with valid sky target links', () => {
  assert.equal(BORTLE_PROFILES.length, 9);
  BORTLE_PROFILES.forEach((profile, index) => {
    assert.equal(profile.bortle, index + 1);
    assert.ok(profile.representativeSqm >= profile.sqmMin);
    assert.ok(profile.representativeSqm <= profile.sqmMax);
    assert.ok(profile.targets.length >= 3);
    profile.targets.forEach((target) => {
      assert.ok(target.href.startsWith('/sky/'));
      assert.ok(target.href.endsWith('/'));
    });
  });
});

test('maps SQM values monotonically to Bortle classes 1 through 9', () => {
  assert.equal(sqmToBortleClass(22.0), 1);
  assert.equal(sqmToBortleClass(21.6), 2);
  assert.equal(sqmToBortleClass(21.35), 3);
  assert.equal(sqmToBortleClass(20.8), 4);
  assert.equal(sqmToBortleClass(19.9), 5);
  assert.equal(sqmToBortleClass(19.2), 6);
  assert.equal(sqmToBortleClass(18.65), 7);
  assert.equal(sqmToBortleClass(18.1), 8);
  assert.equal(sqmToBortleClass(17.4), 9);
});

test('clamps out-of-range SQM readings safely', () => {
  assert.equal(clampSqm(25), 22.0);
  assert.equal(clampSqm(12), 16.5);
  assert.equal(clampSqm(Number.NaN), 20.8);
});

test('computes accurate artificial sky brightness ratio and NELM', () => {
  const pristine = calculateFromSqm(22.0);
  assert.equal(pristine.bortle, 1);
  assert.equal(pristine.artificialBrightnessRatio, 1.0);
  assert.ok(pristine.estimatedNelm >= 7.0);

  const urban = calculateFromSqm(17.0);
  assert.equal(urban.bortle, 9);
  assert.equal(urban.artificialBrightnessRatio, 100.0);
  assert.ok(urban.estimatedNelm < 4.5);
});

test('returns valid profile when selecting by Bortle class directly', () => {
  assert.ok(getBortleProfile(1).label.includes('dark-sky'));
  assert.ok(getBortleProfile(9).label.includes('Inner-city'));
  assert.equal(getBortleProfile(99).bortle, 9);
});
