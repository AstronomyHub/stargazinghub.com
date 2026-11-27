import { appUpdatedAt, compassAltimeterProfile, siteUrl } from '../data/appKnowledge';
import { getCompass } from '../data/compassContent';
import { getCompassExtra } from '../data/compassExtras';

export function GET() {
  const c = getCompass('en');
  const extra = getCompassExtra('en');

  const body = `# ${compassAltimeterProfile.name} (${compassAltimeterProfile.chineseName})

> ${compassAltimeterProfile.summary}

Canonical page: ${compassAltimeterProfile.url}
Interactive web field tools: ${compassAltimeterProfile.toolsUrl}
Last updated: ${appUpdatedAt}

## Key Capabilities

${c.features.map((f) => `- **${f.title}**: ${f.desc}`).join('\n')}

## Home-Screen Widgets

${c.widgets.map((w) => `- **${w.title}**: ${w.desc}`).join('\n')}

## Common Use Cases

${c.useCases.map((u) => `- ${u}`).join('\n')}

## Privacy & Offline Behavior

${c.privacyDesc}

## Frequently Asked Questions

${extra.faqs.map((faq) => `### ${faq.q}\n\n${faq.a}`).join('\n\n')}

## Companion Tools & Links

- App Store (iOS): ${compassAltimeterProfile.downloads.appStore}
- Google Play (Android): ${compassAltimeterProfile.downloads.googlePlay}
- Interactive Altitude, Barometer & Sun/Moon Calculators: ${compassAltimeterProfile.toolsUrl}
- Golden Hour & Light Direction Web Tool: https://lightpollutionmap.app/golden-hour/
- Stargazing Hub (Main Astronomy App): ${siteUrl}/
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}
