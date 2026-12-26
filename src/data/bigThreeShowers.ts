import { TOOL_LOCALES, toolHreflangAlternates, type ToolLocale } from './growthHub.ts';
import {
  computeBortleComparisonMatrix,
  computeGlobalCitySnapshots,
  computeShowerNightForecast,
  type MeteorShowerModelParams,
} from '../utils/meteor-ohr.ts';
import { siteUrl } from './appKnowledge.ts';

export type BigThreeSlug = 'quadrantids' | 'perseids' | 'geminids';

export interface MultiYearRow {
  year: number;
  peakUtc: string;
  moonPct: number;
  verdict: Record<ToolLocale, string>;
}

export interface BigThreeLocalizedCopy {
  name: string;
  shortName: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  answerCapsule: string;
  verdictTitle: string;
  verdictBody: string;
  quantInsightsTitle: string;
  quantInsights: string[];
  physicsTitle: string;
  physicsBody: string;
  visualCharacter: string;
  nakedEyeProtocolTitle: string;
  nakedEyeProtocol: Array<{ step: string; detail: string }>;
  faq: Array<{ q: string; a: string }>;
}

export interface BigThreeShowerProfile {
  slug: BigThreeSlug;
  code: 'QUA' | 'PER' | 'GEM';
  iauNumber: string;
  eventSlug: string;
  lpmUrl: string;
  parentBody: string;
  parentType: 'asteroid' | 'comet';
  activeRange: string;
  solarLongitudeJ2000: number;
  velocityKmS: number;
  populationIndexR: number;
  fwhmDisplay: string;
  radiantConstellationEn: string;
  primaryYear: number;
  primaryModel: MeteorShowerModelParams;
  comparisonYear?: number;
  comparisonModel?: MeteorShowerModelParams;
  defaultCityLat: number;
  defaultCityLng: number;
  defaultCityOffset: number;
  multiYear: MultiYearRow[];
  locales: Record<ToolLocale, BigThreeLocalizedCopy>;
}

export const CITY_NAMES: Record<string, Record<ToolLocale, string>> = {
  beijing: { en: 'Beijing', zh: '北京', 'zh-tw': '北京', ja: '北京', de: 'Peking', fr: 'Pékin', es: 'Pekín', ko: '베이징' },
  tokyo: { en: 'Tokyo', zh: '东京', 'zh-tw': '東京', ja: '東京', de: 'Tokio', fr: 'Tokyo', es: 'Tokio', ko: '도쿄' },
  london: { en: 'London', zh: '伦敦', 'zh-tw': '倫敦', ja: 'ロンドン', de: 'London', fr: 'Londres', es: 'Londres', ko: '런던' },
  berlin: { en: 'Berlin', zh: '柏林', 'zh-tw': '柏林', ja: 'ベルリン', de: 'Berlin', fr: 'Berlin', es: 'Berlín', ko: '베를린' },
  'new-york': { en: 'New York', zh: '纽约', 'zh-tw': '紐約', ja: 'ニューヨーク', de: 'New York', fr: 'New York', es: 'Nueva York', ko: '뉴욕' },
  'los-angeles': { en: 'Los Angeles', zh: '洛杉矶', 'zh-tw': '洛杉磯', ja: 'ロサンゼルス', de: 'Los Angeles', fr: 'Los Angeles', es: 'Los Ángeles', ko: '로스앤젤레스' },
  sydney: { en: 'Sydney', zh: '悉尼', 'zh-tw': '雪梨', ja: 'シドニー', de: 'Sydney', fr: 'Sydney', es: 'Sídney', ko: '시드니' },
};

export const BORTLE_LABELS: Record<number, Record<ToolLocale, string>> = {
  2: { en: 'Bortle 2 · Dark Sky', zh: 'Bortle 2 · 极暗乡村', 'zh-tw': 'Bortle 2 · 暗空保護區', ja: 'Bortle 2 · 暗い星空', de: 'Bortle 2 · Dunkler Himmel', fr: 'Bortle 2 · Ciel Noir', es: 'Bortle 2 · Cielo Oscuro', ko: 'Bortle 2 · 암야' },
  4: { en: 'Bortle 4 · Rural', zh: 'Bortle 4 · 远郊/乡村', 'zh-tw': 'Bortle 4 · 鄉村郊區', ja: 'Bortle 4 · 郊外・高原', de: 'Bortle 4 · Ländlich', fr: 'Bortle 4 · Rural', es: 'Bortle 4 · Rural', ko: 'Bortle 4 · 시골' },
  6: { en: 'Bortle 6 · Suburban', zh: 'Bortle 6 · 城市近郊', 'zh-tw': 'Bortle 6 · 城市郊區', ja: 'Bortle 6 · 住宅地郊外', de: 'Bortle 6 · Vorstadt', fr: 'Bortle 6 · Banlieue', es: 'Bortle 6 · Suburbano', ko: 'Bortle 6 · 교외' },
  8: { en: 'Bortle 8 · City', zh: 'Bortle 8 · 市区夜空', 'zh-tw': 'Bortle 8 · 市區夜空', ja: 'Bortle 8 · 都市部', de: 'Bortle 8 · Großstadt', fr: 'Bortle 8 · Ville', es: 'Bortle 8 · Ciudad', ko: 'Bortle 8 · 도심' },
};

export const BIG_THREE_SHOWERS: readonly BigThreeShowerProfile[] = [
  {
    slug: 'quadrantids',
    code: 'QUA',
    iauNumber: '0010 QUA',
    eventSlug: 'quadrantids-meteor-shower-2027',
    lpmUrl: 'https://lightpollutionmap.app/meteor-shower-visibility/',
    parentBody: '(196256) 2003 EH1',
    parentType: 'asteroid',
    activeRange: 'Dec 28 – Jan 12',
    solarLongitudeJ2000: 283.15,
    velocityKmS: 41,
    populationIndexR: 2.1,
    fwhmDisplay: '~6–8 hours (razor-sharp)',
    radiantConstellationEn: 'Boötes / Draco (extinct Quadrans Muralis)',
    primaryYear: 2027,
    primaryModel: {
      code: 'QUA',
      peakUtc: '2027-01-04T03:22:00Z',
      peakZhr: 110,
      populationIndexR: 2.1,
      radiantRaHours: 15.33,
      radiantDecDeg: 49.0,
      fwhmBeforeHours: 4,
      fwhmAfterHours: 4,
    },
    defaultCityLat: 51.5074,
    defaultCityLng: -0.1278,
    defaultCityOffset: 0,
    multiYear: [
      {
        year: 2026,
        peakUtc: '2026-01-03 21:00 UTC',
        moonPct: 99,
        verdict: {
          en: 'Ruined by 99% Full Moon',
          zh: '99% 满月重度干扰',
          'zh-tw': '99% 滿月嚴重干擾',
          ja: '99%満月で悪条件',
          de: '99 % Vollmond (schlecht)',
          fr: 'Pleine Lune 99 % (mauvais)',
          es: 'Luna llena 99 % (mala)',
          ko: '99% 보름달 (불리)',
        },
      },
      {
        year: 2027,
        peakUtc: '2027-01-04 03:22 UTC',
        moonPct: 12,
        verdict: {
          en: 'Prime dark sky (12% crescent) — #1 Big Three of 2027',
          zh: '12% 细残月极佳暗空 — 2027 三大流星雨冠军',
          'zh-tw': '12% 殘月極佳暗空 — 2027 三大冠軍',
          ja: '12%細い月で絶好条件 — 2027年三大トップ',
          de: '12 % Mondsichel — Top-Schauer 2027',
          fr: 'Croissant 12 % — Meilleur des Trois Grands 2027',
          es: 'Creciente 12 % — La mejor de 2027',
          ko: '12% 그믐달 최상 암야 — 2027년 3대 1위',
        },
      },
      {
        year: 2028,
        peakUtc: '2028-01-04 09:30 UTC',
        moonPct: 48,
        verdict: {
          en: 'Good: first-quarter moon sets near midnight',
          zh: '良好：上弦月午夜前西沉，后半夜无月光',
          'zh-tw': '良好：上弦月午夜前落下',
          ja: '良好：上弦の月が深夜に沈み未明は暗い',
          de: 'Gut: Halbmond geht um Mitternacht unter',
          fr: 'Bon : coucher lunaire vers minuit',
          es: 'Buena: luna oculta cerca de medianoche',
          ko: '양호: 상현달 자정 무렵 월몰',
        },
      },
    ],
    locales: {
      en: {
        name: 'Quadrantids Meteor Shower',
        shortName: 'Quadrantids',
        seoTitle: 'Quadrantids Meteor Shower 2027: Quantitative Naked-Eye OHR & 6-Hour Peak Analysis',
        metaDescription: 'Systematic naked-eye analysis of the January 3–4, 2027 Quadrantids meteor shower (peak ~03:22 UTC, 12% Moon, ZHR ~110): local hourly OHR curves, Bortle attenuation matrix, and global city visibility.',
        eyebrow: 'Big Three Quantitative Analysis · 0010 QUA · 2027 #1 Pick',
        h1: 'Quadrantids Meteor Shower 2027: Naked-Eye OHR & 6-Hour Peak Analysis',
        answerCapsule: 'The 2027 Quadrantids peak around 03:22 UTC on January 4, 2027 (IMO calendar ~03:25 UTC; solar longitude 283.15°) under a thin 12% waning crescent moon—making them the best-placed Big Three meteor shower of 2027. Because the debris stream is razor-thin (~6–8 hour FWHM), timing is everything: under Bortle 3 rural skies in Europe and the North Atlantic, naked-eye observers can expect ~50–65 meteors/hr at pre-dawn peak, while East Asia and North America catch 15–35/hr on the rising or falling flanks.',
        verdictTitle: '2027 Executive Verdict: High Reward, Zero Margin for Late Arrival',
        verdictBody: 'Unlike the broad 36-hour Geminids plateau, the Quadrantids behave like a brief cosmic pulse. Earth slices through the dense core of asteroid 2003 EH1’s filament in roughly six hours. In 2027, moonlight finally cooperates (12% waning crescent rises late and low), so longitude alignment with 03:22 UTC determines your peak catch.',
        quantInsightsTitle: 'Quantitative Takeaways (OHR Model Breakdown)',
        quantInsights: [
          'Narrow FWHM multiplier: arriving just 6 hours off peak cuts instantaneous ZHR from ~110 down to ~28–35—before radiant elevation is even applied.',
          'Bright-rich population index (r = 2.1): Quadrantids produce a higher proportion of bright, blue-white fireballs than Geminids (r = 2.6), retaining ~30%–35% of dark-sky counts even from Bortle 6 suburbs.',
          'High northern radiant (Dec +49°): circumpolar above 41°N, climbing past 55°–65° before dawn across Europe, China, Japan, and the US—giving a high sin(h) ≈ 0.85 geometric efficiency.',
          'Southern Hemisphere limit: south of −15° latitude the radiant stays below or scraping the northern horizon, dropping naked-eye OHR below 3–5/hr.',
        ],
        physicsTitle: 'Parent Body & Physical Signature',
        physicsBody: 'The Quadrantids originate from near-Earth asteroid (196256) 2003 EH1—widely considered an extinct or dormant comet fragment linked to historical comet C/1490 Y1. Jupiter’s gravitational perturbations compress the meteoroid stream into a tight filament, producing the sharpest annual peak of the Big Three. The name survives from the obsolete 18th-century constellation Quadrans Muralis, now inside northern Boötes near the Big Dipper’s handle.',
        visualCharacter: 'Medium-fast 41 km/s velocity with crisp blue-white and yellow-orange bright meteors; occasional bursting fireballs during the 6-hour core.',
        nakedEyeProtocolTitle: '4-Step Naked-Eye Observing Protocol for Jan 3–4, 2027',
        nakedEyeProtocol: [
          { step: '1. Anchor to the 03:22 UTC core window', detail: 'In Europe (GMT/CET), observe 01:00–06:30 local on Jan 4 right through maximum. In East Asia, watch Jan 4 pre-dawn (02:00–06:00) for the rapid buildup. In eastern North America, start after midnight Jan 3–4 as the radiant climbs.' },
          { step: '2. Aim 45°–60° away from the Big Dipper handle', detail: 'Find the end star of the Big Dipper’s handle (Alkaid) in the northeast, then relax your gaze 45°–60° southward or overhead toward Gemini/Orion to capture the longest trails.' },
          { step: '3. Dress for 10°C colder than the forecast', detail: 'Reclining motionless in January drains body heat fast. Use an insulated pad beneath a zero-gravity chair, down layers, hand warmers, and a thermos.' },
          { step: '4. Verify winter cloud breaks in Stargazing Hub', detail: 'January skies often hold low stratus or valley fog. Check hourly low/mid/high cloud layers and local Bortle skyglow in Stargazing Hub 3 hours before heading out.' },
        ],
        faq: [
          { q: 'What exact time do the 2027 Quadrantids peak?', a: 'IMO J2000 solar longitude 283.15° occurs around 03:22 UTC on January 4, 2027 (IMO calendar: 03:25 UTC — 03:22 GMT London, 04:22 CET Berlin, 22:22 EST Jan 3 New York, 11:22 CST Jan 4 Beijing).' },
          { q: 'How many Quadrantids will I actually see per hour with the naked eye in 2027?', a: 'Under Bortle 3 rural dark skies near the peak longitude (Europe/Atlantic), expect ~50–65 meteors/hr at pre-dawn peak and ~200+ across the full night. From Bortle 6 suburbs, expect ~18–25/hr at peak.' },
          { q: 'Why do Quadrantids vanish so quickly compared to Perseids or Geminids?', a: 'Earth passes perpendicularly through a narrow, Jupiter-sculpted filament from (196256) 2003 EH1, concentrating half-maximum rates into roughly 6–8 hours.' },
          { q: 'Will the Moon interfere with the 2027 Quadrantids?', a: 'Barely. A thin 12% waning crescent rises low in the southeast only shortly before dawn, adding under 0.1 magnitude of sky glow—a dramatic upgrade over 2026’s 99% Full Moon.' },
          { q: 'Can you see the 2027 Quadrantids from Australia or the Southern Hemisphere?', a: 'The radiant at +49° declination barely rises north of the horizon in southern mid-latitudes (Sydney stays below horizon), so Southern Hemisphere observers should prioritize the May 5–6 Eta Aquariids instead.' },
        ],
      },
      zh: {
        name: '象限仪座流星雨',
        shortName: '象限仪座',
        seoTitle: '2027 象限仪座流星雨量化分析：6小时窄峰、肉眼实看数（OHR）与全球窗口',
        metaDescription: '2027年1月3–4日象限仪座流星雨系统化肉眼分析：极大时刻（UTC 03:22 / 北京时间11:22）、12%残月暗空、Bortle光污染衰减矩阵与逐小时肉眼可见率计算。',
        eyebrow: '年度三大流星雨量化分析 · 0010 QUA · 2027 条件第一',
        h1: '2027 象限仪座流星雨：肉眼可见率（OHR）与 6 小时窄峰量化分析',
        answerCapsule: '2027 年象限仪座流星雨预计于北京时间 1 月 4 日 11:22（UTC 03:22，IMO 年历 11:25，太阳黄经 283.15°）达到极大，恰逢 12% 细残月，是 2027 年三大流星雨中暗空条件最好的一场。由于其尘埃带极窄（半高宽仅 ~6–8 小时），经度卡点极为关键：欧洲与大西洋暗空（Bortle 3）黎明前肉眼实看可达 ~50–65 颗/小时；中国与东亚地区因全球极大落在白天，实际需抓紧 1 月 4 日凌晨 02:00–06:00 辐射点爬升段的暗夜窗口（暗空实看约 15–30 颗/小时）。',
        verdictTitle: '2027 核心定论：暗空满分，但错过 6 小时窗口就归零',
        verdictBody: '与持续一天半的双子座完全不同，象限仪座像一次急促的脉冲。2026 年它被 99% 满月彻底毁掉，而 2027 年终于迎来 12% 残月的无月暗夜。只要卡对当地辐射点升起后的后半夜窗口，就能收获 2027 年最高质量的北半球冬季流星雨。',
        quantInsightsTitle: '量化模型核心发现（OHR 系统拆解）',
        quantInsights: [
          '极窄半高宽（FWHM ≈ 6–8 小时）：偏离极大中心 6 小时，瞬时 ZHR 就会从 110 跌至 ~30；因此同样在 Bortle 3 暗空，欧洲（正撞极大）每小时实看数是东亚/美洲的 2 倍以上。',
          '亮流星友好型分布（r = 2.1）：比双子座（r = 2.6）亮流星占比高得多，在 Bortle 6 城郊仍能保留暗空约 30%–35% 的亮流星与蓝白色火流星。',
          '高赤纬辐射点（+49°）：北纬 41° 以上终夜不落，后半夜迅速升至 55°–65° 高空，sin(h) 几何效率高达 0.85。',
          '南半球几乎无缘：南纬 15° 以南辐射点常年贴地或在地平线以下，南半球观测者建议把精力留给 5 月新月的宝瓶座 η。',
        ],
        physicsTitle: '母体起源与肉眼视觉特征',
        physicsBody: '象限仪座流星雨的母体是近地小行星 (196256) 2003 EH1（学界普遍认为它是 1490 年彗星 C/1490 Y1 遗留的休眠彗核）。木星引力不断压缩它的尘埃流，造就了三大流星雨中最陡峭的流量峰。「象限仪座」是 18 世纪的古老星座名，现已并入牧夫座北部，辐射点就在北斗七星斗柄末端附近。',
        visualCharacter: '中高速（41 km/s），以干净利落的蓝白色与黄白色流星为主，6 小时峰值核心期常穿插带短余迹的明亮火流星。',
        nakedEyeProtocolTitle: '2027 年 1 月 3–4 日肉眼实战 4 步流程',
        nakedEyeProtocol: [
          { step: '1. 卡准所在经度的黄金时段', detail: '中国/东亚锁定 1 月 4 日凌晨 02:00–06:00（极大前 5–9 小时快速拉升期）；欧洲锁定 1 月 4 日 01:00–06:30 直击极大中心；北美锁定 1 月 3 日午夜至 4 日凌晨。' },
          { step: '2. 找北斗七星斗柄，但目光偏开 45°–60°', detail: '先确认东北方北斗七星斗柄末端（摇光星）下方即为辐射点方向，随后仰卧看向天顶或南方冬季亮星区（御夫/双子/猎户），尾迹最长。' },
          { step: '3. 按比预报低 10℃ 准备严冬保暖', detail: '一月后半夜静止仰望散热极快，务必带防潮加厚睡垫、羽绒睡袋、暖宝宝与热饮，否则撑不过 25 分钟暗适应。' },
          { step: '4. 出发前 3 小时核对天文通云量与雾霾', detail: '冬季低层云与平流雾最容易毁场；打开天文通 App 查看逐小时低/中/高云量、能见度与本地 Bortle 暗空地图再决定出发点。' },
        ],
        faq: [
          { q: '2027 年象限仪座流星雨北京时间几点极大？', a: '按太阳黄经 283.15° 推算，全球极大在 UTC 2027 年 1 月 4 日 03:22，折合北京时间 1 月 4 日 11:22（IMO 年历为 11:25），正值国内白天。中国地区实际最佳肉眼窗口为 1 月 4 日凌晨 02:00 至天亮前。' },
          { q: '中国地区 2027 象限仪座肉眼每小时能看到几颗？', a: '因极大中心落在北京时间白天，国内 1 月 4 日凌晨捕捉的是迅速攀升段：Bortle 3 乡村暗空每小时约 15–30 颗（若遇锋面提前爆发可达 40+），Bortle 6 郊区约 6–12 颗。' },
          { q: '为什么象限仪座流星雨比双子座和英仙座难蹲？', a: '它的核心爆发宽度只有 6–8 小时，不像双子座或英仙座前后两晚都很多；只要错开半天，流量就会断崖式下跌。' },
          { q: '2027 象限仪座有月光干扰吗？', a: '几乎没有。12% 细残月直到天快亮才从东南方低空升起，天光衰减不到 0.1 等，比 2026 年满月强出数倍。' },
          { q: '看象限仪座流星雨需要带望远镜吗？', a: '完全不需要。肉眼视野超过 120°，找一块东北至天顶开阔的暗空草地躺下看效果最好。' },
        ],
      },
      'zh-tw': {
        name: '象限儀座流星雨',
        shortName: '象限儀座',
        seoTitle: '2027 象限儀座流星雨量化分析：6小時窄峰與肉眼可見率（OHR）',
        metaDescription: '2027 年 1 月 3–4 日象限儀座流星雨肉眼系統分析：極大 UTC 03:22、12% 殘月暗空、Bortle 光害折損表與全球城市預測。',
        eyebrow: '三大流星雨量化分析 · 0010 QUA · 2027 條件冠軍',
        h1: '2027 象限儀座流星雨：肉眼 OHR 與 6 小時窄峰系統分析',
        answerCapsule: '2027 年象限儀座流星雨於 UTC 1 月 4 日 03:22（台灣時間 11:22，IMO 約 11:25）達極大，逢 12% 細殘月幾乎零月害，是 2027 三大流星雨暗空條件最佳的一場。因極大核心僅約 6–8 小時，歐洲可直擊每小時 50–65 顆暗空實看，台灣與東亞則鎖定 1 月 4 日凌晨 02:00–06:00 攀升段。',
        verdictTitle: '2027 結論：無月滿分，但必須搶準凌晨窄窗',
        verdictBody: '相較 2026 年遭滿月重創，2027 年象限儀座重返無月暗空。由於小行星 2003 EH1 塵埃帶極窄，把握 1 月 4 日凌晨輻射點爬高後的每一小時最為關鍵。',
        quantInsightsTitle: '量化模型核心重點',
        quantInsights: [
          '6–8 小時超窄峰：偏離極大 6 小時瞬時 ZHR 即腰斬再減半。',
          '亮流星友善（r = 2.1）：郊區 Bortle 6 仍保留約三成以上明亮藍白流星。',
          '高緯度幾何優勢（+49° 赤緯）：凌晨仰角迅速越過 50°–65°。',
        ],
        physicsTitle: '母體與視覺特徵',
        physicsBody: '母體為近地小行星 (196256) 2003 EH1，輻射點位於牧夫座北部與北斗七星斗柄末端交界，保留了 18 世紀古星座「象限儀座」之名。',
        visualCharacter: '速度 41 km/s，色澤偏藍白，極大核心期常伴隨明亮火球。',
        nakedEyeProtocolTitle: '肉眼觀測 4 步驟',
        nakedEyeProtocol: [
          { step: '1. 鎖定 1 月 4 日凌晨 02:00–06:00', detail: '台灣與東亞抓緊極大前快速攀升段；歐洲可從凌晨 1 點直擊 03:22 UTC 極大。' },
          { step: '2. 視線偏離北斗斗柄 45°–60°', detail: '仰躺望向天頂與南方開闊夜空，流星軌跡最長。' },
          { step: '3. 嚴冬高山重保暖', detail: '準備睡墊、防風羽絨與紅光手電筒。' },
          { step: '4. 出發前於天文通核對雲量', detail: '確認低雲、水氣與當地 Bortle 等級。' },
        ],
        faq: [
          { q: '2027 象限儀座台灣幾點看最好？', a: '1 月 4 日凌晨 02:00 至曙光前最佳，幾乎無月光干擾。' },
          { q: '為什麼象限儀座高峰這麼短？', a: '受木星引力壓縮，母體 2003 EH1 塵埃帶特別狹窄，地球僅需約 6 小時便穿越核心。' },
        ],
      },
      ja: {
        name: 'しぶんぎ座流星群',
        shortName: 'しぶんぎ座',
        seoTitle: '2027年 しぶんぎ座流星群 定量分析：6時間集中ピークと肉眼出現数(OHR)',
        metaDescription: '2027年1月3〜4日のしぶんぎ座流星群（極大UTC 03:22・月12%）を肉眼OHRモデルで徹底分析。Bortle光害別出現数・世界都市比較表付き。',
        eyebrow: '三大流星群 定量分析 · 0010 QUA · 2027年最良条件',
        h1: '2027年 しぶんぎ座流星群：肉眼OHR＆6時間鋭利ピーク定量分析',
        answerCapsule: '2027年のしぶんぎ座流星群は1月4日 03:22 UTC（日本時間12:22、IMO予報12:25）に極大を迎え、月面照度12%の細い月という2027年三大流星群で最良の暗夜条件となります。極大ピークが約6〜8時間と極めて短いため、欧州では暗空で1時間あたり50〜65個、日本では1月4日未明（午前2時〜夜明け前）の立ち上がりで15〜30個前後が期待できます。',
        verdictTitle: '2027年の結論：月条件は満点、勝負は未明の数時間',
        verdictBody: '2026年は満月に阻まれましたが、2027年は細い月で暗夜が戻ります。小惑星2003 EH1の細いダスト帯を通過するため、出現増加のタイミングを逃さない計画が不可欠です。',
        quantInsightsTitle: 'OHR定量モデルの重要ポイント',
        quantInsights: [
          '鋭いピーク（半値幅6〜8時間）：極大から6時間ずれるだけで理論ZHRは110から約30へ急落。',
          '明るい流星が多い（r = 2.1）：郊外（Bortle 6）でも暗空比30〜35%の明るい流星が残ります。',
          '高い北天放射点（赤緯+49°）：未明には高度55°〜65°まで上昇し観察効率が急増。',
        ],
        physicsTitle: '母天体と見え方の特徴',
        physicsBody: '母天体は近地球小惑星 (196256) 2003 EH1。かつて存在した「壁面四分儀座」に由来し、現在は北斗七星の柄の先・うしかい座とりゅう座の境界付近に放射点があります。',
        visualCharacter: '対地速度41 km/sの中速で青白い流星が多く、極大付近では明るい火球も出現します。',
        nakedEyeProtocolTitle: '2027年1月4日 肉眼観察4ステップ',
        nakedEyeProtocol: [
          { step: '1. 日本は1月4日 午前2時〜薄明前に集中', detail: '放射点が高く昇り、極大に向けた活動上昇を暗夜で捉えられます。' },
          { step: '2. 北斗七星から45°〜60°離して見上げる', detail: '天頂から南寄りの開けた空を広く眺めると長い流星が見やすくなります。' },
          { step: '3. 真冬の完全防寒対策', detail: '寝袋・断熱マット・カイロで体温低下を防ぎましょう。' },
          { step: '4. Stargazing Hubで時間別雲量を確認', detail: '出発前に低層雲と光害マップをチェック。' },
        ],
        faq: [
          { q: '2027年しぶんぎ座流星群の日本でのベストタイムは？', a: '1月4日の午前2時〜5時30分ごろです。月明かりはほとんど影響しません。' },
          { q: 'なぜしぶんぎ座は短時間しか多く見えないのですか？', a: '母天体2003 EH1の塵の帯が非常に細く、地球が数時間で通過してしまうためです。' },
        ],
      },
      de: {
        name: 'Quadrantiden-Meteorschauer',
        shortName: 'Quadrantiden',
        seoTitle: 'Quadrantiden 2027: Quantitative Analyse, OHR & 6-Stunden-Maximum',
        metaDescription: 'Systematische Analyse der Quadrantiden am 3.–4. Januar 2027 (Maximum ~03:22 UTC, 12 % Mond): stündliche OHR-Kurven, Bortle-Matrix und Städte-Vergleich.',
        eyebrow: 'Große Drei Detail-Analyse · 0010 QUA · #1 in 2027',
        h1: 'Quadrantiden 2027: Quantitative Sichtbarkeits- & 6-Stunden-Peak-Analyse',
        answerCapsule: 'Die Quadrantiden 2027 gipfeln am 4. Januar gegen 03:22 UTC (04:22 MEZ) bei nur 12 % Mondsichel — das perfekte Timing für Mitteleuropa! Unter dunklem Landhimmel (Bortle 3) ermöglicht das schmale ~6-Stunden-Maximum 50–65 sichtbare Meteore pro Stunde mit bloßem Auge.',
        verdictTitle: 'Fazit 2027: Europa trifft den 6-Stunden-Volltreffer',
        verdictBody: '2027 fallen Maximum (04:22 MEZ), hoher Radiant (>55°) und dunkler Mond für Europa ideal zusammen — der beste große Meteorschauer des gesamten Jahres 2027.',
        quantInsightsTitle: 'Quantitative Kernergebnisse',
        quantInsights: [
          'Extrem scharfes Maximum (~6–8 h): Nur rechtzeitiges Beobachten zwischen 01:30 und 06:00 MEZ liefert Höchstwerte.',
          'Helle Meteore (r = 2,1): Auch aus Bortle-6-Vororten sind ~18–25 Meteore/h realistisch.',
          'Zirkumpolarer Radiant (+49° Dekl.): Bleibt in Mitteleuropa die ganze Nacht über dem Horizont.',
        ],
        physicsTitle: 'Ursprungskörper & Charakter',
        physicsBody: 'Stammt vom erdnahen Asteroiden (196256) 2003 EH1. Der Radiant liegt im nördlichen Bärenhüter nahe der Deichsel des Großen Wagens.',
        visualCharacter: '41 km/s, bläulich-weiße mittlere bis helle Meteore mit vereinzelten Feuerkugeln.',
        nakedEyeProtocolTitle: '4-Schritte-Plan für den 4. Januar 2027',
        nakedEyeProtocol: [
          { step: '1. Kernfenster 02:00–06:00 MEZ nutzen', detail: 'In Mitteleuropa liegt das exakte Maximum um 04:22 MEZ mitten im dunklen Morgenhimmel.' },
          { step: '2. 45°–60° neben den Großen Wagen schauen', detail: 'Lange Spuren entstehen abseits des Radianten in Richtung Zenit und Süden.' },
          { step: '3. Winter-Isolierung einpacken', detail: 'Liegestuhl mit Isomatte, Daunenjacke und Rotlicht-Modus.' },
          { step: '4. Wolkenlücken in Stargazing Hub prüfen', detail: 'Stündliche Schichtwolken-Prognose vor Abfahrt kontrollieren.' },
        ],
        faq: [
          { q: 'Wann ist das Maximum der Quadrantiden 2027 in Deutschland?', a: 'Am 4. Januar 2027 gegen 04:22 MEZ (03:22 UTC) — mitten in der dunklen zweiten Nachthälfte bei optimaler Radiantenhöhe.' },
          { q: 'Wie viele Sternschnuppen sieht man real?', a: 'Unter dunklem Landhimmel (Bortle 3) rund 50–65 pro Stunde am Peak; in Vorstädten (Bortle 6) etwa 18–25/h.' },
        ],
      },
      fr: {
        name: 'Pluie de météores des Quadrantides',
        shortName: 'Quadrantides',
        seoTitle: 'Quadrantides 2027 : Analyse Quantitative OHR & Pic de 6 Heures',
        metaDescription: 'Analyse quantitative des Quadrantides les 3–4 janvier 2027 (pic ~03h22 UTC, Lune 12 %) : courbes horaires OHR, matrice Bortle 2–8 et prévisions par ville.',
        eyebrow: 'Analyse des Trois Grands · 0010 QUA · N°1 en 2027',
        h1: 'Quadrantides 2027 : Analyse Quantitative OHR & Pic Bref de 6 Heures',
        answerCapsule: 'Les Quadrantides 2027 culminent le 4 janvier vers 03h22 UTC (04h22 heure de Paris) sous un fin croissant de Lune (12 %) — un alignement idéal pour l’Europe ! Sous un ciel rural Bortle 3, comptez 50 à 65 météores visibles par heure à l’œil nu durant ce pic très concentré.',
        verdictTitle: 'Verdict 2027 : Timing parfait pour l’Europe',
        verdictBody: 'Avec le pic exact à 04h22 CET, un radiant élevé (>55°) et quasi aucune Lune, c’est le rendez-vous météores n°1 de 2027.',
        quantInsightsTitle: 'Enseignements quantitatifs',
        quantInsights: [
          'Pic ultra-concentré (~6–8 h) : un décalage de 6 heures réduit déjà le taux de plus de 65 %.',
          'Indice brillant (r = 2,1) : même en banlieue Bortle 6, 18–25 météores brillants/h restent visibles.',
          'Radiant élevé (+49° déc.) : circumpolaire en France, efficacité géométrique maximale avant l’aube.',
        ],
        physicsTitle: 'Corps parent & signature visuelle',
        physicsBody: 'Issu de l’astéroïde (196256) 2003 EH1, probable noyau cométaire éteint. Le radiant se situe entre le Bouvier, le Dragon et le manche de la Grande Ourse.',
        visualCharacter: 'Vitesse moyenne-rapide (41 km/s), teintes blanc-bleu avec de beaux bolides durant le pic.',
        nakedEyeProtocolTitle: 'Protocole œil nu en 4 étapes',
        nakedEyeProtocol: [
          { step: '1. Visez 02h00–06h00 heure de Paris le 4 janvier', detail: 'Le pic de 04h22 CET tombe au cœur de la nuit noire.' },
          { step: '2. Regardez à 45°–60° du manche de la Grande Ourse', detail: 'C’est vers le zénith et le sud que les traînées s’allongent.' },
          { step: '3. Équipement grand froid', detail: 'Transat isolé, vêtements thermiques et mode lumière rouge.' },
          { step: '4. Vérifiez la couverture nuageuse dans Stargazing Hub', detail: 'Contrôlez les nuages bas hivernaux 3 h avant de partir.' },
        ],
        faq: [
          { q: 'À quelle heure observer les Quadrantides 2027 en France ?', a: 'Le pic exact est prévu vers 04h22 (heure de Paris, 03h22 UTC) le 4 janvier 2027, idéalement entre 02h00 et 06h00.' },
          { q: 'Combien de météores verra-t-on à l’œil nu ?', a: 'Environ 50 à 65 par heure sous un ciel rural (Bortle 3) au moment du maximum.' },
        ],
      },
      es: {
        name: 'Lluvia de meteoros Cuadrántidas',
        shortName: 'Cuadrántidas',
        seoTitle: 'Cuadrántidas 2027: Análisis Cuantitativo OHR y Pico de 6 Horas',
        metaDescription: 'Análisis sistemático a simple vista de las Cuadrántidas 2027 (3–4 enero, pico ~03:22 UTC, Luna 12 %): curvas OHR, tabla Bortle y horarios por ciudad.',
        eyebrow: 'Análisis Tres Grandes · 0010 QUA · #1 de 2027',
        h1: 'Cuadrántidas 2027: Análisis Cuantitativo OHR y Ventana de 6 Horas',
        answerCapsule: 'Las Cuadrántidas 2027 alcanzan su máximo hacia las 03:22 UTC del 4 de enero (04:22 CET en España) bajo una fina luna menguante del 12 %. Son la mejor de las Tres Grandes en 2027, con 45–65 meteoros reales por hora bajo cielo rural (Bortle 3) en Europa y el Atlántico.',
        verdictTitle: 'Veredicto 2027: Noche estelar para Europa y ventana clave en América',
        verdictBody: 'Sin apenas luz lunar y con el pico coincidiendo justo antes del alba europea, 2027 ofrece las mejores Cuadrántidas en varios años.',
        quantInsightsTitle: 'Claves cuantitativas (Modelo OHR)',
        quantInsights: [
          'Pico muy estrecho (~6–8 h): llegar 6 horas tarde reduce el ZHR instantáneo de 110 a ~30.',
          'Ricas en meteoros brillantes (r = 2,1): retienen buena visibilidad incluso desde cielos suburbanos Bortle 6.',
          'Radiante alto en el norte (+49°): máxima eficiencia geométrica antes del amanecer.',
        ],
        physicsTitle: 'Cuerpo progenitor y características',
        physicsBody: 'Asociadas al asteroide (196256) 2003 EH1. El radiante se ubica entre Boyero, Dragón y la cola de la Osa Mayor.',
        visualCharacter: 'Velocidad de 41 km/s, trazos blanco-azulados nítidos y bólidos ocasionales en el núcleo del pico.',
        nakedEyeProtocolTitle: 'Protocolo a simple vista en 4 pasos',
        nakedEyeProtocol: [
          { step: '1. Prioriza la madrugada del 4 de enero', detail: 'En España el máximo cae a las 04:22 CET; en América del Norte observa desde medianoche del 3 al 4.' },
          { step: '2. Desvía la mirada 45°–60° del radiante', detail: 'Mira hacia el cenit o el sur para ver trazos mucho más largos.' },
          { step: '3. Abrigo invernal completo', detail: 'Esterilla aislante, silla reclinable y modo luz roja.' },
          { step: '4. Revisa nubes en Stargazing Hub', detail: 'Verifica nubes bajas y mapa Bortle antes de salir.' },
        ],
        faq: [
          { q: '¿Cuál es la mejor hora para las Cuadrántidas 2027?', a: 'El máximo es alrededor de las 03:22 UTC del 4 de enero (04:22 en España peninsular), ideal de 02:00 a 06:30.' },
          { q: '¿Cuántos meteoros se verán a simple vista?', a: 'En cielo rural oscuro (Bortle 3) en Europa, entre 45 y 65 por hora en el pico; en ciudad suburbana (Bortle 6), unos 15–22/h.' },
        ],
      },
      ko: {
        name: '사분의자리 유성우',
        shortName: '사분의자리',
        seoTitle: '2027 사분의자리 유성우 정량 분석: 6시간 집중 피크 & 육안 OHR',
        metaDescription: '2027년 1월 3~4일 사분의자리 유성우(극대 03:22 UTC, 달 12%) 정량 심층 분석: 시간별 육안 OHR, 보틀 등급 감쇠표 및 세계 도시 비교.',
        eyebrow: '3대 유성우 정량 분석 · 0010 QUA · 2027년 1위',
        h1: '2027 사분의자리 유성우: 육안 OHR & 6시간 좁은 피크 정량 분석',
        answerCapsule: '2027년 사분의자리 유성우는 1월 4일 03:22 UTC(한국 시간 12:22, IMO 12:25) 무렵 극대에 이르며, 12% 그믐달로 2027년 3대 유성우 중 가장 어두운 하늘을 제공합니다. 피크 폭이 약 6~8시간으로 매우 좁아 유럽 암야에서는 시간당 50~65개, 한국에서는 1월 4일 새벽 02:00~06:00 상승 구간에서 시간당 15~30개를 기대할 수 있습니다.',
        verdictTitle: '2027년 핵심 판정: 암야 만점, 6시간 타이밍이 승부처',
        verdictBody: '2026년 보름달과 달리 2027년은 달빛 간섭이 거의 없습니다. 한국에서는 1월 4일 새벽 방사점이 높아지며 유성이 급증하는 구간을 공략하는 것이 핵심입니다.',
        quantInsightsTitle: '정량 모델 핵심 인사이트',
        quantInsights: [
          '극도로 좁은 피크(FWHM ~6~8시간): 극대에서 6시간만 벗어나도 이론 ZHR이 급감.',
          '밝은 유성 비율 높음(r = 2.1): 교외(Bortle 6)에서도 밝은 청백색 유성이 잘 살아남음.',
          '북반구 고적위(+49°): 새벽녘 방사점 고도가 55°~65°까지 올라 기하 효율 극대화.',
        ],
        physicsTitle: '모천체와 시각적 특징',
        physicsBody: '근지구 소행성 (196256) 2003 EH1이 모천체이며, 북두칠성 손잡이 끝 목동자리·용자리 경계에서 방사됩니다.',
        visualCharacter: '초속 41 km/s의 중속 청백색 유성과 간헐적 화구가 특징입니다.',
        nakedEyeProtocolTitle: '2027년 1월 4일 맨눈 관측 4단계',
        nakedEyeProtocol: [
          { step: '1. 한국은 1월 4일 새벽 02:00~06:00 집중', detail: '극대 직전 상승 구간과 높은 방사점 고도가 겹치는 시간대입니다.' },
          { step: '2. 북두칠성 손잡이에서 45°~60° 비켜 보기', detail: '천정과 남쪽 하늘을 넓게 보면 긴 꼬리를 포착하기 좋습니다.' },
          { step: '3. 한겨울 방한 장비 필수', detail: '단열 매트, 핫팩, 적색광 모드를 준비하세요.' },
          { step: '4. 출발 전 Stargazing Hub 구름 예보 확인', detail: '시간별 하층운과 광공해 지도를 점검하세요.' },
        ],
        faq: [
          { q: '2027년 사분의자리 유성우 한국 최적 관측 시각은?', a: '극대는 1월 4일 낮 12:22 KST이므로, 한국에서는 1월 4일 새벽 02:00~06:00가 최선입니다.' },
          { q: '달빛 방해가 있나요?', a: '12% 그믐달이 새벽 늦게 낮게 뜨므로 사실상 달빛 간섭이 없습니다.' },
        ],
      },
    },
  },
  {
    slug: 'perseids',
    code: 'PER',
    iauNumber: '0007 PER',
    eventSlug: 'perseids-meteor-shower-2027',
    lpmUrl: 'https://lightpollutionmap.app/meteor-shower-visibility/',
    parentBody: '109P/Swift-Tuttle',
    parentType: 'comet',
    activeRange: 'Jul 17 – Aug 24',
    solarLongitudeJ2000: 140.0,
    velocityKmS: 59,
    populationIndexR: 2.0,
    fwhmDisplay: '~28–32 hours (broad summer core)',
    radiantConstellationEn: 'Perseus (near Double Cluster / Cassiopeia)',
    primaryYear: 2027,
    primaryModel: {
      code: 'PER',
      peakUtc: '2027-08-13T08:20:00Z',
      peakZhr: 100,
      populationIndexR: 2.0,
      radiantRaHours: 3.2,
      radiantDecDeg: 58.0,
      fwhmBeforeHours: 16,
      fwhmAfterHours: 14,
    },
    defaultCityLat: 40.7128,
    defaultCityLng: -74.006,
    defaultCityOffset: -4,
    multiYear: [
      {
        year: 2026,
        peakUtc: '2026-08-13 02:00 UTC',
        moonPct: 0,
        verdict: {
          en: '0% New Moon — legendary dark-sky Perseids',
          zh: '0% 朔日新月 — 十年一遇级无月英仙座',
          'zh-tw': '0% 新月 — 傳奇級無月英仙座',
          ja: '新月0% — 歴史的好条件',
          de: '0 % Neumond — Jahrhundert-Bedingungen',
          fr: 'Nouvelle Lune 0 % — conditions idéales',
          es: 'Luna Nueva 0 % — condiciones históricas',
          ko: '0% 신월 — 전설급 암야 조건',
        },
      },
      {
        year: 2027,
        peakUtc: '2027-08-13 08:20 UTC',
        moonPct: 86,
        verdict: {
          en: 'Split-night win: 86% moon sets ~01:30–02:30, leaving 2–3 dark pre-dawn hours',
          zh: '后半夜翻盘：86% 月亮约 01:30–02:30 西沉，留出 2–3 小时无月高仰角黄金窗',
          'zh-tw': '後半夜逆轉：86% 月亮凌晨西沉，開啟 2–3 小時暗空黃金窗',
          ja: '月没後の逆転：午前1時半〜2時半に月没、未明2〜3時間は絶好',
          de: 'Zweite Nachthälfte top: Monduntergang ~01:30–02:30 Uhr',
          fr: 'Fin de nuit excellente après le coucher lunaire (~01h30–02h30)',
          es: 'Excelente madrugada tras ocultarse la Luna (~01:30–02:30)',
          ko: '새벽 반전: 01:30~02:30 월몰 후 2~3시간 황금 암야',
        },
      },
      {
        year: 2028,
        peakUtc: '2028-08-12 14:00 UTC',
        moonPct: 45,
        verdict: {
          en: 'Strong year + predicted dust filament outburst near peak!',
          zh: '强年份：下弦前残月偏晚升，且模型预测有尘埃带额外爆发！',
          'zh-tw': '強年份：月相佳且預測有塵埃帶增強爆發',
          ja: '好条件＋ダストトレイルによる活動増大予測あり',
          de: 'Sehr gut + möglicher Staubfilament-Ausbruch',
          fr: 'Très favorable + sursaut de filament prévu',
          es: 'Muy buena + posible estallido de filamento',
          ko: '우수 조건 + 먼지 띠 증폭 폭발 예측',
        },
      },
    ],
    locales: {
      en: {
        name: 'Perseids Meteor Shower',
        shortName: 'Perseids',
        seoTitle: 'Perseids Meteor Shower 2027: Moonset Window, Hourly OHR & Naked-Eye Analysis',
        metaDescription: 'Quantitative naked-eye analysis of the August 12–13, 2027 Perseids meteor shower (peak ~08:20 UTC, ZHR ~100): exact moonset reversal window, hourly OHR curves, and Bortle city tables.',
        eyebrow: 'Big Three Quantitative Analysis · 0007 PER · 2027 Split-Night Guide',
        h1: 'Perseids Meteor Shower 2027: Moonset Reversal & Naked-Eye OHR Analysis',
        answerCapsule: 'The 2027 Perseids peak around 08:20 UTC on August 13, 2027 (solar longitude 140.0°, ZHR ~100). Although an 86% waxing gibbous moon washes out the evening of August 12, lunar geometry saves the night: the Moon sets around 01:30–02:30 local time across mid-northern latitudes, opening 2–3 pitch-dark pre-dawn hours right as Perseus climbs past 60°—yielding ~40–65 naked-eye meteors/hr under Bortle 3 dark skies (best in North America, strong across Europe and East Asia).',
        verdictTitle: '2027 Executive Verdict: Sleep Early, Set Your Alarm for Moonset',
        verdictBody: 'Many superficial calendars write off the 2027 Perseids because "Moon = 86%". That misses the crucial hourly mechanics: an 86% waxing gibbous sets in the small hours of the morning! The moment the Moon drops below the southwest horizon, your effective limiting magnitude jumps by nearly +1.5 magnitudes overnight—tripling naked-eye visible Perseids right when radiant altitude hits its maximum.',
        quantInsightsTitle: 'Quantitative Takeaways (Why 02:00–04:30 Beats 22:00–01:00 by 5×)',
        quantInsights: [
          'Double-boost reversal after moonset: before 01:00 local time, low radiant (~25°–35°) + bright moon suppress Bortle 3 OHR to ~8–14/hr. After moonset (~02:00–04:30), radiant reaches 55°–70° under zero moonlight, vaulting OHR to ~40–65/hr!',
          'Lowest population index of the Big Three (r = 2.0): Perseids are packed with bright, high-energy meteoroids. Even during moonlit evening hours or from Bortle 6 suburbs, bright green-white fireballs still punch through.',
          'Broad ~30-hour core rewards both nights: East Asia and Europe can also leverage the dark pre-dawn window on Aug 12–13 AND Aug 13–14 as Earth sweeps through 109P/Swift-Tuttle’s wide stream.',
          'Warm-season comfort multiplier: because August nights rarely force observers indoors from frostbite, actual session duration (and total meteors seen per person) often exceeds winter showers.',
        ],
        physicsTitle: 'Parent Comet 109P/Swift-Tuttle & Persistent Green Trains',
        physicsBody: 'Perseids are icy-rocky particles shed by giant periodic comet 109P/Swift-Tuttle (26 km nucleus, 133-year orbit). Striking Earth’s upper atmosphere nearly head-on at 59 km/s, they ionize atmospheric oxygen at ~100 km altitude—producing the famous emerald-green forbidden oxygen line (557.7 nm) and glowing smoke-like persistent trains that linger for several seconds after bright fireballs.',
        visualCharacter: 'Very fast 59 km/s meteors; highest fireball-to-faint ratio among the Big Three (r = 2.0), frequently flashing blue-green with persistent ionization trains.',
        nakedEyeProtocolTitle: '4-Step Split-Night Naked-Eye Protocol for Aug 12–13, 2027',
        nakedEyeProtocol: [
          { step: '1. Skip the moonlit evening—arrive 30 min before moonset', detail: 'Check exact local moonset in the calculator below (~01:15–02:30 depending on latitude). Rest earlier in the evening so you stay sharp during the dark pre-dawn sprint.' },
          { step: '2. Pair summer Milky Way overhead with a 50° offset gaze', detail: 'Perseus climbs high in the northeast beside Cassiopeia’s "W". Recline looking toward the Zenith/Cygnus/Pegasus so long Perseid streaks cross right through the summer Milky Way.' },
          { step: '3. Watch out for summer dew & alpine chill', detail: 'Even in August, clear skies radiate heat rapidly after 02:00. Bring a lightweight windbreaker, ground sheet against wet grass, and mosquito repellent.' },
          { step: '4. Track convective summer clouds in Stargazing Hub', detail: 'August afternoon thunderstorms can leave lingering anvil cirrus. Check hourly high-cloud % and transparency in Stargazing Hub before driving up.' },
        ],
        faq: [
          { q: 'What time does the Moon set during the 2027 Perseids?', a: 'On the night of August 12–13, 2027, the 86% waxing gibbous moon sets around 01:15–02:30 local time across mid-northern latitudes (earlier at higher latitudes, slightly later near the tropics), leaving 2–3 dark hours before dawn.' },
          { q: 'Which region gets the exact 2027 Perseids peak?', a: 'The IMO peak near 08:20 UTC on August 13 lands directly in pre-dawn dark skies across North America (04:20 EDT New York / 01:20 PDT Los Angeles), while Europe and East Asia still enjoy ~40–55/hr under Bortle 3 dark skies thanks to the broad ~30-hour peak.' },
          { q: 'Why do Perseid meteors often look green?', a: 'At 59 km/s, Perseid meteoroids carry enough kinetic energy to excite atmospheric oxygen atoms, emitting a bright 557.7 nm green glow along the luminous wake and persistent train.' },
          { q: 'Are the 2027 Perseids worth watching from a city or suburb?', a: 'Yes, if you wait until after moonset! Because Perseids have a bright-rich population index (r = 2.0), Bortle 6 suburbs still deliver ~15–25 bright meteors per hour during the pre-dawn dark window.' },
          { q: 'What is the best night to watch if August 12–13 is cloudy?', a: 'Because the Perseids have a wide ~30-hour half-maximum, the pre-dawn hours of August 11–12 (earlier moonset!) and August 13–14 still deliver 40%–65% of peak rates.' },
        ],
      },
      zh: {
        name: '英仙座流星雨',
        shortName: '英仙座',
        seoTitle: '2027 英仙座流星雨量化分析：月落后黄金暗空、逐小时 OHR 与肉眼攻略',
        metaDescription: '2027年8月12–13日英仙座流星雨深度量化分析：拆解86%盈凸月凌晨西沉后的5倍逆转效应，附逐小时肉眼可见率（OHR）、Bortle光污染表与全球城市实看数。',
        eyebrow: '年度三大流星雨量化分析 · 0007 PER · 2027 凌晨翻盘攻略',
        h1: '2027 英仙座流星雨：月落逆转窗口与肉眼 OHR 量化分析',
        answerCapsule: '2027 年英仙座流星雨预计于北京时间 8 月 13 日 16:20（UTC 08:20，太阳黄经 140.0°，ZHR 约 100）达到极大。虽然当晚月相照度高达 86%，但不要被表面数字劝退：这轮盈凸月会在当地凌晨 01:30–02:30 西沉，随后开启 2–3 小时完全无月的黎明前黄金期，且恰好遇上英仙座仰角升至 60° 以上！Bortle 3 暗空每小时肉眼实看可达 ~40–65 颗（北美直击峰值，东亚与欧洲凭宽峰同样高产）。',
        verdictTitle: '2027 核心定论：前半夜睡觉，定闹钟蹲“月落瞬间”',
        verdictBody: '很多粗糙的科普只看到“86% 月相”就直接判了死刑，却忽略了盈凸月后半夜会落山的关键几何规律。月亮一落入西南地平线，夜空极限星等瞬间回升约 +1.5 等，再叠加辐射点爬升至高空，凌晨 02:00–04:30 的肉眼流星数会暴涨至前半夜的 4–5 倍！',
        quantInsightsTitle: '量化模型核心发现（为什么凌晨比前半夜多看 5 倍）',
        quantInsights: [
          '月落 + 高仰角双重放大：凌晨 1 点前，低辐射点（25°–35°）叠加 86% 月光，暗空实看仅 ~8–14 颗/小时；凌晨 2 点月落后，无月暗空遇上 60°+ 辐射点，实看瞬间跃升至 ~40–65 颗/小时！',
          '三大流星雨里亮流星最密集（r = 2.0）：火流星与绿色余迹占比最高；即便在城郊 Bortle 6，月落后每小时仍能稳看 15–25 颗亮流星。',
          '宽阔 30 小时主峰容错率高：中国与东亚可在 8 月 13 日凌晨（极大前 12 小时）与 8 月 14 日凌晨（极大后 12 小时）两夜联动，两晚都有可观收获。',
          '夏夜体感友好：无需忍受零下严寒，普通人能轻松躺满 2–3 小时，实际看到的累计总数常常高于冬季流星雨。',
        ],
        physicsTitle: '母体 109P/斯威夫特-塔特尔彗星与“绿光余迹”之谜',
        physicsBody: '英仙座流星雨源自直径达 26 公里的巨型周期彗星 109P/Swift-Tuttle（公转周期 133 年）。尘埃颗粒以 59 km/s 的超高速迎面撞入百公里高空大气，激发氧原子发出 557.7 nm 特征绿光，因此英仙座极易出现划破夏夜银河、尾部残烟久久不散的翠绿色火流星。',
        visualCharacter: '极快（59 km/s），亮流星与火球比例居三大之首（r = 2.0），常见蓝绿色闪光与持续数秒的电离余迹。',
        nakedEyeProtocolTitle: '2027 年 8 月 12–13 日分段夜肉眼 4 步实战',
        nakedEyeProtocol: [
          { step: '1. 前半夜避月补眠，月落前 30 分钟就位', detail: '先用下方计算器查准你所在城市的月落时刻（中纬度约 01:15–02:30），前半夜保存体力，把最清醒的 2–3 小时留给全黑后半夜。' },
          { step: '2. 仰望夏季银河，视线偏离仙后/英仙座 45°–60°', detail: '英仙座位于东北方仙后座“W”下方；直接仰躺朝天顶（天鹅座、天琴座、夏季银河一带）看，既能赏银河又能接住横穿中天的长尾英仙座流星。' },
          { step: '3. 警惕夏夜露水与山顶降温', detail: '8 月晴朗山区凌晨 3 点气温常降至 10°C–15°C 且露水极重，备好轻薄防风衣、防潮地垫与驱蚊液。' },
          { step: '4. 盯紧夏季对流云与高空卷云', detail: '夏季午后雷阵雨常在夜里残留高空卷云；出发前在天文通 App 核对凌晨 02:00–05:00 的逐小时云量与透明度。' },
        ],
        faq: [
          { q: '2027 年英仙座流星雨月亮几点落下？', a: '8 月 12–13 日夜，这轮 86% 的盈凸月在北半球中纬度（如北京、上海、东京、纽约、欧洲大部）大约在当地时间 01:15–02:30 西沉，留出约 2–3 小时无月暗空。' },
          { q: '中国地区 2027 英仙座应该看 12 日晚还是 13 日晚？', a: '极大在 UTC 8 月 13 日 08:20（北京时间 13 日 16:20），刚好夹在 13 日凌晨和 14 日凌晨正中间！两晚流量接近，但 13 日凌晨月落比 14 日凌晨早约 45 分钟，暗空时间更长，优先选 12 日晚至 13 日凌晨，13 日晚作晴天备选。' },
          { q: '为什么英仙座经常看到绿色的流星？', a: '因为英仙座入大气速度高达 59 km/s，高速碰撞激发了高层大气中的氧原子（557.7 nm 禁线），让火流星呈现标志性的翠绿光芒。' },
          { q: '2027 英仙座在郊区能看到吗？', a: '可以！英仙座亮流星极多（r=2.0），只要等到凌晨月落后，Bortle 6 城市近郊每小时也能看到约 15–25 颗明亮流星。' },
          { q: '英仙座前后哪一天云多可以顺延？', a: '英仙座主峰宽达 ~30 小时，提前一晚（8 月 11–12 日，月亮落得更早！）或推后一晚（8 月 13–14 日）仍保有峰值的 45%–65%。' },
        ],
      },
      'zh-tw': {
        name: '英仙座流星雨',
        shortName: '英仙座',
        seoTitle: '2027 英仙座流星雨量化分析：月落黃金窗與肉眼 OHR 實看指南',
        metaDescription: '2027 年 8 月 12–13 日英仙座流星雨深度分析：86% 盈凸月凌晨西沉後的 5 倍逆轉、逐小時肉眼可見數與全球城市對照。',
        eyebrow: '三大流星雨量化分析 · 0007 PER · 2027 月落逆轉',
        h1: '2027 英仙座流星雨：月落黃金暗空與肉眼 OHR 量化分析',
        answerCapsule: '2027 年英仙座流星雨於 UTC 8 月 13 日 08:20（台灣時間 16:20）極大。雖有 86% 盈凸月，但月亮在凌晨 01:30–02:30 西沉，開啟 2–3 小時無月高仰角暗空，暗空實看可衝上每小時 40–65 顆。',
        verdictTitle: '2027 結論：前半夜補眠，凌晨月落後全力仰望',
        verdictBody: '86% 盈凸月西沉後夜空極限星等瞬間回升約 1.5 等，搭配 60° 以上高仰角輻射點，成為 2027 夏夜最精彩的逆轉勝。',
        quantInsightsTitle: '量化模型核心發現',
        quantInsights: [
          '月落後 5 倍爆發：前半夜受月害僅 8–14 顆/時，月落後飆升至 40–65 顆/時。',
          '亮流星冠軍（r = 2.0）：火球與綠色餘煙最豐富，郊區表現亦佳。',
          '30 小時寬峰：8 月 13 日與 14 日兩個凌晨都值得依天氣擇優守候。',
        ],
        physicsTitle: '母體與視覺特徵',
        physicsBody: '來自 109P/Swift-Tuttle 彗星，以 59 km/s 高速撞入大氣激發氧原子綠光，常留下持久電離餘跡。',
        visualCharacter: '極高速（59 km/s）、多翠綠火球與長尾餘煙。',
        nakedEyeProtocolTitle: '2027 英仙座肉眼 4 步驟',
        nakedEyeProtocol: [
          { step: '1. 查準當地月落時間', detail: '於月落前 30 分鐘抵達暗空點開始暗適應。' },
          { step: '2. 仰看夏季銀河與天頂', detail: '距離東北方英仙座 45°–60° 的天頂區域軌跡最長。' },
          { step: '3. 防露水與高山保暖', detail: '備妥薄風衣、防潮墊與驅蚊用品。' },
          { step: '4. 在天文通確認凌晨雲量', detail: '避開夏季對流殘雲。' },
        ],
        faq: [
          { q: '台灣 2027 英仙座要選 8 月 12 日晚還是 13 日晚？', a: '優先 12 日晚至 13 日凌晨（月落較早、暗空時間更長），13 日晚亦可作為備選。' },
          { q: '為什麼英仙座常出現綠色流星？', a: '59 km/s 高速激發高空氧原子發出 557.7 nm 綠光。' },
        ],
      },
      ja: {
        name: 'ペルセウス座流星群',
        shortName: 'ペルセウス座',
        seoTitle: '2027年 ペルセウス座流星群 定量分析：月没後の逆転と肉眼OHR',
        metaDescription: '2027年8月12〜13日のペルセウス座流星群（極大UTC 08:20）を定量分析。月没後の未明2〜3時間に肉眼出現数が約5倍に跳ね上がる仕組みを解説。',
        eyebrow: '三大流星群 定量分析 · 0007 PER · 2027年後半勝負',
        h1: '2027年 ペルセウス座流星群：月没後の逆転ウィンドウと肉眼OHR分析',
        answerCapsule: '2027年のペルセウス座流星群は8月13日 08:20 UTC（日本時間17:20）に極大（ZHR約100）。86%の明るい月が宵に出ますが、午前1時半〜2時半ごろに沈むため、放射点が最も高くなる未明2〜3時間は月明かりゼロの好条件となり、暗い空では1時間あたり40〜65個が期待できます。',
        verdictTitle: '2027年の結論：宵は休んで「月没」に合わせて起きる',
        verdictBody: '86%の月齢だけを見て諦めるのは早計です。月没と同時に限界等級が約1.5等改善し、高い放射点と重なって未明に出現数が急増します。',
        quantInsightsTitle: 'OHR定量モデルの重要ポイント',
        quantInsights: [
          '月没後の5倍ブースト：月没前の8〜14個/時から、月没後は40〜65個/時へ急上昇。',
          '明るい流星が最多（r = 2.0）：火球や緑色の永続痕が多く、郊外でも見応え十分。',
          '広い極大（約30時間）：日本は13日未明・14日未明の2夜とも高水準。',
        ],
        physicsTitle: '母天体と見え方の特徴',
        physicsBody: 'スイフト・タットル彗星（109P）の塵が59 km/sで突入し、大気中の酸素を発光させて緑色の鮮やかな痕を残します。',
        visualCharacter: '高速59 km/s、三大流星群で最も火球と永続痕が多い華やかな流星群。',
        nakedEyeProtocolTitle: '2027年8月13日 肉眼観察4ステップ',
        nakedEyeProtocol: [
          { step: '1. 月没30分前に観察開始', detail: '下の計算ツールで現地の月没時刻を確認し、前半は体力を温存しましょう。' },
          { step: '2. 夏の天の川と天頂を広く見上げる', detail: '放射点（北東）から45°〜60°離れた天頂付近が最も長い流星を捉えます。' },
          { step: '3. 夏の高原でも防寒と夜露対策', detail: '午前3時ごろは冷え込むため薄手の上着と虫除けを持参。' },
          { step: '4. Stargazing Hubで未明の雲量を確認', detail: '夕立後の高層雲が残らないか出発前に確認。' },
        ],
        faq: [
          { q: '2027年ペルセウス座流星群の月没は何時ごろですか？', a: '日本付近では8月13日午前1時30分〜2時15分ごろに沈み、その後薄明まで暗い空が続きます。' },
          { q: '12日夜と13日夜どちらがおすすめ？', a: '極大は日本時間13日17時20分のため両夜ともほぼ同条件ですが、月没が約45分早い12日夜〜13日未明のほうが暗夜時間が長くおすすめです。' },
        ],
      },
      de: {
        name: 'Perseiden-Meteorschauer',
        shortName: 'Perseiden',
        seoTitle: 'Perseiden 2027: Monduntergang, stündliche OHR & Beobachtungsanalyse',
        metaDescription: 'Quantitative Analyse der Perseiden 2027 (12.–13. Aug., Maximum ~08:20 UTC): warum die 2. Nachthälfte nach Monduntergang 5× mehr Meteore liefert.',
        eyebrow: 'Große Drei Detail-Analyse · 0007 PER · 2027 Taktik',
        h1: 'Perseiden 2027: Monduntergang-Fenster & Quantitative OHR-Analyse',
        answerCapsule: 'Die Perseiden 2027 erreichen ihr Maximum am 13. August gegen 08:20 UTC (ZHR ~100). Obwohl der 86 %-Mond den Abend erhellt, geht er gegen 01:30–02:30 Uhr unter und öffnet 2–3 dunkle Morgenstunden bei höchstem Radianten (40–65 Meteore/h unter Bortle-3-Himmel).',
        verdictTitle: 'Fazit 2027: Abends schlafen, ab Monduntergang beobachten',
        verdictBody: 'Sobald der Mond untergeht, steigt die Grenzgröße um ~1,5 mag — genau dann, wenn Perseus über 60° hoch steht.',
        quantInsightsTitle: 'Quantitative Kernergebnisse',
        quantInsights: [
          '5× mehr Meteore nach Monduntergang (~02:00–04:30 Uhr) gegenüber dem mondhellen Abend.',
          'Höchster Feuerkugel-Anteil (r = 2,0): auffällige grünliche Leuchtspuren durch 59 km/s Eintritt.',
          'Breites ~30-Stunden-Maximum: Auch die Nächte davor und danach lohnen sich bei Wolken.',
        ],
        physicsTitle: 'Komet 109P/Swift-Tuttle & Nachleuchtspuren',
        physicsBody: 'Stammt vom Kometen 109P/Swift-Tuttle. Die 59 km/s schnellen Teilchen regen Sauerstoffatome zum grünen Leuchten (557,7 nm) an.',
        visualCharacter: 'Sehr schnell (59 km/s), hell, häufig blau-grün mit sekundenlangen Nachleuchtspuren.',
        nakedEyeProtocolTitle: '4-Schritte-Taktik für den 12.–13. August 2027',
        nakedEyeProtocol: [
          { step: '1. Wecker auf 30 Min. vor Monduntergang stellen', detail: 'Exakte Monduntergangszeit unten im Rechner prüfen.' },
          { step: '2. Blick 45°–60° vom Perseus weg zum Zenit', detail: 'So kreuzen die längsten Spuren direkt die Sommermilchstraße.' },
          { step: '3. Gegen Sommertau rüsten', detail: 'Unterlage, leichte Jacke und Rotlicht-Modus.' },
          { step: '4. Gewitter-Restwolken in Stargazing Hub prüfen', detail: 'Stündliche Bewölkung für 02:00–05:00 Uhr kontrollieren.' },
        ],
        faq: [
          { q: 'Wann geht der Mond bei den Perseiden 2027 unter?', a: 'Gegen 01:30–02:30 Uhr MESZ in der Nacht vom 12. auf den 13. August.' },
          { q: 'Lohnt sich das Aufbleiben trotz 86 % Mond?', a: 'Unbedingt! Nach Monduntergang stehen 2–3 mondlose Stunden bei maximaler Radiantenhöhe bereit.' },
        ],
      },
      fr: {
        name: 'Pluie de météores des Perséides',
        shortName: 'Perséides',
        seoTitle: 'Perséides 2027 : Coucher de Lune, OHR Horaire & Analyse Œil Nu',
        metaDescription: 'Analyse quantitative des Perséides les 12–13 août 2027 (pic ~08h20 UTC) : fenêtre sombre après le coucher lunaire, courbes OHR et tableaux par ville.',
        eyebrow: 'Analyse des Trois Grands · 0007 PER · Stratégie 2027',
        h1: 'Perséides 2027 : Fenêtre Après Coucher Lunaire & Analyse OHR',
        answerCapsule: 'Les Perséides 2027 culminent le 13 août vers 08h20 UTC (ZHR ~100). La Lune à 86 % gêne la soirée, mais se couche vers 01h30–02h30 heure locale, ouvrant 2 à 3 heures totalement noires au moment où Persée culmine — offrant 40 à 65 météores/h sous un ciel rural Bortle 3.',
        verdictTitle: 'Verdict 2027 : Dormez en début de soirée, observez après 01h30',
        verdictBody: 'Dès le coucher de la Lune, la magnitude limite gagne ~1,5 mag et les taux visibles bondissent d’un facteur 4 à 5.',
        quantInsightsTitle: 'Enseignements quantitatifs',
        quantInsights: [
          'Effet levier après le coucher lunaire : de ~10/h en soirée à 40–65/h entre 02h00 et 04h30.',
          'Championne des bolides (r = 2,0) : traînées vertes rapides à 59 km/s.',
          'Pic large (~30 h) : nuits du 11–12 et 13–14 également productives.',
        ],
        physicsTitle: 'Comète 109P/Swift-Tuttle & traînées vertes',
        physicsBody: 'Les poussières de 109P/Swift-Tuttle ionisent l’oxygène atmosphérique à 59 km/s, créant des traînées persistantes émeraude.',
        visualCharacter: 'Très rapides (59 km/s), brillantes, riches en bolides verts persistants.',
        nakedEyeProtocolTitle: 'Protocole fin de nuit en 4 étapes',
        nakedEyeProtocol: [
          { step: '1. Arrivez 30 min avant le coucher lunaire', detail: 'Vérifiez votre heure exacte dans le calculateur ci-dessous.' },
          { step: '2. Regardez vers le zénith et la Voie Lactée', detail: 'À 45°–60° de Persée pour les plus longues trajectoires.' },
          { step: '3. Prévoyez rosée et fraîcheur nocturne', detail: 'Veste légère, tapis isolant et mode lumière rouge.' },
          { step: '4. Contrôlez les nuages dans Stargazing Hub', detail: 'Surveillez les cirrus résiduels d’orages d’été.' },
        ],
        faq: [
          { q: 'À quelle heure la Lune se couche-t-elle pour les Perséides 2027 ?', a: 'Vers 01h30–02h30 heure locale dans la nuit du 12 au 13 août, libérant 2 à 3 heures sombres avant l’aube.' },
          { q: 'Les Perséides 2027 valent-elles le déplacement ?', a: 'Oui, à condition de cibler la seconde moitié de nuit après le coucher lunaire.' },
        ],
      },
      es: {
        name: 'Lluvia de meteoros Perseidas',
        shortName: 'Perseidas',
        seoTitle: 'Perseidas 2027: Hora Sin Luna, OHR Horario y Análisis a Simple Vista',
        metaDescription: 'Análisis cuantitativo de las Perseidas 2027 (12–13 agosto, pico ~08:20 UTC): ventana oscura tras la puesta lunar, curvas OHR y tabla por ciudades.',
        eyebrow: 'Análisis Tres Grandes · 0007 PER · Estrategia 2027',
        h1: 'Perseidas 2027: Ventana Tras la Puesta Lunar y Análisis OHR',
        answerCapsule: 'Las Perseidas 2027 alcanzan su máximo el 13 de agosto hacia las 08:20 UTC (ZHR ~100). Aunque la Luna al 86 % ilumina el inicio de la noche, se oculta sobre la 01:30–02:30 local, abriendo 2–3 horas completamente oscuras con el radiante en lo más alto (40–65 meteoros/h en cielo rural Bortle 3).',
        verdictTitle: 'Veredicto 2027: Descansa al anochecer y sal al ocultarse la Luna',
        verdictBody: 'Al ponerse la Luna la magnitud límite mejora ~1,5 mag justo cuando Perseo supera los 60°, multiplicando por 4–5 los meteoros visibles.',
        quantInsightsTitle: 'Claves cuantitativas',
        quantInsights: [
          'Salto de 5× tras la puesta lunar: de ~10/h a 40–65/h en la madrugada del 13 de agosto.',
          'Máxima proporción de bólidos (r = 2,0): trazos rápidos de 59 km/s con estelas verdosas.',
          'Núcleo ancho (~30 h): tanto América como Europa disfrutan de excelentes madrugadas.',
        ],
        physicsTitle: 'Cometa 109P/Swift-Tuttle y estelas persistentes',
        physicsBody: 'Partículas del cometa 109P/Swift-Tuttle que entran a 59 km/s excitando átomos de oxígeno en la alta atmósfera.',
        visualCharacter: 'Muy veloces (59 km/s), brillantes y frecuentes bólidos verde-azulados con estela persistente.',
        nakedEyeProtocolTitle: 'Protocolo a simple vista en 4 pasos',
        nakedEyeProtocol: [
          { step: '1. Llega 30 min antes de la puesta lunar', detail: 'Consulta la hora exacta para tu ciudad en la calculadora inferior.' },
          { step: '2. Mira al cenit y la Vía Láctea de verano', detail: 'A 45°–60° de Perseo verás las estelas más largas.' },
          { step: '3. Prepárate para el rocío nocturno', detail: 'Chaqueta ligera, esterilla y modo luz roja.' },
          { step: '4. Comprueba nubes en Stargazing Hub', detail: 'Revisa nubosidad alta hora a hora entre 02:00 y 05:00.' },
        ],
        faq: [
          { q: '¿A qué hora se oculta la Luna en las Perseidas 2027?', a: 'Entre la 01:30 y las 02:30 hora local en la madrugada del 13 de agosto en latitudes medias del norte.' },
          { q: '¿Merecen la pena las Perseidas 2027?', a: 'Sí: esperando a la puesta lunar tendrás 2–3 horas oscuras con alta densidad de bólidos.' },
        ],
      },
      ko: {
        name: '페르세우스자리 유성우',
        shortName: '페르세우스자리',
        seoTitle: '2027 페르세우스자리 유성우 정량 분석: 월몰 반전 & 시간별 OHR',
        metaDescription: '2027년 8월 12~13일 페르세우스자리 유성우(극대 08:20 UTC) 정량 심층 분석: 86% 달이 진 뒤 새벽 2~3시간의 황금 관측창과 육안 OHR.',
        eyebrow: '3대 유성우 정량 분석 · 0007 PER · 2027 새벽 전략',
        h1: '2027 페르세우스자리 유성우: 월몰 반전 창 & 육안 OHR 정량 분석',
        answerCapsule: '2027년 페르세우스자리 유성우는 8월 13일 08:20 UTC(한국 시간 17:20) 극대(ZHR ~100)에 이릅니다. 초저녁엔 86% 달빛이 밝지만 새벽 01:30~02:30경 달이 진 뒤 방사점이 60° 이상 치솟는 2~3시간의 무월광 황금 창이 열려, 암야(Bortle 3)에서 시간당 40~65개를 관측할 수 있습니다.',
        verdictTitle: '2027년 판정: 초저녁은 쉬고 월몰 시각에 알람을 맞추세요',
        verdictBody: '달이 지는 순간 한계등급이 약 1.5등급 회복되며 방사점 고도와 맞물려 유성 수가 초저녁 대비 4~5배 급증합니다.',
        quantInsightsTitle: '정량 모델 핵심 인사이트',
        quantInsights: [
          '월몰 후 5배 반등: 01시 이전 ~8~14개/시 → 02:00~04:30 무월광 구간 ~40~65개/시.',
          '화구 비율 1위(r = 2.0): 59 km/s 고속 유성과 녹색 잔흔이 교외에서도 눈에 띔.',
          '넓은 30시간 피크: 한국은 13일 새벽과 14일 새벽 모두 관측 가능(13일 새벽이 월몰이 더 빠름).',
        ],
        physicsTitle: '스위프트-터틀 혜성과 녹색 잔흔',
        physicsBody: '109P/Swift-Tuttle 혜성의 잔해가 초속 59 km/s로 대기 산소를 이온화하며 밝은 에메랄드빛 흔적을 남깁니다.',
        visualCharacter: '초속 59 km/s의 매우 빠르고 밝은 청록색 화구와 지속 잔흔.',
        nakedEyeProtocolTitle: '2027년 8월 13일 맨눈 관측 4단계',
        nakedEyeProtocol: [
          { step: '1. 월몰 30분 전 현장 도착', detail: '아래 계산기에서 지역 월몰 시각을 확인하세요.' },
          { step: '2. 여름 은하수와 천정 방향 시선', detail: '북동쪽 방사점에서 45°~60° 떨어진 천정이 가장 긴 궤적을 보여줍니다.' },
          { step: '3. 여름 새벽 이슬과 기온 저하 대비', detail: '얇은 바람막이, 돗자리, 모기 기피제와 적색광 모드 준비.' },
          { step: '4. Stargazing Hub에서 새벽 구름량 확인', detail: '소나기 뒤 상층운 잔류 여부를 출발 전 점검하세요.' },
        ],
        faq: [
          { q: '2027년 페르세우스 유성우 달은 몇 시에 지나요?', a: '한국 기준 8월 13일 새벽 01:30~02:15경 서쪽으로 져 동트기 전까지 어두운 밤하늘이 열립니다.' },
          { q: '12일 밤과 13일 밤 중 언제가 더 좋나요?', a: '월몰이 약 45분 빠른 12일 밤~13일 새벽이 무월광 시간이 더 길어 유리합니다.' },
        ],
      },
    },
  },
  {
    slug: 'geminids',
    code: 'GEM',
    iauNumber: '0004 GEM',
    eventSlug: 'geminids-meteor-shower-2026',
    lpmUrl: 'https://lightpollutionmap.app/meteor-shower-visibility/geminids-2026/',
    parentBody: '(3200) Phaethon',
    parentType: 'asteroid',
    activeRange: 'Dec 4 – Dec 17',
    solarLongitudeJ2000: 262.2,
    velocityKmS: 35,
    populationIndexR: 2.6,
    fwhmDisplay: '~36–40 hours (broad asymmetric plateau)',
    radiantConstellationEn: 'Gemini (near Castor & Pollux)',
    primaryYear: 2026,
    primaryModel: {
      code: 'GEM',
      peakUtc: '2026-12-14T14:00:00Z',
      peakZhr: 150,
      populationIndexR: 2.6,
      radiantRaHours: 7.47,
      radiantDecDeg: 33.0,
      fwhmBeforeHours: 24,
      fwhmAfterHours: 14,
    },
    comparisonYear: 2027,
    comparisonModel: {
      code: 'GEM',
      peakUtc: '2027-12-14T20:00:00Z',
      peakZhr: 150,
      populationIndexR: 2.6,
      radiantRaHours: 7.47,
      radiantDecDeg: 33.0,
      fwhmBeforeHours: 24,
      fwhmAfterHours: 14,
    },
    defaultCityLat: 39.9042,
    defaultCityLng: 116.4074,
    defaultCityOffset: 8,
    multiYear: [
      {
        year: 2026,
        peakUtc: '2026-12-14 14:00 UTC',
        moonPct: 25,
        verdict: {
          en: 'PRIME NOW: 25% crescent sets early evening — best Geminids until 2029!',
          zh: '当下必看：25% 峨眉月前半夜早落 — 2029 年前最佳双子座！',
          'zh-tw': '當下必追：25% 眉月早落 — 2029 年前條件最佳雙子座！',
          ja: '今が絶好機：25%の細い月が早没 — 2029年まで最良！',
          de: 'JETZT TOP: 25 %-Sichel geht früh unter — beste Geminiden bis 2029!',
          fr: 'À SAISIR : croissant 25 % couché tôt — meilleures Géminides jusqu’en 2029 !',
          es: 'ÓPTIMA AHORA: luna 25 % oculta temprano — ¡mejores Gemínidas hasta 2029!',
          ko: '지금이 최적기: 25% 초승달 초저녁 월몰 — 2029년까지 최상!',
        },
      },
      {
        year: 2027,
        peakUtc: '2027-12-14 20:00 UTC',
        moonPct: 99,
        verdict: {
          en: 'Severely moon-impacted: 99% Full Moon cuts visible counts by ~75–80%',
          zh: '99% 满月整夜重创：肉眼实看数暴跌 ~75%–80%',
          'zh-tw': '99% 滿月重創：肉眼實看數銳減 ~75%–80%',
          ja: '99%満月で激減：肉眼出現数が約75〜80%減少',
          de: '99 % Vollmond: sichtbare Rate sinkt um ~75–80 %',
          fr: 'Pleine Lune 99 % : taux visible réduit de ~75–80 %',
          es: 'Luna llena 99 %: recorte del ~75–80 % a simple vista',
          ko: '99% 보름달 타격: 육안 관측 수 약 75~80% 급감',
        },
      },
      {
        year: 2028,
        peakUtc: '2028-12-14 02:00 UTC',
        moonPct: 94,
        verdict: {
          en: 'Poor: 94% waxing gibbous stays bright most of the night',
          zh: '较差：94% 盈凸月整夜大部分时段强烈干扰',
          'zh-tw': '偏弱：94% 盈凸月大部分夜間干擾嚴重',
          ja: '条件厳しめ：94%の明るい月が夜の大半を照らす',
          de: 'Schwach: 94 % zunehmender Mond stört fast die ganze Nacht',
          fr: 'Défavorable : Lune gibbeuse à 94 % très gênante',
          es: 'Desfavorable: Luna gibosa al 94 % casi toda la noche',
          ko: '불리: 94% 밝은 달이 밤 대부분 간섭',
        },
      },
    ],
    locales: {
      en: {
        name: 'Geminids Meteor Shower',
        shortName: 'Geminids',
        seoTitle: 'Geminids Meteor Shower 2026 vs 2027: Quantitative Naked-Eye OHR & Moon Impact Analysis',
        metaDescription: 'Systematic naked-eye comparison of Geminids 2026 (Dec 14, dark 25% crescent, ~80–110/hr) vs Geminids 2027 (99% Full Moon, ~15–20/hr): interactive hourly OHR curves, Bortle matrix & global city tables.',
        eyebrow: 'Big Three Quantitative Analysis · 0004 GEM · 2026 vs 2027 Dual-Year Report',
        h1: 'Geminids Meteor Shower: 2026 Dark-Sky Peak vs 2027 Full-Moon Quantitative Analysis',
        answerCapsule: 'The Geminids are Earth’s strongest annual meteor shower (ZHR ~150), but 2026 and 2027 showcase a textbook 5× contrast in naked-eye visibility. On December 14, 2026 (~14:00 UTC), a thin 25% waxing crescent sets in the early evening—unlocking ~75–105 naked-eye meteors/hr under Bortle 3 dark skies (the best Geminids until 2029). One year later, on December 14, 2027 (~20:00 UTC), a 99% Full Moon sits near Gemini all night, slashing rural naked-eye rates to ~14–20/hr.',
        verdictTitle: '2026 vs 2027 Executive Verdict: Why Population Index r = 2.6 Makes Darkness Crucial',
        verdictBody: 'Unlike Perseids (r = 2.0), the Geminids have a steeper magnitude distribution (r = 2.6)—meaning there is a massive reservoir of magnitude +2 to +5 meteors just waiting for dark skies. Under zero moonlight (Dec 14, 2026), that reservoir erupts into a meteor every 35–50 seconds. Under a 99% Full Moon (Dec 14, 2027), losing ~2.1 magnitudes erases ~78% of the shower!',
        quantInsightsTitle: 'Quantitative Takeaways (2026 Dark Peak vs 2027 Full Moon)',
        quantInsights: [
          'Exact 2026 vs 2027 drop: at 40°N Bortle 3, peak naked-eye OHR plunges from ~85–100/hr in Dec 2026 down to ~15–20/hr in Dec 2027—and full-night visible totals drop from ~500+ to ~100.',
          'Early-evening bonus unlike any other shower: Gemini rises by 19:00–20:00 local time and reaches 75°–85° zenithal altitude around 02:00, giving 8–10 continuous usable dark hours in Dec 2026.',
          'Asymmetric activity curve: Geminids climb steadily for ~24 hours before peak, then drop faster over ~14 hours afterward—so the night BEFORE peak is stronger than the night AFTER.',
          'Suburban penalty (Bortle 6): because r = 2.6, moving from Bortle 2 (NELM 6.5) to Bortle 6 (NELM 4.9) cuts counts by ~78%. Driving 45–60 minutes out of city glow triples or quadruples your catch.',
        ],
        physicsTitle: 'Rocky Asteroid (3200) Phaethon & Dense Colorful Trails',
        physicsBody: 'Geminids are the only major shower shed by a rocky "rock-comet" asteroid, (3200) Phaethon, whose scorching orbit plunges within 0.14 AU of the Sun every 1.4 years. Because Geminid meteoroids are denser than fluffy cometary dust and hit Earth at a relatively leisurely 35 km/s, they penetrate deeper into the atmosphere—glowing in crisp white, golden-yellow, and occasional emerald or sapphire hues.',
        visualCharacter: 'Leisurely 35 km/s speed (easy for human eyes to follow!), high density, crisp white/yellow/blue-green colors, and consistent multi-meteor clusters.',
        nakedEyeProtocolTitle: '4-Step Naked-Eye Observing Protocol for the Geminids',
        nakedEyeProtocol: [
          { step: '1. Prioritize Dec 14, 2026 (East Asia evening & North America pre-dawn)', detail: 'In China/Japan/Korea, watch Dec 14 from 21:00 after moonset right through 05:00 Dec 15 (peak ~22:00 CST / 23:00 JST). In North America, watch pre-dawn Dec 14 AND evening Dec 14.' },
          { step: '2. For 2027’s Full Moon night, shield the Moon behind a ridge or wall', detail: 'In Dec 2027, keep the bright Full Moon physically blocked behind a building, cliff, or tree line and face the darkest opposite quadrant to catch magnitude −1 to −3 Geminid fireballs.' },
          { step: '3. Escape city skyglow—every Bortle step matters more here', detail: 'With r = 2.6, improving sky darkness by just 1.0 magnitude multiplies visible Geminids by 2.6×! Use Stargazing Hub’s Light Pollution Map to find the nearest Bortle ≤ 4 clearing.' },
          { step: '4. Look 45°–60° off Castor & Pollux', detail: 'Even when Gemini passes nearly overhead at 02:00, looking slightly away toward Orion, Ursa Major, or Leo reveals longer, slower, colorful streaks.' },
        ],
        faq: [
          { q: 'How many Geminids can I see with the naked eye on December 14, 2026?', a: 'Under Bortle 3 rural dark skies after early moonset, expect ~75–105 meteors per hour around peak (one meteor every ~40 seconds!), and ~20–30/hr from Bortle 6 suburbs.' },
          { q: 'Why are the 2027 Geminids so much weaker than 2026?', a: 'The meteor stream itself is just as strong (ZHR ~150), but December 14, 2027 coincides with a 99% Full Moon sitting near Gemini all night. Because r = 2.6, bright moonlight wipes out ~75–80% of fainter meteors.' },
          { q: 'Can beginners spot Geminids before midnight?', a: 'Yes! Unlike Quadrantids or Eta Aquariids, Gemini rises in the east by 19:00–20:00 local time—making Geminids the best major shower for families and evening observers.' },
          { q: 'When is the next great dark-sky Geminids after 2026?', a: 'Both 2027 (99% Full Moon) and 2028 (94% waxing gibbous) suffer heavy moonlight, so December 2029 is the next comparable dark-sky Geminids after December 2026.' },
          { q: 'Why do Geminid meteors look slower and more colorful than Perseids?', a: 'Geminids enter Earth’s atmosphere at 35 km/s (vs 59 km/s for Perseids) and come from dense rocky asteroid (3200) Phaethon, allowing longer, steadier ablation in yellow, white, and blue-green.' },
        ],
      },
      zh: {
        name: '双子座流星雨',
        shortName: '双子座',
        seoTitle: '双子座流星雨 2026 vs 2027 量化分析：肉眼实看数（OHR）与满月衰减对比',
        metaDescription: '双子座流星雨系统化肉眼深度分析：实测对比 2026 年 12 月 14 日（25%峨眉月暗空，暗空实看 80–105 颗/小时）与 2027 年（99%满月暴跌 80%）的逐小时 OHR 曲线与 Bortle 衰减矩阵。',
        eyebrow: '年度三大流星雨量化分析 · 0004 GEM · 2026 vs 2027 跨年对比',
        h1: '双子座流星雨：2026 暗空巅峰 vs 2027 满月年量化深度分析',
        answerCapsule: '双子座流星雨是地球全年流量最稳定、最强悍的流星雨（ZHR 约 150），而 2026 与 2027 两年将上演教科书级别的 5 倍肉眼落差：2026 年 12 月 14 日（北京时间 22:00 前后极大）仅 25% 峨眉月前半夜即落下，Bortle 3 暗空每小时肉眼实看高达 ~75–105 颗（平均每 40 秒 1 颗！），是 2029 年前条件最好的一次；而一年后的 2027 年 12 月 14 日将撞上 99% 满月整夜高悬，暗空实看骤降至 ~14–20 颗/小时。',
        verdictTitle: '2026 vs 2027 核心定论：亮度指数 r = 2.6 决定了“暗空就是一切”',
        verdictBody: '与亮流星偏多的英仙座（r = 2.0）不同，双子座的亮度指数高达 r = 2.6，意味着它拥有极其庞大的 2–5 等中等及偏暗流星储备。在 2026 年无月暗空下，这些流星全数释放，整夜累计可见轻松突破 500 颗；而在 2027 年 99% 满月下，损失约 2.1 等天光会直接抹掉约 78% 的流量！',
        quantInsightsTitle: '量化模型核心发现（2026 必看 vs 2027 衰减实证）',
        quantInsights: [
          '2026 vs 2027 断崖式差距：以北京/北纬 40° Bortle 3 暗空测算，2026 年峰值肉眼 OHR 约 ~85–100 颗/小时；2027 年满月夜暴跌至 ~15–20 颗/小时，整夜总数从 500+ 颗跌至 ~100 颗。',
          '天黑就能看的“全家友好型”流星雨：双子座辐射点傍晚 19:00–20:00 即升出东方，凌晨 2 点逼近 80° 天顶，2026 年拥有长达 8–10 小时的超长高产暗空。',
          '不对称流量峰（慢升快降）：极大前 24 小时缓慢爬升，极大后约 14 小时迅速回落——因此极大前一夜往往比极大后一夜更精彩。',
          '光污染敏感度极高：r = 2.6 意味着极限星等每提升 1.0 等，你肉眼看到的双子座流星就暴增 2.6 倍！从城郊 Bortle 6 开车 1 小时去 Bortle 3 乡村，观感直接翻 3–4 倍。',
        ],
        physicsTitle: '岩石小行星 (3200) 法厄同与彩色慢流星',
        physicsBody: '双子座是三大流星雨中唯一源自“岩石彗星/小行星” (3200) Phaethon 的流星群，它每 1.4 年就贴近太阳至 0.14 天文单位，高温崩裂出致密的岩石颗粒。这些颗粒密度高于蓬松彗星尘埃，且以较从容的 35 km/s 速度切入大气层，燃烧更充分、划过视野更从容，常呈亮白、金黄甚至蓝绿色彩。',
        visualCharacter: '速度从容（35 km/s，肉眼极易追踪！），密度高、成群结队出现，色彩丰富（亮白、金黄、偶见青绿）。',
        nakedEyeProtocolTitle: '双子座流星雨肉眼 4 步实战法则',
        nakedEyeProtocol: [
          { step: '1. 死守 2026 年 12 月 14 日晚（下一次好条件要等 2029！）', detail: '中国/东亚在 12 月 14 日 21:00 月落后至 15 日凌晨 05:00 全程高能（极大 22:00 北京时间）；2027（99% 满月）和 2028（94% 盈凸月）月害都很重。' },
          { step: '2. 2027 满月夜若仍想看，务必“物理挡月”', detail: '2027 年 12 月 14 日可背对月亮，利用山体、建筑阴影挡住满月直射，只守候亮度超过 -1 等的少数双子座火流星。' },
          { step: '3. 逃离城市光污染的收益在双子座身上最大', detail: '由于 r = 2.6，暗空增益高达指数级；打开天文通 App 光污染地图，找一处 Bortle ≤ 4、视野开阔的营地即可让实看数翻 3 倍。' },
          { step: '4. 避开辐射点直视，兼顾冬季亮星区', detail: '辐射点在双子座北河二附近，仰卧看向距离双子座 45°–60° 的猎户座、大熊座或天顶暗空，能捕捉最长最从容的彩色流星。' },
        ],
        faq: [
          { q: '2026 年 12 月 14 日双子座流星雨肉眼每小时真能看多少颗？', a: '在 Bortle 3 乡村暗空且 21:00 月落后，后半夜辐射点高挂时每小时肉眼实看约 75–105 颗（平均不到 1 分钟 1 颗）；在 Bortle 6 城市近郊约 20–30 颗/小时。' },
          { q: '2027 年双子座流星雨为什么比 2026 差这么多？', a: '流星群本身依然很强（ZHR ~150），但 2027 年 12 月 14 日正好撞上 99% 满月整夜悬在双子座附近，天光变亮约 2.1 星等，直接吞没了约 75%–80% 的中等和暗流星。' },
          { q: '错过了 2026 双子座，下一次无月双子座要等到哪一年？', a: '2027 年（99% 满月）和 2028 年（94% 盈凸月）都受强月光干扰，下一次接近 2026 水平的无月双子座要等到 2029 年 12 月！' },
          { q: '双子座流星雨前半夜能看到吗？', a: '完全可以！双子座晚上 19:00–20:00 就升出东方，21:00 以后就有稳定流星，是三大流星雨里最适合带家人孩子上半夜观看的一场。' },
          { q: '为什么双子座流星看起来比英仙座慢、颜色更丰富？', a: '双子座入大气速度仅 35 km/s（英仙座 59 km/s），且母体 (3200) 法厄同碎屑更致密，因此在空中划行时间更长、肉眼更容易看清白/黄/青绿色彩。' },
        ],
      },
      'zh-tw': {
        name: '雙子座流星雨',
        shortName: '雙子座',
        seoTitle: '雙子座流星雨 2026 vs 2027 量化分析：肉眼 OHR 與滿月衰減對比',
        metaDescription: '雙子座流星雨 2026 暗空巔峰（25% 眉月，每小時 75–105 顆）vs 2027 滿月重創（99% 滿月銳減 80%）系統化肉眼分析。',
        eyebrow: '三大流星雨量化分析 · 0004 GEM · 2026 vs 2027 跨年對比',
        h1: '雙子座流星雨：2026 暗空巔峰 vs 2027 滿月量化分析',
        answerCapsule: '雙子座流星雨為全年最強主力（ZHR ~150），但 2026 與 2027 呈 5 倍肉眼落差：2026 年 12 月 14 日僅 25% 眉月早落，暗空實看可達每小時 75–105 顆（2029 年前最優）；2027 年 12 月 14 日強碰 99% 滿月，實看驟降至每小時 14–20 顆。',
        verdictTitle: '2026 vs 2027 結論：把握 2026，下一次好年要等 2029',
        verdictBody: '雙子座亮度指數高達 r = 2.6，中等偏暗流星極多；無月夜能爆發每分鐘 1–2 顆的盛宴，滿月夜則流失近八成。',
        quantInsightsTitle: '量化模型核心重點',
        quantInsights: [
          '2026 vs 2027 落差達 5 倍：Bortle 3 峰值由 ~85–100 顆/時跌至 ~15–20 顆/時。',
          '入夜即可看：雙子座晚間 19:00–20:00 即東升，對親子與前半夜觀星最友善。',
          '慢升快降不對稱峰值：極大前一夜表現優於極大後一夜。',
        ],
        physicsTitle: '母體小行星 (3200) 法厄同與視覺特徵',
        physicsBody: '源自岩石小行星 (3200) Phaethon，碎屑緻密、速度從容（35 km/s），色彩豐富清晰。',
        visualCharacter: '中慢速（35 km/s）、成群頻現、常見亮白與金黃色澤。',
        nakedEyeProtocolTitle: '肉眼觀測 4 步驟',
        nakedEyeProtocol: [
          { step: '1. 把握 2026 年 12 月 14 日晚至 15 日凌晨', detail: '21:00 月落後一路高產至天亮。' },
          { step: '2. 2027 滿月夜善用地形遮蔽月光', detail: '背對滿月專注捕捉亮火流星。' },
          { step: '3. 逃離光害效益最大化', detail: 'r = 2.6 使每降低一級光害都能換來倍數級流星增量。' },
          { step: '4. 視線偏離雙子座 45°–60°', detail: '面向天頂與獵戶座方向可看最長尾跡。' },
        ],
        faq: [
          { q: '2026 與 2027 雙子座差多少？', a: '2026 無月暗空可看每小時 75–105 顆；2027 遭 99% 滿月淹沒降至約 14–20 顆。' },
          { q: '下次無月雙子座要等多久？', a: '2027 與 2028 皆受亮月干擾，下一次絕佳年份要等到 2029 年 12 月。' },
        ],
      },
      ja: {
        name: 'ふたご座流星群',
        shortName: 'ふたご座',
        seoTitle: 'ふたご座流星群 2026 vs 2027 定量分析：肉眼OHRと満月減衰比較',
        metaDescription: '年間最大のふたご座流星群を2026年（25%細い月・暗空75〜105個/時）と2027年（99%満月・約80%減）で定量比較。時間別OHR・Bortle減衰表付き。',
        eyebrow: '三大流星群 定量分析 · 0004 GEM · 2026 vs 2027 比較',
        h1: 'ふたご座流星群：2026年暗夜ピーク vs 2027年満月 定量分析',
        answerCapsule: '年間最大のふたご座流星群（ZHR約150）は、2026年と2027年で肉眼出現数に約5倍の差が生じます。2026年12月14日（日本時間23時極大）は細い月が早めに沈み、暗い空では1時間あたり75〜105個という2029年まで最良の条件。一方、2027年12月14日は99%の満月が一晩中照らし14〜20個/時へ急減します。',
        verdictTitle: '2026 vs 2027 の結論：光度比 r = 2.6 が生む明暗',
        verdictBody: 'ふたご座は暗い流星も豊富（r = 2.6）なため、月明かりや光害の影響を強く受けます。2026年12月14日を逃すと、次の無月好条件は2029年まで訪れません。',
        quantInsightsTitle: 'OHR定量モデルの重要ポイント',
        quantInsights: [
          '2026年 vs 2027年で約5倍差：Bortle 3ピークが約85〜100個/時から15〜20個/時へ低下。',
          '宵から見やすい放射点：19〜20時には東に昇り、深夜2時には天頂近くへ達します。',
          '非対称なピーク：極大前は緩やかに増加し、極大後は急減するため前夜が有利。',
        ],
        physicsTitle: '母天体小惑星ファエトン(3200)と見え方',
        physicsBody: '岩石質小惑星 (3200) Phaethon 由来の高密度粒子が35 km/sと比較的ゆっくり突入するため、白・黄・青緑の鮮やかな流星をじっくり目で追えます。',
        visualCharacter: '35 km/sの中速で見やすく、色彩豊かで出現が安定しています。',
        nakedEyeProtocolTitle: '肉眼観察4ステップ',
        nakedEyeProtocol: [
          { step: '1. 2026年12月14日夜（21時〜翌朝）を最優先', detail: '2027・2028年は明るい月が続くため2026年が絶好機。' },
          { step: '2. 2027年満月夜は月を建物や木陰で遮る', detail: '明るい火球狙いに切り替えて観察しましょう。' },
          { step: '3. 光害を避けるほど劇的に増加', detail: 'r = 2.6 のため、1等級暗い場所へ移動するだけで2.6倍増えます。' },
          { step: '4. 放射点から45°〜60°離れて見上げる', detail: 'オリオン座や天頂方向を広く眺めましょう。' },
        ],
        faq: [
          { q: '2026年12月14日のふたご座は1時間に何個見えますか？', a: '暗い空（Bortle 3）の深夜は75〜105個/時、郊外（Bortle 6）でも20〜30個/時が期待できます。' },
          { q: '次の好条件ふたご座流星群は何年ですか？', a: '2027年（満月99%）・2028年（94%）は月明かりが強いため、次は2029年12月になります。' },
        ],
      },
      de: {
        name: 'Geminiden-Meteorschauer',
        shortName: 'Geminiden',
        seoTitle: 'Geminiden 2026 vs. 2027: Quantitative OHR- & Vollmond-Analyse',
        metaDescription: 'Systematischer Vergleich der Geminiden 2026 (14. Dez., 25 %-Sichel, ~80–100/h) vs. 2027 (99 % Vollmond, ~15–20/h) inkl. OHR-Kurven & Bortle-Tabelle.',
        eyebrow: 'Große Drei Detail-Analyse · 0004 GEM · 2026 vs. 2027',
        h1: 'Geminiden: Dunkles Maximum 2026 vs. Vollmond-Jahr 2027 im Vergleich',
        answerCapsule: 'Die Geminiden sind der stärkste jährliche Meteorschauer (ZHR ~150), zeigen aber 2026 vs. 2027 einen 5-fachen Kontrast: Am 14. Dez. 2026 geht die 25 %-Sichel früh unter (~75–105 Meteore/h bei Bortle 3 — beste Geminiden bis 2029). Am 14. Dez. 2027 reduziert der 99 %-Vollmond die sichtbare Rate auf ~14–20/h.',
        verdictTitle: 'Fazit: Warum r = 2,6 dunkle Nächte entscheidend macht',
        verdictBody: 'Der steilere Populationsindex r = 2,6 bedeutet enorm viele mittlere Meteore — perfekt ohne Mond (2026), aber ~78 % Verlust bei Vollmond (2027).',
        quantInsightsTitle: 'Quantitative Kernergebnisse',
        quantInsights: [
          'Faktor 5 Unterschied zwischen Dez. 2026 (~85–100/h) und Dez. 2027 (~15–20/h) unter Bortle 3.',
          'Abendfreundlich: Zwillinge gehen schon ab 19–20 Uhr auf und kulminieren fast im Zenit.',
          'Lichtverschmutzung schlägt voll durch: 1 mag dunklerer Himmel bringt 2,6× mehr Geminiden.',
        ],
        physicsTitle: 'Asteroid (3200) Phaethon & bunte Spuren',
        physicsBody: 'Einziger Hauptschauer eines felsigen Asteroiden ((3200) Phaethon); dichte Partikel mit moderaten 35 km/s erzeugen gut verfolgbare gelb-weiße und grünliche Meteore.',
        visualCharacter: 'Angenehme 35 km/s, sehr hohe Dichte, farbig und familienfreundlich schon vor Mitternacht.',
        nakedEyeProtocolTitle: '4-Schritte-Leitfaden',
        nakedEyeProtocol: [
          { step: '1. Unbedingt 14. Dez. 2026 nutzen', detail: '2027 (99 %) und 2028 (94 %) leiden unter starkem Mondlicht.' },
          { step: '2. 2027 den Vollmond physisch abschatten', detail: 'Rücken zum Mond, Fokus auf helle Feuerkugeln.' },
          { step: '3. Aus dem Stadtlicht herausfahren', detail: 'Bortle ≤ 4 vervielfacht die sichtbare Rate.' },
          { step: '4. 45°–60° neben den Zwillingen blicken', detail: 'Richtung Orion oder Zenit für lange Spuren.' },
        ],
        faq: [
          { q: 'Wann kommen nach 2026 wieder dunkle Geminiden?', a: 'Erst im Dezember 2029, da 2027 (99 %) und 2028 (94 %) sehr hellen Mond haben.' },
          { q: 'Wie viele Geminiden sieht man 2027 trotz Vollmond?', a: 'Etwa 14–20 hellere Meteore pro Stunde unter ländlichem Himmel statt 80–100 in einer dunklen Nacht.' },
        ],
      },
      fr: {
        name: 'Pluie de météores des Géminides',
        shortName: 'Géminides',
        seoTitle: 'Géminides 2026 vs 2027 : Analyse Quantitative OHR & Impact Pleine Lune',
        metaDescription: 'Comparaison quantitative des Géminides 2026 (14 déc., ciel noir ~80–100/h) vs 2027 (Pleine Lune 99 %, ~15–20/h) avec courbes horaires et matrice Bortle.',
        eyebrow: 'Analyse des Trois Grands · 0004 GEM · Comparatif 2026 vs 2027',
        h1: 'Géminides : Pic Noir 2026 vs Pleine Lune 2027 — Analyse Quantitative',
        answerCapsule: 'Plus puissant essaim annuel (ZHR ~150), les Géminides affichent un écart de 5× entre 2026 et 2027 : le 14 déc. 2026 (croissant 25 % couché tôt) offre 75 à 105 météores/h sous Bortle 3 (les meilleures jusqu’en 2029), alors que la Pleine Lune (99 %) du 14 déc. 2027 chute le taux à ~14–20/h.',
        verdictTitle: 'Verdict : l’indice r = 2,6 rend l’obscurité décisive',
        verdictBody: 'Avec r = 2,6, la perte de ~2,1 mag due à la Pleine Lune de 2027 efface ~78 % des météores faibles à moyens.',
        quantInsightsTitle: 'Enseignements quantitatifs',
        quantInsights: [
          'Facteur 5 entre 2026 (~85–100/h) et 2027 (~15–20/h) sous ciel rural.',
          'Visible dès le soir (19h–20h) et presque au zénith vers 02h00.',
          'Chaque magnitude gagnée hors de la ville multiplie les Géminides par 2,6×.',
        ],
        physicsTitle: 'Astéroïde (3200) Phaéton & traînées colorées',
        physicsBody: 'Seul grand essaim issu d’un astéroïde rocheux ((3200) Phaéton), produisant des météores denses, relativement lents (35 km/s) et colorés.',
        visualCharacter: 'Vitesse modérée (35 km/s), faciles à suivre à l’œil nu, teintes blanc, or et bleu-vert.',
        nakedEyeProtocolTitle: 'Protocole œil nu en 4 étapes',
        nakedEyeProtocol: [
          { step: '1. Saisissez le 14 déc. 2026', detail: '2027 (99 %) et 2028 (94 %) seront très éclairées par la Lune.' },
          { step: '2. En 2027, masquez la Pleine Lune derrière un obstacle', detail: 'Cherchez les bolides les plus lumineux à l’opposé de la Lune.' },
          { step: '3. Éloignez-vous de la pollution lumineuse', detail: 'Un ciel Bortle ≤ 4 triple ou quadruple le total nocturne.' },
          { step: '4. Regardez à 45°–60° des Gémeaux', detail: 'Vers Orion ou le zénith pour les plus belles traînées.' },
        ],
        faq: [
          { q: 'Quand reviendront des Géminides sans Lune après 2026 ?', a: 'En décembre 2029 — 2027 et 2028 subissent toutes deux une Lune quasi pleine.' },
          { q: 'Peut-on observer les Géminides avant minuit ?', a: 'Oui, le radiant se lève dès 19h–20h locale, idéal dès le début de soirée.' },
        ],
      },
      es: {
        name: 'Lluvia de meteoros Gemínidas',
        shortName: 'Gemínidas',
        seoTitle: 'Gemínidas 2026 vs 2027: Análisis Cuantitativo OHR e Impacto Lunar',
        metaDescription: 'Comparativa cuantitativa a simple vista de Gemínidas 2026 (14 dic., luna 25 %, ~80–100/h) vs 2027 (Luna llena 99 %, ~15–20/h) con curvas OHR y tabla Bortle.',
        eyebrow: 'Análisis Tres Grandes · 0004 GEM · Comparativa 2026 vs 2027',
        h1: 'Gemínidas: Pico Oscuro 2026 vs Luna Llena 2027 — Análisis Cuantitativo',
        answerCapsule: 'Las Gemínidas son la lluvia más intensa del año (ZHR ~150), con una diferencia de 5× entre 2026 y 2027: el 14 dic. 2026 (luna 25 % que se oculta temprano) brinda 75–105 meteoros/h bajo cielo Bortle 3 (las mejores hasta 2029), mientras la Luna llena del 14 dic. 2027 (99 %) reduce la cuenta a ~14–20/h.',
        verdictTitle: 'Veredicto: el índice r = 2,6 hace decisiva la oscuridad',
        verdictBody: 'Con r = 2,6, perder ~2,1 magnitudes por la Luna llena de 2027 elimina cerca del 78 % de los meteoros visibles.',
        quantInsightsTitle: 'Claves cuantitativas',
        quantInsights: [
          'Caída de 5× entre 2026 (~85–100/h) y 2027 (~15–20/h) en cielo rural.',
          'Aptas desde temprano (19:00–20:00) y casi en el cenit hacia las 02:00.',
          'Cada magnitud ganada lejos de la ciudad multiplica por 2,6× los meteoros visibles.',
        ],
        physicsTitle: 'Asteroide (3200) Faetón y meteoros coloridos',
        physicsBody: 'Única gran lluvia originada por un asteroide rocoso ((3200) Phaethon); sus partículas densas entran a 35 km/s generando trazos pausados y coloridos.',
        visualCharacter: 'Velocidad moderada (35 km/s), muy abundantes y en tonos blanco, dorado y azul-verde.',
        nakedEyeProtocolTitle: 'Protocolo a simple vista en 4 pasos',
        nakedEyeProtocol: [
          { step: '1. Prioriza el 14 dic. 2026', detail: 'Tanto 2027 (99 %) como 2028 (94 %) tendrán fuerte luz lunar.' },
          { step: '2. En 2027, bloquea la Luna tras un muro o colina', detail: 'Concéntrate en capturar bólidos brillantes.' },
          { step: '3. Huye de la luz urbana', detail: 'Bortle ≤ 4 triplica o cuadruplica tus avistamientos.' },
          { step: '4. Mira a 45°–60° de Géminis', detail: 'Hacia Orión o el cenit para estelas más largas.' },
        ],
        faq: [
          { q: '¿Cuándo volverán unas Gemínidas sin Luna tras 2026?', a: 'Hasta diciembre de 2029, ya que 2027 y 2028 coinciden con Luna casi llena.' },
          { q: '¿Se ven las Gemínidas antes de medianoche?', a: 'Sí, el radiante sale hacia las 19:00–20:00, ideal para observar en familia.' },
        ],
      },
      ko: {
        name: '쌍둥이자리 유성우',
        shortName: '쌍둥이자리',
        seoTitle: '쌍둥이자리 유성우 2026 vs 2027 정량 분석: 육안 OHR & 보름달 감쇠 비교',
        metaDescription: '쌍둥이자리 유성우 2026년(12/14 초승달 25%, 암야 75~105개/시) vs 2027년(99% 보름달 80% 급감) 정량 비교: 시간별 OHR 곡선 및 보틀 감쇠표.',
        eyebrow: '3대 유성우 정량 분석 · 0004 GEM · 2026 vs 2027 비교',
        h1: '쌍둥이자리 유성우: 2026 암야 절정 vs 2027 보름달 정량 분석',
        answerCapsule: '연간 최강 유성우인 쌍둥이자리(ZHR ~150)는 2026년과 2027년 사이 약 5배의 육안 격차를 보입니다. 2026년 12월 14일(한국 시간 23시 극대)은 25% 초승달이 일찍 져 암야에서 시간당 75~105개(2029년까지 최상!)가 쏟아지지만, 2027년 12월 14일은 99% 보름달로 시간당 14~20개 수준으로 급감합니다.',
        verdictTitle: '2026 vs 2027 판정: 광도 지수 r = 2.6이 어둠을 절대적으로 만든다',
        verdictBody: '중간~어두운 유성 비중이 높은 쌍둥이자리(r = 2.6)는 보름달의 ~2.1등급 밝기 손실에 약 78%가 사라집니다.',
        quantInsightsTitle: '정량 모델 핵심 인사이트',
        quantInsights: [
          '2026 vs 2027 5배 격차: Bortle 3 피크 ~85~100개/시 → ~15~20개/시.',
          '초저녁부터 관측 가능: 19~20시면 동쪽에서 떠올라 가족 관측에 최적.',
          '광공해 민감도 최고: 어두운 곳으로 1등급만 개선해도 유성이 2.6배 증가.',
        ],
        physicsTitle: '소행성 (3200) 파에톤과 다채로운 유성',
        physicsBody: '암석 소행성 (3200) 파에톤 기원의 밀도 높은 입자가 초속 35 km/s로 진입해 눈으로 따라가기 좋고 흰색·금색·청록색 빛깔을 띱니다.',
        visualCharacter: '여유로운 속도(35 km/s), 높은 밀도, 다채로운 색상.',
        nakedEyeProtocolTitle: '맨눈 관측 4단계',
        nakedEyeProtocol: [
          { step: '1. 2026년 12월 14일 밤을 절대 놓치지 마세요', detail: '2027(99%)·2028(94%) 모두 달빛이 강해 다음 최적기는 2029년입니다.' },
          { step: '2. 2027년 보름달 밤엔 건물·산으로 달을 가리기', detail: '밝은 화구 중심으로 관측 전략을 바꾸세요.' },
          { step: '3. 도심 불빛 벗어나기', detail: 'Bortle 4 이하로 이동하면 관측 수가 3~4배 늘어납니다.' },
          { step: '4. 쌍둥이자리에서 45°~60° 비켜 보기', detail: '오리온자리·천정 방향에서 가장 긴 궤적이 나타납니다.' },
        ],
        faq: [
          { q: '2026년 쌍둥이자리를 놓치면 다음 무월광 최적기는 언제인가요?', a: '2027년(99%)과 2028년(94%) 모두 달빛이 강해 2029년 12월까지 기다려야 합니다.' },
          { q: '자정 전에도 쌍둥이자리 유성우를 볼 수 있나요?', a: '네, 저녁 7~8시면 방사점이 떠올라 밤 9시 이후부터 꾸준히 관측됩니다.' },
        ],
      },
    },
  },
];

export function getBigThreeBySlug(slug: string): BigThreeShowerProfile | undefined {
  return BIG_THREE_SHOWERS.find((s) => s.slug === slug);
}

export function bigThreeAlternateLinks(slug: BigThreeSlug) {
  return toolHreflangAlternates(`/meteor-showers/${slug}/`, TOOL_LOCALES);
}

/**
 * Generates clean, quantitative, AI-citable Markdown for /meteor-showers/[slug].md
 */
export function buildBigThreeMarkdown(shower: BigThreeShowerProfile): string {
  const en = shower.locales.en;
  const citySnaps = computeGlobalCitySnapshots(shower.primaryModel);
  const bortleMatrix = computeBortleComparisonMatrix(
    shower.primaryModel,
    shower.defaultCityLat,
    shower.defaultCityLng,
    shower.defaultCityOffset
  );

  const cityTable = citySnaps.map(({ city, rural, suburban }) => {
    const win = rural.bestWindowStartLocal && rural.bestWindowEndLocal
      ? `${rural.bestWindowStartLocal}–${rural.bestWindowEndLocal}`
      : 'Low/Poor';
    const moonStr = rural.moonSetLocal ? `Sets ${rural.moonSetLocal}` : rural.moonRiseLocal ? `Rises ${rural.moonRiseLocal}` : `${rural.peakMoonIllumPct}%`;
    return `| ${CITY_NAMES[city.id]!.en} (${city.tzLabel}) | ${rural.peakLocalDate} ${rural.peakLocalTime} | ${win} | ${moonStr} | ${rural.maxRadiantAltDuringDarkDeg}° | ~${rural.maxOhrPerHour}/hr (~${rural.estimatedNightTotal} night) | ~${suburban.maxOhrPerHour}/hr |`;
  });

  const bortleTable = bortleMatrix.map(
    (row) =>
      `| Bortle ${row.bortle} | ${row.nelm} mag | ${row.sqm} | ~${row.maxOhrPerHour}/hr | ~${row.estimatedNightTotal} | ${row.avgMinutesPerMeteor ? `1 every ${row.avgMinutesPerMeteor} min` : '—'} | ${row.retentionPercent}% |`
  );

  let dualYearSection = '';
  if (shower.comparisonYear && shower.comparisonModel) {
    const c1 = computeShowerNightForecast({
      shower: shower.primaryModel,
      lat: shower.defaultCityLat,
      lng: shower.defaultCityLng,
      utcOffsetHours: shower.defaultCityOffset,
      bortle: 3,
    });
    const c2 = computeShowerNightForecast({
      shower: shower.comparisonModel,
      lat: shower.defaultCityLat,
      lng: shower.defaultCityLng,
      utcOffsetHours: shower.defaultCityOffset,
      bortle: 3,
    });
    dualYearSection = `
## ${shower.primaryYear} vs ${shower.comparisonYear} Side-by-Side Quantitative Comparison (40°N, Bortle 3 Rural)

| Metric | ${shower.primaryYear} | ${shower.comparisonYear} |
| :--- | :---: | :---: |
| Peak UTC | ${shower.primaryModel.peakUtc} | ${shower.comparisonModel.peakUtc} |
| Moon Illumination at Peak | ${c1.peakMoonIllumPct}% | ${c2.peakMoonIllumPct}% |
| Peak Naked-Eye OHR (Bortle 3) | ~${c1.maxOhrPerHour}/hr | ~${c2.maxOhrPerHour}/hr |
| Estimated Full-Night Naked-Eye Total | ~${c1.estimatedNightTotal} meteors | ~${c2.estimatedNightTotal} meteors |
| Average Wait at Peak | ${c1.avgMinutesPerMeteorAtPeak ? `1 every ${c1.avgMinutesPerMeteorAtPeak} min` : '—'} | ${c2.avgMinutesPerMeteorAtPeak ? `1 every ${c2.avgMinutesPerMeteorAtPeak} min` : '—'} |
| Naked-Eye Score | ${c1.nakedEyeScore}/100 | ${c2.nakedEyeScore}/100 |
`;
  }

  return `# ${en.h1}

Canonical URL: ${siteUrl}/meteor-showers/${shower.slug}/
Parent Hub: ${siteUrl}/meteor-showers/
IAU Code: ${shower.iauNumber} | Parent Body: ${shower.parentBody}
Data Source: IMO J2000 Calendar & Stargazing Hub Naked-Eye OHR Model
Last Verified: 2026-12-09

## Direct Answer Summary

${en.answerCapsule}

## Key Scientific & Physical Parameters

- **Active Period**: ${shower.activeRange}
- **${shower.primaryYear} Peak (UTC)**: ${shower.primaryModel.peakUtc} (Solar Longitude $\\lambda_\\odot = ${shower.solarLongitudeJ2000}^\\circ$ J2000)
- **Nominal ZHR**: ${shower.primaryModel.peakZhr}/hr
- **Peak Width (FWHM)**: ${shower.fwhmDisplay}
- **Atmospheric Entry Speed ($V_\\infty$)**: ${shower.velocityKmS} km/s
- **Population Index ($r$)**: ${shower.populationIndexR}
- **Radiant Coordinates**: RA ${shower.primaryModel.radiantRaHours}h, Dec ${shower.primaryModel.radiantDecDeg >= 0 ? '+' : ''}${shower.primaryModel.radiantDecDeg}° (${shower.radiantConstellationEn})
- **Visual Character**: ${en.visualCharacter}
${dualYearSection}
## Global Reference Cities — ${shower.primaryYear} Naked-Eye Forecast

| City (Local TZ) | Peak Local Time | Best Dark Window | Moon Timing | Max Dark Radiant Alt | Rural OHR (Bortle 3) | Suburban OHR (Bortle 6) |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: |
${cityTable.join('\n')}

## Light Pollution Attenuation Matrix (Bortle 2–8, ${shower.primaryYear})

| Sky Class | Zenith NELM | Approx. SQM | Peak Naked-Eye OHR | Est. Night Total | Wait Between Meteors | % of Dark Sky |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
${bortleTable.join('\n')}

## Quantitative Takeaways

${en.quantInsights.map((q) => `- ${q}`).join('\n')}

## Multi-Year Moonlight Outlook (2026–2028)

${shower.multiYear.map((y) => `- **${y.year}** (${y.peakUtc}, Moon ${y.moonPct}%): ${y.verdict.en}`).join('\n')}

## 4-Step Naked-Eye Observing Protocol

${en.nakedEyeProtocol.map((s) => `- **${s.step}**: ${s.detail}`).join('\n')}

## Parent Body & Physical Origin

${en.physicsBody}

## Frequently Asked Questions

${en.faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Related Tools & Resources

- 2027 Complete Meteor Showers Overview: ${siteUrl}/meteor-showers/
- Live Satellite Light Pollution Meteor Calculator: ${shower.lpmUrl}
- Stargazing Hub App (hourly clouds, seeing, Red Light Mode, meteor alerts): ${siteUrl}
`;
}
