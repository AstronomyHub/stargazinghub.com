interface HomeCopy {
  headline: [string, string];
  lead: string;
  mapCta: string;
  bridgeTitle: string;
  bridgeBody: string;
  steps: [string, string, string];
  downloadTitle: [string, string];
  downloadBody: string;
  installs: string;
  reported: string;
  appLanguages: string;
  scan: string;
  close: string;
}

// The feature introduction follows twt_flutter’s firstRunTonightTitle and firstRunTonightBody.
const copy: Record<string, HomeCopy> = {
  en: {
    headline: ['Find dark skies.', 'Plan the whole night.'],
    lead: 'The free stargazing app that pairs a global light pollution map with hourly astronomy weather, an AR sky map and on-device photo star identification.',
    mapCta: 'Plan a night out',
    bridgeTitle: "Stargaze tonight",
    bridgeBody: "Slide the scale to compare cloud cover and moonlight.",
    steps: ['Where is it dark nearby?', 'When will the clouds clear?', "What’s that bright star?"],
    downloadTitle: ['Your next night out.', 'All in one app.'],
    downloadBody: 'Light pollution, observing forecasts and the sky above you. From planning to looking up.',
    installs: 'all-platform installs', reported: 'Aug 2026 · Developer-reported',
    appLanguages: '14 app languages', scan: 'Scan with your phone to open your store.', close: 'Close',
  },
  zh: {
    headline: ['找到暗空，', '规划下次观星。'],
    lead: '先用光污染地图选址，再查逐小时观星预报。到了观星地，举起手机就能用真实星图认星。',
    mapCta: '挑个观星的好时段',
    bridgeTitle: "今晚，去看星星",
    bridgeBody: "滑动刻度，找个云少、月光弱的时段。",
    steps: ['附近哪里够暗？', '今晚几点云最少？', '眼前最亮的星是哪一颗？'],
    downloadTitle: ['下一次观星，', '带上天文通。'],
    downloadBody: '光污染、观星预报与真实星图，出发前和现场都用得上。',
    installs: '全平台累计安装', reported: '截至 2026 年 8 月 · 开发者统计',
    appLanguages: '14 种 App 语言', scan: '用手机扫码，打开对应商店。', close: '关闭',
  },
  'zh-tw': {
    headline: ['找到暗空，', '規劃下次觀星。'],
    lead: '先用光害地圖選地點，再查逐小時觀星預報。到了觀星地，舉起手機就能用真實星圖認星。',
    mapCta: '挑個觀星的好時段',
    bridgeTitle: "今晚，去看星星",
    bridgeBody: "滑動刻度，找個雲少、月光弱的時段。",
    steps: ['附近哪裡夠暗？', '今晚幾點雲最少？', '眼前最亮的星是哪一顆？'],
    downloadTitle: ['下一次觀星，', '帶上天文通。'],
    downloadBody: '光害、觀星預報與真實星圖，出發前和現場都用得上。',
    installs: '全平台累計安裝', reported: '截至 2026 年 8 月 · 開發者統計',
    appLanguages: '14 種 App 語言', scan: '用手機掃碼，開啟對應商店。', close: '關閉',
  },
  de: {
    headline: ['Dunkle Orte finden.', 'Die Nacht planen.'],
    lead: 'Lichtverschmutzungskarten, stündliche Beobachtungsprognosen und eine Sternkarte für unterwegs.',
    mapCta: 'Entdecke mehr als die Karte',
    bridgeTitle: "Heute Sterne schauen",
    bridgeBody: "Wähle eine andere Uhrzeit und schau, wann es weniger Wolken und Mondlicht gibt.",
    steps: ['Finde deinen dunklen Beobachtungsort.', 'Dunkler Himmel braucht eine klare Nacht.', 'Erkenne, was du am Himmel siehst.'],
    downloadTitle: ['Deine nächste Sternennacht.', 'Alles in einer App.'],
    downloadBody: 'Lichtverschmutzung, Prognosen und Sternhimmel. Von der Planung bis zur Beobachtung.',
    installs: 'Installationen auf allen Plattformen', reported: 'Aug. 2026 · Entwicklerangabe',
    appLanguages: '14 App-Sprachen', scan: 'Scanne mit deinem Smartphone, um den Store zu öffnen.', close: 'Schließen',
  },
  es: {
    headline: ['Encuentra cielos oscuros.', 'Planea toda la noche.'],
    lead: 'Lleva mapas de contaminación lumínica, previsiones astronómicas por hora y un mapa estelar al campo.',
    mapCta: 'Descubre lo que acompaña al mapa',
    bridgeTitle: "Esta noche, bajo las estrellas",
    bridgeBody: "Cambia la hora para ver cuándo hay menos nubes y menos luz de la Luna.",
    steps: ['Encuentra tu rincón de cielo oscuro.', 'Un cielo oscuro necesita una noche despejada.', 'Reconoce lo que estás mirando.'],
    downloadTitle: ['Tu próxima noche bajo las estrellas.', 'Todo en una app.'],
    downloadBody: 'Contaminación lumínica, previsiones y el cielo sobre ti. Desde la planificación hasta la observación.',
    installs: 'instalaciones en todas las plataformas', reported: 'Ago. 2026 · Datos del desarrollador',
    appLanguages: '14 idiomas en la app', scan: 'Escanea con el móvil para abrir tu tienda.', close: 'Cerrar',
  },
  fr: {
    headline: ['Trouvez un ciel sombre.', 'Préparez votre nuit.'],
    lead: 'Emportez les cartes de pollution lumineuse, les prévisions horaires et une carte du ciel sur le terrain.',
    mapCta: 'Découvrez tout ce qui accompagne la carte',
    bridgeTitle: "Ce soir, sous les étoiles",
    bridgeBody: "Change d’heure pour voir quand il y a moins de nuages et de clair de lune.",
    steps: ['Trouvez votre coin de ciel sombre.', 'Un ciel sombre a besoin d’une nuit dégagée.', 'Reconnaissez ce que vous observez.'],
    downloadTitle: ['Votre prochaine nuit sous les étoiles.', 'Tout dans une app.'],
    downloadBody: 'Pollution lumineuse, prévisions et ciel étoilé. De la préparation à l’observation.',
    installs: 'installations sur toutes les plateformes', reported: 'Août 2026 · Données du développeur',
    appLanguages: '14 langues dans l’app', scan: 'Scannez avec votre téléphone pour ouvrir la boutique.', close: 'Fermer',
  },
  it: {
    headline: ['Trova cieli bui.', 'Organizza la tua notte.'],
    lead: 'Porta sul campo mappe di inquinamento luminoso, previsioni astronomiche orarie e una mappa del cielo.',
    mapCta: 'Scopri cosa offre la mappa',
    bridgeTitle: "Stasera, sotto le stelle",
    bridgeBody: "Cambia orario per vedere quando ci sono meno nuvole e meno luce lunare.",
    steps: ['Trova il tuo angolo di cielo buio.', 'Un cielo buio ha bisogno di una notte serena.', 'Riconosci quello che stai osservando.'],
    downloadTitle: ['La tua prossima notte sotto le stelle.', 'Tutto in un’app.'],
    downloadBody: 'Inquinamento luminoso, previsioni e cielo sopra di te. Dalla preparazione all’osservazione.',
    installs: 'installazioni su tutte le piattaforme', reported: 'Ago. 2026 · Dati dello sviluppatore',
    appLanguages: '14 lingue nell’app', scan: 'Scansiona con il telefono per aprire lo store.', close: 'Chiudi',
  },
  ja: {
    headline: ['暗い空を見つけて、', '星を見る夜を計画。'],
    lead: '光害マップ、時間ごとの観測予報、星図をポケットに。場所選びから星探しまで。',
    mapCta: 'マップと一緒に使える機能を見る',
    bridgeTitle: "今夜は星を見に行こう",
    bridgeBody: "時刻を変えて、雲が少なく月明かりが弱い時間を探してみましょう。",
    steps: ['暗い観測場所を見つける。', '暗い空に、晴れた夜を。', '見上げた星空を知る。'],
    downloadTitle: ['次の星空の夜へ。', 'ひとつのアプリで。'],
    downloadBody: '光害、観測予報、頭上の星空。計画から現地での観測まで。',
    installs: '全プラットフォーム累計インストール', reported: '2026年8月時点・開発者集計',
    appLanguages: 'アプリは14言語に対応', scan: 'スマートフォンで読み取り、ストアを開きます。', close: '閉じる',
  },
  ko: {
    headline: ['어두운 하늘을 찾고,', '별 보는 밤을 계획하세요.'],
    lead: '빛공해 지도, 시간별 관측 예보와 별 지도를 주머니에 담으세요. 장소 선택부터 별 찾기까지.',
    mapCta: '지도와 함께 사용할 기능 보기',
    bridgeTitle: "오늘 밤, 별 보러 가요",
    bridgeBody: "시간을 바꿔 가며 구름이 적고 달빛이 약할 때를 찾아보세요.",
    steps: ['어두운 관측 장소를 찾으세요.', '어두운 하늘에는 맑은 밤이 필요해요.', '눈앞의 별을 알아보세요.'],
    downloadTitle: ['다음 별 보는 밤을 위해.', '하나의 앱으로.'],
    downloadBody: '빛공해, 관측 예보와 머리 위 별자리. 계획부터 현장 관측까지.',
    installs: '전체 플랫폼 누적 설치', reported: '2026년 8월 기준 · 개발자 집계',
    appLanguages: '앱 14개 언어 지원', scan: '휴대폰으로 스캔하여 스토어를 여세요.', close: '닫기',
  },
  nl: {
    headline: ['Vind een donkere hemel.', 'Plan de hele nacht.'],
    lead: 'Neem lichtvervuilingskaarten, uurlijkse sterrenkijkprognoses en een sterrenkaart mee naar buiten.',
    mapCta: 'Ontdek wat er bij de kaart hoort',
    bridgeTitle: "Vanavond sterren kijken",
    bridgeBody: "Kies een ander tijdstip en kijk wanneer er minder wolken zijn en de maan minder fel schijnt.",
    steps: ['Vind jouw plek onder een donkere hemel.', 'Een donkere hemel vraagt om een heldere nacht.', 'Weet waar je naar kijkt.'],
    downloadTitle: ['Je volgende nacht onder de sterren.', 'Alles in één app.'],
    downloadBody: 'Lichtvervuiling, prognoses en de hemel boven je. Van plannen tot omhoogkijken.',
    installs: 'installaties op alle platforms', reported: 'Aug. 2026 · Opgave van de ontwikkelaar',
    appLanguages: '14 app-talen', scan: 'Scan met je telefoon om de store te openen.', close: 'Sluiten',
  },
  pl: {
    headline: ['Znajdź ciemne niebo.', 'Zaplanuj całą noc.'],
    lead: 'Zabierz w teren mapy zanieczyszczenia światłem, godzinowe prognozy obserwacyjne i mapę nieba.',
    mapCta: 'Zobacz, co znajdziesz poza mapą',
    bridgeTitle: "Dziś wieczorem pod gwiazdami",
    bridgeBody: "Zmień godzinę i sprawdź, kiedy chmur jest mniej, a Księżyc świeci słabiej.",
    steps: ['Znajdź swoje miejsce pod ciemnym niebem.', 'Ciemne niebo potrzebuje pogodnej nocy.', 'Poznaj to, na co patrzysz.'],
    downloadTitle: ['Twoja kolejna noc pod gwiazdami.', 'Wszystko w jednej aplikacji.'],
    downloadBody: 'Zanieczyszczenie światłem, prognozy i niebo nad Tobą. Od planu do obserwacji.',
    installs: 'instalacje na wszystkich platformach', reported: 'Sierpień 2026 · Dane dewelopera',
    appLanguages: '14 języków aplikacji', scan: 'Zeskanuj telefonem, aby otworzyć sklep.', close: 'Zamknij',
  },
  ru: {
    headline: ['Найдите тёмное небо.', 'Спланируйте всю ночь.'],
    lead: 'Возьмите с собой карты светового загрязнения, почасовые прогнозы наблюдений и карту звёздного неба.',
    mapCta: 'Узнайте, что есть помимо карты',
    bridgeTitle: "Сегодня смотрим на звёзды",
    bridgeBody: "Выберите другое время и посмотрите, когда облаков меньше, а лунный свет слабее.",
    steps: ['Найдите своё место под тёмным небом.', 'Тёмному небу нужна ясная ночь.', 'Узнайте, на что вы смотрите.'],
    downloadTitle: ['Ваша следующая ночь под звёздами.', 'Всё в одном приложении.'],
    downloadBody: 'Световое загрязнение, прогнозы и небо над вами. От планирования до наблюдения.',
    installs: 'установок на всех платформах', reported: 'Август 2026 · Данные разработчика',
    appLanguages: '14 языков приложения', scan: 'Отсканируйте телефоном, чтобы открыть магазин.', close: 'Закрыть',
  },
};

export const getHomeCopy = (lang: string): HomeCopy => copy[lang] || copy.en;
