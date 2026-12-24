import assert from 'node:assert/strict';
import test from 'node:test';
import {
  handleStarSolveRequest,
  isOriginAllowed,
  normalizeUpstreamUrl,
  resetMemoryRateBucketsForTest,
  validateAndSanitizePayload,
} from '../../functions/api/star-solve.ts';
import { buildLlmsFullText, buildLlmsTxt } from '../data/appKnowledge.ts';
import { TOOL_LOCALES } from '../data/growthHub.ts';
import { CONSTELLATION_NAMES_BY_LOCALE } from '../data/starIdentifierCatalog.ts';
import { starIdentifierCopyByLang } from '../data/starIdentifierI18n.ts';
import { extractStarCentroidsFromRgba } from './star-centroid-extractor.ts';
import { localizeOverlay, localizeOverlayToEnglish, summarizeIdentifiedObjects, type SolveApiResponse } from './star-identifier-overlay.ts';

function makeValidCentroids(count = 12) {
  return Array.from({ length: count }, (_, i) => ({
    x: 40 + i * 35,
    y: 50 + (i % 4) * 80,
    brightness: 120 - i * 4,
  }));
}

function makeStarFieldRgba(width: number, height: number, stars: Array<{ x: number; y: number; peak: number }>) {
  const rgba = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    rgba[i * 4] = 8;
    rgba[i * 4 + 1] = 10;
    rgba[i * 4 + 2] = 16;
    rgba[i * 4 + 3] = 255;
  }
  for (const star of stars) {
    for (let dy = -3; dy <= 3; dy++) {
      for (let dx = -3; dx <= 3; dx++) {
        const px = Math.round(star.x + dx);
        const py = Math.round(star.y + dy);
        if (px < 0 || py < 0 || px >= width || py >= height) continue;
        const val = Math.min(255, Math.round(star.peak * Math.exp(-(dx * dx + dy * dy) / 2.2)));
        const idx = (py * width + px) * 4;
        rgba[idx] = Math.min(255, rgba[idx] + val);
        rgba[idx + 1] = Math.min(255, rgba[idx + 1] + val);
        rgba[idx + 2] = Math.min(255, rgba[idx + 2] + val);
      }
    }
  }
  return rgba;
}

test('extractStarCentroidsFromRgba detects synthetic pinpoint stars accurately', () => {
  const stars = [
    { x: 42, y: 38, peak: 220 },
    { x: 118, y: 55, peak: 190 },
    { x: 75, y: 122, peak: 175 },
    { x: 160, y: 145, peak: 160 },
  ];
  const rgba = makeStarFieldRgba(200, 200, stars);
  const { centroids } = extractStarCentroidsFromRgba(rgba, 200, 200);
  assert.equal(centroids.length, stars.length);
  for (const expected of stars) {
    const match = centroids.find((c) => Math.hypot(c.x - expected.x, c.y - expected.y) < 0.75);
    assert.ok(match, `Expected centroid near (${expected.x}, ${expected.y})`);
  }
});

test('localizeOverlayToEnglish converts constellations, stars and DSOs to pure English with zero Chinese characters', () => {
  const raw: SolveApiResponse = {
    ok: true,
    image_width: 800,
    image_height: 600,
    solve: {
      ra_deg: 88.8,
      dec_deg: 7.4,
      roll_deg: 0,
      fov_deg: 40,
      pixel_scale_arcsec: 180,
      parity_flip: false,
      num_matches: 42,
      rmse_arcsec: 120,
      rmse_pixels: 0.7,
      probability: 1e-40,
      solve_time_ms: 40,
      total_time_ms: 120,
    },
    matched_centroid_indices: [0, 1],
    overlay: {
      atlas_url: 'https://example.invalid/assets/constellation-atlas.webp',
      lines: [{ iau: 'Ori', name: '猎户座', points: [[100, 100], [200, 200]] }],
      labels: [{ iau: 'Ori', name: '猎户座', x: 150, y: 150 }],
      illustrations: [],
      stars: [
        { iau: 'Ori', hr: 2061, name: '参宿四', x: 100, y: 100, magnitude: 0.45 },
        { iau: 'Ori', hr: 1713, name: '参宿七', x: 200, y: 200, magnitude: 0.18 },
      ],
      deep_sky_objects: [
        { catalog_id: 'M42', name: '猎户座大星云', kind: 'EN', x: 160, y: 180, magnitude: 4.0 },
        { catalog_id: 'M31', name: '仙女座星系', kind: 'SG', x: 300, y: 300, magnitude: 3.4 },
      ],
    },
  };

  const localized = localizeOverlayToEnglish(raw);
  assert.equal(localized.overlay.atlas_url, '/images/tools/constellation-atlas.webp');
  assert.equal(localized.overlay.labels[0].name, 'Orion');
  assert.equal(localized.overlay.stars[0].name, 'Betelgeuse');
  assert.equal(localized.overlay.stars[1].name, 'Rigel');
  assert.equal(localized.overlay.deep_sky_objects[0].name, 'Great Nebula in Orion (M42)');
  assert.equal(localized.overlay.deep_sky_objects[1].name, 'Andromeda Galaxy (M31)');
  assert.equal(/[\u4e00-\u9fff]/.test(JSON.stringify(localized.overlay)), false);

  const summary = summarizeIdentifiedObjects(localized);
  assert.deepEqual(summary.constellations, [{ iau: 'Ori', name: 'Orion' }]);
  assert.equal(summary.stars[0].name, 'Rigel');
});

test('star-solve proxy enforces origin, method, payload validation, sanitization, and rate limits', async () => {
  resetMemoryRateBucketsForTest();

  // Origin checks
  assert.equal(
    isOriginAllowed(new Request('https://stargazinghub.com/api/star-solve', {
      method: 'POST',
      headers: { origin: 'https://evil.example', 'sec-fetch-site': 'cross-site' },
    })),
    false
  );
  assert.equal(
    isOriginAllowed(new Request('https://stargazinghub.com/api/star-solve', {
      method: 'POST',
      headers: { origin: 'https://stargazinghub.com', 'sec-fetch-site': 'same-origin' },
    })),
    true
  );

  // Upstream URL validation
  assert.equal(normalizeUpstreamUrl('http://public.example.com'), null);
  assert.equal(normalizeUpstreamUrl('https://solver.example.com/'), 'https://solver.example.com');
  assert.equal(normalizeUpstreamUrl('http://127.0.0.1:8787/'), 'http://127.0.0.1:8787');

  // Payload sanitization strips unknown keys
  const sanitized = validateAndSanitizePayload({
    width: 800,
    height: 600,
    centroids: makeValidCentroids(10),
    fov_estimate_deg: 45,
    extraSecret: 'drop-me',
  });
  assert.equal(sanitized.ok, true);
  if (sanitized.ok) {
    assert.equal('extraSecret' in sanitized.payload, false);
    assert.equal(sanitized.payload.fov_estimate_deg, 45);
  }

  // Non-POST rejected
  const getRes = await handleStarSolveRequest(new Request('https://stargazinghub.com/api/star-solve', { method: 'GET' }), {});
  assert.equal(getRes.status, 405);

  // Missing upstream URL returns sanitized 503
  const missingEnvRes = await handleStarSolveRequest(
    new Request('https://stargazinghub.com/api/star-solve', {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin: 'https://stargazinghub.com', 'sec-fetch-site': 'same-origin' },
      body: JSON.stringify({ width: 800, height: 600, centroids: makeValidCentroids(10) }),
    }),
    {}
  );
  assert.equal(missingEnvRes.status, 503);
  const missingJson = await missingEnvRes.json();
  assert.equal(missingJson.code, 'service_unavailable');
  assert.doesNotMatch(JSON.stringify(missingJson), /STAR_SOLVE_UPSTREAM_URL/);

  // Successful solve rewrites atlas_url and strips upstream details; burst limit triggers 429
  let upstreamCalls = 0;
  const fakeFetch: typeof fetch = async (_url, init) => {
    upstreamCalls++;
    const forwarded = JSON.parse(String(init?.body || '{}'));
    assert.equal(forwarded.width, 800);
    assert.equal('injected' in forwarded, false);
    return new Response(
      JSON.stringify({
        ok: true,
        image_width: 800,
        image_height: 600,
        solve: { ra_deg: 90, dec_deg: 9, roll_deg: 0, fov_deg: 40, pixel_scale_arcsec: 200, parity_flip: false, num_matches: 20, rmse_arcsec: 100, rmse_pixels: 0.5, probability: 1e-20, solve_time_ms: 25, total_time_ms: 40 },
        matched_centroid_indices: [0, 1],
        overlay: { atlas_url: 'https://private-upstream.internal/assets/constellation-atlas.webp', lines: [], labels: [], illustrations: [], stars: [], deep_sky_objects: [] },
      }),
      { status: 200, headers: { 'content-type': 'application/json' } }
    );
  };

  const makeReq = () =>
    new Request('https://stargazinghub.com/api/star-solve', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        origin: 'https://stargazinghub.com',
        'sec-fetch-site': 'same-origin',
        'cf-connecting-ip': '198.51.100.7',
      },
      body: JSON.stringify({ width: 800, height: 600, centroids: makeValidCentroids(10), injected: true }),
    });

  const env = { STAR_SOLVE_UPSTREAM_URL: 'https://private-upstream.internal', STAR_SOLVE_BURST_LIMIT: '2', STAR_SOLVE_DAILY_LIMIT: '10' };
  const ok1 = await handleStarSolveRequest(makeReq(), env, fakeFetch);
  assert.equal(ok1.status, 200);
  const ok1Json = await ok1.json();
  assert.equal(ok1Json.overlay.atlas_url, '/images/tools/constellation-atlas.webp');
  assert.doesNotMatch(JSON.stringify(ok1Json), /private-upstream\.internal/);

  const ok2 = await handleStarSolveRequest(makeReq(), env, fakeFetch);
  assert.equal(ok2.status, 200);

  const limited = await handleStarSolveRequest(makeReq(), env, fakeFetch);
  assert.equal(limited.status, 429);
  const limitedJson = await limited.json();
  assert.equal(limitedJson.code, 'rate_limited');
  assert.equal(upstreamCalls, 2);

  // Upstream 422 returns clean English App fallback
  resetMemoryRateBucketsForTest();
  const noSolRes = await handleStarSolveRequest(
    makeReq(),
    env,
    async () => new Response(JSON.stringify({ detail: { code: 'no_solution', message: '没有找到可靠星图解' } }), { status: 422 })
  );
  assert.equal(noSolRes.status, 422);
  const noSolJson = await noSolRes.json();
  assert.equal(noSolJson.code, 'no_solution');
  assert.equal(/[\u4e00-\u9fff]/.test(noSolJson.message), false);
  assert.match(noSolJson.message, /Stargazing Hub app/);
});

test('llms.txt and llms-full.txt index the online Star Identifier tool', () => {
  assert.match(buildLlmsTxt(), /\/tools\/star-identifier\//);
  assert.match(buildLlmsTxt(), /\/zh\/tools\/star-identifier\//);
  assert.match(buildLlmsFullText(), /\/tools\/star-identifier\//);
});

test('all 8 TOOL_LOCALES have complete Star Identifier copy, 88 constellations, and clean overlay localization', () => {
  const sampleRaw: SolveApiResponse = {
    ok: true,
    image_width: 800,
    image_height: 600,
    solve: {
      ra_deg: 88.8,
      dec_deg: 7.4,
      roll_deg: 0,
      fov_deg: 40,
      pixel_scale_arcsec: 180,
      parity_flip: false,
      num_matches: 42,
      rmse_arcsec: 120,
      rmse_pixels: 0.7,
      probability: 1e-40,
      solve_time_ms: 40,
      total_time_ms: 120,
    },
    matched_centroid_indices: [0, 1],
    overlay: {
      atlas_url: 'https://example.invalid/assets/constellation-atlas.webp',
      lines: [{ iau: 'Ori', name: '猎户座', points: [[100, 100], [200, 200]] }],
      labels: [{ iau: 'Ori', name: '猎户座', x: 150, y: 150 }],
      illustrations: [],
      stars: [
        { iau: 'Ori', hr: 2061, name: '参宿四', x: 100, y: 100, magnitude: 0.45 },
        { iau: 'Ori', hr: 1713, name: '参宿七', x: 200, y: 200, magnitude: 0.18 },
      ],
      deep_sky_objects: [
        { catalog_id: 'M42', name: '猎户座大星云', kind: 'EN', x: 160, y: 180, magnitude: 4.0 },
      ],
    },
  };

  for (const locale of TOOL_LOCALES) {
    assert.ok(starIdentifierCopyByLang[locale], `Missing copy for ${locale}`);
    assert.equal(Object.keys(CONSTELLATION_NAMES_BY_LOCALE[locale]).length, 88, `Expected 88 constellations for ${locale}`);
    assert.ok(starIdentifierCopyByLang[locale].faqs.length >= 4, `Expected FAQs for ${locale}`);
  }

  const zhOverlay = localizeOverlay(sampleRaw, 'zh');
  assert.equal(zhOverlay.overlay.labels[0].name, '猎户座');
  assert.equal(zhOverlay.overlay.stars[0].name, '参宿四');
  assert.equal(zhOverlay.overlay.deep_sky_objects[0].name, '猎户座大星云 (M42)');

  const twOverlay = localizeOverlay(sampleRaw, 'zh-tw');
  assert.equal(twOverlay.overlay.labels[0].name, '獵戶座');
  assert.equal(twOverlay.overlay.stars[0].name, '參宿四');

  const jaOverlay = localizeOverlay(sampleRaw, 'ja');
  assert.equal(jaOverlay.overlay.labels[0].name, 'オリオン');
  assert.equal(jaOverlay.overlay.stars[0].name, 'Betelgeuse');
  assert.equal(/[\u4e00-\u9fff]/.test(JSON.stringify(jaOverlay.overlay)), false);

  const esOverlay = localizeOverlay(sampleRaw, 'es');
  assert.equal(esOverlay.overlay.labels[0].name, 'Orión');
  assert.equal(/[\u4e00-\u9fff]/.test(JSON.stringify(esOverlay.overlay)), false);

  const koOverlay = localizeOverlay(sampleRaw, 'ko');
  assert.equal(koOverlay.overlay.labels[0].name, '오리온');
  assert.equal(/[\u4e00-\u9fff]/.test(JSON.stringify(koOverlay.overlay)), false);

  for (const nonZh of ['en', 'ja', 'de', 'fr', 'es', 'ko'] as const) {
    const out = localizeOverlay(sampleRaw, nonZh);
    assert.equal(/[\u4e00-\u9fff]/.test(JSON.stringify(out.overlay)), false, `Chinese leaked into ${nonZh} overlay`);
  }
});
