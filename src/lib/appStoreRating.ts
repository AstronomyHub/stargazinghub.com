const APP_STORE_ID = '1478601599';
export const MIN_LOCAL_RATING_COUNT = 30;

const countryByLanguage: Record<string, string> = {
  en: 'US',
  zh: 'CN',
  'zh-tw': 'TW',
  de: 'DE',
  es: 'ES',
  fr: 'FR',
  it: 'IT',
  ja: 'JP',
  ko: 'KR',
  nl: 'NL',
  pl: 'PL',
  ru: 'RU',
};

export interface AppStoreRating {
  country: string;
  requestedCountry: string;
  isReference: boolean;
  ratingValue: number | null;
  ratingCount: number | null;
  displayValue: string;
  displayCount: string;
  source: 'app-store' | 'unavailable';
}

const unavailableRating = (requestedCountry: string): AppStoreRating => ({
  country: requestedCountry,
  requestedCountry,
  isReference: false,
  ratingValue: null,
  ratingCount: null,
  displayValue: 'N/A',
  displayCount: '',
  source: 'unavailable',
});

// Every locale displays the same US storefront data. Share the lookup across
// one static build, keeping number formatting and attribution locale-specific.
type StoreSnapshot = { ratingValue: number; ratingCount: number };
let storefront: Promise<StoreSnapshot | null> | undefined;

const formatRating = (rating: number) => (Math.round(rating * 10) / 10).toFixed(1);

const formatCount = (count: number, language: string) => {
  if (!Number.isFinite(count) || count <= 0) {
    return '';
  }

  return new Intl.NumberFormat(language).format(count);
};

const normalizeLanguage = (language: string) => language.toLowerCase();

export const getAppStoreRating = async (language = 'en'): Promise<AppStoreRating> => {
  const normalizedLanguage = normalizeLanguage(language);
  const requestedCountry = countryByLanguage[normalizedLanguage] || 'US';
  const usRating = await (storefront ??= fetchAppStoreRating());
  if (!usRating || usRating.ratingCount < MIN_LOCAL_RATING_COUNT) return unavailableRating(requestedCountry);
  return {
    country: 'US',
    requestedCountry,
    isReference: requestedCountry !== 'US',
    ...usRating,
    displayValue: formatRating(usRating.ratingValue),
    displayCount: formatCount(usRating.ratingCount, normalizedLanguage),
    source: 'app-store',
  };
};

const fetchAppStoreRating = async (): Promise<StoreSnapshot | null> => {
  try {
    const url = `https://itunes.apple.com/lookup?id=${APP_STORE_ID}&country=US`;
    const lookup = () => fetch(url, {
      headers: {
        accept: 'application/json',
      },
      signal: AbortSignal.timeout(5000),
    });

    // All languages share this lookup. Retry one connection failure or
    // timeout, never an HTTP error or an invalid storefront response.
    const response = await lookup().catch(error => {
      if (error instanceof TypeError || error?.name === 'TimeoutError') return lookup();
      throw error;
    });
    if (!response.ok) return null;

    const payload = await response.json() as {
      results?: Array<{
        averageUserRating?: number;
        userRatingCount?: number;
      }>;
    };
    const app = payload?.results?.[0];
    const ratingValue = Number(app?.averageUserRating);
    const ratingCount = Number(app?.userRatingCount);

    if (!Number.isFinite(ratingValue) || ratingValue <= 0 || ratingValue > 5) return null;
    if (!Number.isFinite(ratingCount) || ratingCount < 0) return null;
    return { ratingValue, ratingCount };
  } catch {
    return null;
  }
};
