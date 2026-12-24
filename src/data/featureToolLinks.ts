import { compassToolsPath } from './compassExtras';
import { getGrowthNavLabels, growthPath, toolPath } from './growthHub';

export interface ContextualResourceLink {
  href: string;
  label: string;
  badge: string;
}

const SECTION_HEADINGS: Record<string, { title: string; subtitle: string }> = {
  en: { title: 'Interactive Calculators & Field Guides', subtitle: 'Try our free browser tools and planning calendars matched to this feature.' },
  zh: { title: '配套免费在线工具与观测指南', subtitle: '无需下载，直接在浏览器中搭配以下交互计算器与观星日历使用。' },
  'zh-tw': { title: '免費線上計算器與觀星指南', subtitle: '免登入直接在瀏覽器使用對應天文工具與觀測日曆。' },
  ja: { title: '関連する無料 Web ツール＆ガイド', subtitle: 'この機能とあわせて使えるブラウザ完結の計算ツール・カレンダーです。' },
  de: { title: 'Interaktive Web-Rechner & Kalender', subtitle: 'Passende kostenlose Browser-Tools für deine Beobachtungsplanung.' },
  fr: { title: 'Calculateurs Web Gratuits & Guides', subtitle: 'Outils interactifs et calendriers astronomiques adaptés à cette fonction.' },
  es: { title: 'Calculadoras Web Gratis y Guías', subtitle: 'Herramientas interactivas en tu navegador para planificar mejor.' },
  ko: { title: '무료 온라인 계산기 & 관측 가이드', subtitle: '이 기능과 함께 바로 활용할 수 있는 웹 기반 천문 도구입니다.' },
};

export function getFeatureContextualHeading(lang: string) {
  return SECTION_HEADINGS[lang] ?? SECTION_HEADINGS.en!;
}

export function getFeatureContextualLinks(slug: string, lang: string): ContextualResourceLink[] {
  const nav = getGrowthNavLabels(lang);
  const starId = { href: toolPath(lang, '/tools/star-identifier/'), label: 'Free Online Star & Constellation Photo Identifier', badge: nav.tools };
  const mw = { href: toolPath(lang, '/tools/milky-way-calendar/'), label: '2026–2027 Milky Way Core Calendar', badge: nav.tools };
  const moon = { href: toolPath(lang, '/tools/moon-phase/'), label: 'Moon Phase & Dark-Sky Calendar', badge: nav.tools };
  const fov = { href: toolPath(lang, '/tools/fov-calculator/'), label: 'Astrophotography FOV & NPF Calculator', badge: nav.tools };
  const compass = { href: compassToolsPath(lang), label: 'Altitude, Barometer & Sun/Moon Azimuth', badge: 'Compass' };
  const events = { href: toolPath(lang, '/events/'), label: '2026–2027 Meteor Showers & Eclipses', badge: nav.events };
  const meteors2027 = { href: toolPath(lang, '/meteor-showers/'), label: '2027 Meteor Showers Calendar & Naked-Eye OHR Guide', badge: nav.meteors };
  const geminids = { href: toolPath(lang, '/meteor-showers/geminids/'), label: 'Geminids 2026 vs 2027 Quantitative Analysis', badge: nav.meteors };
  const dests = { href: growthPath(lang, '/destinations/'), label: '40 Global Dark-Sky & Alpenglow Locations', badge: nav.destinations };
  const sky = { href: growthPath(lang, '/sky/'), label: '16 Deep-Sky & Constellation Guides', badge: nav.sky };
  const photoCompare = { href: '/compare/identify-stars-from-photo/', label: 'How to Identify Stars From a Photo Guide', badge: 'Guide' };
  const bortle = { href: '/bortle-scale/', label: 'Bortle Scale: 9 Sky Brightness Classes', badge: 'Guide' };

  if (lang === 'zh') {
    starId.label = '免费在线照片星空识别工具（星座与亮星标注）';
    mw.label = '2026–2027 银河银心升落与暗夜日历';
    moon.label = '今晚月相与新月无月夜日历';
    fov.label = '相机/望远镜视场角 FOV & NPF 快门计算器';
    compass.label = '气压海拔换算与日照金山方位罗盘';
    events.label = '2026–2027 流星雨与世纪日全食日历';
    meteors2027.label = '2027 全年 13 场流星雨总览与肉眼 OHR 指南';
    geminids.label = '双子座流星雨 2026 vs 2027 量化深度分析';
    dests.label = '全球 40 大观星暗空与日照金山圣地';
    sky.label = '16 大经典星云星系今晚升落查询';
  } else if (lang === 'zh-tw') {
    starId.label = '免費線上照片星空辨識工具（星座與亮星標註）';
    mw.label = '2026–2027 銀河銀心升落與暗夜日曆';
    moon.label = '今晚月相與新月觀星日曆';
    fov.label = '鏡頭視場角 FOV & NPF 防拖線計算器';
    compass.label = '海拔氣壓換算與日照方位羅盤';
    events.label = '2026–2027 流星雨與日月食行事曆';
    meteors2027.label = '2027 全年 13 場流星雨總覽與肉眼 OHR 指南';
    geminids.label = '雙子座流星雨 2026 vs 2027 量化分析';
    dests.label = '全球 40 大暗空與名峰日出方位庫';
    sky.label = '16 大必看天體今晚可見時刻測算';
  } else if (lang === 'ja') {
    starId.label = '無料オンライン星空写真・星座判定ツール';
    mw.label = '2026〜2027年 天の川出現＆暗夜カレンダー';
    moon.label = '今夜の月齢・新月満月カレンダー';
    fov.label = '視野角 (FOV) ＆ NPFルール露出計算機';
    compass.label = '標高気圧換算＆太陽・月の方位コンパス';
    events.label = '2026〜2027年 流星群・皆既日食ガイド';
    meteors2027.label = '2027年 流星群カレンダー＆肉眼OHR分析';
    geminids.label = 'ふたご座流星群 2026 vs 2027 定量比較';
    dests.label = '世界・日本の星空スポット40選';
    sky.label = '今夜見られる主要16天体ガイド';
  } else if (lang === 'de') {
    starId.label = 'Sterne & Sternbilder per Foto erkennen (Kostenlos)';
    mw.label = 'Milchstraßen-Kalender (2026–2027)';
    moon.label = 'Mondphase & Neumond-Kalender';
    fov.label = 'Kamera-FOV & NPF-Belichtungsrechner';
    compass.label = 'Höhenmeter-, Barometer- & Sonnen-Kompass';
    events.label = 'Meteorschauer & Finsternis-Kalender 2026–2027';
    geminids.label = 'Geminiden-Maximum 13.–14. Dez. 2026';
  } else if (lang === 'fr') {
    starId.label = 'Identifier les étoiles sur une photo (Gratuit)';
    mw.label = 'Calendrier Voie Lactée (2026–2027)';
    moon.label = 'Phase de Lune & Nuits Noires';
    fov.label = 'Calculateur FOV & Temps de pose NPF';
    compass.label = 'Altimètre, Baromètre & Boussole Solaire';
    events.label = 'Pluies de météores & Éclipse 2027';
    geminids.label = 'Géminides 13–14 Déc. 2026';
  } else if (lang === 'es') {
    starId.label = 'Identificar estrellas y constelaciones en una foto';
    mw.label = 'Calendario de Vía Láctea (2026–2027)';
    moon.label = 'Fase Lunar y Noches Oscuras';
    fov.label = 'Calculadora FOV y Regla NPF';
    compass.label = 'Altímetro, Barómetro y Brújula Solar';
    events.label = 'Lluvias de Meteoros y Eclipse 2027';
    geminids.label = 'Gemínidas 13–14 Dic. 2026';
  } else if (lang === 'ko') {
    starId.label = '무료 온라인 사진 별자리·별 판별 도구';
    mw.label = '2026–2027 은하수 출몰 달력';
    moon.label = '오늘 밤 달 위상 & 암야 달력';
    fov.label = '카메라 FOV & NPF 노출 계산기';
    compass.label = '고도·기압계 & 태양·달 방위 나침반';
    events.label = '2026–2027 유성우·개기일식 달력';
    geminids.label = '2026 쌍둥이자리 유성우 (12/13–14)';
  }

  switch (slug) {
    case 'sky-recognition':
      return lang === 'en' ? [starId, fov, photoCompare] : [starId, sky, fov];
    case 'sunset-glow-forecast':
      return [dests, compass, mw];
    case 'stargazing-forecast':
      return [mw, dests, moon];
    case '3d-moon':
      return [moon, events, compass];
    case 'meteor-shower-calendar':
      return [meteors2027, geminids, moon];
    case 'astrophotography-tools':
      return [fov, mw, sky];
    case 'light-pollution-map':
      return lang === 'en' ? [dests, bortle, events] : [dests, mw, events];
    default:
      return [mw, moon, events];
  }
}
