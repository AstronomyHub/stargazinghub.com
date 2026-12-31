import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ATTRIBUTION_STORAGE_KEY,
  classifyAiSource,
  resolveVisitAttribution,
  updateStoredAttribution,
  type StorageLike,
} from './ai-attribution.ts';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem(key) {
      return map.has(key) ? map.get(key)! : null;
    },
    setItem(key, value) {
      map.set(key, value);
    },
  };
}

function asReferrer(host: string, path = '/'): string {
  return `https://${host}${path}`;
}

test('classifyAiSource recognizes major English and Chinese AI assistants', () => {
  assert.equal(classifyAiSource('chatgpt.com'), 'chatgpt');
  assert.equal(classifyAiSource(asReferrer('chat.openai.com', '/c/123')), 'chatgpt');
  assert.equal(classifyAiSource(asReferrer('www.perplexity.ai', '/search/best-stargazing')), 'perplexity');
  assert.equal(classifyAiSource(asReferrer('claude.ai')), 'claude');
  assert.equal(classifyAiSource(asReferrer('gemini.google.com', '/app')), 'gemini');
  assert.equal(classifyAiSource(asReferrer('copilot.microsoft.com')), 'copilot');
  assert.equal(classifyAiSource(asReferrer('grok.com')), 'grok');
  assert.equal(classifyAiSource(asReferrer('chat.deepseek.com')), 'deepseek');
  assert.equal(classifyAiSource(asReferrer('www.doubao.com', '/chat/')), 'doubao');
  assert.equal(classifyAiSource(asReferrer('kimi.moonshot.cn')), 'kimi');
  assert.equal(classifyAiSource(asReferrer('www.google.com')), null);
});

test('resolveVisitAttribution prioritizes utm_source over referrer and ignores internal referrers', () => {
  const fromUtm = resolveVisitAttribution({
    search: '?utm_source=chatgpt.com',
    referrer: asReferrer('www.google.com'),
    pathname: '/tools/star-identifier/',
  });
  assert.equal(fromUtm.channel, 'ai');
  assert.equal(fromUtm.aiSource, 'chatgpt');
  assert.equal(fromUtm.source, 'chatgpt');
  assert.equal(fromUtm.landing, '/tools/star-identifier/');

  const fromRef = resolveVisitAttribution({
    search: '',
    referrer: asReferrer('www.perplexity.ai', '/search/bortle'),
    pathname: '/bortle-scale/',
  });
  assert.equal(fromRef.channel, 'ai');
  assert.equal(fromRef.aiSource, 'perplexity');

  const internalNav = resolveVisitAttribution({
    search: '',
    referrer: asReferrer('stargazinghub.com', '/tools/star-identifier/'),
    pathname: '/features/sky-recognition/',
  });
  assert.equal(internalNav.channel, 'direct');
  assert.equal(internalNav.aiSource, null);
});

test('updateStoredAttribution preserves first_source and first_ai without overwriting', () => {
  const storage = createMemoryStorage();

  const first = updateStoredAttribution(
    storage,
    resolveVisitAttribution({
      search: '?utm_source=chatgpt.com',
      referrer: '',
      pathname: '/tools/star-identifier/',
    }),
    1000,
  );
  assert.equal(first.first_source.source, 'chatgpt');
  assert.equal(first.first_ai?.source, 'chatgpt');
  assert.equal(first.first_ai?.landing, '/tools/star-identifier/');

  const second = updateStoredAttribution(
    storage,
    resolveVisitAttribution({
      search: '',
      referrer: asReferrer('www.perplexity.ai'),
      pathname: '/bortle-scale/',
    }),
    2000,
  );
  assert.equal(second.first_source.source, 'chatgpt');
  assert.equal(second.first_ai?.source, 'chatgpt');
  assert.equal(second.first_ai?.landing, '/tools/star-identifier/');
  assert.ok(storage.getItem(ATTRIBUTION_STORAGE_KEY));
});

test('updateStoredAttribution captures first_ai even if initial visit was direct', () => {
  const storage = createMemoryStorage();

  const directVisit = updateStoredAttribution(
    storage,
    resolveVisitAttribution({ search: '', referrer: '', pathname: '/' }),
    1000,
  );
  assert.equal(directVisit.first_source.source, 'direct');
  assert.equal(directVisit.first_ai, null);

  const laterAiVisit = updateStoredAttribution(
    storage,
    resolveVisitAttribution({
      search: '',
      referrer: asReferrer('claude.ai'),
      pathname: '/compare/stargazing-hub-vs-star-walk-2/',
    }),
    2000,
  );
  assert.equal(laterAiVisit.first_source.source, 'direct');
  assert.equal(laterAiVisit.first_ai?.source, 'claude');
  assert.equal(laterAiVisit.first_ai?.landing, '/compare/stargazing-hub-vs-star-walk-2/');
});

test('updateStoredAttribution handles unavailable storage gracefully', () => {
  const throwingStorage: StorageLike = {
    getItem() {
      throw new Error('blocked');
    },
    setItem() {
      throw new Error('blocked');
    },
  };

  const result = updateStoredAttribution(
    throwingStorage,
    resolveVisitAttribution({
      search: '?utm_source=chatgpt.com',
      referrer: '',
      pathname: '/bortle-scale/',
    }),
    3000,
  );
  assert.equal(result.first_ai?.source, 'chatgpt');
});
