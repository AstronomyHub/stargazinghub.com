import tailwind from '@astrojs/tailwind';
import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap';

const LASTMOD = new Date().toISOString();
const locales = ['zh', 'zh-tw', 'de', 'es', 'fr', 'it', 'ja', 'ko', 'nl', 'pl', 'ru'];
const localePrefixRegex = new RegExp(`^/(?:${locales.join('|')})(?=/|$)`);

function stripLocale(pathname) {
  const stripped = pathname.replace(localePrefixRegex, '');
  return stripped || '/';
}

export default {
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page) && !/\/embed\//.test(page),
      serialize(item) {
        const pathname = stripLocale(new URL(item.url).pathname);
        if (pathname === '/') {
          return { ...item, changefreq: ChangeFreqEnum.WEEKLY, priority: 1.0, lastmod: LASTMOD };
        }
        if (pathname.startsWith('/tools') || pathname.startsWith('/events')) {
          return { ...item, changefreq: ChangeFreqEnum.WEEKLY, priority: 0.9, lastmod: LASTMOD };
        }
        if (pathname.startsWith('/destinations') || pathname.startsWith('/sky')) {
          return { ...item, changefreq: ChangeFreqEnum.MONTHLY, priority: 0.88, lastmod: LASTMOD };
        }
        if (
          pathname.startsWith('/features')
          || pathname.startsWith('/compass-altimeter')
          || pathname.startsWith('/compare')
        ) {
          return { ...item, changefreq: ChangeFreqEnum.MONTHLY, priority: 0.85, lastmod: LASTMOD };
        }
        if (pathname.startsWith('/faq') || pathname.startsWith('/press')) {
          return { ...item, changefreq: ChangeFreqEnum.MONTHLY, priority: 0.75, lastmod: LASTMOD };
        }
        if (pathname.startsWith('/privacy') || pathname.startsWith('/terms')) {
          return { ...item, changefreq: ChangeFreqEnum.YEARLY, priority: 0.4, lastmod: LASTMOD };
        }
        return { ...item, changefreq: ChangeFreqEnum.MONTHLY, priority: 0.7, lastmod: LASTMOD };
      },
    }),
  ],
  output: 'static',
  site: 'https://stargazinghub.com',
  build: {
    format: 'directory',
  },
  vite: {
    optimizeDeps: {
      exclude: ['astro']
    }
  }
};
