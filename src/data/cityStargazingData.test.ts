import { describe, expect, it } from 'vitest';
import { cityStargazingList } from './cityStargazingData';
import { destinations } from './destinationsData';

describe('cityStargazingData quality guardrails', () => {
  it('contains unique slugs and valid coordinates for every city', () => {
    const slugs = new Set<string>();
    for (const item of cityStargazingList) {
      expect(slugs.has(item.slug)).toBe(false);
      slugs.add(item.slug);
      expect(item.lat).toBeGreaterThanOrEqual(-90);
      expect(item.lat).toBeLessThanOrEqual(90);
      expect(item.lng).toBeGreaterThanOrEqual(-180);
      expect(item.lng).toBeLessThanOrEqual(180);
      expect(item.cityBortle).toMatch(/Bortle \d/);
      expect(item.citySqm).toContain('mag/arcsec');
    }
  });

  it('enforces anti-thin-content uniqueness and at least 3 dark-sky escape spots per city', () => {
    const seenConditions = new Set<string>();
    const validDestSlugs = new Set(destinations.map((d) => d.slug));

    for (const item of cityStargazingList) {
      expect(item.canSeeFromCity.length).toBeGreaterThan(60);
      expect(item.localConditions.length).toBeGreaterThan(80);
      expect(seenConditions.has(item.localConditions)).toBe(false);
      seenConditions.add(item.localConditions);

      expect(item.escapeSpots.length).toBeGreaterThanOrEqual(3);
      for (const spot of item.escapeSpots) {
        expect(spot.name.length).toBeGreaterThan(3);
        expect(spot.driveTime.length).toBeGreaterThan(2);
        expect(spot.distanceKm).toBeGreaterThan(0);
        expect(spot.bortle).toMatch(/Bortle \d/);
        expect(spot.highlight.length).toBeGreaterThan(30);
      }

      for (const slug of item.nearbyDestinationSlugs ?? []) {
        expect(validDestSlugs.has(slug)).toBe(true);
      }
    }
  });
});
