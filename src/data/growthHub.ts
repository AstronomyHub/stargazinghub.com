export const GROWTH_LOCALES = ['en', 'zh', 'zh-tw', 'ja'] as const;
export type GrowthLocale = (typeof GROWTH_LOCALES)[number];

export const TOOL_LOCALES = ['en', 'zh', 'zh-tw', 'ja', 'de', 'fr', 'es', 'ko'] as const;
export type ToolLocale = (typeof TOOL_LOCALES)[number];

export const GROWTH_HREFLANG: Record<string, string> = {
  en: 'en',
  zh: 'zh-Hans',
  'zh-tw': 'zh-Hant',
  ja: 'ja',
  de: 'de',
  fr: 'fr',
  es: 'es',
  ko: 'ko',
};

function appendTrailingSlashPreservingQuery(cleanPath: string): string {
  const hashIdx = cleanPath.indexOf('#');
  const beforeHash = hashIdx >= 0 ? cleanPath.slice(0, hashIdx) : cleanPath;
  const hashPart = hashIdx >= 0 ? cleanPath.slice(hashIdx) : '';

  const qIdx = beforeHash.indexOf('?');
  const pathOnly = qIdx >= 0 ? beforeHash.slice(0, qIdx) : beforeHash;
  const queryPart = qIdx >= 0 ? beforeHash.slice(qIdx) : '';

  const withSlash = pathOnly.endsWith('/') ? pathOnly : `${pathOnly}/`;
  return `${withSlash}${queryPart}${hashPart}`;
}

export function normalizeGrowthLocale(lang?: string): GrowthLocale {
  if (lang && (GROWTH_LOCALES as readonly string[]).includes(lang)) {
    return lang as GrowthLocale;
  }
  return 'en';
}

export function normalizeToolLocale(lang?: string): ToolLocale {
  if (lang && (TOOL_LOCALES as readonly string[]).includes(lang)) {
    return lang as ToolLocale;
  }
  return 'en';
}

export function growthPath(lang: string, subpath: string): string {
  const clean = subpath.startsWith('/') ? subpath : `/${subpath}`;
  const withSlash = appendTrailingSlashPreservingQuery(clean);
  const loc = normalizeGrowthLocale(lang);
  return loc === 'en' ? withSlash : `/${loc}${withSlash}`;
}

export function toolPath(lang: string, subpath: string): string {
  const clean = subpath.startsWith('/') ? subpath : `/${subpath}`;
  const withSlash = appendTrailingSlashPreservingQuery(clean);
  const loc = normalizeToolLocale(lang);
  return loc === 'en' ? withSlash : `/${loc}${withSlash}`;
}

export function growthHreflangAlternates(subpath: string): Array<{ hreflang: string; path: string }> {
  const enPath = growthPath('en', subpath);
  return [
    { hreflang: 'x-default', path: enPath },
    ...GROWTH_LOCALES.map((loc) => ({
      hreflang: GROWTH_HREFLANG[loc] || loc,
      path: growthPath(loc, subpath),
    })),
  ];
}

export function toolHreflangAlternates(
  subpath: string,
  locales: readonly string[] = TOOL_LOCALES
): Array<{ hreflang: string; path: string }> {
  const enPath = toolPath('en', subpath);
  return [
    { hreflang: 'x-default', path: enPath },
    ...locales.map((loc) => ({
      hreflang: GROWTH_HREFLANG[loc] || loc,
      path: toolPath(loc, subpath),
    })),
  ];
}

export interface GrowthNavLabels {
  tools: string;
  events: string;
  meteors: string;
  destinations: string;
  sky: string;
}

const NAV_LABELS: Record<string, GrowthNavLabels> = {
  en: { tools: 'Tools', events: 'Events', meteors: 'Meteor Showers', destinations: 'Dark Sky', sky: 'Sky Guide' },
  zh: { tools: '在线工具', events: '天象日历', meteors: '流星雨指南', destinations: '观星地', sky: '星空图鉴' },
  'zh-tw': { tools: '線上工具', events: '天象日曆', meteors: '流星雨指南', destinations: '觀星地', sky: '星空圖鑑' },
  ja: { tools: '計算ツール', events: '天象カレンダー', meteors: '流星群ガイド', destinations: '観望地', sky: '天体ガイド' },
  de: { tools: 'Rechner', events: 'Himmelskalender', meteors: 'Meteorschauer', destinations: 'Dark-Sky-Orte', sky: 'Himmelsführer' },
  es: { tools: 'Herramientas', events: 'Eventos', meteors: 'Lluvias 2027', destinations: 'Destinos', sky: 'Guía Celeste' },
  fr: { tools: 'Outils', events: 'Événements', meteors: 'Météores 2027', destinations: 'Ciel Étoilé', sky: 'Guide du Ciel' },
  it: { tools: 'Strumenti', events: 'Eventi', meteors: 'Meteor Showers', destinations: 'Cieli Bui', sky: 'Guida al Cielo' },
  ko: { tools: '도구', events: '천문 일정', meteors: '유성우 가이드', destinations: '별보기 명소', sky: '천체 가이드' },
  nl: { tools: 'Tools', events: 'Evenementen', meteors: 'Meteor Showers', destinations: 'Dark-Sky', sky: 'Hemelgids' },
  pl: { tools: 'Narzędzia', events: 'Zjawiska', meteors: 'Meteor Showers', destinations: 'Miejsca', sky: 'Przewodnik' },
  ru: { tools: 'Калькуляторы', events: 'События', meteors: 'Meteor Showers', destinations: 'Локации', sky: 'Гид по небу' },
};

export function getGrowthNavLabels(lang: string): GrowthNavLabels {
  return NAV_LABELS[lang] ?? NAV_LABELS.en!;
}

export function getMonthNames(lang: string): string[] {
  switch (lang) {
    case 'zh':
    case 'zh-tw':
    case 'ja':
      return ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    case 'ko':
      return ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
    case 'de':
      return ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
    case 'fr':
      return ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
    case 'es':
      return ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    default:
      return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  }
}

export function getMoonPhaseLabel(
  phaseKey: 'new' | 'waxing-crescent' | 'first-quarter' | 'waxing-gibbous' | 'full' | 'waning-gibbous' | 'last-quarter' | 'waning-crescent',
  lang: string
): string {
  const dict: Record<string, Record<typeof phaseKey, string>> = {
    en: {
      new: 'New Moon',
      'waxing-crescent': 'Waxing Crescent',
      'first-quarter': 'First Quarter',
      'waxing-gibbous': 'Waxing Gibbous',
      full: 'Full Moon',
      'waning-gibbous': 'Waning Gibbous',
      'last-quarter': 'Last Quarter',
      'waning-crescent': 'Waning Crescent',
    },
    zh: {
      new: '新月（朔）',
      'waxing-crescent': '蛾眉月',
      'first-quarter': '上弦月',
      'waxing-gibbous': '盈凸月',
      full: '满月（望）',
      'waning-gibbous': '亏凸月',
      'last-quarter': '下弦月',
      'waning-crescent': '残月',
    },
    'zh-tw': {
      new: '新月（朔）',
      'waxing-crescent': '眉月',
      'first-quarter': '上弦月',
      'waxing-gibbous': '盈凸月',
      full: '滿月（望）',
      'waning-gibbous': '虧凸月',
      'last-quarter': '下弦月',
      'waning-crescent': '殘月',
    },
    ja: {
      new: '新月',
      'waxing-crescent': '三日月',
      'first-quarter': '上弦の月',
      'waxing-gibbous': '十三夜月・満ちゆく月',
      full: '満月',
      'waning-gibbous': '寝待月・欠けゆく月',
      'last-quarter': '下弦の月',
      'waning-crescent': '有明月',
    },
    de: {
      new: 'Neumond',
      'waxing-crescent': 'Zunehmende Sichel',
      'first-quarter': 'Erstes Viertel',
      'waxing-gibbous': 'Zunehmender Dreiviertelmond',
      full: 'Vollmond',
      'waning-gibbous': 'Abnehmender Dreiviertelmond',
      'last-quarter': 'Letztes Viertel',
      'waning-crescent': 'Abnehmende Sichel',
    },
    fr: {
      new: 'Nouvelle Lune',
      'waxing-crescent': 'Premier Croissant',
      'first-quarter': 'Premier Quartier',
      'waxing-gibbous': 'Gibbeuse Croissante',
      full: 'Pleine Lune',
      'waning-gibbous': 'Gibbeuse Décroissante',
      'last-quarter': 'Dernier Quartier',
      'waning-crescent': 'Dernier Croissant',
    },
    es: {
      new: 'Luna Nueva',
      'waxing-crescent': 'Cuarto Creciente Fino',
      'first-quarter': 'Cuarto Creciente',
      'waxing-gibbous': 'Gibosa Creciente',
      full: 'Luna Llena',
      'waning-gibbous': 'Gibosa Menguante',
      'last-quarter': 'Cuarto Menguante',
      'waning-crescent': 'Menguante Final',
    },
    ko: {
      new: '삭 (신월)',
      'waxing-crescent': '초승달',
      'first-quarter': '상현달',
      'waxing-gibbous': '차오르는 볼록달',
      full: '보름달 (망)',
      'waning-gibbous': '기우는 볼록달',
      'last-quarter': '하현달',
      'waning-crescent': '그믐달',
    },
  };
  return (dict[lang] ?? dict.en!)[phaseKey];
}

export const fovFaqsByLang: Record<ToolLocale, Array<{ q: string; a: string }>> = {
  en: [
    { q: 'Why does the NPF Rule give shorter shutter speeds than the 500-Rule?', a: 'The classic 500-Rule (500 / focal length) was invented for 35mm film. Modern high-megapixel sensors have tiny pixels (3.7–5.9 µm) where star trailing appears sooner—the NPF Rule factors in aperture, pixel pitch, and target declination.' },
    { q: 'How does target declination affect max shutter speed?', a: 'Stars near the celestial equator (Dec 0°) sweep fastest across the sky, while targets close to Polaris or the South Celestial Pole (high |Dec|) move in tight circles and tolerate longer exposures.' },
    { q: 'Which focal length frames Andromeda (M31) or Orion Nebula (M42)?', a: 'M31 spans 3° across, fitting cleanly at 200–400mm on Full Frame. M42 spans ~1.4° and pairs well with 300–600mm focal lengths.' },
  ],
  zh: [
    { q: '为什么 NPF 法则算出来的快门比经典 500 法则更短？', a: '500 法则是胶片时代估算；现代高像素数码相机像元只有 3.7–5.9 微米，略微移动就会拉线。NPF 把光圈、像元尺寸和天体赤纬都算进去，真正保证放大看星点还是圆的。' },
    { q: '天体赤纬为什么会影响不拖尾快门时间？', a: '靠近天赤道（Dec 0°，比如猎户座）的星星转动角速度最快；越靠近北极星或南天极的高赤纬星区转动半径越小，同样焦距能拍更长时间。' },
    { q: '拍仙女座星系 M31 或猎户座 M42 选多少焦距最合适？', a: 'M31 宽度高达 3°（6 个满月宽），全画幅 200–400mm 最舒展；M42 与玫瑰星云推荐 300–500mm 焦段。' },
  ],
  'zh-tw': [
    { q: '為什麼 NPF 法則比 500 法則保守？', a: '高畫素感光元件畫素間距更小，NPF 綜合光圈、畫素大小與赤緯計算，才能讓 100% 放大星點不拖線。' },
    { q: '不同片幅（Full Frame 與 APS-C）需要乘裁切係數嗎？', a: '視場角計算機已直接帶入實際感光元件物理寬高（36×24mm vs 23.5×15.6mm），NPF 則取決於實體焦距與像元大小。' },
  ],
  ja: [
    { q: 'NPFルールが500ルールより短い露光時間を出す理由は？', a: '500ルールはフィルム時代の目安で、高画素の現代デジタル機では星が流れやすくなります。NPFルールはF値・ピクセルピッチ・赤緯まで考慮して点像を保ちます。' },
    { q: 'アンドロメダ銀河やオリオン大星雲におすすめの焦点距離は？', a: 'アンドロメダ銀河（M31）は見かけ約3°と大きいためフルサイズ200〜400mm、オリオン大星雲（M42）は300〜600mm前後が最適です。' },
  ],
  de: [
    { q: 'Warum empfiehlt die NPF-Regel kürzere Belichtungen als die 500er-Regel?', a: 'Moderne hochauflösende Sensoren haben feine Pixel (3,7–5,9 µm), auf denen Sternspuren viel früher sichtbar werden als auf Kleinbildfilm. NPF berücksichtigt Blende, Pixelgröße und Deklination.' },
    { q: 'Welcher Bildwinkel passt zu Andromeda (M31) oder Orion (M42)?', a: 'M31 misst ca. 3° und füllt 200–400 mm am Vollformat ideal aus; für M42 sind 300–600 mm optimal.' },
  ],
  fr: [
    { q: 'Pourquoi la règle NPF est-elle plus précise que la règle des 500 ?', a: 'Conçue par Frédéric Michaud (SAH), la règle NPF intègre l’ouverture, la taille des pixels du capteur et la déclinaison de la cible afin d’éviter tout filé d’étoiles sur les capteurs modernes.' },
    { q: 'Quelle focale choisir pour Andromède (M31) ou la Voie Lactée ?', a: 'Comptez 14–24 mm pour l’arche de la Voie Lactée et 200–400 mm pour la galaxie d’Andromède.' },
  ],
  es: [
    { q: '¿Por qué la regla NPF es mejor que la regla del 500?', a: 'La regla del 500 proviene de la película de 35 mm. La regla NPF incluye apertura, tamaño de píxel en micras y declinación para lograr estrellas puntuales en cámaras digitales actuales.' },
    { q: '¿Qué focal encuadra bien la Galaxia de Andrómeda (M31)?', a: 'M31 abarca unos 3° de diámetro aparente; entre 200 mm y 400 mm en Full Frame ofrece un encuadre ideal.' },
  ],
  ko: [
    { q: '왜 NPF 규칙이 기존 500 법칙보다 셔터 속도가 짧게 나오나요?', a: '500 법칙은 필름 카메라 기준의 어림셈입니다. 최신 고화소 센서는 픽셀 피치가 작아 별 흐름이 훨씬 빨리 보이므로 조리개·픽셀 크기·적위를 함께 계산하는 NPF 법칙이 정확합니다.' },
    { q: '안드로메다 은하(M31)와 은하수 촬영 권장 초점거리는?', a: '은하수는 14~24mm 광각, 안드로메다 은하는 시직경이 3°에 달해 200~400mm 망원이 가장 이상적입니다.' },
  ],
};

export const milkyWayFaqsEn: Array<{ q: string; a: string }> = [
  { q: 'When is the Milky Way Galactic Core visible in 2026–2027?', a: 'In Northern mid-latitudes, the bright Galactic Core shines pre-dawn late Feb–April, spans midnight May–July, sits in the evening sky Aug–Oct, and sits behind the Sun Dec–Jan.' },
  { q: 'What defines a "Prime Dark Night"?', a: 'At least 1.5 hours with the Galactic Core above 15° in twilight <= -12° while Moon illumination stays <= 30%.' },
  { q: 'How dark does the sky need to be to photograph the Milky Way?', a: 'Bortle Class 4 or darker (SQM roughly 20.4+ mag/arcsec²) is where Milky Way core structure stands out cleanly; Class 1–3 sites give the strongest contrast and dust-lane detail.' },
  { q: 'Is this Milky Way calendar free and does it require signup?', a: 'Yes. It is 100% free in your browser with no account required, and computes rise, transit, set and moonless dark hours locally for any city or GPS coordinate.' },
  { q: 'How do I plan camera focal length and shutter speed after picking a date?', a: 'Pair your chosen dark night with our free Astrophotography FOV & NPF Shutter Calculator (/tools/fov-calculator/) to check framing and star-trailing limits, then verify hourly cloud cover and light pollution in Stargazing Hub.' },
  { q: 'Why do I still need an astronomy weather check on a Prime Dark Night?', a: 'Calendar dates only guarantee geometry and low moonlight. Low cloud, thin high cirrus or haze can still wash out the core, so check hourly ECMWF/ICON cloud layers and transparency in Stargazing Hub before driving out.' },
];
