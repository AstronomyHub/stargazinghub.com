import { siteUrl, websiteLocales } from './appKnowledge';
import { compassContent, compassPath } from './compassContent';

export interface CompassExtra {
  toolsEyebrow: string;
  toolsTitle: string;
  toolsDesc: string;
  toolsCta: string;
  faqTitle: string;
  faqs: Array<{ q: string; a: string }>;
}

export function compassToolsPath(lang: string): string {
  if (['zh', 'zh-tw', 'ja', 'de', 'fr', 'es', 'ko'].includes(lang)) {
    return `/${lang}/compass-altimeter/tools/`;
  }
  return '/compass-altimeter/tools/';
}

export const compassToolsAlternateLinks: Array<{ hreflang: string; path: string }> = [
  { hreflang: 'x-default', path: '/compass-altimeter/tools/' },
  { hreflang: 'en', path: '/compass-altimeter/tools/' },
  { hreflang: 'zh-Hans', path: '/zh/compass-altimeter/tools/' },
  { hreflang: 'zh-Hant', path: '/zh-tw/compass-altimeter/tools/' },
  { hreflang: 'ja', path: '/ja/compass-altimeter/tools/' },
  { hreflang: 'de', path: '/de/compass-altimeter/tools/' },
  { hreflang: 'fr', path: '/fr/compass-altimeter/tools/' },
  { hreflang: 'es', path: '/es/compass-altimeter/tools/' },
  { hreflang: 'ko', path: '/ko/compass-altimeter/tools/' },
];

const en: CompassExtra = {
  toolsEyebrow: 'Free Web Calculators',
  toolsTitle: 'Altitude, Barometer & Sun/Moon Field Calculators',
  toolsDesc:
    'Convert barometric pressure to altitude, check water boiling point and relative oxygen at mountain elevations, preview Sun/Moon azimuth and shadow direction on a compass dial, or convert decimal coordinates to DMS right in your browser.',
  toolsCta: 'Open Interactive Field Tools',
  faqTitle: 'Frequently Asked Questions',
  faqs: [
    {
      q: 'Does Compass Altimeter work offline without cell signal?',
      a: 'Yes. GPS coordinates, barometric pressure altitude, magnetic compass bearings, and Sun/Moon azimuth & elevation calculations all run offline on your device—no cellular data required in mountains or dark-sky parks.',
    },
    {
      q: 'Why combine GPS altitude with a barometric pressure sensor?',
      a: 'GPS gives an absolute reference above sea level, while a barometer responds instantly to small vertical steps (often under 1 meter) without GPS vertical jitter. Fusing both gives smoother ascent/descent tracking and real-time accuracy feedback.',
    },
    {
      q: 'What is the difference between True North and Magnetic North?',
      a: 'Magnetic North follows Earth’s shifting magnetic field, whereas True North points toward the geographic North Pole. Compass Altimeter supports switching between both so your Sun, Moon and topographic map bearings line up accurately.',
    },
    {
      q: 'How do landscape photographers use Sun & Moon azimuth and Golden Hour?',
      a: 'Knowing exact Sun or Moon azimuth tells you which ridge faces warm front-light versus dramatic rim-light or silhouette, and whether the Moon rises directly behind a peak at blue hour.',
    },
    {
      q: 'Is Compass Altimeter free and does it track my location in the background?',
      a: 'Compass Altimeter is free on iOS and Android. Location is accessed only while you actively use the app for altitude and astronomical calculations—there is no background tracking.',
    },
  ],
};

const zh: CompassExtra = {
  toolsEyebrow: '免费在线户外工具',
  toolsTitle: '海拔气压换算、日月方位与坐标转换器',
  toolsDesc:
    '无需下载即可在浏览器中换算气压与海拔、估算高原沸点与相对含氧量、查看任意地点的太阳/月亮方位角与影子方向，以及十进制度与度分秒（DMS）坐标互转。',
  toolsCta: '打开在线户外工具箱',
  faqTitle: '常见问题',
  faqs: [
    {
      q: '海拔指南针在高原或山里没有手机信号时能用吗？',
      a: '可以。GPS 定位、气压计高度测量、电子罗盘指向以及太阳和月亮的方位角/高度角计算全部在手机本地离线运行，徒步进山无信号也能正常测海拔和看方位。',
    },
    {
      q: '为什么需要把 GPS 和气压计融合起来测海拔？',
      a: 'GPS 海拔适合确定绝对高度基准，但垂直方向容易有几米到十几米的跳动；气压计对几米甚至几十厘米的爬升变化非常敏感。两者融合后，既能稳住绝对海拔，又能顺滑记录累计爬升与下降。',
    },
    {
      q: '真北和磁北有什么区别，户外看太阳或地图该选哪个？',
      a: '磁北是磁针指向的方向，受当地磁偏角影响；真北指向地理北极，与地图经线和日月方位角一致。使用日出日落方位或等高线地图对照时建议开启真北。',
    },
    {
      q: '风光摄影师怎么用它规划日照金山和蓝调机位？',
      a: '先看黄金时刻和蓝色时刻的具体时间，再对照太阳方位角与罗盘方向，就能提前判断哪座山脊是顺光、侧逆光还是逆光剪影，以及月亮会不会从山峰背后升起。',
    },
    {
      q: '这款 App 免费吗？会后台持续收集定位吗？',
      a: 'iOS 与 Android 均免费使用。定位仅在你打开 App 计算海拔和日月位置时读取，不做后台持续定位追踪，偏好设置只保留在本地设备上。',
    },
  ],
};

const zhTw: CompassExtra = {
  toolsEyebrow: '免費線上戶外工具',
  toolsTitle: '海拔氣壓換算、日月方位與座標轉換器',
  toolsDesc:
    '直接在瀏覽器換算氣壓與海拔高度、查看高山沸點與相對含氧量、預覽任意地點的太陽/月亮方位角與影子方向，並進行十進位與度分秒（DMS）座標互轉。',
  toolsCta: '開啟線上戶外工具箱',
  faqTitle: '常見問題',
  faqs: [
    {
      q: '沒有行動網路訊號時，海拔指南針還能使用嗎？',
      a: '可以。GPS 座標、氣壓計海拔、羅盤方位以及太陽與月亮仰角/方位角計算都在裝置本機離線執行，在高山或偏遠步道無訊號也能正常使用。',
    },
    {
      q: '為什麼要將 GPS 與氣壓計融合測量海拔？',
      a: 'GPS 提供絕對海平面基準但垂直讀數容易波動，氣壓計則能敏銳捕捉微小的爬升變化。兩者融合可同時兼顧準確度與穩定的爬升/下降追蹤。',
    },
    {
      q: '真北與磁北有什麼差別？',
      a: '磁北受各地磁偏角影響，真北則對齊地理北極與天文方位角。規劃日月軌跡與對照等高線地圖時建議切換為真北。',
    },
    {
      q: '風景攝影師如何用它規劃日照金山與黃金時刻機位？',
      a: '結合黃金/藍色時刻與太陽方位角，可提前確認山稜是順光、側逆光或剪影方向，以及滿月是否正好從地標後方升起。',
    },
    {
      q: '這款 App 免費且重視隱私嗎？',
      a: 'App 在 iOS 與 Android 免費提供。定位僅在使用當下讀取以計算海拔與日月位置，無任何背景追蹤或個人資料上傳。',
    },
  ],
};

const ja: CompassExtra = {
  ...en,
  toolsEyebrow: '無料 Web 計算ツール',
  toolsTitle: '高度・気圧変換＆太陽・月の方位コンパス計算ツール',
  toolsDesc: 'ブラウザ上で気圧から高度への換算、高所での沸点・酸素割合、太陽・月の方位角と影の向き、DMS座標変換を確認できます。',
  toolsCta: 'Web フィールドツールを開く',
  faqTitle: 'よくある質問',
  faqs: [
    { q: '圏外や山岳地帯のオフライン環境でも使えますか？', a: 'はい。GPS高度、気圧センサー計測、コンパス方位、太陽・月の位置計算はすべて端末内でオフライン動作します。' },
    { q: 'GPS と気圧計を組み合わせるメリットは何ですか？', a: 'GPSが絶対高度の基準を保ち、気圧計が細かな昇降変化を素早く捉えるため、登山やトレッキング中の高度推移が安定します。' },
    { q: '真北と磁北の切り替えはできますか？', a: 'はい。地図や太陽・月の方位に合わせやすい真北と、磁気コンパスの磁北をワンタップで切り替えられます。' },
  ],
};

const de: CompassExtra = {
  ...en,
  toolsEyebrow: 'Kostenlose Web-Rechner',
  toolsTitle: 'Höhen-, Barometer- & Sonnen-/Mond-Azimut-Rechner',
  toolsDesc: 'Rechne Luftdruck in Höhe um, prüfe Siedepunkt und Sauerstoffanteil am Berg und visualisiere Sonnen-, Mond- und Schattenrichtung direkt im Browser.',
  toolsCta: 'Interaktive Feld-Tools öffnen',
  faqTitle: 'Häufige Fragen',
  faqs: [
    { q: 'Funktioniert Compass Altimeter auch offline ohne Mobilfunknetz?', a: 'Ja. GPS-Höhe, Barometer-Messung, Kompassrichtung sowie Sonnen- und Mondberechnungen laufen vollständig lokal ohne Internetverbindung.' },
    { q: 'Warum werden GPS und Barometer kombiniert?', a: 'GPS liefert die absolute Referenzhöhe, während der Luftdrucksensor selbst kleinste Höhenänderungen verzögerungsfrei erfasst.' },
    { q: 'Kann ich zwischen geographisch Nord und Magnetisch Nord wechseln?', a: 'Ja. So stimmen Kompasspeilungen exakt mit topografischen Karten sowie Sonnen- und Mond-Azimuten überein.' },
  ],
};

const es: CompassExtra = {
  ...en,
  toolsEyebrow: 'Calculadoras Web Gratis',
  toolsTitle: 'Calculadora de Altitud, Presión y Dirección Solar/Lunar',
  toolsDesc: 'Convierte presión barométrica en altitud, consulta el azimut y la dirección de sombra del Sol y la Luna y convierte coordenadas a DMS en tu navegador.',
  toolsCta: 'Abrir herramientas de campo',
  faqTitle: 'Preguntas frecuentes',
  faqs: [
    { q: '¿Funciona Compass Altimeter sin conexión en montaña?', a: 'Sí. El GPS, el barómetro, la brújula y el cálculo de Sol y Luna funcionan offline directamente en tu dispositivo.' },
    { q: '¿Por qué fusiona GPS y barómetro?', a: 'El GPS fija la referencia sobre el nivel del mar y el barómetro detecta cambios de desnivel con gran suavidad y precisión.' },
  ],
};

const fr: CompassExtra = {
  ...en,
  toolsEyebrow: 'Outils Web Gratuits',
  toolsTitle: 'Calculateurs d’Altitude, Baromètre & Azimut Soleil/Lune',
  toolsDesc: 'Convertissez la pression atmosphérique en altitude, visualisez l’azimut et l’ombre du Soleil et de la Lune ou convertissez vos coordonnées en DMS.',
  toolsCta: 'Ouvrir les outils de terrain',
  faqTitle: 'Questions fréquentes',
  faqs: [
    { q: 'L’application fonctionne-t-elle hors ligne en montagne ?', a: 'Oui. Les relevés GPS, barométriques, la boussole et la position du Soleil et de la Lune sont calculés localement sans réseau.' },
    { q: 'Pourquoi fusionner GPS et baromètre ?', a: 'Le GPS donne la référence absolue tandis que le baromètre suit les variations de dénivelé en temps réel.' },
  ],
};

const it: CompassExtra = {
  ...en,
  toolsEyebrow: 'Calcolatori Web Gratuiti',
  toolsTitle: 'Calcolatori di Altitudine, Barometro e Direzione Sole/Luna',
  toolsDesc: 'Converti la pressione barometrica in altitudine, calcola azimut e direzione dell’ombra di Sole e Luna e converti coordinate in DMS.',
  toolsCta: 'Apri strumenti da campo',
  faqTitle: 'Domande frequenti',
  faqs: [
    { q: 'Funziona offline in montagna senza segnale?', a: 'Sì. GPS, barometro, bussola e posizioni di Sole e Luna vengono calcolati localmente sul dispositivo.' },
  ],
};

const ko: CompassExtra = {
  ...en,
  toolsEyebrow: '무료 웹 계산기',
  toolsTitle: '고도·기압 변환 및 태양/달 방위각 계산기',
  toolsDesc: '기압을 고도로 변환하고 고산 끓는점과 산소 비율, 태양·달 방위각과 그림자 방향, DMS 좌표를 브라우저에서 바로 확인하세요.',
  toolsCta: '현장 계산기 열기',
  faqTitle: '자주 묻는 질문',
  faqs: [
    { q: '산에서 통신 신호가 없어도 작동하나요?', a: '네. GPS, 기압계 고도, 나침반, 태양과 달의 위치 계산은 모두 오프라인으로 기기에서 실행됩니다.' },
  ],
};

const nl: CompassExtra = {
  ...en,
  toolsEyebrow: 'Gratis Webcalculators',
  toolsTitle: 'Hoogte-, Barometer- & Zon/Maan-richting Calculators',
  toolsDesc: 'Zet luchtdruk om naar hoogte, bekijk zon- en maanazimut met schaduwrichting en converteer coördinaten direct in je browser.',
  toolsCta: 'Open interactieve veldtools',
  faqTitle: 'Veelgestelde vragen',
};

const pl: CompassExtra = {
  ...en,
  toolsEyebrow: 'Darmowe kalkulatory webowe',
  toolsTitle: 'Kalkulator wysokości, barometru oraz azymutu Słońca i Księżyca',
  toolsDesc: 'Przelicz ciśnienie na wysokość, sprawdź kierunek światła i cienia oraz konwertuj współrzędne na DMS w przeglądarce.',
  toolsCta: 'Otwórz narzędzia terenowe',
  faqTitle: 'Najczęstsze pytania',
};

const ru: CompassExtra = {
  ...en,
  toolsEyebrow: 'Бесплатные веб-инструменты',
  toolsTitle: 'Калькулятор высоты, барометра и азимута Солнца и Луны',
  toolsDesc: 'Переводите давление в высоту, проверяйте азимут Солнца, Луны и направление тени, а также конвертируйте координаты в DMS прямо в браузере.',
  toolsCta: 'Открыть полевые инструменты',
  faqTitle: 'Частые вопросы',
};

const extras: Record<string, CompassExtra> = {
  en,
  zh,
  'zh-tw': zhTw,
  ja,
  de,
  es,
  fr,
  it,
  ko,
  nl,
  pl,
  ru,
};

export function getCompassExtra(lang: string): CompassExtra {
  return extras[lang] ?? en;
}

export function buildCompassPageStructuredData(lang: string, pagePath: string) {
  const c = compassContent[lang] ?? compassContent.en!;
  const extra = getCompassExtra(lang);
  const localeInfo = websiteLocales.find((item) => item.code === lang) || websiteLocales[0];
  const fullUrl = new URL(pagePath, siteUrl).toString();
  const compassHome = new URL(compassPath('en'), siteUrl).toString();

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      name: `${c.title} — ${extra.faqTitle}`,
      url: fullUrl,
      inLanguage: localeInfo.hreflang,
      mainEntity: extra.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Stargazing Hub', item: new URL(localeInfo.path, siteUrl).toString() },
        { '@type': 'ListItem', position: 2, name: c.title.split(/[:：·]/)[0].trim(), item: lang === 'en' ? compassHome : fullUrl },
      ],
    },
  ];
}
