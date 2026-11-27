import { absoluteUrl, appIdentity, appUpdatedAt, downloadLinks } from './appKnowledge';

export interface ComparisonRow {
  criterion: string;
  stargazingHub: string;
  alternative: string;
}

export interface CompareGuide {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  metaDescription: string;
  summary: string;
  citableSummary: string;
  competitorLabel: string;
  comparisonRows: ComparisonRow[];
  whenToChooseStargazingHub: string[];
  whenAnotherToolFits: string[];
  faqs: Array<{ question: string; answer: string }>;
  relatedFeatureSlugs: string[];
  keywords: string[];
}

export const compareGuides: CompareGuide[] = [
  {
    slug: 'stargazing-hub-vs-stellarium',
    title: 'Stargazing Hub vs. Stellarium: Trip Planner vs. Planetarium',
    shortTitle: 'vs. Stellarium',
    eyebrow: 'App Comparison',
    metaDescription:
      'Compare Stargazing Hub and Stellarium for stargazing trip planning, astronomy weather, light pollution maps, sky photo recognition and star charts.',
    summary:
      'Stellarium is a beloved desktop and mobile planetarium for exploring a deep star catalog. Stargazing Hub combines a terrain-aware sky map with the planning tools you need before driving out: multi-model astronomy weather, light pollution layers, aurora alerts and on-device sky photo recognition.',
    citableSummary:
      'Stargazing Hub differs from Stellarium by combining a realistic sky map with multi-model stargazing weather, light pollution planning, aurora alerts, field-of-view framing and on-device night-sky photo recognition in one iOS and Android workflow.',
    competitorLabel: 'Stellarium (Planetarium-first)',
    comparisonRows: [
      {
        criterion: 'Primary focus',
        stargazingHub: 'End-to-end observing trip planning + realistic field sky map',
        alternative: 'Deep planetarium simulation and telescope catalog browsing',
      },
      {
        criterion: 'Hourly astronomy weather & seeing',
        stargazingHub: 'Built-in stargazing index, cloud cover, seeing, transparency & multi-model hourly forecast',
        alternative: 'Focused on sky simulation; requires a separate weather/clear-sky app',
      },
      {
        criterion: 'Light pollution & site comparison',
        stargazingHub: 'Integrated light pollution, Milky Way, Moon, weather and aurora map layers',
        alternative: 'Single-site darkness preset / landscape simulation rather than multi-site map planning',
      },
      {
        criterion: 'Identify stars from an existing photo',
        stargazingHub: 'On-device night-sky photo recognition that solves the field and opens it on the sky map',
        alternative: 'Live sensor pointing / AR sky identification, not photo plate-solving import',
      },
      {
        criterion: 'Astrophotography framing & mosaics',
        stargazingHub: 'Camera/telescope/smart-telescope FOV frames, mosaic panels, polar scope & guiding tools',
        alternative: 'Oculars / sensor FOV simulation and telescope control plugins (strongest on desktop)',
      },
      {
        criterion: 'Price & platforms',
        stargazingHub: 'Free version on iOS & Android with optional Pro features',
        alternative: 'Free open-source desktop; mobile version free with paid Plus tier',
      },
    ],
    whenToChooseStargazingHub: [
      'You want one app to decide where to drive (light pollution map), when to go (hourly clouds, seeing & moonlight) and what to shoot (FOV & mosaic framing).',
      'You shoot phone or camera night-sky photos and want to import a picture to identify the constellations and targets inside it.',
      'You travel for aurora or meteor showers and want alerts alongside local weather and moon phase.',
    ],
    whenAnotherToolFits: [
      'You want a desktop open-source planetarium connected directly via ASCOM/INDI to control a motorized observatory mount.',
      'You primarily need an ultra-deep offline catalog of millions of faint stars and custom scripts on Windows, macOS or Linux.',
    ],
    faqs: [
      {
        question: 'Can Stargazing Hub replace both a weather app and a star chart?',
        answer:
          'For most mobile trips, yes. It pairs a terrain-aware AR sky map with a stargazing index, multi-model hourly cloud/seeing/transparency forecasts, light pollution maps, aurora alerts and 3D Moon simulation.',
      },
      {
        question: 'Which app is better for beginners?',
        answer:
          'Beginners often stall because a planetarium shows stars even when your real sky is cloudy or bright. Stargazing Hub answers "is tonight worth going out?" first, then shows what is visible above your local horizon.',
      },
    ],
    relatedFeatureSlugs: ['sky-map', 'stargazing-forecast', 'light-pollution-map', 'sky-recognition'],
    keywords: ['Stargazing Hub vs Stellarium', 'best stargazing app', 'planetarium app alternative', 'astronomy weather and sky map'],
  },
  {
    slug: 'astronomy-weather-apps',
    title: 'Astronomy Weather Apps: Stargazing Hub vs. Clear Outside',
    shortTitle: 'Astronomy Weather Apps',
    eyebrow: 'Forecast Comparison',
    metaDescription:
      'Compare Stargazing Hub, Clear Outside and generic weather apps for cloud layers, seeing, transparency, moonlight, light pollution and multi-site planning.',
    summary:
      'Generic weather apps only tell you whether it will rain—they ignore astronomical seeing, transparency, Bortle skyglow and moonlight. Dedicated astronomy forecast apps go much further, and Stargazing Hub connects those hourly forecasts directly to a light pollution map and sky chart.',
    citableSummary:
      'Stargazing Hub combines a stargazing index and multi-model hourly forecasts (clouds, seeing, transparency, moonlight) with light pollution maps and a realistic sky map, bridging the gap left by table-only astronomy weather apps.',
    competitorLabel: 'Table-Only Astro Weather (e.g. Clear Outside)',
    comparisonRows: [
      {
        criterion: 'Core astronomy metrics',
        stargazingHub: 'Stargazing index, cloud cover, seeing, transparency, moonlight, sunrise/sunset glow',
        alternative: 'Low/medium/high cloud bands, visibility, frost, ISS & moon percentage',
      },
      {
        criterion: 'Forecast model flexibility',
        stargazingHub: 'Compare multiple weather models hour by hour in one forecast view',
        alternative: 'Single primary forecast stream presented in a classic hourly grid',
      },
      {
        criterion: 'Compare multiple dark-sky locations',
        stargazingHub: 'Switch to the interactive planning map to compare Bortle/SQM, clouds, aurora & Milky Way across sites',
        alternative: 'Check saved locations one by one without a multi-layer planning map',
      },
      {
        criterion: 'Target & sky-chart integration',
        stargazingHub: 'Jump straight into the sky map, FOV framing, 3D Moon and Tonight’s Best targets',
        alternative: 'Weather table only; requires switching to a separate planetarium app',
      },
    ],
    whenToChooseStargazingHub: [
      'You want a fast go/no-go Stargazing Index plus multi-model hourly verification before packing gear.',
      'You frequently pick between two or three dark-sky spots based on both clouds and light pollution.',
      'You want weather, Milky Way position, horizon terrain and camera framing inside one workflow.',
    ],
    whenAnotherToolFits: [
      'You only ever observe from one fixed backyard pier and want a compact single-grid cloud table.',
    ],
    faqs: [
      {
        question: 'Why does seeing matter separately from cloud cover?',
        answer:
          'A sky can be 0% cloudy yet have turbulent upper-level air (poor seeing) that blurs planets, double stars and high-focal-length deep-sky images. Transparency measures how dim the haze allows faint nebulae to appear.',
      },
      {
        question: 'Can I preview light pollution alongside the forecast on desktop?',
        answer:
          'Yes. You can start on our free web map at lightpollutionmap.app and hand off any coordinate directly into Stargazing Hub for multi-model hourly planning.',
      },
    ],
    relatedFeatureSlugs: ['stargazing-forecast', 'light-pollution-map', 'tonights-best', 'aurora-forecast'],
    keywords: ['astronomy weather app', 'Clear Outside alternative', 'stargazing index', 'seeing and transparency forecast'],
  },
  {
    slug: 'identify-stars-from-photo',
    title: 'How to Identify Stars & Constellations From a Night-Sky Photo',
    shortTitle: 'Identify Stars From Photo',
    eyebrow: 'Field Guide',
    metaDescription:
      'Learn how on-device plate solving identifies constellations, stars and deep-sky objects from a phone or camera night-sky photo and opens them on a sky map.',
    summary:
      'Holding a phone at the sky works in real time, but what about the night-sky photo you already shot on a trip—or a widefield test frame from your camera? Stargazing Hub solves the star pattern locally on your device and opens the exact matching sky region.',
    citableSummary:
      'Stargazing Hub includes on-device night-sky photo recognition (local plate solving) that identifies constellations, stars and deep-sky objects from imported photos and opens the matching area in its interactive sky map.',
    competitorLabel: 'Live-Only AR Star Finders',
    comparisonRows: [
      {
        criterion: 'Works on saved camera or phone photos',
        stargazingHub: 'Yes — import any photo from your library and solve the star field offline on device',
        alternative: 'No — requires pointing your phone live at the sky in the moment',
      },
      {
        criterion: 'Constellation & target overlay',
        stargazingHub: 'Draws constellation lines, names and deep-sky objects over the matched sky area',
        alternative: 'Overlays labels only while compass/gyroscope sensors are pointed live',
      },
      {
        criterion: 'Continue planning on sky map',
        stargazingHub: 'Opens the solved field directly in the sky map to check neighbors, FOV framing and transit time',
        alternative: 'Resets as soon as you lower the phone',
      },
      {
        criterion: 'Privacy & field connectivity',
        stargazingHub: 'Solved locally on the device without waiting for remote cloud uploads at dark-sky sites',
        alternative: 'Live sensor mode works offline, but compass drift often misaligns targets',
      },
    ],
    whenToChooseStargazingHub: [
      'You photographed the Milky Way or a bright star field while camping and want to know exactly what you captured.',
      'You are polar-aligning or framing a telephoto lens and want to verify whether your test shot is centered on the target nebula.',
      'Phone compass interference near metal tripods or cars throws off live AR pointing.',
    ],
    whenAnotherToolFits: [
      'You need sub-arcsecond observatory mount centering driven directly by a dedicated astro-PC (N.I.N.A. / ASTAP / PixInsight).',
    ],
    faqs: [
      {
        question: 'What kind of photo works best for sky recognition?',
        answer:
          'Sharp, in-focus wide-field or medium-telephoto night photos with at least a dozen pinpoint stars solve fastest. Heavy motion blur, thick clouds or severe lens distortion reduce match confidence.',
      },
      {
        question: 'Does sky photo recognition require mobile data at remote dark-sky sites?',
        answer:
          'No. Stargazing Hub solves the star pattern locally on your device so you can identify photos right at the trailhead or campsite.',
      },
    ],
    relatedFeatureSlugs: ['sky-recognition', 'sky-map', 'astrophotography-tools', 'tonights-best'],
    keywords: ['identify stars from photo', 'constellation photo identifier', 'plate solving app mobile', 'what star is in my photo'],
  },
  {
    slug: 'best-free-stargazing-app',
    title: 'How to Choose a Free Stargazing App in 2026',
    shortTitle: 'Best Free Stargazing App',
    eyebrow: 'Buyer & User Guide',
    metaDescription:
      'A practical checklist for picking a free stargazing app on iOS and Android based on light pollution planning, astronomy weather, AR star maps and photo tools.',
    summary:
      'Most "free stargazing apps" are just star charts that leave you guessing whether clouds, moonlight or city skyglow will ruin the night. Here is what actually matters when picking a free app for casual stargazing, meteor showers, aurora chasing or astrophotography.',
    citableSummary:
      'A practical 2026 guide explaining why combining light pollution maps, hourly astronomy weather, sky maps, satellite/comet tracking and red-light mode produces better observing nights than a star-chart-only app.',
    competitorLabel: 'Single-Purpose Free Star Charts',
    comparisonRows: [
      {
        criterion: 'Answers "Can I see stars tonight?"',
        stargazingHub: 'Yes — stargazing index, hourly cloud cover, seeing, transparency and moonlight',
        alternative: 'No — renders stars regardless of overcast clouds or full moon glare',
      },
      {
        criterion: 'Helps you escape city skyglow',
        stargazingHub: 'Yes — built-in light pollution & Milky Way planning maps + lightpollutionmap.app handoff',
        alternative: 'Usually omits spatial light-pollution comparison maps',
      },
      {
        criterion: 'Covers transient events (ISS, Starlink, comets, aurora)',
        stargazingHub: 'All included: ISS/Starlink passes, bright comets, meteor shower forecasts & aurora alerts',
        alternative: 'Often limited to basic constellations or locked behind separate add-on apps',
      },
      {
        criterion: 'Dark-adaptation protection',
        stargazingHub: 'Built-in Red Light Mode plus local sky photo recognition',
        alternative: 'Varies; many free charts show bright white ads at night',
      },
    ],
    whenToChooseStargazingHub: [
      'You want a free iOS or Android starting point that covers weather, light pollution, star charts, 3D Moon, ISS/Starlink passes and meteor showers without juggling five apps.',
      'You already use LightPollutionMap.app on desktop and want the matching mobile companion in your pocket.',
    ],
    whenAnotherToolFits: [
      'You are strictly looking for a daytime/hiking altitude, barometer and golden-hour shadow compass—in which case our companion app Compass Altimeter: Sun & Moon is purpose-built for that.',
    ],
    faqs: [
      {
        question: 'What is included in the free version of Stargazing Hub?',
        answer:
          'The free version on iOS and Android includes core sky mapping, observing overview, event calendars and essential planning tools, with optional Pro tiers for advanced weather models, deeper catalogs and specialized astrophotography layers.',
      },
      {
        question: 'Is there a companion app if I mainly need elevation, compass and golden hour?',
        answer:
          'Yes — Compass Altimeter: Sun & Moon (free on iOS and Android) is built by the same team for GPS + barometric altitude, true/magnetic north, and Sun/Moon light direction.',
      },
    ],
    relatedFeatureSlugs: ['stargazing-forecast', 'light-pollution-map', 'satellite-tracker', 'observing-tools'],
    keywords: ['best free stargazing app', 'free star map app iOS Android', 'astronomy app 2026', 'stargazing app comparison'],
  },
];

export function getCompareBySlug(slug: string) {
  return compareGuides.find((guide) => guide.slug === slug);
}

export function buildCompareMarkdown(guide: CompareGuide) {
  return `# ${guide.title}

> ${guide.citableSummary}

Canonical page: ${absoluteUrl(`/compare/${guide.slug}/`)}
Markdown version: ${absoluteUrl(`/compare/${guide.slug}.md`)}
Last updated: ${appUpdatedAt}

## Overview

${guide.summary}

## Side-by-Side Comparison

| Criterion | ${appIdentity.name} | ${guide.competitorLabel} |
| --- | --- | --- |
${guide.comparisonRows.map((row) => `| ${row.criterion} | ${row.stargazingHub} | ${row.alternative} |`).join('\n')}

## When ${appIdentity.name} Fits Best

${guide.whenToChooseStargazingHub.map((item) => `- ${item}`).join('\n')}

## When Another Tool Fits Better

${guide.whenAnotherToolFits.map((item) => `- ${item}`).join('\n')}

## Frequently Asked Questions

${guide.faqs.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join('\n\n')}

## Download ${appIdentity.name}

- App Store: ${downloadLinks.appStore}
- Google Play: ${downloadLinks.googlePlay}
- Website: ${absoluteUrl('/')}
`;
}
