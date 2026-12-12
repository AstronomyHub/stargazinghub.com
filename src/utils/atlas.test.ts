import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { lessons, guidePositions } from '../components/home/atlas.ts';
import { patterns } from '../data/finderStars.ts';
import { fieldGuide } from '../i18n/fieldGuide.ts';

test('each finder view keeps its highlighted stars and artwork anchors in frame', () => {
  for (const lesson of lessons) {
    const ids = [...lesson.trace, ...lesson.from, ...lesson.labels.map(([id]) => id)];
    for (const key of lesson.figures) {
      ids.push(...patterns[key].lines.flat(), ...patterns[key].anchors.map(([, , id]) => id));
      assert.ok(readFileSync('public/images/home/atlas/' + patterns[key].file).length);
    }
    for (const [w, h] of [
      [320, 302],
      [390, 368],
      [870, 720],
    ] as const) {
      const stars = guidePositions(lesson.view, w, h);
      for (const id of ids) {
        const [x, y] = stars.get(id)!;
        assert.ok(x > 0 && x < w && y > 0 && y < h, 'off screen HR ' + id);
      }
    }
  }
});

test('the two pointer stars point toward Polaris at roughly five spacings', () => {
  const stars = guidePositions(lessons[0]!.view, 640, 580);
  const [x, y] = stars.get(4301)!;
  const [mx, my] = stars.get(4295)!;
  const [px, py] = stars.get(424)!;
  const d = Math.hypot(x - mx, y - my),
    r = Math.hypot(px - x, py - y);
  assert.ok(r / d > 4.5 && r / d < 5.5);
  assert.ok(((x - mx) * (px - x) + (y - my) * (py - y)) / (d * r) > 0.98);
});

test('all site locales have complete star guides and comparison labels', () => {
  const locales = Object.keys(JSON.parse(readFileSync('src/i18n/first-run.json', 'utf8')));
  for (const lang of locales) {
    const guide = fieldGuide(lang);
    if (lang !== 'en') assert.notEqual(guide, fieldGuide('en'));
    assert.equal(guide.orion.length, 4 + lessons[1]!.labels.length);
    assert.equal(guide.summer.length, 4 + lessons[2]!.labels.length);
    assert.ok(guide.photo.every((s) => s.length));
  }
});
