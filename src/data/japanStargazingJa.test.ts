import { describe, expect, it } from 'vitest';
import { japanCitiesJa } from './cities/japanCitiesJa';
import { getCityBySlug } from './cityStargazingData';

describe('japanCitiesJa quality and parity guardrails', () => {
  it('maps every Japanese city page to an existing English city record', () => {
    expect(japanCitiesJa.length).toBeGreaterThanOrEqual(16);
    const seenSlugs = new Set<string>();
    const seenConditions = new Set<string>();

    for (const item of japanCitiesJa) {
      expect(seenSlugs.has(item.slug)).toBe(false);
      seenSlugs.add(item.slug);

      const enCity = getCityBySlug(item.slug);
      expect(enCity).toBeDefined();
      expect(enCity?.country).toBe('Japan');

      expect(item.jaName.length).toBeGreaterThan(0);
      expect(item.canSeeFromCity.length).toBeGreaterThan(30);
      expect(item.localConditions.length).toBeGreaterThan(40);
      expect(seenConditions.has(item.localConditions)).toBe(false);
      seenConditions.add(item.localConditions);

      expect(item.escapeSpots.length).toBeGreaterThanOrEqual(3);
      for (const spot of item.escapeSpots) {
        expect(spot.name.length).toBeGreaterThan(2);
        expect(spot.bortle).toMatch(/Bortle \d/);
        expect(spot.highlight.length).toBeGreaterThan(15);
      }
    }
  });
});
