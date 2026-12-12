// Compare two static builds. Run with npm run check:seo -- /path/to/previous/dist.
// Review intentional copy or live data changes before updating the baseline.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { JSDOM } from 'jsdom';

const output = fileURLToPath(new URL('../dist', import.meta.url));
const previous = process.argv[2] && resolve(process.argv[2]);
assert.ok(
  previous && existsSync(join(previous, 'index.html')),
  'Provide the previous static build directory'
);
assert.notEqual(previous, resolve(output), 'Use two distinct build directories');
const files = readdirSync(previous, { recursive: true });
const problems = [];
let pages = 0,
  guides = 0,
  resources = 0;
const copy = (item) => item.textContent.replace(/\s+/g, ' ').trim();

function extract(file, guide) {
  const dom = new JSDOM(readFileSync(file, 'utf8'));
  const doc = dom.window.document;
  const all = (selector, read = copy) => Array.from(doc.querySelectorAll(selector), read).sort();
  const attrs = (node) =>
    JSON.stringify(
      node
        .getAttributeNames()
        .sort()
        .map((k) => [k, node.getAttribute(k)])
    );
  const result = {
    exact: {
      lang: doc.documentElement.lang,
      title: doc.title,
      metadata: all('meta', attrs),
      discovery: all('link[rel="canonical"],link[rel="alternate"]', attrs),
      h1: all('h1'),
      schema: all('script[type="application/ld+json"]', (n) => JSON.stringify(JSON.parse(n.textContent))),
    },
    preserve: {
      links: all('a[href]', (n) => n.getAttribute('href')),
      downloads: all('a[data-store]', (n) =>
        [n.dataset.store, n.dataset.placement, n.getAttribute('href')].join('|')
      ),
      ...(guide && {
        // Keep headings even if a skipped heading level was corrected.
        headings: all('main h2,main h3'),
        content: all(
          'main p:not([id],.dial-legend),main figcaption,main li,main summary,main td:not(tbody[id] td)',
          copy
        )
          .map((s) => s.replace(/^•\s*/, ''))
          .filter(Boolean),
        // A translated compass key must still name each plotted bearing.
        legend: all('.dial-legend span', (n) => (copy(n) ? n.className : '')),
        images: all('main img[alt]:not([src^="/_astro/"])', (n) => n.getAttribute('src') + '|' + n.alt),
      }),
    },
    text: guide ? copy(doc.querySelector('main')) : '',
  };
  dom.window.close();
  return result;
}

for (const path of files) {
  if (
    !/\.(?:html|md)$|(?:^|\/)(?:robots\.txt|llms(?:-full)?\.txt|_headers|app\.json|[^/]*sitemap[^/]*\.xml)$/.test(
      path
    )
  )
    continue;
  const old = join(previous, path),
    current = join(output, path);
  if (!existsSync(current)) {
    problems.push(path + ' removed');
    continue;
  }
  if (!path.endsWith('.html')) {
    resources++;
    const read = (file) => {
      const body = readFileSync(file, 'utf8');
      return path.endsWith('.xml')
        ? Array.from(body.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]).sort()
        : body;
    };
    if (!isDeepStrictEqual(read(old), read(current))) problems.push(path + ' changed');
    continue;
  }
  pages++;
  const guide =
    /^(?:[a-z-]+\/)?(?:features|tools|compass-altimeter\/tools|compare\/identify-stars-from-photo)\//.test(
      path
    );
  if (guide) guides++;
  const a = extract(old, guide),
    b = extract(current, guide);
  for (const [field, values] of Object.entries(a.exact)) {
    if (!isDeepStrictEqual(values, b.exact[field])) problems.push(path + ' changed ' + field);
  }
  for (const [field, values] of Object.entries(a.preserve)) {
    const keep = new Set(b.preserve[field]);
    for (const value of new Set(values)) {
      if (!keep.has(value) && !(field === 'content' && b.text.includes(value))) {
        problems.push(path + ' lost ' + field + ' ' + value.slice(0, 100));
      }
    }
  }
  // Allow collection of jsdom windows on larger builds.
  if (pages % 25 === 0) await new Promise((resolve) => setImmediate(resolve));
}
console.log(
  `Compared ${pages} HTML pages, including body copy on ${guides} feature, guide and tool pages, and ${resources} discovery files.`
);
if (problems.length) {
  console.error(problems.slice(0, 20).join('\n'), '\nDifferences:', problems.length);
  process.exitCode = 1;
} else {
  console.log('SEO baseline preserved.');
}
