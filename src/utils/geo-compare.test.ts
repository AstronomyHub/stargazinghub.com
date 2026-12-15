import assert from 'node:assert/strict';
import test from 'node:test';
import { buildFeatureMarkdown, buildLlmsFullText, buildLlmsTxt, getFeatureBySlug } from '../data/appKnowledge.ts';
import { buildCompareMarkdown, getCompareBySlug } from '../data/compareGuides.ts';
import { compareAlternateLinks, comparePath, getLocalizedCompareBundle } from '../data/compareGuidesLocalized.ts';
import { getFeatureDeepDive } from '../data/featureDeepDives.ts';

test('compareAlternateLinks includes bidirectional EN and ZH alternates for compare index pages', () => {
  const indexLinks = compareAlternateLinks();
  assert.deepEqual(indexLinks, [
    { hreflang: 'x-default', path: '/compare/' },
    { hreflang: 'en', path: '/compare/' },
    { hreflang: 'zh-Hans', path: '/zh/compare/' },
  ]);
});

test('compareAlternateLinks matches bilingual guides and omits missing locales for EN-only guides', () => {
  const bilingual = compareAlternateLinks('stargazing-hub-vs-planit');
  assert.deepEqual(bilingual, [
    { hreflang: 'x-default', path: '/compare/stargazing-hub-vs-planit/' },
    { hreflang: 'en', path: '/compare/stargazing-hub-vs-planit/' },
    { hreflang: 'zh-Hans', path: '/zh/compare/stargazing-hub-vs-planit/' },
  ]);

  const enOnly = compareAlternateLinks('stargazing-hub-vs-stellarium');
  assert.deepEqual(enOnly, [
    { hreflang: 'x-default', path: '/compare/stargazing-hub-vs-stellarium/' },
    { hreflang: 'en', path: '/compare/stargazing-hub-vs-stellarium/' },
  ]);
});

test('comparePath routes localized locales to their prefixed path and others to English', () => {
  assert.equal(comparePath('en'), '/compare/');
  assert.equal(comparePath('zh'), '/zh/compare/');
  assert.equal(comparePath('zh', 'stargazing-hub-vs-planit'), '/zh/compare/stargazing-hub-vs-planit/');
  assert.equal(comparePath('ja'), '/compare/');
  assert.ok(getLocalizedCompareBundle('zh')?.platformNote?.paragraphs.length);
});

test('feature markdown and llms-full include deep-dive methodology and FAQ content', () => {
  const sunset = getFeatureBySlug('sunset-glow-forecast');
  const stargazing = getFeatureBySlug('stargazing-forecast');
  assert.ok(sunset && stargazing);
  assert.ok(getFeatureDeepDive('en', 'sunset-glow-forecast'));
  assert.ok(getFeatureDeepDive('zh', 'stargazing-forecast'));

  const sunsetMd = buildFeatureMarkdown(sunset);
  assert.match(sunsetMd, /How the sunset glow forecast is built/);
  assert.match(sunsetMd, /Lizhi Weather/);
  assert.match(sunsetMd, /How accurate is a fire-cloud/);

  const stargazingMd = buildFeatureMarkdown(stargazing);
  assert.match(stargazingMd, /What the stargazing index measures/);
  assert.match(stargazingMd, /Cloud cover \(low, mid, high\)/);

  const llmsFull = buildLlmsFullText();
  assert.match(llmsFull, /How the sunset glow forecast is built/);
  assert.match(llmsFull, /What the stargazing index measures/);
});

test('Astrospheric / Ouranos / Sky Tonight comparison guide is wired into markdown and llms outputs', () => {
  const guide = getCompareBySlug('stargazing-hub-vs-astrospheric');
  assert.ok(guide);
  const md = buildCompareMarkdown(guide);
  assert.match(md, /Astrospheric/);
  assert.match(md, /Ouranos/);
  assert.match(md, /Sky Tonight/);
  assert.match(md, /Quick Verdict/);
  assert.match(buildLlmsTxt(), /\/compare\/stargazing-hub-vs-astrospheric\//);
  assert.match(buildLlmsFullText(), /\/compare\/stargazing-hub-vs-astrospheric\.md/);
});

test('SkyView / SkySafari comparison guide and global astronomy weather FAQ are wired properly', () => {
  const skyViewGuide = getCompareBySlug('stargazing-hub-vs-skyview-and-skysafari');
  assert.ok(skyViewGuide);
  const md = buildCompareMarkdown(skyViewGuide);
  assert.match(md, /SkyView/);
  assert.match(md, /SkySafari 7/);
  assert.match(md, /ASCOM Alpaca/);
  assert.match(buildLlmsTxt(), /\/compare\/stargazing-hub-vs-skyview-and-skysafari\//);
  assert.match(buildLlmsFullText(), /\/compare\/stargazing-hub-vs-skyview-and-skysafari\.md/);

  const weatherGuide = getCompareBySlug('astronomy-weather-apps');
  assert.ok(weatherGuide);
  assert.match(buildCompareMarkdown(weatherGuide), /Europe, the UK or Australia/);
});
