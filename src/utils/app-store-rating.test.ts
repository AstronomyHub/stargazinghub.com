import assert from 'node:assert/strict';
import test from 'node:test';
import { getAppStoreRating } from '../lib/appStoreRating.ts';

test('all locales share the US rating with local formatting and attribution', async (t) => {
  const lookup = t.mock.method(globalThis, 'fetch', async () => Response.json({
    results: [{ averageUserRating: 4.76, userRatingCount: 15493 }],
  }));
  const [us, de, zh] = await Promise.all(['en', 'de', 'zh'].map(getAppStoreRating));
  assert.equal(lookup.mock.callCount(), 1);
  assert.equal(us!.isReference, false);
  assert.equal(us!.displayCount, '15,493');
  assert.equal(de!.displayCount, '15.493');
  assert.equal(zh!.requestedCountry, 'CN');
  assert.equal(zh!.country, 'US');
  assert.equal(zh!.isReference, true);
  assert.equal(zh!.displayValue, '4.8');
});
