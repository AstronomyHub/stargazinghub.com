export const GROWTH_LOCALES = ['en', 'zh', 'zh-tw', 'ja'] as const;
export type GrowthLocale = (typeof GROWTH_LOCALES)[number];

export const GROWTH_HREFLANG: Record<GrowthLocale, string> = {
  en: 'en',
  zh: 'zh-Hans',
  'zh-tw': 'zh-Hant',
  ja: 'ja',
};

export function normalizeGrowthLocale(lang?: string): GrowthLocale {
  if (lang && (GROWTH_LOCALES as readonly string[]).includes(lang)) {
    return lang as GrowthLocale;
  }
  return 'en';
}

export function growthPath(lang: string, subpath: string): string {
  const clean = subpath.startsWith('/') ? subpath : `/${subpath}`;
  const withSlash = clean.endsWith('/') ? clean : `${clean}/`;
  const loc = normalizeGrowthLocale(lang);
  return loc === 'en' ? withSlash : `/${loc}${withSlash}`;
}

export function growthHreflangAlternates(subpath: string): Array<{ hreflang: string; path: string }> {
  const enPath = growthPath('en', subpath);
  return [
    { hreflang: 'x-default', path: enPath },
    ...GROWTH_LOCALES.map((loc) => ({
      hreflang: GROWTH_HREFLANG[loc],
      path: growthPath(loc, subpath),
    })),
  ];
}

export interface GrowthNavLabels {
  tools: string;
  events: string;
  destinations: string;
  sky: string;
}

const NAV_LABELS: Record<string, GrowthNavLabels> = {
  en: { tools: 'Tools', events: 'Events', destinations: 'Dark Sky', sky: 'Sky Guide' },
  zh: { tools: '在线工具', events: '天象日历', destinations: '观星地', sky: '星空图鉴' },
  'zh-tw': { tools: '線上工具', events: '天象日曆', destinations: '觀星地', sky: '星空圖鑑' },
  ja: { tools: '計算ツール', events: '天象カレンダー', destinations: '観望地', sky: '天体ガイド' },
  de: { tools: 'Rechner', events: 'Himmelskalender', destinations: 'Dark-Sky-Orte', sky: 'Himmelsführer' },
  es: { tools: 'Herramientas', events: 'Eventos', destinations: 'Destinos', sky: 'Guía Celeste' },
  fr: { tools: 'Outils', events: 'Événements', destinations: 'Ciel Étoilé', sky: 'Guide du Ciel' },
  it: { tools: 'Strumenti', events: 'Eventi', destinations: 'Cieli Bui', sky: 'Guida al Cielo' },
  ko: { tools: '도구', events: '천문 일정', destinations: '별보기 명소', sky: '천체 가이드' },
  nl: { tools: 'Tools', events: 'Evenementen', destinations: 'Dark-Sky', sky: 'Hemelgids' },
  pl: { tools: 'Narzędzia', events: 'Zjawiska', destinations: 'Miejsca', sky: 'Przewodnik' },
  ru: { tools: 'Калькуляторы', events: 'События', destinations: 'Локации', sky: 'Гид по небу' },
};

export function getGrowthNavLabels(lang: string): GrowthNavLabels {
  return NAV_LABELS[lang] ?? NAV_LABELS.en!;
}

export function getMonthNames(lang: GrowthLocale): string[] {
  switch (lang) {
    case 'zh':
      return ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    case 'zh-tw':
      return ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    case 'ja':
      return ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    default:
      return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  }
}

export function getMoonPhaseLabel(
  phaseKey: 'new' | 'waxing-crescent' | 'first-quarter' | 'waxing-gibbous' | 'full' | 'waning-gibbous' | 'last-quarter' | 'waning-crescent',
  lang: GrowthLocale
): string {
  const dict: Record<GrowthLocale, Record<typeof phaseKey, string>> = {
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
  };
  return dict[lang][phaseKey];
}
