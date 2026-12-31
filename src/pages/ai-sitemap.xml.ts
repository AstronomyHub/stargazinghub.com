import { absoluteUrl, featurePages } from '../data/appKnowledge';
import { stargazingWeatherAppAndroid } from '../data/stargazingWeatherAppAndroid';
import { compareGuides } from '../data/compareGuides';
import { localizedCompareGuides, localizedCompareLocales } from '../data/compareGuidesLocalized';
import { astroEvents } from '../data/eventsData';
import { destinations } from '../data/destinationsData';
import { cityStargazingList } from '../data/cityStargazingData';
import { japanCitiesJa } from '../data/cities/japanCitiesJa';
import { skyTargets } from '../data/skyTargetsData';
import { BIG_THREE_SHOWERS } from '../data/bigThreeShowers';

export function GET() {
  const urls = [
    '/',
    '/llms.txt',
    '/llms-full.txt',
    '/data/app.json',
    '/press/',
    '/privacy/',
    '/faq/',
    '/faq.md',
    stargazingWeatherAppAndroid.path,
    stargazingWeatherAppAndroid.markdownPath,
    '/compass-altimeter/',
    '/compass-altimeter.md',
    '/compass-altimeter/tools/',
    '/ja/compass-altimeter/tools/',
    '/de/compass-altimeter/tools/',
    '/tools/',
    '/tools/star-identifier/',
    '/zh/tools/star-identifier/',
    '/zh-tw/tools/star-identifier/',
    '/ja/tools/star-identifier/',
    '/de/tools/star-identifier/',
    '/fr/tools/star-identifier/',
    '/es/tools/star-identifier/',
    '/ko/tools/star-identifier/',
    '/tools/milky-way-calendar/',
    '/tools/moon-phase/',
    '/tools/fov-calculator/',
    '/meteor-showers/',
    '/meteor-showers.md',
    ...BIG_THREE_SHOWERS.flatMap((shower) => [
      `/meteor-showers/${shower.slug}/`,
      `/meteor-showers/${shower.slug}.md`,
    ]),
    '/events/',
    '/destinations/',
    '/stargazing/',
    '/ja/stargazing/',
    '/sky/',
    ...astroEvents.map((ev) => `/events/${ev.slug}/`),
    ...destinations.map((dest) => `/destinations/${dest.slug}/`),
    ...cityStargazingList.map((city) => `/stargazing/${city.slug}/`),
    ...japanCitiesJa.map((city) => `/ja/stargazing/${city.slug}/`),
    ...skyTargets.map((target) => `/sky/${target.slug}/`),
    '/compare/',
    ...compareGuides.flatMap((guide) => [
      `/compare/${guide.slug}/`,
      `/compare/${guide.slug}.md`,
    ]),
    ...localizedCompareLocales.flatMap((lang) => [
      `/${lang}/compare/`,
      ...localizedCompareGuides(lang).map((guide) => `/${lang}/compare/${guide.slug}/`),
    ]),
    '/bortle-scale/',
    '/ja/bortle-scale/',
    ...featurePages.flatMap((feature) => [
      `/features/${feature.slug}/`,
      `/features/${feature.slug}.md`,
    ]),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${absoluteUrl(url)}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
