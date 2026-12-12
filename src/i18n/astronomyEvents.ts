import type { AstronomyEventName } from '../data/astronomyEvents';

// Dates are formatted in the selected time zone separately from the name.
// These compact names also cover locales with English-only detail pages.
const eventKeys = [
  'geminids-meteor-shower-2026', 'ursids-meteor-shower-2026', 'quadrantids-meteor-shower-2027',
  'annular-solar-eclipse-february-2027', 'penumbral-lunar-eclipse-february-2027',
  'lyrids-meteor-shower-2027', 'eta-aquariids-2027', 'southern-delta-aquariids-2027',
  'total-solar-eclipse-august-2027', 'perseids-meteor-shower-2027', 'orionids-meteor-shower-2027',
  'leonids-meteor-shower-2027',
] as const;


const eventLocales = ['en', 'zh', 'zh-tw', 'de', 'ja', 'ko', 'fr', 'es', 'it', 'ru', 'nl', 'pl'] as const;
export type EventLocale = typeof eventLocales[number];

interface EventCopy {
  local: string;
  peak: string;
  calendar: readonly string[] & { length: typeof eventKeys.length };
  title: string;
  subtitle: string;
  checked: string;
  source: string;
  featureLink: string;
  localeTag: string;
  names: Record<AstronomyEventName, string>;
}

const eventCopy: Record<EventLocale, EventCopy> = {
  en: {
    local: 'Local time', peak: 'Peak times',
    calendar: ['Geminids', 'Ursids', 'Quadrantids', 'Annular solar eclipse', 'Penumbral lunar eclipse', 'Lyrids', 'Eta Aquariids', 'Southern Delta Aquariids', 'Total solar eclipse', 'Perseids', 'Orionids', 'Leonids'],
    title: 'Upcoming sky events',
    subtitle: 'Dates worth saving. Visibility depends on your location, weather and local sky conditions.',
    checked: 'Dates checked August 10, 2026',
    source: 'Source',
    featureLink: 'Plan with Stargazing Hub',
    localeTag: 'en-US',
    names: { totalSolarEclipse: 'Total solar eclipse', perseidsPeak: 'Perseid meteor shower peak', partialLunarEclipse: 'Partial lunar eclipse', geminidsPeak: 'Geminid meteor shower peak' },
  },
  zh: {
    local: '本地时间', peak: '预计极大时刻',
    calendar: ['双子座流星雨', '小熊座流星雨', '象限仪座流星雨', '日环食', '半影月食', '天琴座流星雨', '宝瓶座 η 流星雨', '宝瓶座 δ 南流星雨', '日全食', '英仙座流星雨', '猎户座流星雨', '狮子座流星雨'],
    title: '近期天象',
    subtitle: '查当地观测时段，出发前再确认云量和月光。',
    checked: '日期核对于 2026 年 8 月 10 日',
    source: '数据来源',
    featureLink: '用天文通规划观测',
    localeTag: 'zh-CN',
    names: { totalSolarEclipse: '日全食', perseidsPeak: '英仙座流星雨极大', partialLunarEclipse: '月偏食', geminidsPeak: '双子座流星雨极大' },
  },
  'zh-tw': {
    local: '當地時間', peak: '預計極大時刻',
    calendar: ['雙子座流星雨', '小熊座流星雨', '象限儀座流星雨', '日環食', '半影月食', '天琴座流星雨', '寶瓶座 η 流星雨', '寶瓶座 δ 南流星雨', '日全食', '英仙座流星雨', '獵戶座流星雨', '獅子座流星雨'],
    title: '近期天象',
    subtitle: '查當地觀測時段，出發前再確認雲量和月光。',
    checked: '日期核對於 2026 年 8 月 10 日',
    source: '資料來源',
    featureLink: '用天文通規劃觀測',
    localeTag: 'zh-TW',
    names: { totalSolarEclipse: '日全食', perseidsPeak: '英仙座流星雨極大', partialLunarEclipse: '月偏食', geminidsPeak: '雙子座流星雨極大' },
  },
  de: {
    local: 'Ortszeit', peak: 'Zeit des Maximums',
    calendar: ['Geminiden', 'Ursiden', 'Quadrantiden', 'Ringförmige Sonnenfinsternis', 'Halbschatten-Mondfinsternis', 'Lyriden', 'Eta-Aquariiden', 'Südliche Delta-Aquariiden', 'Totale Sonnenfinsternis', 'Perseiden', 'Orioniden', 'Leoniden'],
    title: 'Kommende Himmelsereignisse',
    subtitle: 'Termine zum Vormerken. Die Sichtbarkeit hängt von Standort, Wetter und lokalen Bedingungen ab.',
    checked: 'Daten geprüft am 10. August 2026',
    source: 'Quelle',
    featureLink: 'Mit Stargazing Hub planen',
    localeTag: 'de-DE',
    names: { totalSolarEclipse: 'Totale Sonnenfinsternis', perseidsPeak: 'Maximum der Perseiden', partialLunarEclipse: 'Partielle Mondfinsternis', geminidsPeak: 'Maximum der Geminiden' },
  },
  ja: {
    local: '現地時刻', peak: 'ピークの予想時刻',
    calendar: ['ふたご座流星群', 'こぐま座流星群', 'しぶんぎ座流星群', '金環日食', '半影月食', 'こと座流星群', 'みずがめ座η流星群', 'みずがめ座δ南流星群', '皆既日食', 'ペルセウス座流星群', 'オリオン座流星群', 'しし座流星群'],
    title: 'これから見たい天文現象',
    subtitle: '覚えておきたい日付です。見え方は場所、天気、空の条件によって変わります。',
    checked: '日付確認：2026年8月10日',
    source: '出典',
    featureLink: 'Stargazing Hubで観測を計画',
    localeTag: 'ja-JP',
    names: { totalSolarEclipse: '皆既日食', perseidsPeak: 'ペルセウス座流星群が極大', partialLunarEclipse: '部分月食', geminidsPeak: 'ふたご座流星群が極大' },
  },
  ko: {
    local: '현지 시간', peak: '예상 극대 시각',
    calendar: ['쌍둥이자리 유성우', '작은곰자리 유성우', '사분의자리 유성우', '금환일식', '반영월식', '거문고자리 유성우', '물병자리 에타 유성우', '남쪽 물병자리 델타 유성우', '개기일식', '페르세우스자리 유성우', '오리온자리 유성우', '사자자리 유성우'],
    title: '다가오는 천문 현상',
    subtitle: '기억해 둘 날짜입니다. 관측 가능 여부는 위치, 날씨와 하늘 상태에 따라 달라집니다.',
    checked: '날짜 확인: 2026년 8월 10일',
    source: '출처',
    featureLink: 'Stargazing Hub에서 관측 계획하기',
    localeTag: 'ko-KR',
    names: { totalSolarEclipse: '개기일식', perseidsPeak: '페르세우스자리 유성우 극대', partialLunarEclipse: '부분월식', geminidsPeak: '쌍둥이자리 유성우 극대' },
  },
  fr: {
    local: 'Heure locale', peak: 'Heure du maximum',
    calendar: ['Géminides', 'Ursides', 'Quadrantides', 'Éclipse annulaire de Soleil', 'Éclipse de Lune par la pénombre', 'Lyrides', 'Êta Aquarides', 'Delta Aquarides du Sud', 'Éclipse totale de Soleil', 'Perséides', 'Orionides', 'Léonides'],
    title: 'Prochains événements célestes',
    subtitle: 'Des dates à retenir. La visibilité dépend du lieu, de la météo et des conditions locales.',
    checked: 'Dates vérifiées le 10 août 2026',
    source: 'Source',
    featureLink: 'Planifier avec Stargazing Hub',
    localeTag: 'fr-FR',
    names: { totalSolarEclipse: 'Éclipse solaire totale', perseidsPeak: 'Pic des Perséides', partialLunarEclipse: 'Éclipse lunaire partielle', geminidsPeak: 'Pic des Géminides' },
  },
  es: {
    local: 'Hora local', peak: 'Hora del máximo',
    calendar: ['Gemínidas', 'Úrsidas', 'Cuadrántidas', 'Eclipse anular de Sol', 'Eclipse lunar penumbral', 'Líridas', 'Eta Acuáridas', 'Delta Acuáridas del Sur', 'Eclipse total de Sol', 'Perseidas', 'Oriónidas', 'Leónidas'],
    title: 'Próximos eventos celestes',
    subtitle: 'Fechas para guardar. La visibilidad depende de la ubicación, el tiempo y las condiciones locales.',
    checked: 'Fechas verificadas el 10 de agosto de 2026',
    source: 'Fuente',
    featureLink: 'Planificar con Stargazing Hub',
    localeTag: 'es-ES',
    names: { totalSolarEclipse: 'Eclipse solar total', perseidsPeak: 'Máximo de las Perseidas', partialLunarEclipse: 'Eclipse lunar parcial', geminidsPeak: 'Máximo de las Gemínidas' },
  },
  it: {
    local: 'Ora locale', peak: 'Ora del massimo',
    calendar: ['Geminidi', 'Ursidi', 'Quadrantidi', 'Eclissi anulare di Sole', 'Eclissi lunare di penombra', 'Liridi', 'Eta Aquaridi', 'Delta Aquaridi meridionali', 'Eclissi totale di Sole', 'Perseidi', 'Orionidi', 'Leonidi'],
    title: 'Prossimi eventi celesti',
    subtitle: 'Date da ricordare. La visibilità dipende dal luogo, dal meteo e dalle condizioni locali.',
    checked: 'Date verificate il 10 agosto 2026',
    source: 'Fonte',
    featureLink: 'Pianifica con Stargazing Hub',
    localeTag: 'it-IT',
    names: { totalSolarEclipse: 'Eclissi solare totale', perseidsPeak: 'Picco delle Perseidi', partialLunarEclipse: 'Eclissi lunare parziale', geminidsPeak: 'Picco delle Geminidi' },
  },
  ru: {
    local: 'Местное время', peak: 'Время максимума',
    calendar: ['Геминиды', 'Урсиды', 'Квадрантиды', 'Кольцеобразное солнечное затмение', 'Полутеневое лунное затмение', 'Лириды', 'Эта-Аквариды', 'Южные Дельта-Аквариды', 'Полное солнечное затмение', 'Персеиды', 'Ориониды', 'Леониды'],
    title: 'Ближайшие небесные события',
    subtitle: 'Даты, которые стоит сохранить. Видимость зависит от места, погоды и местных условий.',
    checked: 'Даты проверены 10 августа 2026 года',
    source: 'Источник',
    featureLink: 'Планировать в Stargazing Hub',
    localeTag: 'ru-RU',
    names: { totalSolarEclipse: 'Полное солнечное затмение', perseidsPeak: 'Максимум Персеид', partialLunarEclipse: 'Частное лунное затмение', geminidsPeak: 'Максимум Геминид' },
  },
  nl: {
    local: 'Lokale tijd', peak: 'Tijdstip van de piek',
    calendar: ['Geminiden', 'Ursiden', 'Boötiden', 'Ringvormige zonsverduistering', 'Maansverduistering in de bijschaduw', 'Lyriden', 'Èta-Aquariden', 'Zuidelijke Delta-Aquariden', 'Totale zonsverduistering', 'Perseïden', 'Orioniden', 'Leoniden'],
    title: 'Komende hemelverschijnselen',
    subtitle: 'Data om te bewaren. Zichtbaarheid hangt af van locatie, weer en plaatselijke omstandigheden.',
    checked: 'Data gecontroleerd op 10 augustus 2026',
    source: 'Bron',
    featureLink: 'Plan met Stargazing Hub',
    localeTag: 'nl-NL',
    names: { totalSolarEclipse: 'Totale zonsverduistering', perseidsPeak: 'Maximum van de Perseïden', partialLunarEclipse: 'Gedeeltelijke maansverduistering', geminidsPeak: 'Maximum van de Geminiden' },
  },
  pl: {
    local: 'Czas lokalny', peak: 'Czas maksimum',
    calendar: ['Geminidy', 'Ursydy', 'Kwadrantydy', 'Obrączkowe zaćmienie Słońca', 'Półcieniowe zaćmienie Księżyca', 'Lirydy', 'Eta Akwarydy', 'Południowe Delta Akwarydy', 'Całkowite zaćmienie Słońca', 'Perseidy', 'Orionidy', 'Leonidy'],
    title: 'Nadchodzące zjawiska na niebie',
    subtitle: 'Daty, które warto zapisać. Widoczność zależy od miejsca, pogody i lokalnych warunków.',
    checked: 'Daty sprawdzono 10 sierpnia 2026',
    source: 'Źródło',
    featureLink: 'Planuj ze Stargazing Hub',
    localeTag: 'pl-PL',
    names: { totalSolarEclipse: 'Całkowite zaćmienie Słońca', perseidsPeak: 'Maksimum Perseidów', partialLunarEclipse: 'Częściowe zaćmienie Księżyca', geminidsPeak: 'Maksimum Geminidów' },
  },
};

const normalizeLocale = (language: string): EventLocale =>
  eventLocales.includes(language as EventLocale) ? language as EventLocale : 'en';

export const getAstronomyEventCopy = (language: string) => eventCopy[normalizeLocale(language)];

export function calendarName(language: string, slug: string, fallback: string) {
  return getAstronomyEventCopy(language).calendar[eventKeys.findIndex(key => key === slug)] ?? fallback;
}
