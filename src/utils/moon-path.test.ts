import assert from 'node:assert/strict';
import test from 'node:test';
import { moonSvgPath } from './moon-path.ts';

test('the illuminated area of each SVG matches the phase throughout a lunation', () => {
  // The half ellipse inside a crescent is subtracted from the bright half
  // disk. The half ellipse across the centre of a gibbous moon is added.
  for (let angle = 0; angle < 360; angle++) {
    const [limb, edge] = moonSvgPath(angle).split('A').slice(1);
    const [radius, , , , sweep] = edge!.split(' ').map(Number);
    const side = Number(limb!.split(' ')[4]);
    assert.equal(side, angle <= 180 ? 1 : 0);
    const areaFraction = (1 + (sweep === side ? 1 : -1) * radius! / 68) / 2;
    const illumination = (1 - Math.cos(angle * Math.PI / 180)) / 2;
    assert.ok(Math.abs(areaFraction - illumination) < 0.00004, `phase ${angle}°`);
  }
});

test('phase wraps in either direction across the new moon', () => {
  assert.equal(moonSvgPath(360), moonSvgPath(0));
  assert.equal(moonSvgPath(-45), moonSvgPath(315));
});
