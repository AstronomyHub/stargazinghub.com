import assert from 'node:assert/strict';
import test from 'node:test';
import { growthPath, toolPath } from '../data/growthHub.ts';

test('growthPath and toolPath preserve query strings without trailing slashes after params', () => {
  assert.equal(growthPath('en', '/tools/fov-calculator/?focal=16'), '/tools/fov-calculator/?focal=16');
  assert.equal(growthPath('zh', '/tools/fov-calculator?focal=400&target=m31'), '/zh/tools/fov-calculator/?focal=400&target=m31');
  assert.equal(toolPath('de', '/tools/milky-way-calendar'), '/de/tools/milky-way-calendar/');
  assert.equal(toolPath('fr', '/events/geminids-meteor-shower-2026'), '/fr/events/geminids-meteor-shower-2026/');
  assert.equal(toolPath('it', '/tools/'), '/tools/');
});
