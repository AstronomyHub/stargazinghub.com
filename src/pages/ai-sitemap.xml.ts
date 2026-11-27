import { absoluteUrl, featurePages } from '../data/appKnowledge';
import { stargazingWeatherAppAndroid } from '../data/stargazingWeatherAppAndroid';
import { compareGuides } from '../data/compareGuides';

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
    '/compare/',
    ...compareGuides.flatMap((guide) => [
      `/compare/${guide.slug}/`,
      `/compare/${guide.slug}.md`,
    ]),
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
