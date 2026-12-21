import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const origin = 'https://stargazinghub.com';
const failures = [];
let documents = 0;
let structuredDataCount = 0;

function files(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? files(file) : [file];
  });
}

function resolves(url) {
  if (url.origin !== origin) return true;
  const target = path.join(root, decodeURIComponent(url.pathname));
  return [target, `${target}.html`, path.join(target, 'index.html')].some(
    (candidate) => existsSync(candidate) && statSync(candidate).isFile()
  );
}

assert.ok(existsSync(root), 'Run build before checking the site.');

for (const file of files(root).filter((f) => f.endsWith('.html'))) {
  const relative = path.relative(root, file).split(path.sep).join('/');
  const pageUrl = new URL(`/${relative.replace(/index\.html$/, '').replace(/\.html$/, '')}`, origin);
  const dom = new JSDOM(readFileSync(file, 'utf8'));
  const doc = dom.window.document;
  const report = (msg) => failures.push(`${relative}: ${msg}`);
  documents++;

  // The order on the store is independent of the localized site.
  const catalog = doc.querySelector('.feature-catalog');
  const tour = doc.querySelector('.night-feature-layout');
  if (tour || catalog) {
    const lang = relative.split('/').length === (tour ? 1 : 2) ? 'en' : relative.split('/')[0];
    const selector = tour ? '.night-feature-image img' : '.feature-tile-media img';
    const expected = ['home', 'orion', 'map'];
    if (catalog) expected.push('recognition');
    const shots = [...doc.querySelectorAll(selector)];
    if (shots.length !== expected.length) report('unexpected product screenshot count');
    expected.forEach((scene, i) => {
      const image = shots[i];
      if (image?.getAttribute('src') !== `/images/app-4/${lang}/${scene}.webp` ||
          !image?.getAttribute('alt')?.trim()) report(`check screenshot and alt for ${lang}/${scene}`);
    });
  }

  const detail = relative.match(/^(?:([^/]+)\/)?features\/([^/]+)\/index\.html$/);
  if (detail) {
    const [, lang = 'en', feature] = detail;
    const scenes = {
      'sky-map': 'orion', 'tonights-best': 'guide', 'meteor-shower-calendar': 'meteor-chart',
      'satellite-tracker': 'iss', 'comet-tracker': 'comet', 'observing-tools': 'polar',
      '3d-moon': 'moon', 'astrophotography-tools': 'frame', 'aurora-forecast': 'aurora',
      'sky-recognition': 'recognition', 'light-pollution-map': 'map',
      'stargazing-forecast': 'home', 'sunset-glow-forecast': 'home',
    };
    const shot = doc.querySelector('.sg-detail-screen img');
    if (shot?.getAttribute('src') !== `/images/app-4/${lang}/${scenes[feature]}.webp` ||
        !shot?.getAttribute('alt')?.trim()) report(`check feature image for ${lang}/${feature}`);
  }
  for (const el of doc.querySelectorAll('video[poster], meta[property="og:image"]')) {
    const src = el.getAttribute('poster') || el.getAttribute('content');
    if (src && !resolves(new URL(src, pageUrl))) report(`missing preview: ${src}`);
  }
  if (tour) {
    const lang = relative.includes('/') ? relative.split('/')[0] : 'en';
    const gallery = [...doc.querySelectorAll('.night-phone img')].map((el) => el.getAttribute('src'));
    const expected = ['home', 'orion', 'map', 'recognition', 'aurora', 'moon'];
    if (gallery.length !== expected.length ||
        expected.some((scene, i) => gallery[i] !== `/images/app-4/${lang}/${scene}.webp`)) {
      report('check localized screenshot order and features');
    }
  }

  const ids = new Set();
  for (const el of doc.querySelectorAll('[id]')) {
    const id = el.getAttribute('id');
    if (!id) continue;
    if (ids.has(id)) report(`duplicate element ID ${id}`);
    ids.add(id);
  }

  const mainCount = doc.querySelectorAll('main').length;
  if (mainCount > 1) report(`expected at most one <main>, found ${mainCount}`);

  if (!doc.documentElement.getAttribute('lang')) report('missing document language');
  if (!doc.title.trim()) report('missing <title>');

  const noindex = doc.querySelector('meta[name="robots"]')?.getAttribute('content')?.includes('noindex');
  const redirect = doc.querySelector('meta[http-equiv="refresh" i]');
  const canonicals = [...doc.querySelectorAll('link[rel="canonical"]')];
  if (!noindex && !redirect) {
    if (canonicals.length !== 1) report(`expected 1 canonical, found ${canonicals.length}`);
    const desc = doc.querySelector('meta[name="description"]')?.getAttribute('content')?.trim();
    if (!desc) report('missing meta description');
  }

  for (const canonical of canonicals) {
    const href = canonical.getAttribute('href');
    if (!href) continue;
    const target = new URL(href, origin);
    if (target.origin !== origin || target.search || target.hash) report(`invalid canonical ${href}`);
  }

  for (const el of doc.querySelectorAll('a[href], link[href], script[src], img[src], source[src]')) {
    const ref = el.getAttribute('href') || el.getAttribute('src');
    if (el.localName === 'a' && ref?.startsWith('#') && ref.length > 1 && !ids.has(ref.slice(1))) {
      report(`missing anchor target ${ref}`);
    }
    if (!ref || /^(?:#|data:|blob:|mailto:|tel:|javascript:)/i.test(ref)) continue;
    const target = new URL(ref, pageUrl);
    if (['http:', 'https:'].includes(target.protocol) && !resolves(target)) {
      report(`broken local reference ${ref}`);
    }
  }

  for (const script of doc.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const parsed = JSON.parse(script.textContent || '');
      structuredDataCount++;
      if (relative.includes('compass-altimeter/')) {
        const graph = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
        for (const node of graph) {
          if (node?.['@type'] === 'WebPage' && node?.about?.['@id'] === 'https://stargazinghub.com/#mobile-application') {
            report('compass-altimeter WebPage.about must not point to Stargazing Hub');
          }
        }
      }
    } catch {
      report('invalid JSON-LD');
    }
  }
}

for (const file of files(root).filter((f) => /sitemap[^/]*\.xml$/.test(f))) {
  for (const match of readFileSync(file, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = new URL(match[1]);
    if (!resolves(url)) failures.push(`${path.basename(file)}: missing URL ${url.pathname}`);
    if (/\/404\/?$/.test(url.pathname)) failures.push(`${path.basename(file)}: includes /404`);
  }
}

const robotsPath = path.join(root, 'robots.txt');
if (!existsSync(robotsPath)) {
  failures.push('robots.txt: missing');
} else {
  const robots = readFileSync(robotsPath, 'utf8');
  if (!robots.includes('Sitemap: https://stargazinghub.com/sitemap-index.xml')) {
    failures.push('robots.txt: missing sitemap-index.xml');
  }
  if (robots.includes('Sitemap: https://stargazinghub.com/ai-sitemap.xml')) {
    failures.push('robots.txt: must not submit ai-sitemap.xml');
  }
}

for (const geoFile of [
  'llms.txt',
  'llms-full.txt',
  'ai-sitemap.xml',
  'data/app.json',
  'compass-altimeter.md',
  'meteor-showers.md',
  'meteor-showers/quadrantids.md',
  'meteor-showers/perseids.md',
  'meteor-showers/geminids.md',
  '_headers',
]) {
  if (!existsSync(path.join(root, geoFile))) {
    failures.push(`missing output file: ${geoFile}`);
  }
}

if (failures.length) {
  console.error([...new Set(failures)].join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Site checks passed: ${documents} HTML documents, ${structuredDataCount} JSON-LD blocks, local links, sitemaps, Compass schema & GEO outputs.`);
}
