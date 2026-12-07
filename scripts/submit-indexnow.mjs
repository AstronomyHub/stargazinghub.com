import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HOST = 'stargazinghub.com';
const KEY = '8f4c2a9d1e7b4036a5c8f12e9d6b3401';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const DIST_DIR = fileURLToPath(new URL('../dist/', import.meta.url));
const DRY_RUN = process.argv.includes('--dry-run');

if (!existsSync(DIST_DIR)) {
  console.error('dist/ does not exist. Run "npm run build" first.');
  process.exit(1);
}

const sitemapFiles = readdirSync(DIST_DIR)
  .filter((name) => /^sitemap-\d+\.xml$/.test(name))
  .map((name) => path.join(DIST_DIR, name));

if (sitemapFiles.length === 0) {
  console.error('No sitemap-*.xml files found in dist/.');
  process.exit(1);
}

const urls = new Set();
for (const file of sitemapFiles) {
  const xml = readFileSync(file, 'utf8');
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const loc = match[1].trim();
    if (/\/(?:404|embed)(?:\/|\.html|$)/.test(loc)) continue;
    urls.add(loc);
  }
}

const urlList = [...urls];
const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

if (DRY_RUN) {
  console.log(JSON.stringify({
    dryRun: true,
    host: payload.host,
    keyLocation: payload.keyLocation,
    totalUrls: urlList.length,
    sampleUrls: urlList.slice(0, 10),
  }, null, 2));
  process.exit(0);
}

const CHUNK_SIZE = 500;
for (let i = 0; i < urlList.length; i += CHUNK_SIZE) {
  const chunk = urlList.slice(i, i + CHUNK_SIZE);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: chunk }),
  });
  console.log(`IndexNow batch ${Math.floor(i / CHUNK_SIZE) + 1} (${chunk.length} URLs): HTTP ${res.status}`);
  if (!res.ok) {
    console.error(await res.text());
    process.exitCode = 1;
  }
}
