type Guide = {
  sky: string;
  examples?: Record<string,string>;
  art: string;
  // Short name, heading, directions, action and label(s) on the chart.
  orion: [string, string, string, string, string, string];
  summer: [string, string, string, string, string, string, string];
  // Heading, interaction hint, original and annotated views.
  photo: [string, string, string, string];
};

const guides: Record<string, Guide> = {
  zh: {
    examples: {
      satellite: '先用光污染地图避开城市灯光，再叠加天气、极光、太阳、月亮和银河图层，选好机位和出发时间。',
      weather: '对比多个模型的逐小时云量和观星指数。看行星时留意视宁度，拍银河前再看透明度和月光。',
      starMap: '举起手机认星座，拖动时间看银河和卫星何时越过山脊。用真实地形检查地平遮挡，再用 AR 取景框构图。',
      aurora: '追极光不用整夜盯着屏幕。查看极光概率和 Kp、Bz 变化，条件转好时接收提醒。',
      solar: '转动月球，找出望远镜里看到的环形山。还能查月相、日月可见性和行星位置，模拟月食过程。',
      meteor: '查活跃流星雨的极大日期和预计流量，再按观测提示选好守候的夜晚。',
      tools: '输入相机和望远镜参数，在取景框里看目标能否拍全，还能规划马赛克拼接，计算等效焦距和导星精度。',
    },
    sky: '星图练习', art: '星座绘图',
    orion: ['猎户座', '沿着腰带找天狼星', '找出猎户座腰间排成一行的三颗星。从参宿三往参宿一的方向延伸，就能看到明亮的天狼星。', '找到天狼星', '猎户座腰带', '天狼星'],
    summer: ['夏季大三角', '认出牛郎和织女', '先找明亮的织女星。银河对岸是牛郎星，再连上天鹅座尾部的天津四，三颗星就组成了夏季大三角。', '连起大三角', '织女星', '牛郎星', '天津四'],
    photo: ['那晚，你拍到了什么？', '拖动分界线，看看天文通从这张照片里认出了哪些星座、星团和星云。', '原片', '识别结果'],
  },
  'zh-tw': {
    examples: {
      satellite: '先用光害地圖避開城市燈光，再疊加天氣、極光、太陽、月亮和銀河圖層，選好拍攝地點和出發時間。',
      weather: '比較多個模型的逐小時雲量和觀星指數。看行星時留意視寧度，拍銀河前再看透明度和月光。',
      starMap: '舉起手機認星座，拖曳時間軸看銀河和衛星何時越過山脊。用真實地形檢查地平遮擋，再用 AR 取景框構圖。',
      aurora: '追極光不用整夜盯著螢幕。查看極光機率和 Kp、Bz 變化，條件轉好時接收提醒。',
      solar: '轉動月球，找出望遠鏡裡看到的環形山。還能查月相、日月可見性和行星位置，模擬月食過程。',
      meteor: '查活躍流星雨的極大日期和預計數量，再按觀測提示選好守候的夜晚。',
      tools: '輸入相機和望遠鏡參數，在取景框裡看能否拍下整個目標，還能規劃馬賽克拼接，計算等效焦距和導星精度。',
    },
    sky: '星圖練習', art: '星座繪圖',
    orion: ['獵戶座', '沿著腰帶找天狼星', '找出獵戶座腰間排成一行的三顆星。從參宿三往參宿一的方向延伸，就能看到明亮的天狼星。', '找到天狼星', '獵戶座腰帶', '天狼星'],
    summer: ['夏季大三角', '認出牛郎和織女', '先找明亮的織女星。銀河對岸是牛郎星，再連上天鵝座尾部的天津四，三顆星就組成了夏季大三角。', '連起大三角', '織女星', '牛郎星', '天津四'],
    photo: ['那晚，你拍到了什麼？', '拖曳分隔線，看看天文通從這張照片裡認出了哪些星座、星團和星雲。', '原圖', '辨識結果'],
  },
  en: {
    examples: {
      satellite: 'Avoid city lights with the light pollution map. Layer weather, aurora, Sun, Moon and Milky Way paths to pick a spot and time.',
      weather: 'Compare hourly cloud cover and the stargazing index across models. Check seeing for planets, then transparency and moonlight for the Milky Way.',
      starMap: 'Point your phone to identify constellations. Scrub through time to see when the Milky Way or a satellite clears the ridge, then frame the shot in AR.',
      aurora: 'Track aurora probability, Kp and Bz. Get an alert when conditions improve so you can put your phone away while you wait.',
      solar: 'Rotate the Moon to identify a crater you saw through your telescope. Check phases, Sun and Moon visibility and planet positions, or replay a lunar eclipse.',
      meteor: 'Pick a night to watch an active shower using its peak date, expected meteor rate and viewing tips.',
      tools: 'Check whether a target fits your camera and telescope field of view. Plan a mosaic, calculate equivalent focal length and check guiding accuracy.',
    },
    sky: 'Sky map practice', art: 'Constellation art',
    orion: ['Orion', 'Follow the belt to Sirius', 'Look for three stars in a row at Orion’s waist. Follow the line from Mintaka through Alnitak to bright Sirius.', 'Find Sirius', 'Orion’s Belt', 'Sirius'],
    summer: ['Summer Triangle', 'Three stars across the Milky Way', 'Start with bright Vega. Look across the Milky Way for Altair, then find Deneb at the tail of the Swan.', 'Trace the triangle', 'Vega', 'Altair', 'Deneb'],
    photo: ['What did you capture that night?', 'Drag the divider to see the constellations, star clusters and nebulae the app found in this photo.', 'Original', 'Identified'],
  },
  ja: {
    sky: '星図で練習', art: '星座絵',
    orion: ['オリオン座', '三つ星からシリウスへ', 'オリオンの腰に並ぶ三つ星を探します。ミンタカからアルニタクへ線を延ばすと、明るいシリウスが見つかります。', 'シリウスを探す', '三つ星', 'シリウス'],
    summer: ['夏の大三角', '織姫星と彦星を探そう', '明るいベガから天の川の対岸のアルタイルへ。はくちょう座の尾のデネブを結ぶと、夏の大三角が完成します。', '大三角を結ぶ', 'ベガ', 'アルタイル', 'デネブ'],
    photo: ['あの夜、何が写った？', '境界線を動かして、アプリが写真から見つけた星座、星団、星雲を確認しましょう。', '元の写真', '認識結果'],
  },
  ko: {
    sky: '별자리 찾기 연습', art: '별자리 그림',
    orion: ['오리온자리', '삼태성에서 시리우스까지', '오리온의 허리에 나란히 놓인 세 별을 찾으세요. 민타카에서 알니타크 쪽으로 선을 연장하면 밝은 시리우스가 보입니다.', '시리우스 찾기', '삼태성', '시리우스'],
    summer: ['여름의 대삼각형', '견우성과 직녀성 찾기', '밝은 베가를 찾고 은하수 건너편의 알타이르를 보세요. 백조자리 꼬리의 데네브까지 이으면 삼각형이 완성됩니다.', '삼각형 그리기', '베가', '알타이르', '데네브'],
    photo: ['그날 밤 무엇을 찍었을까요?', '경계선을 움직여 앱이 사진에서 찾아낸 별자리와 성단, 성운을 확인하세요.', '원본', '인식 결과'],
  },
  de: {
    sky: 'Sternkarte zum Üben', art: 'Sternbildfiguren',
    orion: ['Orion', 'Von Orions Gürtel zu Sirius', 'Suche die drei Sterne in einer Reihe. Verlängere die Linie von Mintaka über Alnitak bis zum hellen Sirius.', 'Sirius finden', 'Orions Gürtel', 'Sirius'],
    summer: ['Sommerdreieck', 'Quer über die Milchstraße', 'Beginne bei Wega. Auf der anderen Seite der Milchstraße liegt Altair. Deneb am Schwanz des Schwans schließt das Dreieck.', 'Dreieck zeichnen', 'Wega', 'Altair', 'Deneb'],
    photo: ['Was hast du fotografiert?', 'Verschiebe die Trennlinie und sieh dir die Sternbilder, Sternhaufen und Nebel an, die die App erkannt hat.', 'Original', 'Erkannt'],
  },
  fr: {
    sky: 'Exercice sur la carte', art: 'Figures des constellations',
    orion: ['Orion', 'De la ceinture à Sirius', 'Repérez les trois étoiles alignées à la taille d’Orion. Prolongez la ligne de Mintaka vers Alnitak pour trouver la brillante Sirius.', 'Trouver Sirius', 'Ceinture d’Orion', 'Sirius'],
    summer: ['Triangle d’été', 'À travers la Voie lactée', 'Partez de Véga. Repérez Altaïr de l’autre côté de la Voie lactée, puis Deneb dans la queue du Cygne.', 'Tracer le triangle', 'Véga', 'Altaïr', 'Deneb'],
    photo: ['Qu’avez-vous photographié ?', 'Faites glisser la ligne pour voir les constellations, amas et nébuleuses identifiés par l’appli sur cette photo.', 'Original', 'Résultat'],
  },
  es: {
    sky: 'Práctica con el mapa', art: 'Dibujos de constelaciones',
    orion: ['Orión', 'Del cinturón a Sirio', 'Busca las tres estrellas alineadas en la cintura de Orión. Prolonga la línea desde Mintaka pasando por Alnitak hasta la brillante Sirio.', 'Buscar Sirio', 'Cinturón de Orión', 'Sirio'],
    summer: ['Triángulo de verano', 'Cruza la Vía Láctea', 'Empieza en Vega. Busca Altair al otro lado de la Vía Láctea y luego Deneb en la cola del Cisne.', 'Trazar el triángulo', 'Vega', 'Altair', 'Deneb'],
    photo: ['¿Qué captaste esa noche?', 'Desliza la línea para ver las constelaciones, cúmulos y nebulosas que la app identificó en esta foto.', 'Original', 'Resultado'],
  },
  it: {
    sky: 'Esercizi sulla mappa', art: 'Figure delle costellazioni',
    orion: ['Orione', 'Dalla cintura a Sirio', 'Trova le tre stelle allineate nella cintura di Orione. Prolunga la linea da Mintaka passando per Alnitak fino alla brillante Sirio.', 'Trova Sirio', 'Cintura di Orione', 'Sirio'],
    summer: ['Triangolo estivo', 'Oltre la Via Lattea', 'Inizia da Vega. Cerca Altair dall’altra parte della Via Lattea e poi Deneb nella coda del Cigno.', 'Traccia il triangolo', 'Vega', 'Altair', 'Deneb'],
    photo: ['Cosa hai fotografato?', 'Sposta la linea per vedere le costellazioni, gli ammassi e le nebulose che l’app ha riconosciuto nella foto.', 'Originale', 'Risultato'],
  },
  nl: {
    sky: 'Oefen met de sterrenkaart', art: 'Sterrenbeeldfiguren',
    orion: ['Orion', 'Van Orions gordel naar Sirius', 'Zoek de drie sterren op een rij in de gordel van Orion. Trek de lijn van Mintaka via Alnitak door naar de heldere Sirius.', 'Vind Sirius', 'Orions gordel', 'Sirius'],
    summer: ['Zomerdriehoek', 'Over de Melkweg', 'Begin bij Vega. Zoek Altair aan de overkant van de Melkweg en daarna Deneb in de staart van de Zwaan.', 'Teken de driehoek', 'Vega', 'Altair', 'Deneb'],
    photo: ['Wat staat er op je foto?', 'Sleep de lijn om te zien welke sterrenbeelden, sterrenhopen en nevels de app op deze foto herkende.', 'Origineel', 'Herkend'],
  },
  pl: {
    sky: 'Ćwiczenia z mapą', art: 'Rysunki gwiazdozbiorów',
    orion: ['Orion', 'Od Pasa Oriona do Syriusza', 'Odszukaj trzy gwiazdy w jednej linii w Pasie Oriona. Przedłuż linię od Mintaki przez Alnitak do jasnego Syriusza.', 'Znajdź Syriusza', 'Pas Oriona', 'Syriusz'],
    summer: ['Trójkąt Letni', 'Przez Drogę Mleczną', 'Zacznij od Wegi. Po drugiej stronie Drogi Mlecznej znajdź Altaira, a potem Deneba w ogonie Łabędzia.', 'Połącz gwiazdy', 'Wega', 'Altair', 'Deneb'],
    photo: ['Co widać na zdjęciu?', 'Przesuń linię, aby zobaczyć gwiazdozbiory, gromady i mgławice rozpoznane przez aplikację na tym zdjęciu.', 'Oryginał', 'Wynik'],
  },
  ru: {
    sky: 'Практика на карте неба', art: 'Рисунки созвездий',
    orion: ['Орион', 'От пояса Ориона к Сириусу', 'Найдите три звезды в ряд на поясе Ориона. Продлите линию от Минтаки через Альнитак к яркому Сириусу.', 'Найти Сириус', 'Пояс Ориона', 'Сириус'],
    summer: ['Летний треугольник', 'Через Млечный Путь', 'Начните с Веги. Найдите Альтаир по другую сторону Млечного Пути, а затем Денеб в хвосте Лебедя.', 'Соединить звёзды', 'Вега', 'Альтаир', 'Денеб'],
    photo: ['Что попало в кадр?', 'Передвиньте линию, чтобы увидеть созвездия, скопления и туманности, которые приложение нашло на этом снимке.', 'Оригинал', 'Результат'],
  },
};

export const fieldGuide = (lang: string) => guides[lang] ?? guides.en!;
