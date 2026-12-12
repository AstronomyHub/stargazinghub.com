import assert from 'node:assert/strict';
import test from 'node:test';
import { lensProjection, sensorFrame } from './sensor-frame.ts';

test('framing retains sensor aspect ratio and scales the target with focal length', () => {
  const ff = sensorFrame(36, 24, 200, 3);
  const square = sensorFrame(11.3, 11.3, 200, 3);
  assert.equal(ff.width / ff.height, 1.5);
  assert.equal(square.width, square.height);
  assert.equal(sensorFrame(36, 24, 400, 3).radius, 2 * ff.radius);
  assert.ok(ff.radius < ff.height / 2 && sensorFrame(36, 24, 800, 3).radius > ff.height / 2);
});

test('a centered tangent-plane chart crosses RA zero, faces north, and omits rear stars', () => {
  const project = lensProjection(0, 0, 100);
  assert.ok(Math.abs(project(0, 0)!.x) < 1e-8);
  assert.ok(project(359, 0)!.x > 0 && project(1, 0)!.x < 0);
  assert.ok(Math.abs(project(0, 45)!.y + 100) < 1e-8);
  assert.equal(project(180, 0), null);
  const m31 = lensProjection(0.7123, 41.2689, 1000);
  assert.ok(Math.abs(m31(0.7123 * 15, 41.2689)!.y) < 1e-8);
});
