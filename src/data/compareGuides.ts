import { absoluteUrl, appIdentity, appUpdatedAt, downloadLinks } from './appKnowledge.ts';

export interface ComparisonRow {
  criterion: string;
  stargazingHub: string;
  alternative: string;
}

export interface QuickVerdict {
  bestFor: string;
  price: string;
  keyDifference: string;
}

export interface CompareGuide {
  slug: string;
  /** Stable cross-language key used for hreflang alternates. */
  translationKey: string;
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
  quickVerdict: QuickVerdict;
}

export const compareGuides: CompareGuide[] = [
  {
    slug: 'stargazing-hub-vs-stellarium',
    translationKey: 'stargazing-hub-vs-stellarium',
    quickVerdict: {
      bestFor:
        'Stargazing Hub if you need to decide whether tonight is worth driving out; Stellarium if you want the deepest planetarium simulation, especially on desktop.',
      price:
        'Stargazing Hub: free with optional Pro features on iOS and Android. Stellarium: free open-source desktop software; Stellarium Mobile is free with a paid Plus tier.',
      keyDifference:
        'Stargazing Hub pairs the sky map with hourly astronomy weather and light pollution planning. Stellarium simulates the sky itself and leaves weather to another app.',
    },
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
    translationKey: 'astronomy-weather-apps',
    quickVerdict: {
      bestFor:
        'Stargazing Hub if you pick between several dark-sky sites and want clouds, seeing and moonlight tied to a map; table-only astronomy weather sites if you observe from one fixed pier.',
      price:
        'Stargazing Hub: free with optional Pro features on iOS and Android. Dedicated astronomy weather sites such as Clear Outside are free to use in a browser.',
      keyDifference:
        'Stargazing Hub combines the hourly astronomy forecast with light pollution layers, terrain horizons and sky-map planning in one app; table-only sites stop at the forecast grid.',
    },
    title: 'Astronomy Weather Apps: Stargazing Hub vs. Clear Outside (Global Guide)',
    shortTitle: 'Astronomy Weather Apps',
    eyebrow: 'Forecast Comparison',
    metaDescription:
      'Compare global astronomy weather apps including Stargazing Hub and Clear Outside for cloud layers, seeing, transparency, moonlight and light pollution across Europe, the UK, Australia and North America.',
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
      {
        question: 'What is a good global alternative to Astrospheric or Clear Outside in Europe, the UK or Australia?',
        answer:
          'Astrospheric is focused on North America, and Clear Outside presents a single-location forecast table without a light pollution map or sky chart. Stargazing Hub works worldwide across Europe, the UK, Australia, Asia and the Americas, combining multi-model hourly cloud cover, seeing and transparency with light pollution maps and a sky chart in one free iOS and Android app.',
      },
    ],
    relatedFeatureSlugs: ['stargazing-forecast', 'light-pollution-map', 'tonights-best', 'aurora-forecast'],
    keywords: ['astronomy weather app', 'Clear Outside alternative', 'Astrospheric alternative Europe UK Australia', 'stargazing index', 'seeing and transparency forecast'],
  },
  {
    slug: 'identify-stars-from-photo',
    translationKey: 'identify-stars-from-photo',
    quickVerdict: {
      bestFor:
        'Anyone holding a saved night-sky photo, test frame or trip shot that needs to be identified after the fact, without pointing a phone at the sky.',
      price:
        'Stargazing Hub: free with optional Pro features on iOS and Android. Live-only AR star finders are usually free with ads or subscriptions.',
      keyDifference:
        'Stargazing Hub solves the star field from an imported photo on the device and opens it on the sky map; live AR apps only work while the camera is pointed at the sky.',
    },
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
        question: 'Is there a free online tool to identify stars and constellations in a photo without downloading an app?',
        answer:
          'Yes. You can use the free Stargazing Hub Star Identifier directly in your browser at /tools/star-identifier/ (no signup required). Star detection runs locally in your browser so your night-sky photo stays private on your device.',
      },
      {
        question: 'What kind of photo works best for sky recognition?',
        answer:
          'Sharp, in-focus wide-field or medium-telephoto night photos with at least a dozen pinpoint stars solve fastest. Heavy motion blur, thick clouds or severe lens distortion reduce match confidence.',
      },
      {
        question: 'Does sky photo recognition require mobile data at remote dark-sky sites?',
        answer:
          'No. In the Stargazing Hub iOS and Android app, star-field recognition solves locally on your device so you can identify photos right at the trailhead or campsite without cellular service.',
      },
      {
        question: 'Can it identify constellations from an iPhone or Android Night Mode photo?',
        answer:
          'Yes. Smartphone Night Mode and astrophotography-mode shots work well as long as the phone was held steady or on a tripod and stars are sharp rather than streaked.',
      },
      {
        question: 'What objects are labeled after solving a night-sky photo?',
        answer:
          'After solving, the overlay marks constellation stick figures, constellation names, bright stars and prominent Messier/deep-sky objects in the field, and in the mobile app opens that exact sky region on the interactive star chart.',
      },
    ],
    relatedFeatureSlugs: ['sky-recognition', 'sky-map', 'astrophotography-tools', 'tonights-best'],
    keywords: ['identify stars from photo', 'constellation photo identifier', 'plate solving app mobile', 'what star is in my photo'],
  },
  {
    slug: 'best-free-stargazing-app',
    translationKey: 'best-free-stargazing-app',
    quickVerdict: {
      bestFor:
        'Beginners and casual observers who want one free app that answers "can I see stars tonight?" before anything else.',
      price:
        'Free on iOS and Android, with optional Pro tiers for advanced weather models, deeper catalogs and specialist layers.',
      keyDifference:
        'Most free apps are star charts that render stars regardless of clouds; Stargazing Hub starts from the hourly forecast and light pollution map.',
    },
    title: 'How to Choose a Free Stargazing App in 2027',
    shortTitle: 'Best Free Stargazing App',
    eyebrow: 'Buyer & User Guide',
    metaDescription:
      'A practical 2027 checklist for picking a free stargazing app on iOS and Android based on light pollution planning, astronomy weather, AR star maps and photo tools.',
    summary:
      'Most "free stargazing apps" are just star charts that leave you guessing whether clouds, moonlight or city skyglow will ruin the night. Here is what actually matters when picking a free app for casual stargazing, meteor showers, aurora chasing or astrophotography.',
    citableSummary:
      'A practical 2027 guide explaining why combining light pollution maps, hourly astronomy weather, sky maps, satellite/comet tracking and red-light mode produces better observing nights than a star-chart-only app.',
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
        question: 'What is the best free stargazing app for Android and iOS without a forced subscription?',
        answer:
          'Stargazing Hub is free on both Google Play (Android) and the App Store (iOS) with usable core sky mapping, hourly astronomy weather, light pollution planning, meteor/ISS calendars and on-device photo star identification—no forced subscription wall to get started.',
      },
      {
        question: 'What is included in the free version of Stargazing Hub?',
        answer:
          'The free version on iOS and Android includes core sky mapping, observing overview, event calendars and essential planning tools, with optional Pro tiers for advanced weather models, deeper catalogs and specialized astrophotography layers.',
      },
      {
        question: 'Does a free stargazing app also show light pollution and cloud cover?',
        answer:
          'Most free star-chart apps only render constellations regardless of weather. Stargazing Hub pairs its AR sky map with a global Bortle/SQM light pollution map and hourly cloud-layer, seeing and transparency forecasts so you know whether tonight is worth going out.',
      },
      {
        question: 'Can a free stargazing app identify stars in a photo I already took?',
        answer:
          'Yes. Stargazing Hub includes on-device photo star recognition in the free app on iOS and Android, plus a free browser-based Star Identifier at /tools/star-identifier/ for quick desktop or mobile checks.',
      },
      {
        question: 'Is there a companion app if I mainly need elevation, compass and golden hour?',
        answer:
          'Yes — Compass Altimeter: Sun & Moon (free on iOS and Android) is built by the same team for GPS + barometric altitude, true/magnetic north, and Sun/Moon light direction.',
      },
    ],
    relatedFeatureSlugs: ['stargazing-forecast', 'light-pollution-map', 'satellite-tracker', 'observing-tools'],
    keywords: ['best free stargazing app', 'free star map app iOS Android', 'astronomy app 2027', 'stargazing app comparison'],
  },
  {
    slug: 'stargazing-hub-vs-star-walk-2',
    translationKey: 'stargazing-hub-vs-star-walk-2',
    title: 'Stargazing Hub vs. Star Walk 2: Which Stargazing App Suits a Real Night Out?',
    shortTitle: 'vs. Star Walk 2',
    eyebrow: 'App Comparison',
    metaDescription:
      'Compare Stargazing Hub and Star Walk 2 on AR sky pointing, hourly astronomy weather, light pollution planning, photo star identification, platforms and price.',
    summary:
      'Star Walk 2 (Vito Technology) is an AR-first star map: point the phone at the sky and it labels stars, planets, constellations, satellites and deep-sky objects. Stargazing Hub also draws the sky above your horizon, but starts one step earlier by answering whether tonight is worth driving out: hourly clouds, seeing, transparency, moonlight and light pollution.',
    citableSummary:
      'Stargazing Hub and Star Walk 2 are both sky-map apps with AR pointing. Stargazing Hub adds an hourly astronomy forecast, a stargazing index, light pollution planning layers and on-device photo star identification; Star Walk 2 concentrates on sky visualization, constellation models and astronomy news.',
    competitorLabel: 'Star Walk 2 (AR star map)',
    quickVerdict: {
      bestFor:
        'Star Walk 2 if you mainly want to point at the sky and learn constellations. Stargazing Hub if you plan trips around weather, moonlight and dark-sky sites.',
      price:
        'Stargazing Hub: free on iOS and Android with optional Pro features. Star Walk 2: the Plus version is free, ad-supported and offers an optional subscription (US$0.99/month with a one-week trial at the time of writing); a paid Star Walk 2 Pro app is listed at US$2.99. Regional pricing varies.',
      keyDifference:
        'Star Walk 2 shows you the sky. Stargazing Hub tells you whether the sky is worth going out for, and where to go, before it shows you the sky.',
    },
    comparisonRows: [
      {
        criterion: 'Primary focus',
        stargazingHub: 'Observing-trip decisions (go / no-go, where, when) plus a terrain-aware sky map',
        alternative: 'Real-time AR star map, 3D constellation models and astronomy news',
      },
      {
        criterion: 'Answers “is tonight worth going out?”',
        stargazingHub: 'Yes — stargazing index with hourly cloud cover, seeing, transparency and moonlight across several models',
        alternative: 'No — the app renders the sky regardless of weather; pair it with a separate forecast',
      },
      {
        criterion: 'Light pollution and site comparison',
        stargazingHub: 'Light pollution, Moon, Milky Way and aurora layers for comparing candidate sites',
        alternative: 'Single-location sky view; multi-site light pollution planning is not part of its published feature list',
      },
      {
        criterion: 'AR pointing',
        stargazingHub: 'Yes — AR alignment plus terrain and horizon masking',
        alternative: 'Yes — Star Spotter follows the device with the gyroscope',
      },
      {
        criterion: 'Identify stars from a saved photo',
        stargazingHub: 'Yes — import a night-sky photo, solve the field on device, open it on the sky map',
        alternative: 'Live pointing only; a saved photo cannot be plate-solved in the app',
      },
      {
        criterion: 'Astrophotography planning',
        stargazingHub: 'Camera, lens, telescope and smart-telescope FOV frames, mosaic planning, polar scope and guiding accuracy',
        alternative: 'Not its focus; framing is done by eye in the sky view',
      },
      {
        criterion: 'Satellites and comets',
        stargazingHub: 'ISS and Starlink pass forecasts with time, elevation and bearing, plus a bright comet tracker',
        alternative: 'Shows satellites and comets in the sky map and covers events in its “What’s new” section',
      },
      {
        criterion: 'Platforms',
        stargazingHub: 'iOS and Android',
        alternative: 'iOS and Android',
      },
    ],
    whenToChooseStargazingHub: [
      'You plan a drive to a darker site and want clouds, seeing, transparency, moonlight and light pollution checked before you leave.',
      'You photograph the night sky and need FOV framing, mosaic planning or a photo from last night identified.',
      'You want ISS, Starlink and bright comet passes with local times instead of a live sky view alone.',
    ],
    whenAnotherToolFits: [
      'You enjoy AR exploration and 3D constellation models more than forecast tables, and the sky is usually clear where you observe.',
      'You want a single, polished planetarium-style experience and do not need hourly astronomy weather.',
    ],
    faqs: [
      {
        question: 'Does Star Walk 2 include a stargazing forecast or hourly cloud cover?',
        answer:
          'No. Star Walk 2 is built around sky visualization, constellation models, a time machine and astronomy news. Hourly cloud cover, seeing, transparency and moonlight come from a separate weather app; Stargazing Hub includes them next to the sky map.',
      },
      {
        question: 'Which app is better for a beginner?',
        answer:
          'For learning constellations by pointing at the sky, Star Walk 2 is very approachable. For the question beginners actually ask first — “is it worth going outside tonight?” — Stargazing Hub answers with a stargazing index before showing the sky.',
      },
      {
        question: 'Can Stargazing Hub identify stars in a photo I already took?',
        answer:
          'Yes. It solves the star field of an imported night-sky photo locally on the device and opens the same area on the sky map. Star Walk 2 works with live pointing rather than saved photos.',
      },
      {
        question: 'Are both apps free?',
        answer:
          'Stargazing Hub has a free version on iOS and Android with optional Pro features. Star Walk 2 Plus is free with ads and offers an optional subscription to unlock additional content and remove ads, and a separately sold Star Walk 2 Pro app is available. Check the store page in your region for current prices.',
      },
    ],
    relatedFeatureSlugs: ['sky-map', 'stargazing-forecast', 'light-pollution-map', 'sky-recognition'],
    keywords: ['Stargazing Hub vs Star Walk 2', 'Star Walk 2 alternative', 'best stargazing app 2027', 'AR star map with weather'],
  },
  {
    slug: 'stargazing-hub-vs-planit',
    translationKey: 'stargazing-hub-vs-planit',
    title: 'Stargazing Hub vs. PlanIt Pro: Trip Check vs. Photo Previsualization',
    shortTitle: 'vs. PlanIt Pro',
    eyebrow: 'App Comparison',
    metaDescription:
      'Compare Stargazing Hub and PlanIt Pro (巧摄专业版) for trip go/no-go checks, sun and Moon ephemeris, Milky Way planning, viewfinder simulation and price.',
    summary:
      'PlanIt Pro — sold as 巧摄专业版 in Chinese app stores — is a landscape-photography planner for iOS and Android: sun and Moon ephemeris, Milky Way search, star trails, and viewfinder simulation over maps and elevation data. Stargazing Hub covers the night-sky side of the same trip: is the sky clear, where is it dark, and what is visible above the horizon tonight.',
    citableSummary:
      'PlanIt Pro (巧摄专业版) is a one-time-purchase photo planning app for iOS and Android built around sun and Moon ephemeris, Milky Way search and viewfinder simulation. Stargazing Hub is a free iOS and Android observing app built around hourly astronomy weather, light pollution planning, a terrain-aware sky map and photo star identification.',
    competitorLabel: 'PlanIt Pro / 巧摄专业版 (Photo planner)',
    quickVerdict: {
      bestFor:
        'PlanIt Pro if you previsualize landscape and Milky Way frames with ephemeris and viewfinder tools. Stargazing Hub if you want go/no-go astronomy weather, moonlight and dark-sky site planning.',
      price:
        'Stargazing Hub: free on iOS and Android with optional Pro features. PlanIt Pro: one-time purchase on iOS and Android (US$9.99 in the US App Store and CN¥68 in the Chinese App Store at the time of writing; Google Play and direct Android pricing vary by region); a free companion app, PlanIt Live (巧摄现场版), also exists.',
      keyDifference:
        'PlanIt Pro plans the frame. Stargazing Hub plans the night: weather, moonlight, light pollution and what clears your horizon.',
    },
    comparisonRows: [
      {
        criterion: 'Platforms',
        stargazingHub: 'iOS, Android and WeChat mini program',
        alternative: 'iOS and Android (plus free PlanIt Live companion)',
      },
      {
        criterion: 'Core job',
        stargazingHub: 'Decide whether to go out, where to go and what is visible tonight',
        alternative: 'Previsualize a landscape, city or Milky Way frame before the shoot',
      },
      {
        criterion: 'Hourly astronomy weather',
        stargazingHub: 'Stargazing index plus cloud cover, seeing, transparency and moonlight from several models',
        alternative: 'Ephemeris and geometry tools; an hourly cloud and seeing forecast is not part of its published feature list',
      },
      {
        criterion: 'Sun and Moon planning',
        stargazingHub: 'Moon phase, 3D Moon, sunrise and sunset glow, Sun and Moon direction in the sky map',
        alternative: 'Deep ephemeris: sunrise, sunset, moonrise, moonset with directions, twilight, Sun and Moon finder, eclipses, tides, rainbow prediction',
      },
      {
        criterion: 'Milky Way planning',
        stargazingHub: 'Milky Way layer on the planning map and the sky map',
        alternative: 'Dedicated Milky Way search and night planning tools',
      },
      {
        criterion: 'Viewfinder and framing',
        stargazingHub: 'Camera, lens, telescope and smart-telescope FOV frames on the real sky map, plus mosaic planning',
        alternative: 'VR, AR, photo and street-view viewfinder simulation with DoF, hyperfocal and exposure/ND calculators',
      },
      {
        criterion: 'Light pollution and dark-sky sites',
        stargazingHub: 'Light pollution planning layers for comparing candidate observing sites',
        alternative: 'Location scouting with GPS, elevation, distance, elevation gain and clear-view checks; pair with Stargazing Hub or lightpollutionmap.app for skyglow',
      },
      {
        criterion: 'Offline use',
        stargazingHub: 'Sky photo recognition is solved on device; forecasts need a connection to refresh',
        alternative: 'Downloadable offline elevation files and offline map tiles',
      },
    ],
    whenToChooseStargazingHub: [
      'You want a stargazing index, multi-model hourly weather and a light pollution map to pick both the right night and the right site.',
      'You need ISS, Starlink and bright comet passes, or you want a photo from the field identified on the spot.',
      'You would rather start free and add Pro features only if you need them.',
    ],
    whenAnotherToolFits: [
      'You are a landscape or Milky Way photographer who needs sun and Moon bearings, DoF, exposure and ND calculations, tides or star-trail sequencing in one paid toolkit.',
      'You work fully offline at remote locations and need downloaded elevation data and map tiles.',
    ],
    faqs: [
      {
        question: 'Which platforms support PlanIt Pro and Stargazing Hub?',
        answer:
          'Both apps support iOS and Android. PlanIt Pro is available on the App Store, Google Play and the developer’s website (alongside the free PlanIt Live / 巧摄现场版 companion). Stargazing Hub is free on iOS and Android, and also offers a WeChat mini program.',
      },
      {
        question: 'Do I need both apps for a Milky Way shoot?',
        answer:
          'They answer different questions. Use Stargazing Hub to pick a dark, clear night and to check Moon and horizon conditions; use PlanIt Pro to place the Milky Way over a specific foreground and to previsualize the composition. Many photographers keep one free planning app and one paid previsualization app.',
      },
      {
        question: 'Does Stargazing Hub include photographic calculators?',
        answer:
          'Yes. It includes field-of-view framing for cameras, telescopes and smart telescopes, mosaic planning, equivalent focal length, guiding accuracy and a polar scope helper. PlanIt Pro goes further into exposure, ND filter, depth-of-field and hyperfocal calculations.',
      },
      {
        question: 'How much does each app cost?',
        answer:
          'Stargazing Hub is free with optional Pro features. PlanIt Pro is a one-time purchase (US$9.99 and CN¥68 on the App Store at the time of writing; Android pricing varies by store and region), with a free companion app called PlanIt Live (巧摄现场版). Store prices change by region and promotion, so confirm in the store before buying.',
      },
    ],
    relatedFeatureSlugs: ['astrophotography-tools', 'light-pollution-map', 'sky-map', 'sunset-glow-forecast'],
    keywords: ['Stargazing Hub vs PlanIt', 'PlanIt Pro alternative', '巧摄 vs 天文通', 'Milky Way planning app iOS Android'],
  },
  {
    slug: 'stargazing-hub-vs-astrospheric',
    translationKey: 'stargazing-hub-vs-astrospheric',
    title: 'Stargazing Hub vs. Astrospheric, Ouranos & Sky Tonight: Stargazing Apps With Weather & Light Pollution',
    shortTitle: 'vs. Astrospheric & Ouranos',
    eyebrow: 'Weather & Map Comparison',
    metaDescription:
      'Compare Stargazing Hub, Astrospheric, Ouranos and Sky Tonight on global astronomy weather, light pollution maps, AR sky charts, photo star identification and pricing.',
    summary:
      'If you want one stargazing app that combines hourly astronomy weather with a light pollution map, four names come up most often: Astrospheric, Ouranos, Sky Tonight and Stargazing Hub. Astrospheric is the North America weather specialist, Ouranos pairs global forecasts with planning tools, Sky Tonight focuses on beginner-friendly AR star mapping, and Stargazing Hub connects global multi-model weather, light pollution layers, a terrain-aware AR sky map and on-device photo star identification in one app.',
    citableSummary:
      'Stargazing Hub combines global multi-model astronomy weather (cloud layers, seeing, transparency and moonlight), light pollution and aurora maps, a terrain-aware AR sky map, camera/telescope FOV framing and on-device photo star identification on iOS and Android. Astrospheric excels in North America with CMC astronomy models and wildfire smoke forecasts; Ouranos focuses on weather and session planning; Sky Tonight centers on an interactive AR star map with a high-level stargazing index.',
    competitorLabel: 'Astrospheric / Ouranos / Sky Tonight',
    quickVerdict: {
      bestFor:
        'Astrospheric if you observe in North America and want CMC models plus wildfire smoke forecasts. Ouranos if you want a dedicated weather and session planner. Sky Tonight if you mainly want a beginner AR star map. Stargazing Hub if you want global multi-model weather, light pollution maps, an AR sky chart and photo star ID in one free app.',
      price:
        'Stargazing Hub: free on iOS and Android with optional Pro features. Astrospheric: free ad-supported tier with optional Pro subscription (often included for member astronomy clubs). Ouranos: free basic tier with Pro subscription for multi-day forecasts and full light pollution maps. Sky Tonight: free with ads, optional subscription (~US$0.99/mo) or lifetime unlock (~US$12.99). Regional prices vary.',
      keyDifference:
        'Weather-first apps (Astrospheric, Ouranos) do not include a live AR sky chart or saved-photo star solver; AR-first apps (Sky Tonight) stop short of multi-model seeing/transparency grids and multi-site light pollution planning. Stargazing Hub puts both halves in one workflow.',
    },
    comparisonRows: [
      {
        criterion: 'Geographic coverage',
        stargazingHub: 'Global multi-model weather, light pollution layers and sky map',
        alternative: 'Astrospheric is engineered primarily for North America; Ouranos and Sky Tonight are global',
      },
      {
        criterion: 'Hourly astronomy weather',
        stargazingHub: 'Stargazing index plus multi-model cloud layers, seeing, transparency, moonlight and sunrise/sunset glow',
        alternative: 'Astrospheric: 84h CMC/NOAA clouds, seeing, transparency and smoke; Ouranos: ECMWF/GFS hourly conditions; Sky Tonight: high-level Stargazing Index without multi-model seeing grids',
      },
      {
        criterion: 'Light pollution & site comparison',
        stargazingHub: 'Built-in light pollution, Moon, Milky Way and aurora layers for comparing candidate sites, paired with lightpollutionmap.app',
        alternative: 'Astrospheric & Ouranos include light pollution overlays (Ouranos full map in Pro); Sky Tonight uses location skyglow in its index rather than multi-site map planning',
      },
      {
        criterion: 'Interactive AR sky map & horizon',
        stargazingHub: 'Real-time terrain-aware sky map with AR pointing, constellations, deep-sky objects, satellites and comets',
        alternative: 'Sky Tonight has a polished AR star map and Time Machine; Astrospheric and Ouranos are weather/planning apps rather than live AR planetariums',
      },
      {
        criterion: 'Identify stars from a saved photo',
        stargazingHub: 'Yes — on-device plate solving for saved night-sky photos, linked directly to the sky map',
        alternative: 'Not included in Astrospheric, Ouranos or Sky Tonight',
      },
      {
        criterion: 'Astrophotography framing',
        stargazingHub: 'Camera, lens, telescope and smart-telescope FOV overlays plus mosaic planning on the sky map',
        alternative: 'Astrospheric adds offline Site Mode for GOTO setup; Ouranos suggests targets by gear; Sky Tonight shows visual gear icons without FOV mosaic overlays',
      },
      {
        criterion: 'Platforms',
        stargazingHub: 'iOS, Android and WeChat mini program',
        alternative: 'Astrospheric: iOS, Android & Web; Ouranos: iOS & Android; Sky Tonight: iOS, Android & AppGallery',
      },
    ],
    whenToChooseStargazingHub: [
      'You observe outside North America (or travel globally) and need an Astrospheric alternative with multi-model hourly clouds, seeing and transparency.',
      'You want one app that takes you from light pollution site selection and hourly weather straight into an AR sky map, FOV framing and saved-photo star identification.',
      'You also photograph twilight and want sunrise/sunset glow (fire cloud) forecasts alongside nighttime observing conditions.',
    ],
    whenAnotherToolFits: [
      'You observe exclusively in North America and rely heavily on CMC 6-hour astronomy models, wildfire smoke layers or club-sponsored Astrospheric Pro.',
      'You only want a beginner point-and-identify AR star chart with minimal weather data (Sky Tonight) or a standalone weather planner with a community gallery (Ouranos).',
    ],
    faqs: [
      {
        question: 'What is the best Astrospheric alternative outside North America?',
        answer:
          'Astrospheric is built around North American CMC and NOAA models. For Europe, Asia, Australia or global travel, Stargazing Hub combines global multi-model hourly astronomy weather (cloud layers, seeing, transparency and moonlight) with a global light pollution map and a live terrain-aware sky map on iOS and Android.',
      },
      {
        question: 'Which stargazing app combines astronomy weather, a light pollution map and an AR star chart?',
        answer:
          'Stargazing Hub combines all three in one app: multi-model hourly astronomy weather with a stargazing index, light pollution and Milky Way planning layers, and a real-time AR sky map with on-device photo star identification. Astrospheric and Ouranos focus on weather and planning without an AR planetarium, while Sky Tonight focuses on the AR star chart.',
      },
      {
        question: 'How does Stargazing Hub compare with Ouranos?',
        answer:
          'Both provide global astronomy weather forecasts, Bortle light pollution data and aurora tracking on iOS and Android. Stargazing Hub additionally includes a terrain-aware AR sky map, on-device night-sky photo star identification, camera/telescope FOV mosaic framing on the sky chart and dedicated sunrise/sunset glow forecasts.',
      },
      {
        question: 'How does Stargazing Hub compare with Sky Tonight?',
        answer:
          'Sky Tonight is a friendly AR star map with a high-level stargazing index and astronomy calendar. Stargazing Hub goes deeper on trip-planning weather (comparing multiple numerical models for cloud layers, seeing and transparency), multi-site light pollution maps, astrophotography FOV framing and identifying stars from already-taken photos.',
      },
    ],
    relatedFeatureSlugs: ['stargazing-forecast', 'light-pollution-map', 'sky-map', 'sky-recognition'],
    keywords: [
      'stargazing app with weather and light pollution',
      'Stargazing Hub vs Astrospheric',
      'Astrospheric alternative global',
      'Stargazing Hub vs Ouranos',
      'Stargazing Hub vs Sky Tonight',
      'best astronomy weather app iOS Android',
    ],
  },
  {
    slug: 'stargazing-hub-vs-skyview-and-skysafari',
    translationKey: 'stargazing-hub-vs-skyview-and-skysafari',
    title: 'Stargazing Hub vs. SkyView & SkySafari 7: Free AR Sky Map, Astro Weather or Telescope Control?',
    shortTitle: 'vs. SkyView & SkySafari',
    eyebrow: 'App Comparison',
    metaDescription:
      'Compare Stargazing Hub, SkyView Lite/Full and SkySafari 7 Plus/Pro across free core features, AR star maps, light pollution maps, hourly astronomy weather, photo star ID and Wi-Fi telescope control.',
    summary:
      'SkyView Lite (by Terminal Eleven) is one of the simplest offline AR star pointers for beginners, while SkySafari 7 Plus and Pro (by Simulation Curriculum) are heavyweight planetarium and Wi-Fi telescope-control suites. Stargazing Hub sits right where real observing nights start: a free iOS and Android app combining a global light pollution map, hourly cloud/seeing/transparency weather, AR sky map and saved-photo star identification.',
    citableSummary:
      'Choose SkyView Lite/Full for a minimal offline AR sky pointer, SkySafari 7 Plus/Pro for Wi-Fi GoTo telescope mount control and massive deep-sky catalogs, or Stargazing Hub for a free iOS and Android stargazing app that integrates light pollution maps, multi-model hourly astronomy weather, AR sky maps and on-device photo star recognition.',
    quickVerdict: {
      bestFor:
        'Stargazing Hub if you want one free app covering light pollution, hourly astronomy weather, AR sky maps and photo star ID; SkyView for minimal point-and-shoot AR; SkySafari 7 Plus/Pro for controlling a computerized GoTo telescope mount.',
      price:
        'Stargazing Hub: free on iOS and Android with optional Pro tiers (core sky map, overview and planning tools work without a forced subscription). SkyView Lite is free (Full is a one-time ~$2.99 iOS / ~$4.99 Android purchase). SkySafari 7 Plus (~$14.99–$16.99) and Pro (~$29.99–$39.99) are paid one-time apps with an optional Premium subscription (store prices vary by region and sales).',
      keyDifference:
        'Neither SkyView nor SkySafari 7 includes multi-model hourly cloud/seeing/transparency forecasts, interactive spatial light pollution site-comparison maps, or on-device saved-photo plate solving; SkySafari 7 leads on deep Gaia/PGC catalogs and direct ASCOM Alpaca / INDI Wi-Fi telescope control.',
    },
    competitorLabel: 'SkyView (Lite/Full) & SkySafari 7 (Plus/Pro)',
    comparisonRows: [
      {
        criterion: 'Light pollution & dark-sky planning map',
        stargazingHub: 'Built-in global Bortle/SQM light pollution map with weather, aurora & Milky Way layers + lightpollutionmap.app handoff',
        alternative: 'SkyView: none; SkySafari 7: planetarium sky view rather than a multi-layer spatial light pollution site finder',
      },
      {
        criterion: 'Hourly astronomy weather (clouds, seeing, transparency)',
        stargazingHub: 'Multi-model hourly cloud layers, seeing, transparency, moonlight & Stargazing Index',
        alternative: 'SkyView: none; SkySafari 7: not a multi-model astronomy weather & seeing forecast tool',
      },
      {
        criterion: 'Live AR star & constellation identification',
        stargazingHub: 'Realistic terrain-aware sky map + live AR pointing, red-light mode and Tonight’s Best targets',
        alternative: 'SkyView: fast, minimal offline AR camera overlay; SkySafari 7: compass/AR sky chart with deep catalog search',
      },
      {
        criterion: 'Identify stars from a saved photo',
        stargazingHub: 'Built-in on-device night-sky photo recognition (local plate solving) that opens on the sky map',
        alternative: 'Neither SkyView nor SkySafari 7 solves saved camera-roll photos into constellation overlays',
      },
      {
        criterion: 'Wi-Fi GoTo telescope control & massive catalogs',
        stargazingHub: 'Camera/telescope FOV framing, mosaic planner, polar alignment aid & visual target lists (no direct mount slewing)',
        alternative: 'SkySafari 7 Plus/Pro: direct Wi-Fi telescope control (ASCOM Alpaca / INDI / StarSense) and up to 100M Gaia stars in Pro; SkyView: none',
      },
      {
        criterion: 'Pricing & free usability',
        stargazingHub: 'Free download on iOS & Android with usable core sky map, forecast overview and events; optional Pro upgrades',
        alternative: 'SkyView Lite is free (limited catalog, one-time ~$2.99–$4.99 Full); SkySafari 7 Plus (~$15–$17) and Pro (~$30–$40) require upfront purchase',
      },
    ],
    whenToChooseStargazingHub: [
      'You tried SkyView Lite for quick constellation pointing and now want a free stargazing app that also tells you whether clouds, moonlight and city light pollution will actually let you see anything tonight.',
      'You want an all-in-one mobile planning workflow (light pollution map + multi-model hourly weather + AR sky map + ISS/Starlink/comet alerts + saved-photo star ID) without buying a $15–$40 telescope-control app.',
      'You shoot Milky Way or wide-field astrophotography and want horizon terrain, camera FOV framing and sunrise/sunset glow in the same app.',
    ],
    whenAnotherToolFits: [
      'Choose SkyView Lite or Full if you strictly want the simplest possible offline AR star pointer for kids or casual backyard sky pointing with zero weather charts.',
      'Choose SkySafari 7 Plus or Pro if you own a computerized GoTo telescope and need direct Wi-Fi mount slewing (ASCOM Alpaca / INDI) or 100-million-star Gaia/PGC deep-sky catalogs.',
    ],
    faqs: [
      {
        question: 'What is the best free alternative to SkyView that also includes weather and a light pollution map?',
        answer:
          'Stargazing Hub is a free iOS and Android alternative to SkyView when you want more than a live AR camera overlay. Alongside AR constellation pointing, it adds a global light pollution map, hourly astronomy weather (clouds, seeing, transparency and moonlight) and on-device star recognition for saved night photos.',
      },
      {
        question: 'Can Stargazing Hub replace SkySafari 7 Pro for telescope control?',
        answer:
          'Not for direct mount slewing. If you need Wi-Fi GoTo telescope control over ASCOM Alpaca or INDI or 100-million-star Gaia catalogs, SkySafari 7 Plus/Pro is purpose-built for that job. Many telescope owners pair SkySafari 7 at the mount with Stargazing Hub for site selection, light pollution checks and multi-model hourly seeing and cloud forecasts.',
      },
      {
        question: 'Do I need a subscription to use Stargazing Hub as a stargazing app?',
        answer:
          'No. You can download Stargazing Hub free on iOS and Android and use the core sky map, observing overview, event calendars and essential planning tools without a forced subscription, with optional Pro tiers if you want expanded weather models and specialist astrophotography layers.',
      },
    ],
    relatedFeatureSlugs: ['sky-map', 'stargazing-forecast', 'light-pollution-map', 'sky-recognition'],
    keywords: [
      'SkyView alternative',
      'free stargazing app like SkyView',
      'Stargazing Hub vs SkyView',
      'Stargazing Hub vs SkySafari',
      'SkySafari alternative',
      'free stargazing app without subscription',
    ],
  },
  {
    slug: 'stargazing-hub-vs-photopills',
    translationKey: 'stargazing-hub-vs-photopills',
    title: 'Stargazing Hub vs. PhotoPills: Astrophotography Weather & Light Pollution vs. Shot Previsualization',
    shortTitle: 'vs. PhotoPills',
    eyebrow: 'Astrophotography Comparison',
    metaDescription:
      'Compare Stargazing Hub and PhotoPills for Milky Way planning, camera FOV & NPF calculators, hourly astronomy weather, light pollution maps, photo star ID and pricing on iOS and Android.',
    summary:
      'PhotoPills is a well-known paid one-time-purchase toolkit for planning Sun, Moon and Milky Way alignments with a 2D map planner, Night AR and depth-of-field calculators. Stargazing Hub is a free iOS and Android observing and astrophotography app focused on deciding whether tonight is actually shootable: multi-model hourly cloud/seeing/transparency weather, global light pollution maps, camera/telescope FOV framing and on-device photo star identification.',
    citableSummary:
      'PhotoPills is a paid one-time-purchase photography planner focused on Sun, Moon and Milky Way composition alignment, Night AR and exposure/DoF calculators. Stargazing Hub is a free iOS and Android app (with optional Pro tiers) that pairs global light pollution maps, multi-model hourly astronomy weather (clouds, seeing, transparency), camera/telescope FOV mosaic framing and on-device photo star identification.',
    quickVerdict: {
      bestFor:
        'PhotoPills if your priority is lining up a specific foreground landmark with the Moon or Milky Way arch; Stargazing Hub if you need a free iOS/Android app that checks hourly astronomy weather, light pollution, FOV framing and saved-photo star ID in one place.',
      price:
        'Stargazing Hub: free download on iOS and Android with optional Pro features, plus free web calculators (/tools/milky-way-calendar/ and /tools/fov-calculator/). PhotoPills: paid one-time purchase on iOS and Android (typically US$10.99; regional store prices vary).',
      keyDifference:
        'PhotoPills plans exact foreground geometry and camera math but does not include hourly astronomy weather models, spatial light pollution site maps or saved-photo plate solving; Stargazing Hub covers weather, light pollution, sky map framing and photo star ID.',
    },
    competitorLabel: 'PhotoPills (Paid shot planner)',
    comparisonRows: [
      {
        criterion: 'Core workflow',
        stargazingHub: 'Go/no-go trip planning (clouds, seeing, light pollution) + sky-map FOV framing + photo star ID',
        alternative: 'Exact Sun, Moon and Milky Way foreground alignment, Night AR and photographic calculators',
      },
      {
        criterion: 'Hourly astronomy weather (clouds, seeing, transparency)',
        stargazingHub: 'Built-in Stargazing Index + multi-model ECMWF/ICON hourly cloud layers, seeing, transparency and sunset glow',
        alternative: 'Not a multi-model astronomy weather app; requires a separate forecast app',
      },
      {
        criterion: 'Global light pollution & dark-sky map',
        stargazingHub: 'Built-in Bortle/SQM light pollution, Milky Way, Moon and aurora layers + lightpollutionmap.app handoff',
        alternative: 'Focuses on pin-based ephemeris planning rather than an interactive global light pollution map',
      },
      {
        criterion: 'Milky Way & astrophotography calculators',
        stargazingHub: 'Camera/telescope/smart-telescope FOV frames, mosaic planner, polar scope, plus free web Milky Way Calendar & FOV/NPF calculator',
        alternative: '2D Planner, Night AR, Spot Stars (NPF), Star Trails, Depth of Field, Hyperfocal, Time Lapse and Exposure calculators',
      },
      {
        criterion: 'Identify stars from a saved night photo',
        stargazingHub: 'Built-in on-device night-sky photo recognition + free browser Star Identifier (/tools/star-identifier/)',
        alternative: 'No saved-photo plate solving',
      },
      {
        criterion: 'Price & free entry',
        stargazingHub: 'Free on iOS & Android with optional Pro tiers; free web tools require no signup',
        alternative: 'Paid upfront app on iOS and Android (no free tier)',
      },
    ],
    whenToChooseStargazingHub: [
      'You want a free PhotoPills alternative on Android or iOS that covers Milky Way timing, camera/telescope FOV framing, light pollution and hourly astronomy weather in one app.',
      'You shoot deep-sky or wide-field astrophotography and need multi-model cloud layers, seeing, transparency and mosaic framing before driving out.',
      'You want to identify constellations and targets inside night-sky photos you already captured.',
    ],
    whenAnotherToolFits: [
      'You regularly plan pinpoint Sun or Moon alignments behind buildings, arches or peaks using 2D geodetic pins and Night AR.',
      'You want an all-in-one offline photographic calculator suite (DoF, hyperfocal, ND filter, timelapse interval) as a one-time paid purchase.',
    ],
    faqs: [
      {
        question: 'Is there a free alternative to PhotoPills for Milky Way and astrophotography planning?',
        answer:
          'Yes. Stargazing Hub is free on iOS and Android (with optional Pro tiers) and also provides free browser calculators for the Milky Way Galactic Core calendar (/tools/milky-way-calendar/) and camera/telescope FOV + NPF shutter limits (/tools/fov-calculator/).',
      },
      {
        question: 'Does PhotoPills include hourly cloud cover, seeing or a light pollution map?',
        answer:
          'No. PhotoPills focuses on Sun, Moon and Milky Way ephemeris geometry, Night AR and camera calculators. Photographers commonly pair it with Stargazing Hub (or lightpollutionmap.app) to check Bortle skyglow and hourly cloud layers, seeing and transparency.',
      },
      {
        question: 'Which is better for deep-sky astrophotography with a telescope or smart telescope?',
        answer:
          'Stargazing Hub is better suited to deep-sky telescope planning because it overlays camera, telescope and smart-telescope FOV frames and mosaic panels directly on the sky map alongside seeing, transparency and moonlight forecasts.',
      },
      {
        question: 'Can I use PhotoPills and Stargazing Hub together?',
        answer:
          'Yes — many Milky Way photographers use Stargazing Hub to pick a clear, dark, moonless night and site (weather + Bortle map), and use PhotoPills when lining up an exact foreground landmark.',
      },
      {
        question: 'Does Stargazing Hub include sunset and sunrise glow (alpenglow) forecasts?',
        answer:
          'Yes. Stargazing Hub includes dedicated sunrise glow and sunset glow forecasts alongside hourly cloud layers and transparency so landscape photographers can plan twilight and night sessions together.',
      },
    ],
    relatedFeatureSlugs: ['astrophotography-tools', 'light-pollution-map', 'stargazing-forecast', 'sunset-glow-forecast'],
    keywords: [
      'Stargazing Hub vs PhotoPills',
      'PhotoPills free alternative',
      'PhotoPills alternative Android',
      'Milky Way photography planner app',
      'astrophotography planning app free',
    ],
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

## Quick Verdict

- Best for: ${guide.quickVerdict.bestFor}
- Price: ${guide.quickVerdict.price}
- Key difference: ${guide.quickVerdict.keyDifference}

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
