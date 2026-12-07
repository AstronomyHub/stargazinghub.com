import type { GrowthLocale } from './growthHub.ts';

export type SkyTargetType = 'galaxy' | 'nebula' | 'cluster' | 'milky-way' | 'constellation';

export interface SkyTargetLocaleCopy {
  name: string;
  constellationLabel: string;
  bestMonths: string;
  metaDescription: string;
  summary: string;
  howToFind: string;
  photoTips: string;
  faq: Array<{ q: string; a: string }>;
}

export interface SkyTargetItem {
  slug: string;
  catalogId: string;
  type: SkyTargetType;
  raHours: number;
  decDeg: number;
  magnitude: string;
  angularSizeArcmin: number;
  angularSizeLabel: string;
  recommendedFocalMm: number;
  locales: Record<GrowthLocale, SkyTargetLocaleCopy>;
}

export const skyTargets: SkyTargetItem[] = [
  {
    slug: 'andromeda-galaxy-m31', catalogId: 'M31 / NGC 224', type: 'galaxy',
    raHours: 0.7123, decDeg: 41.2689, magnitude: '3.44', angularSizeArcmin: 180, angularSizeLabel: '180′ × 60′ (3°)', recommendedFocalMm: 400,
    locales: {
      en: {
        name: 'Andromeda Galaxy (M31)', constellationLabel: 'Andromeda', bestMonths: 'Aug–Jan',
        metaDescription: 'Find when and where the Andromeda Galaxy (M31) is visible from your location tonight, plus recommended focal length and NPF shutter guide.',
        summary: 'At 2.5 million light-years away and 3° wide across the sky (six times the width of a Full Moon!), M31 is the farthest object visible to the naked eye under dark skies.',
        howToFind: 'Look northeast to high overhead in autumn. Find Cassiopeia’s bright "W" and use the deeper chevron as an arrow pointing toward Andromeda’s top star line.',
        photoTips: 'Pairs wonderfully with 135mm–400mm lenses on a star tracker; even untracked 50mm–85mm shots reveal M31 alongside Mirach.',
        faq: [{ q: 'Is Andromeda bigger than the Full Moon in the sky?', a: 'Yes! Its outer spiral disk spans ~3° across—six times wider than the 0.5° Full Moon—making short 200–400mm telephoto lenses ideal.' }],
      },
      zh: {
        name: '仙女座星系 (M31)', constellationLabel: '仙女座', bestMonths: '8月–次年1月',
        metaDescription: '实时计算今晚你所在位置什么时候看到仙女座星系 M31，查看最佳仰角方位、3°广角取景焦距建议与赤道仪参数。',
        summary: '距离地球 254 万光年，视直径宽达 3°（相当于 6 个满月并排宽度！），M31 是晴朗暗夜条件下人类肉眼能看到的最遥远天体。',
        howToFind: '秋夜往东北至天顶找仙后座「W」形，或顺着飞马座大正方形东北角延伸两颗星再向上拐一颗星即可见到模糊雾斑。',
        photoTips: '别用长焦望远镜“怼太大”！135mm–400mm 镜头最适合把 M31、M32 与 M110 完整框入全画幅画面。',
        faq: [{ q: '用手机或 50mm 镜头能拍到仙女座星系吗？', a: '可以！使用手机天文模式或 50–85mm 镜头在 Bortle 4 以下星空拍出后，可用天文通的「拍照认星」一键识别确认位置。' }],
      },
      'zh-tw': {
        name: '仙女座星系 (M31)', constellationLabel: '仙女座', bestMonths: '8月–1月',
        metaDescription: '查詢今晚仙女座星系 M31 在你所在地的升起時間與仰角，並對照 135–400mm 取景焦段。',
        summary: '距離地球約 250 萬光年、視角寬達 3°（相當 6 個滿月寬），是肉眼可直接辨認的最遙遠大型旋渦星系。',
        howToFind: '秋季面向東北方高空，從仙后座 W 尖端延伸或由飛馬座大四邊形北側尋找即可定位。',
        photoTips: '搭配 135mm–400mm 中長焦加赤道儀即可完美塞滿畫面，雙筒望遠鏡觀感也非常立體。',
        faq: [{ q: '肉眼看到的 M31 是螺旋狀嗎？', a: '肉眼看起來像一團微弱橢圓雲霧，長曝光照片才會顯現螺旋臂結構。' }],
      },
      ja: {
        name: 'アンドロメダ銀河（M31）', constellationLabel: 'アンドロメダ座', bestMonths: '8月〜1月',
        metaDescription: '今夜あなたの場所からアンドロメダ銀河（M31）がいつどの方向に見えるか計算。満月6個分の大きさに合う焦点距離も紹介。',
        summary: '地球から約250万光年の彼方にありながら、見かけの大きさは満月約6個分（約3°）にも及ぶ、肉眼で見える最も遠い天体の一つです。',
        howToFind: '秋の夜空でカシオペヤ座のW字の鋭いVの先端が指す先、またはペガスス座の四辺形を北東へ辿ると淡い楕円の光芒が見つかります。',
        photoTips: '135mm〜400mm程度の望遠レンズで画角いっぱいに綺麗に収まります。',
        faq: [{ q: '双眼鏡でも見えますか？', a: 'はい、街灯りの少ない空なら双眼鏡でコアから外縁への広がりがはっきり見えます。' }],
      },
    },
  },
  {
    slug: 'orion-nebula-m42', catalogId: 'M42 / NGC 1976', type: 'nebula',
    raHours: 5.5881, decDeg: -5.3911, magnitude: '4.0', angularSizeArcmin: 85, angularSizeLabel: '85′ × 60′', recommendedFocalMm: 400,
    locales: {
      en: {
        name: 'Orion Nebula (M42)', constellationLabel: 'Orion', bestMonths: 'Nov–Mar',
        metaDescription: 'Calculate when the Great Orion Nebula (M42) rises and reaches maximum altitude tonight, plus framing focal length and Trapezium observing tips.',
        summary: 'The brightest diffuse emission nebula in the night sky, glowing clearly as the middle "fuzzy star" in Orion’s Sword beneath the three Belt stars.',
        howToFind: 'Locate Orion’s famous three-star Belt, then drop slightly south to the vertical triplet of Orion’s Sword—M42 shines right in the center.',
        photoTips: 'Bracket core HDR exposures (10s–15s for the Trapezium stars + 60s–120s for surrounding Running Man & red dust) around 250mm–600mm.',
        faq: [{ q: 'Can you see M42 from the city?', a: 'Yes! Through binoculars or a small telescope, M42’s misty wings and inner Trapezium stars show cleanly even in suburbs.' }],
      },
      zh: {
        name: '猎户座大星云 (M42)', constellationLabel: '猎户座', bestMonths: '11月–次年3月',
        metaDescription: '今晚何时看猎户座大星云 M42？在线计算本地升起与过中天时间、400mm焦距取景与 HDR 不过曝拍摄攻略。',
        summary: '全天肉眼最亮、最容易识别的发射星云。挂在猎户座腰带三星正下方的「宝剑」中间，用双筒甚至城市暗处肉眼就能看出朦胧雾气。',
        howToFind: '先找冬夜南方/东南方清晰排成一斜线的「猎户座三星腰带」，腰带正下方纵向排列的几颗星中间模糊的那团就是 M42。',
        photoTips: '星云中心四合星极为明亮！建议用 250–600mm 拍摄 10 秒短曝保留核心、再叠加 90 秒长曝展开红色氢云羽翼。',
        faq: [{ q: '城市里用普通双筒能看到 M42 吗？', a: '可以！哪怕在 Bortle 7–8 市区，用 8×42 双筒也能看到明显亮雾团；到郊区小望远镜还能分辨中心的四合星。' }],
      },
      'zh-tw': {
        name: '獵戶座大星雲 (M42)', constellationLabel: '獵戶座', bestMonths: '11月–3月',
        metaDescription: '計算今晚獵戶座大星雲 M42 升落時間與仰角，並附雙重曝光核心不過曝拍法。',
        summary: '冬夜夜空最耀眼的瀰漫星雲，肉眼看獵戶座腰帶三星正下方的寶劍中央即可見淡淡霧狀光芒。',
        howToFind: '找到獵戶座腰帶三顆亮星後往下找佩劍中段。',
        photoTips: '因為核心四合星極亮，拍攝 300–600mm 建議短曝（10秒）與長曝（60秒以上）HDR 疊合。',
        faq: [{ q: '手機或相機 50mm 拍得出粉紅色嗎？', a: '可以，長曝光多張疊加後即便 50mm 廣角也能帶出明顯的洋紅星雲亮點。' }],
      },
      ja: {
        name: 'オリオン大星雲（M42）', constellationLabel: 'オリオン座', bestMonths: '11月〜3月',
        metaDescription: '今夜のオリオン大星雲（M42）の出没時刻・南中高度を計算。小三ツ星の中央にある最も撮りやすい星雲の観察ガイド。',
        summary: '肉眼でもぼんやりと見えるほど明るい、冬の夜空を代表する星雲です。オリオン座の三ツ星の下に並ぶ「小三ツ星」の中央で輝いています。',
        howToFind: 'オリオン座の三ツ星のすぐ南側にある縦並びの「小三ツ星」の中央を探してください。',
        photoTips: '中心のトラペジウムが白飛びしやすいため、300mm前後で短時間露光と長時間露光を組み合わせるのがコツです。',
        faq: [{ q: '都会からでも見られますか？', a: 'はい、双眼鏡や小望遠鏡があれば市街地からでも中心の星雲の広がりが楽しめます。' }],
      },
    },
  },
  {
    slug: 'pleiades-m45', catalogId: 'M45 / Seven Sisters', type: 'cluster',
    raHours: 3.7833, decDeg: 24.1167, magnitude: '1.6', angularSizeArcmin: 110, angularSizeLabel: '110′', recommendedFocalMm: 200,
    locales: {
      en: {
        name: 'Pleiades Star Cluster (M45)', constellationLabel: 'Taurus', bestMonths: 'Oct–Mar',
        metaDescription: 'Check when the Pleiades (Seven Sisters, M45) rises tonight and how wide its glowing blue reflection nebulosity spans on your camera sensor.',
        summary: 'Known as the Seven Sisters or Subaru, M45 is a dazzling jewel-box open cluster of young blue-hot stars veiled in delicate sapphire reflection dust.',
        howToFind: 'Follow Orion’s three Belt stars upward past orange Aldebaran in Taurus until you hit a tiny tight dipper of crisp blue-white stars.',
        photoTips: 'A 135mm–250mm lens reveals M45’s wispy blue Merope reflection nebulae cleanly with 60–90 minutes of stacked exposures.',
        faq: [{ q: 'Why does M45 look like a tiny Little Dipper?', a: 'Six to seven brightest cluster members form a miniature dipper asterism roughly two degrees across—often mistaken for the Little Dipper!' }],
      },
      zh: {
        name: '昴宿星团 / 七姊妹星团 (M45)', constellationLabel: '金牛座', bestMonths: '10月–次年3月',
        metaDescription: '查看今晚昴宿星团 M45（七姊妹星团）方位与高度变化，以及 200mm 拍摄蓝色反射星云丝缕技巧。',
        summary: '中国古代称「昴宿」、日本称「Subaru」，是全天最著名的疏散星团，形似一把极小巧精致的勺子，由炽热的年轻蓝白恒星包裹在蓝色反射星云中。',
        howToFind: '沿着猎户座三星腰带往西北方向穿过亮红星毕宿五（金牛座眼睛），前面那簇紧密聚在一起的小蓝星团就是 M45。',
        photoTips: '双筒望远镜看 M45 比大口径更震撼！135–250mm 镜头累积曝光 1 小时以上就能清晰拍出标志性的蓝色梅洛佩星云丝缕。',
        faq: [{ q: '肉眼到底能数出几颗昴宿星？', a: '普通城市夜空通常可见 5–6 颗，良好暗空视力佳者能分辨 7–11 颗以上。' }],
      },
      'zh-tw': {
        name: '昴宿星團 / 七姊妹星團 (M45)', constellationLabel: '金牛座', bestMonths: '10月–3月',
        metaDescription: '查詢今晚昴宿星團 M45 在台灣/各地的升落時刻與 200mm 藍色反射星雲取景。',
        summary: '外觀如同一把迷你藍白勺子，是最受雙筒望遠鏡與深空攝影喜愛的美麗星團。',
        howToFind: '順著獵戶座腰帶三星往西北延長線越過紅亮的畢宿五即達。',
        photoTips: '使用 135–300mm 望遠鏡頭長曝疊合可帶出纏繞七顆亮星的藍紗狀反射星雲。',
        faq: [{ q: '為什麼常有人把它誤認成小熊座北斗？', a: '因為七顆最亮星剛好排成極似小斗杓的緊湊形狀，視徑約四個滿月寬。' }],
      },
      ja: {
        name: 'プレアデス星団（すばる・M45）', constellationLabel: 'おうし座', bestMonths: '10月〜3月',
        metaDescription: '今夜のすばる（M45）の見頃時刻と位置を計算。美しい青色の反射星雲を撮るおすすめ焦点距離もわかります。',
        summary: '日本では古来「すばる」として親しまれる散開星団。小さなひしゃく型に並んだ青白い星々を、繊細な青い反射星雲が包み込んでいます。',
        howToFind: 'オリオン座の三ツ星を北西（右斜め上）へ延長し、赤いアルデバランのさらに先にある青白い星のかたまりです。',
        photoTips: '双眼鏡が最適！撮影は135〜300mmの望遠レンズで露出を稼ぐと青い星雲のベールが浮かび上がります。',
        faq: [{ q: '肉眼でいくつの星が見えますか？', a: '都会では5〜6個、暗い空では7個〜10個以上を数えられます。' }],
      },
    },
  },
  {
    slug: 'milky-way-galactic-core', catalogId: 'Sagittarius A* Core', type: 'milky-way',
    raHours: 17.7611, decDeg: -29.0078, magnitude: 'Visual Band', angularSizeArcmin: 900, angularSizeLabel: '15°+ wide', recommendedFocalMm: 20,
    locales: {
      en: {
        name: 'Milky Way Galactic Core', constellationLabel: 'Sagittarius / Scorpius', bestMonths: 'Mar–Oct (varies by hemisphere)',
        metaDescription: 'Check tonight’s Milky Way Galactic Core rise, transit, and set times for your coordinates, plus ideal ultra-wide 14–24mm shutter rules.',
        summary: 'Looking toward Sagittarius and Scorpius reveals the brightest, richest core of our own spiral galaxy, framed by golden star clouds and dark dust lanes.',
        howToFind: 'Between April and September in the Northern Hemisphere (Feb–Nov in the South), look south-southeast above Scorpius’s fishhook and Sagittarius’s Teapot.',
        photoTips: 'Use 14mm–24mm f/1.4–f/2.8 glass on an untracked tripod following NPF shutter times (typically 10–15s) or mosaic at 35–50mm.',
        faq: [{ q: 'Why can you not see the Galactic Core in winter (Northern Hemisphere)?', a: 'In Dec–Jan the Galactic Core sits in the same direction as the Sun during daytime; winter nights face the fainter outer Orion-Perseus spiral arm.' }],
      },
      zh: {
        name: '银河系中心（银心）', constellationLabel: '人马座 / 天蝎座', bestMonths: '3月–10月',
        metaDescription: '查询今晚银河系中心（银心）本地升起、中天与落下时间及高度角，附超广角 14–24mm NPF 不拖线快门计算。',
        summary: '朝着人马座与天蝎座方向望去，就是我们所处银河系最密集明亮的中心核球，金色星云与暗黑尘埃带交织，也是每年追星最核心的目标。',
        howToFind: '北半球春末凌晨从东南方升起、盛夏上半夜正南高悬、秋季落于西南；找到天蝎座亮红星「心宿二」与其旁「茶壶状」人马座即可。',
        photoTips: '14–24mm 大光圈广角搭配 NPF 法则（全画幅 20mm f/1.8 约 10–12 秒）即可定格繁星与地景，配合 35–50mm 多张接片细节更炸裂。',
        faq: [{ q: '为什么北半球冬天晚上看不到银河中心？', a: '因为每年 12 月至 1 月太阳刚好运行到人马座方向，银心都在白天随太阳同升同落，冬季夜晚朝向的是银道外侧（猎户-英仙旋臂）。' }],
      },
      'zh-tw': {
        name: '銀河系中心（銀心）', constellationLabel: '人馬座 / 天蠍座', bestMonths: '3月–10月',
        metaDescription: '查詢今晚當地銀河銀心幾點升起與最佳仰角方位，計算不拖線廣角快門。',
        summary: '人馬座與天蠍座之間的濃密金色星雲即為銀河系核心方向，搭配暗星雲結構是全年度星空攝影最高人氣題材。',
        howToFind: '從天蠍座橘紅色的心宿二往東側人馬座茶壺上方延伸。',
        photoTips: '14–24mm 廣角大光圈鏡頭搭配 NPF 快門計算機即可拍出清晰星點，推薦使用暗空地查詢無光害方位。',
        faq: [{ q: '什麼時段最容易拍到完整銀河拱橋？', a: '3 月下旬至 5 月凌晨或初夏上半夜，銀心斜升、仰角在 20°–35° 之間時最容易與山海地景構成拱橋。' }],
      },
      ja: {
        name: '天の川・銀河中心部', constellationLabel: 'いて座・さそり座', bestMonths: '3月〜10月',
        metaDescription: '今夜あなたの街から天の川の中心部（いて座方向）が何時に昇り南中するかを計算。広角14〜24mmの露光時間目安も表示。',
        summary: 'さそり座のアンタレスといて座の南斗六星付近に広がる、天の川で最も明るく濃い中心領域です。',
        howToFind: '春は未明の南東、夏は夜の南〜南西の空で、さそり座のS字カーブのすぐ左（東）に濃く立ち上っています。',
        photoTips: '14〜24mm f/1.8クラスの超広角レンズでNPFルールに沿った10〜15秒露光が定番です。',
        faq: [{ q: '南半球で天の川が真上に来るのはいつ？', a: '5月〜9月の夜に天頂（80°超）を通過し、日本よりも圧倒的に高く鮮明に見えます。' }],
      },
    },
  },
  {
    slug: 'lagoon-nebula-m8', catalogId: 'M8 / NGC 6523', type: 'nebula',
    raHours: 18.0600, decDeg: -24.3867, magnitude: '6.0', angularSizeArcmin: 90, angularSizeLabel: '90′ × 40′', recommendedFocalMm: 400,
    locales: {
      en: { name: 'Lagoon Nebula (M8)', constellationLabel: 'Sagittarius', bestMonths: 'May–Sep', metaDescription: 'Track when M8 Lagoon Nebula rises above your southern horizon tonight and how to frame M8 + Trifid M20 together.', summary: 'A luminous pink hydrogen star-factory anchored in the core of the summer Milky Way right beside the Trifid Nebula (M20).', howToFind: 'Scan just above the spout of Sagittarius’s Teapot with binoculars; M8 appears as a distinct glowing patch split by a dark dust lane.', photoTips: 'A 250mm–400mm focal length frames both Lagoon Nebula (M8) and Trifid Nebula (M20) in one legendary field.', faq: [{ q: 'Can you frame Lagoon and Trifid together?', a: 'Yes! At 250–350mm on APS-C or Full Frame, M8 and M20 fit comfortably side by side.' }] },
      zh: { name: '礁湖星云 (M8)', constellationLabel: '人马座', bestMonths: '5–9月', metaDescription: '计算今晚人马座礁湖星云 M8 仰角时间，与三叶星云 M20 双星云同框焦段攻略。', summary: '嵌入夏季银河核心最耀眼处的巨型玫瑰红发射星云，与旁边的三叶星云（M20）组成深空摄影经典「双子星云组合」。', howToFind: '正夏季往人马座茶壶壶嘴上方稍偏左用双筒扫视即可见到明显亮斑。', photoTips: '300–450mm 焦段极佳，可轻松把粉红的 M8 与红蓝相间的 M20 同时框在一张构图里。', faq: [{ q: '礁湖星云适合多长焦距？', a: '单拍或与 M20 同框，250–400mm 是黄金甜区。' }] },
      'zh-tw': { name: '礁湖星雲 (M8)', constellationLabel: '人馬座', bestMonths: '5–9月', metaDescription: '查詢 M8 礁湖星雲升落仰角與 M20 三葉星雲雙星雲同框焦段。', summary: '夏季銀河心臟地帶最亮的粉紅星雲，旁邊就是極上鏡的三葉星雲 M20。', howToFind: '從人馬座茶壺嘴正上方尋找即可。', photoTips: '300–400mm 焦段是同框 M8 與 M20 的完美選擇。', faq: [{ q: '普通雙筒看得到嗎？', a: '在郊區暗夜用雙筒即可清楚看到它如雲霧般的小亮團。' }] },
      ja: { name: '干潟星雲（M8）', constellationLabel: 'いて座', bestMonths: '5月〜9月', metaDescription: '夏の天の川の定番・干潟星雲（M8）の高度と観察時間、三裂星雲（M20）との同時撮影ガイド。', summary: '夏の天の川中心部に位置する明るく大きな散光星雲。すぐ隣にある三裂星雲（M20）と合わせた構図が世界中の天文ファンに人気です。', howToFind: 'いて座の南斗六星（ティーポット）の注ぎ口の上を双眼鏡で探すと見つけやすいです。', photoTips: '300〜400mmの望遠レンズでM8とM20が1枚に収まります。', faq: [{ q: '双眼鏡でも見えますか？', a: 'はい、暗い空では細長い光のシミとして簡単に確認できます。' }] },
    },
  },
  {
    slug: 'whirlpool-galaxy-m51', catalogId: 'M51 / NGC 5194', type: 'galaxy',
    raHours: 13.4979, decDeg: 47.1952, magnitude: '8.4', angularSizeArcmin: 11, angularSizeLabel: '11′ × 7′', recommendedFocalMm: 800,
    locales: {
      en: { name: 'Whirlpool Galaxy (M51)', constellationLabel: 'Canes Venatici', bestMonths: 'Feb–Jul', metaDescription: 'Check tonight’s transit altitude for the Whirlpool Galaxy (M51) below the Big Dipper handle plus focal length guidance.', summary: 'A textbook face-on spiral galaxy locked in a dramatic gravitational dance with companion NGC 5195 just under the Big Dipper’s handle.', howToFind: 'Start at Alkaid (end star of the Big Dipper handle) and hop ~3.5° southwest.', photoTips: 'Because M51 spans only 11 arcminutes, 600mm–1200mm telescopes resolve its grand spiral bridge cleanly.', faq: [{ q: 'Why is M51 a spring favorite?', a: 'For Northern Hemisphere observers it climbs almost directly overhead on spring evenings, minimizing atmospheric distortion.' }] },
      zh: { name: '涡状星系 (M51)', constellationLabel: '猎犬座', bestMonths: '2–7月', metaDescription: '计算北斗斗柄下方涡状星系 M51 今晚仰角，附长焦 800mm 深空取景参数。', summary: '正对地球的「教科书级」漩涡星系，正与伴星系 NGC 5195 发生引力潮汐拉扯，悬在北斗七星斗柄末端不远处。', howToFind: '找到北斗七星斗柄最后一颗亮星摇光（瑶光），向西南延伸约 3.5°。', photoTips: '视尺寸较小（仅 11 角分），推荐 600–1200mm 长焦望远镜或小像元 CMOS 拍摄旋臂尘埃细节。', faq: [{ q: '春季看 M51 为什么效果最好？', a: '北半球春夜 M51 会升至接近天顶，穿过大气层最薄、视宁度最锐利。' }] },
      'zh-tw': { name: '渦狀星系 (M51)', constellationLabel: '獵犬座', bestMonths: '2–7月', metaDescription: '查詢 M51 渦狀星系今夜方位高度與長焦望遠鏡視場計算。', summary: '宛如宇宙太極般正對地球的雙星系碰撞結構，緊鄰北斗七星斗柄末端。', howToFind: '由北斗七星末端「搖光」往西南方小幅移動即可找到。', photoTips: '600mm–1200mm 長焦攝影能看清旋臂與伴星系潮汐橋樑。', faq: [{ q: '需要赤道儀嗎？', a: '需要，在 800mm 長焦下建議配合導星進行數十秒至數分鐘曝光。' }] },
      ja: { name: '子持ち銀河（M51）', constellationLabel: 'りょうけん座', bestMonths: '2月〜7月', metaDescription: '北斗七星の柄の先にあるM51（子持ち銀河）の高度・南中時刻と推奨焦点距離。', summary: '正面を向いた美しい渦巻銀河と伴銀河NGC 5195が寄り添う春の人気天体です。', howToFind: '北斗七星の柄の先端の星（アルカイド）から南西へ約3.5°たどった所にあります。', photoTips: '見かけが11分角と小さいため、600mm〜1200mmの望遠鏡が適しています。', faq: [{ q: '小望遠鏡でも渦巻きが見えますか？', a: '暗い空で大口径（20cm前後）なら淡い腕の濃淡が感じられ、写真なら小口径でも綺麗に写ります。' }] },
    },
  },
  {
    slug: 'ring-nebula-m57', catalogId: 'M57 / NGC 6720', type: 'nebula',
    raHours: 18.8931, decDeg: 33.0289, magnitude: '8.8', angularSizeArcmin: 2.5, angularSizeLabel: '2.5′ × 1.5′', recommendedFocalMm: 1200,
    locales: {
      en: { name: 'Ring Nebula (M57)', constellationLabel: 'Lyra', bestMonths: 'May–Nov', metaDescription: 'Locate the Ring Nebula (M57) in Lyra tonight with live transit elevation and high-magnification telescope tips.', summary: 'A luminous smoke-ring planetary nebula nestled halfway between the two bottom stars of Lyra’s tiny parallelogram.', howToFind: 'Look near bright blue-white Vega, locate the small parallelogram beside it, and aim midway between Sulafat and Sheliak.', photoTips: 'Tiny (2.5′)—use 1000mm–2000mm telescopes or lucky-imaging planetary cameras to capture its turquoise inner core and salmon rim.', faq: [{ q: 'Can you see M57 in a backyard telescope?', a: 'Yes! Because its surface brightness is compact, a 4-inch or 6-inch telescope shows a crisp ghostly donut even in light-polluted yards.' }] },
      zh: { name: '指环星云 (M57)', constellationLabel: '天琴座', bestMonths: '5–11月', metaDescription: '查询天琴座织女星旁指环星云 M57 今晚高度与高倍长焦观测指南。', summary: '挂在织女星旁天琴座小平行四边形底边正中间的行星状星云，外观如同一枚完美悬浮在黑夜中的彩色烟圈。', howToFind: '夏秋夜晚先在头顶找最亮的织女星，它下方小平行四边形底端两颗亮星正中央就是 M57。', photoTips: '尺寸极小（仅 2.5 角分），适合 1000–2000mm 长焦望远镜观察与拍摄。', faq: [{ q: '市区院子里能用小望远镜看到指环星云吗？', a: '可以！虽然小但面亮度高，100mm 以上折射/牛反用高倍目镜就能看出明显“小甜甜圈”。' }] },
      'zh-tw': { name: '指環星雲 (M57)', constellationLabel: '天琴座', bestMonths: '5–11月', metaDescription: '查詢 M57 指環星雲今夜高度時間與高倍觀測提示。', summary: '位於夏季大三角織女星下方的一枚彩色行星狀星雲「甜甜圈」。', howToFind: '瞄準天琴座四邊形底端兩顆星的正中央連線。', photoTips: '建議 1000mm 以上長焦搭配幸運成像或窄帶拍攝。', faq: [{ q: '大小跟木星相比如何？', a: '視直徑略大於木星，需要高倍放大欣賞。' }] },
      ja: { name: '環状星雲（M57・リング星雲）', constellationLabel: 'こと座', bestMonths: '5月〜11月', metaDescription: '夏のベガ近くにあるM57（リング星雲）の高度・南中時刻と高倍率での観察方法。', summary: 'こと座の小さな平行四辺形の底辺の中間に浮かぶ、タバコの煙の輪のような惑星状星雲です。', howToFind: '織姫星（ベガ）のすぐ脇にある平行四辺形の、下側の2つの星のちょうど真ん中に位置します。', photoTips: '非常に小さいため1000〜2000mmの高焦点望遠鏡が活躍します。', faq: [{ q: '小さな望遠鏡でも輪に見えますか？', a: 'はい、口径8〜10cm以上の望遠鏡で倍率80〜150倍にするとリング状に見えます。' }] },
    },
  },
  {
    slug: 'hercules-cluster-m13', catalogId: 'M13 / NGC 6205', type: 'cluster',
    raHours: 16.6950, decDeg: 36.4614, magnitude: '5.8', angularSizeArcmin: 20, angularSizeLabel: '20′', recommendedFocalMm: 800,
    locales: {
      en: { name: 'Great Hercules Globular Cluster (M13)', constellationLabel: 'Hercules', bestMonths: 'Apr–Oct', metaDescription: 'Track when M13 Great Hercules Cluster reaches peak elevation tonight with telescope & telephoto framing tips.', summary: 'The Northern sky’s grandest globular cluster—hundreds of thousands of ancient stars tightly packed like spilled diamond dust.', howToFind: 'Find the Keystone trapezoid in Hercules between Vega and Arcturus; M13 sits one-third of the way down its western edge.', photoTips: 'Crisp in 500–1000mm scopes; short 30–60s subframes keep the dense golden core cleanly resolved into pinpoint stars.', faq: [{ q: 'Can you spot M13 with binoculars?', a: 'Yes, under dark rural skies it glows as a neat round fuzzy ball right on the edge of naked-eye visibility.' }] },
      zh: { name: '武仙座大球状星团 (M13)', constellationLabel: '武仙座', bestMonths: '4–10月', metaDescription: '计算北天最壮丽球状星团 M13 今晚升高位置与望远镜星点分解拍法。', summary: '北半球最宏伟的球状星团，汇聚数十万颗古老恒星，在望远镜里宛如洒满黑丝绒上的碎钻。', howToFind: '在织女星与大角星之间找到武仙座的梯形躯干「基石（Keystone）」，西侧边上三分之一处即是。', photoTips: '500–1000mm 望远镜极佳；拍单张 30–60 秒防止中心星点过曝黏连。', faq: [{ q: '双筒能看到 M13 吗？', a: '可以，黑夜里用双筒看起来像一颗明显比周围更蓬松的白色光球。' }] },
      'zh-tw': { name: '武仙座大球狀星團 (M13)', constellationLabel: '武仙座', bestMonths: '4–10月', metaDescription: '查詢武仙座 M13 球狀星團今夜仰角與 500–1000mm 拍法。', summary: '北天最震撼的數十萬顆恆星聚集體，視覺觀測像炸開的銀色雪球。', howToFind: '在織女星與大角星連線附近的梯形星群西緣尋找。', photoTips: '縮短單張曝光秒數可將中心核心分解成一顆顆銳利星點。', faq: [{ q: '適合城市觀測嗎？', a: '星團抗光害能力優於星雲，市郊用小望遠鏡即可看清繁密外緣。' }] },
      ja: { name: 'ヘルクレス座球状星団（M13）', constellationLabel: 'ヘルクレス座', bestMonths: '4月〜10月', metaDescription: '北天最大の球状星団M13の高度と観察ガイド。望遠鏡で星粒がびっしり分解して見える傑作天体です。', summary: '数十万個の古い星が球状に密集した北天最大の球状星団です。', howToFind: 'こと座のベガとうしかい座のアークトゥルスの間にある台形（キーストーン）の西辺の上から1/3の所にあります。', photoTips: '500〜1000mm程度で撮影し、中心が白飛びしないよう露出時間を抑えると星粒が綺麗に分離します。', faq: [{ q: '口径何センチから中心が星に分解しますか？', a: '暗い空なら口径10〜15cmでも周辺から中心にかけて細かい粒に見え始めます。' }] },
    },
  },
  {
    slug: 'rosette-nebula-ngc2237', catalogId: 'NGC 2237 / Caldwell 49', type: 'nebula',
    raHours: 6.5333, decDeg: 4.9500, magnitude: '9.0', angularSizeArcmin: 80, angularSizeLabel: '80′', recommendedFocalMm: 350,
    locales: {
      en: { name: 'Rosette Nebula (NGC 2237)', constellationLabel: 'Monoceros', bestMonths: 'Dec–Mar', metaDescription: 'Check when the Rosette Nebula (NGC 2237) climbs highest east of Orion tonight plus Ha/SHO focal recommendations.', summary: 'A vast winter rose-shaped emission nebula east of Betelgeuse, glowing vividly in H-alpha and dual-band filters.', howToFind: 'Look just east of Orion’s red shoulder Betelgeuse toward Monoceros; binoculars show the inner open cluster NGC 2244.', photoTips: 'At 80 arcminutes wide, a 300–400mm widefield refractor frames the full rose blossom cleanly.', faq: [{ q: 'Why is the Rosette Nebula hard to see visually?', a: 'Human night vision is insensitive to deep red H-alpha light, making it dramatic in cameras yet subtle visually.' }] },
      zh: { name: '玫瑰星云 (NGC 2237)', constellationLabel: '麒麟座', bestMonths: '12月–次年3月', metaDescription: '计算冬季红玫瑰星云 NGC 2237 今晚高度与 350mm 窄带双峰取景参数。', summary: '位于猎户座红超巨星参宿四东侧的巨型发射星云，因形似一朵盛开的红色玫瑰花瓣而闻名深空摄影界。', howToFind: '找到猎户座左上角的参宿四，往东移动约 10° 先用双筒找到内部的亮星团 NGC 2244。', photoTips: '视直径达 80 角分（近三个满月），300–400mm 焦段配合双窄带滤镜或改机效果极度惊艳。', faq: [{ q: '肉眼望远镜看玫瑰星云是红色的吗？', a: '不是，人眼暗视觉几乎对 656nm 红光不敏感，目视只能看到中心疏散星团，拍照才能还原满朵玫瑰。' }] },
      'zh-tw': { name: '玫瑰星雲 (NGC 2237)', constellationLabel: '麒麟座', bestMonths: '12月–3月', metaDescription: '查詢冬季玫瑰星雲 NGC 2237 方位仰角與 300–400mm 窄頻濾鏡取景指南。', summary: '冬天最浪漫的深空攝影玫瑰花瓣，就藏在獵戶座參宿四旁。', howToFind: '先用星圖瞄準中心亮星團 NGC 2244。', photoTips: '搭配 300–400mm 小折射與 Hα/OIII 雙窄頻濾鏡最適合。', faq: [{ q: '未改機相機拍得出玫瑰嗎？', a: '拍得出輪廓但對比偏弱；有条件建議使用改機或天文冷卻相機加雙窄頻濾鏡。' }] },
      ja: { name: 'バラ星雲（NGC 2237）', constellationLabel: 'いっかくじゅう座', bestMonths: '12月〜3月', metaDescription: '冬の定番・バラ星雲（NGC 2237）の高度計算と300〜400mm広視野レンズでの構図ガイド。', summary: 'オリオン座のベテルギウスの東隣に咲く、まさに一輪のバラのような巨大な赤い散光星雲です。', howToFind: 'ベテルギウスの東約10°にある中心部の星団NGC 2244を目印に導入します。', photoTips: '見かけの大きさが80分角と大きいため、300〜400mmの小型鏡筒や望遠レンズにデュアルナローバンドフィルターの組み合わせが定番です。', faq: [{ q: '望遠鏡で直接赤く見えますか？', a: '眼視では中心の星団だけが明るく見え、花びらは長露光写真で鮮やかに写し出されます。' }] },
    },
  },
  {
    slug: 'north-america-nebula-ngc7000', catalogId: 'NGC 7000', type: 'nebula',
    raHours: 20.9800, decDeg: 44.3300, magnitude: '4.0', angularSizeArcmin: 120, angularSizeLabel: '120′ × 100′', recommendedFocalMm: 200,
    locales: {
      en: { name: 'North America Nebula (NGC 7000)', constellationLabel: 'Cygnus', bestMonths: 'Jun–Nov', metaDescription: 'Find when the North America Nebula (NGC 7000) beside Deneb reaches zenith tonight plus widefield 135–250mm framing.', summary: 'An enormous emission nebula shaped uncannily like the North American continent resting just east of Deneb in the Summer Triangle.', howToFind: 'Locate Deneb at the tail of Cygnus (Northern Cross); NGC 7000 sits just 3° east alongside the Pelican Nebula.', photoTips: 'Spans 2 degrees across—a 135mm–250mm lens captures both the North America and Pelican Nebulae together.', faq: [{ q: 'How wide is NGC 7000 compared to the Full Moon?', a: 'It spans over 2° × 1.6°—covering more than four Full Moons side by side!' }] },
      zh: { name: '北美洲星云 (NGC 7000)', constellationLabel: '天鹅座', bestMonths: '6–11月', metaDescription: '计算夏季大三角天津四旁北美洲星云 NGC 7000 今晚高度与 135–250mm 鹈鹕同框焦段。', summary: '位于天鹅座最亮星天津四东侧 3° 处，外形酷似北美洲大陆地图的巨型发光星云，紧邻鹈鹕星云组成夏秋顶流大视野深空组。', howToFind: '夏秋夜晚先锁定天鹅座头顶（尾部）的「天津四」，往东微移约两指宽即是（建议配合暗空和摄影）。', photoTips: '135mm–250mm 焦段可以直接一网打尽北美洲与旁边的鹈鹕星云。', faq: [{ q: '为什么明明叫 4 等却不太容易肉眼直接看清？', a: '因为它的总亮度摊在超过 4 个满月那么大的面积上，表面亮度极分散，双筒加 UHC 滤镜或相机长曝效果最好。' }] },
      'zh-tw': { name: '北美洲星雲 (NGC 7000)', constellationLabel: '天鵝座', bestMonths: '6–11月', metaDescription: '查詢天鵝座北美洲星雲 NGC 7000 今夜方位仰角與 135–250mm 廣域雙星雲拍法。', summary: '緊鄰夏季大三角天津四，輪廓神似美洲大陸的超大型發射星雲。', howToFind: '對準天鵝座尾端亮星天津四偏東 3°。', photoTips: '200mm 望遠鏡頭剛好將北美洲星雲與鵜鶘星雲雙雙收入畫框。', faq: [{ q: '需要赤道儀嗎？', a: '135mm–200mm 搭配小型星野赤道儀可輕鬆拍出驚豔紅色細節。' }] },
      ja: { name: '北アメリカ星雲（NGC 7000）', constellationLabel: 'はくちょう座', bestMonths: '6月〜11月', metaDescription: 'デネブの隣にある北アメリカ星雲（NGC 7000）の高度と、135〜250mmでペリカン星雲と並べて撮るコツ。', summary: '夏の大三角デネブのすぐ東に位置する、北アメリカ大陸にそっくりな巨大散光星雲です。', howToFind: 'はくちょう座のデネブから東へ約3°の銀河濃密部にあります。', photoTips: '幅約2°（満月4個分）あるため、135〜250mmの望遠レンズでペリカン星雲とツーショットに収めるのが人気です。', faq: [{ q: '普通のカメラでも写りますか？', a: '明るいレンズで露出を稼げば無改造機でも形が浮かび、フィルター併用でさらに鮮明になります。' }] },
    },
  },
  {
    slug: 'orion-constellation', catalogId: 'Orion (ORI)', type: 'constellation',
    raHours: 5.5, decDeg: 5.0, magnitude: '0.1–1.7', angularSizeArcmin: 1200, angularSizeLabel: '20° tall', recommendedFocalMm: 35,
    locales: {
      en: { name: 'Orion Constellation', constellationLabel: 'Orion', bestMonths: 'Nov–Mar', metaDescription: 'Check when Orion rises, peaks, and sets from your location tonight—plus key stars Betelgeuse, Rigel & the Belt.', summary: 'Winter’s unmistakable celestial hunter—anchored by three crisp Belt stars, fiery orange Betelgeuse, dazzling blue-white Rigel, and the Orion Nebula.', howToFind: 'Look east-southeast on winter evenings; Orion stands tall with four bright corner stars framing the three-star diagonal Belt.', photoTips: 'A 35mm–50mm lens frames the entire constellation cleanly alongside foreground trees or snowy peaks.', faq: [{ q: 'Which direction does Orion’s Belt point?', a: 'Downward/east points toward Sirius (brightest star in the night sky), while upward/west leads to Aldebaran and the Pleiades.' }] },
      zh: { name: '猎户座', constellationLabel: '猎户座', bestMonths: '11月–次年3月', metaDescription: '查询今晚猎户座何时升起与落下，识别红超巨星参宿四、蓝超巨星参宿七及三星腰带指南。', summary: '冬夜全天最具辨识度的王者星座：中间三颗等距排成直线的腰带亮星、左上橘红参宿四与右下冰蓝参宿七形成完美对称。', howToFind: '初冬傍晚从东方升起、隆冬半夜直悬正南天空；无论南北半球都能清晰看见。', photoTips: '35–50mm 镜头最适合把整个猎户座巨人连同前景雪山、古建拍入一张画面。', faq: [{ q: '“三星高照”指的就是猎户座腰带吗？', a: '是的！中国民间常说的“三星正南，就要过年”指的正是立春前夕傍晚高悬正南方的猎户座腰带三星。' }] },
      'zh-tw': { name: '獵戶座', constellationLabel: '獵戶座', bestMonths: '11月–3月', metaDescription: '計算今晚獵戶座升起與中天時刻，並認識參宿四、參宿七與腰帶三星指引。', summary: '冬夜最壯闊華麗的星座，坐擁多顆一等亮星與大星雲。', howToFind: '腰帶三星向東南延伸指向天狼星，往西北延伸指向金牛座昴宿。', photoTips: '35mm 與 50mm 定焦鏡是拍攝整個獵戶座帶地景的最佳焦段。', faq: [{ q: '南半球看獵戶座是什麼樣子？', a: '在南半球獵戶座是上下顛倒的（參宿七在上方、寶劍朝上舉）。' }] },
      ja: { name: 'オリオン座', constellationLabel: 'オリオン座', bestMonths: '11月〜3月', metaDescription: '今夜のオリオン座の出没時刻と高さ。ベテルギウス・リゲル・三ツ星の探し方と冬の大三角への辿り方。', summary: '冬の夜空で誰にでもすぐ見つかる最も有名な星座。赤色のベテルギウスと青白いリゲル、中央の三ツ星が冬の目印になります。', howToFind: '冬の夕方〜夜に東〜南の空で見つかります。三ツ星を左下に辿るとシリウス、右上に辿るとすばるが見つかります。', photoTips: '35mm〜50mmレンズで星座全体と地上の風景を美しく収められます。', faq: [{ q: '「冬の大三角」のどの星がオリオン座ですか？', a: '左上の赤い星「ベテルギウス」が、シリウス・プロキオンとともに冬の大三角を作ります。' }] },
    },
  },
  {
    slug: 'ursa-major-big-dipper', catalogId: 'Ursa Major / Big Dipper', type: 'constellation',
    raHours: 11.3, decDeg: 55.0, magnitude: '1.8–2.4', angularSizeArcmin: 1500, angularSizeLabel: '25°', recommendedFocalMm: 24,
    locales: {
      en: { name: 'Big Dipper & Ursa Major', constellationLabel: 'Ursa Major', bestMonths: 'Year-round (highest Feb–Jul)', metaDescription: 'Find the Big Dipper’s exact altitude and compass orientation tonight and learn how to pointer-navigate straight to Polaris (True North).', summary: 'Northern sky’s ultimate navigation compass: the two outer bowl stars (Dubhe & Merak) point directly to Polaris—True North.', howToFind: 'Look northward any clear night; in spring evenings the Dipper climbs high overhead, while autumn nights see it hugging the northern horizon.', photoTips: 'Wide 16mm–28mm framing connects the Dipper cleanly with Polaris for classic nightscape North Star trails.', faq: [{ q: 'How do you find True North using the Big Dipper?', a: 'Draw an imaginary line through the two stars forming the outer edge of the Dipper’s bowl and extend it 5× their spacing straight to Polaris.' }] },
      zh: { name: '大熊座 / 北斗七星', constellationLabel: '大熊座', bestMonths: '全年（2–7月最高）', metaDescription: '查询今晚北斗七星本地方向与高度角，学习用指极星 5 倍距离秒找正北极星。', summary: '北半球野外辨别真北方向的最可靠天然罗盘——勺口外侧两颗「指极星」天枢、天璇向外延伸 5 倍距离，直指北极星（真北）。', howToFind: '春夜高挂北方天顶附近，秋季贴近北方低空，夜晚绕北极星逆时针旋转（斗柄东指天下皆春）。', photoTips: '16–28mm 超广角适合把大北斗七星与北极星、地景同时收入星轨叠图作品。', faq: [{ q: '怎么用北斗七星确定真北？', a: '连接斗口最外端的两颗星（天璇 → 天枢），向开口方向直线延长约两星间距的 5 倍，遇到的那颗中等亮星就是北极星。' }] },
      'zh-tw': { name: '大熊座 / 北斗七星', constellationLabel: '大熊座', bestMonths: '全年（春夏最高）', metaDescription: '查詢今晚北斗七星方位高度與尋求真北北極星口訣。', summary: '最經典的北天七星勺子，勺口延長五倍距離即可精準找到正北方的北極星。', howToFind: '面向北方天空，春高秋低繞北極星轉動。', photoTips: '16–24mm 廣角可同時納入整把北斗七星與地面地景做星軌疊圖。', faq: [{ q: '台灣或南部低緯度冬天看得到北斗嗎？', a: '秋季與初冬上半夜在低緯度地區可能有一部分貼近北方地平線甚至暫時沒入山後，凌晨會重新高昇。' }] },
      ja: { name: 'おおぐま座／北斗七星', constellationLabel: 'おおぐま座', bestMonths: '通年（春〜夏は高く見やすい）', highlight: undefined as never, metaDescription: '今夜の北斗七星の高度・方角と、ひしゃくの先から真北の「北極星」を正確に見つける方法。', summary: '北の空の絶対的な道しるべ。ひしゃくの先の2つの星を5倍伸ばした先に北極星（真北）が輝いています。', howToFind: '春は高い空、秋は北の低い空に回転しながら姿を見せます。', photoTips: '16〜24mmの広角レンズで北極星と一緒に収める星景・日周運動撮影が人気です。', faq: [{ q: '北極星の見つけ方は？', a: 'ひしゃくの水を汲む側の外側の2星を結び、開いた方向へ間隔の約5倍伸ばすと北極星に当たります。' }] },
    } as SkyTargetLocaleCopy,
  },
  {
    slug: 'cassiopeia-constellation', catalogId: 'Cassiopeia (CAS)', type: 'constellation',
    raHours: 1.0, decDeg: 60.0, magnitude: '2.2–2.7', angularSizeArcmin: 780, angularSizeLabel: '13°', recommendedFocalMm: 35,
    locales: {
      en: { name: 'Cassiopeia Constellation', constellationLabel: 'Cassiopeia', bestMonths: 'Year-round (highest Sep–Feb)', metaDescription: 'Track Cassiopeia’s height and compass bearing tonight—north sky’s crisp "W" and autumn Milky Way anchor.', summary: 'Perched opposite the Big Dipper across Polaris, Cassiopeia’s unmistakable zig-zag "W" sparkles right inside the autumn-winter Milky Way.', howToFind: 'When the Big Dipper sinks low in autumn/winter evenings, look high in the northern sky for a bright five-star "W" or "M".', photoTips: 'A 35mm–50mm shot reveals rich star clouds plus nearby Double Cluster and Heart/Soul nebulae.', faq: [{ q: 'How does Cassiopeia also help find North?', a: 'Polaris sits directly opposite the Big Dipper across Cassiopeia—roughly bisecting the open angle of the W’s center toward Polaris.' }] },
      zh: { name: '仙后座', constellationLabel: '仙后座', bestMonths: '全年（9月–次年2月最高）', metaDescription: '查询今晚北方夜空 W 形「仙后座」仰角与位置，辅助寻找北极星与冬季银河摄影。', summary: '在北极星另一侧与北斗七星遥相对望的「W」/「M」字型亮星座，且正躺在秋冬季银河核心之上，星群密集。', howToFind: '秋冬北斗七星沉向北方低空时，抬头高处闪亮五颗星排成的 M 或 W 字样就是仙后座。', photoTips: '35–50mm 广角就能连同附近的英仙座双星团、心魂星云区域一并收入画面。', faq: [{ q: '北斗七星看不见时怎么用仙后座找北？', a: '把 W 形左右两端分别向中间延伸交叉点朝底端中星连线，沿着 W 开口方向约 5 倍距离也是北极星。' }] },
      'zh-tw': { name: '仙后座', constellationLabel: '仙后座', bestMonths: '全年（秋冬最高）', metaDescription: '查詢今晚仙后座 W 字星群位置與冬季尋找北極星的方法。', summary: '秋冬當北斗隱入北方低空時，接棒高掛北方指路的就是醒目的 W 形仙后座。', howToFind: '面向北方抬頭尋找五顆亮星組成的 W 或 M 字型。', photoTips: '35–50mm 鏡頭可直接涵蓋冬季銀河星場與英仙雙星團方向。', faq: [{ q: '仙后座裡有銀河嗎？', a: '有，而且正好橫跨秋冬繁星極為密集的銀河帶。' }] },
      ja: { name: 'カシオペヤ座', constellationLabel: 'カシオペヤ座', bestMonths: '通年（秋〜冬は高い）', metaDescription: '北の空のW字「カシオペヤ座」の今夜の高度・方角と、冬の北極星の探し方。', summary: '北極星を挟んで北斗七星の反対側にあり、秋から冬にかけて高い空でW字（またはM字）に輝く天の川の中の星座です。', howToFind: '北の空で5つの2〜3等星が作るアルファベットのW字を探します。', photoTips: '35〜50mmレンズで秋の天の川や二重星団、ハート・ソウル星雲周辺を広く写せます。', faq: [{ q: '北斗七星が沈む秋・冬の北の目印は？', a: 'W字の両外側の辺を延長して交わる点から中央の星へ伸ばした線の約5倍先に北極星があります。' }] },
    },
  },
  {
    slug: 'scorpius-constellation', catalogId: 'Scorpius (SCO)', type: 'constellation',
    raHours: 16.9, decDeg: -30.0, magnitude: '1.0–1.6', angularSizeArcmin: 1800, angularSizeLabel: '30°', recommendedFocalMm: 24,
    locales: {
      en: { name: 'Scorpius Constellation', constellationLabel: 'Scorpius', bestMonths: 'May–Sep', metaDescription: 'Check when Scorpius and fiery red Antares rise south tonight, marking the bright summer Galactic Core.', summary: 'Summer’s grand J-shaped fishhook dominated by ruby-red supergiant Antares, guarding the Rho Ophiuchi colorful cloud complex and Galactic Core.', howToFind: 'Face south on summer nights; look for bright orange-red Antares anchoring a sweeping curving tail dipping toward the southern horizon.', photoTips: 'An 85mm–135mm lens around Antares unlocks the dramatic yellow-blue-crimson Rho Ophiuchi cloud complex!', faq: [{ q: 'Why does Scorpius sit low in high northern cities?', a: 'Scorpius’s tail curves down near -35° to -45° declination, so observers north of 45°N need clean southern ocean or valley horizons.' }] },
      zh: { name: '天蝎座（心宿二）', constellationLabel: '天蝎座', bestMonths: '5–9月', metaDescription: '查询夏季南天最醒目的天蝎座及红色心宿二今晚升起时刻与仰角，搭配调色盘与银心摄影指南。', summary: '夏夜南方天空最具王者气象的巨型「S 钩形」星座，胸口闪烁着耀眼的红超巨星「心宿二」（古称大火），身旁藏着调色盘星云并紧贴银河中心。', howToFind: '夏夜面向南方低中空，寻找那颗明显发红的亮星心宿二，顺着它向右延伸三叉爪、向下拖出弯弯蝎尾。', photoTips: '广角 20mm 拍蝎尾勾住银心；换上 85–135mm 对准心宿二即可收服绚丽的「天蝎调色盘（蛇夫座 ρ 星云）」！', faq: [{ q: '心宿二和火星为什么古人称“荧惑守心”？', a: '因为心宿二位于黄道附近且同样呈明显红光，火星（古称荧惑）每逢在心宿二旁留行便显得极其赤亮。' }] },
      'zh-tw': { name: '天蠍座（心宿二）', constellationLabel: '天蠍座', bestMonths: '5–9月', metaDescription: '查詢今晚天蠍座心宿二與調色盤星雲高度時刻指南。', summary: '夏夜南方最霸氣的鉤形星座，紅星心宿二旁即是最彩色夢幻的調色盤星雲。', howToFind: '面向正南至東南找紅亮的心宿二與完整倒鉤尾巴。', photoTips: '85–135mm 中焦是拍攝天蠍調色盤最省力且震撼的選擇。', faq: [{ q: '台灣看天蠍座清楚嗎？', a: '非常清楚！台灣緯度夠南，整個天蠍尾巴可以完全高高翹起離地平線，不像歐美高緯區會被遮住一半。' }] },
      ja: { name: 'さそり座（アンタレス）', constellationLabel: 'さそり座', bestMonths: '5月〜9月', metaDescription: '夏の南空に輝くさそり座（アンタレス）の出没・南中時刻と、85〜135mmで狙うカラフルな星雲エリア。', summary: '赤く輝く1等星アンタレスと大きなS字の釣り針形が印象的な夏の星座。天の川の中心部に隣接する超人気領域です。', howToFind: '夏の夜に南の空を見上げると、赤いアンタレスから南東へ大きく曲がる尻尾が見つかります。', photoTips: '広角で天の川と撮るほか、85〜135mmでアンタレス周辺を狙うと黄色・青・赤のカラフルな星雲（通称パレット）が写ります。', faq: [{ q: 'アンタレスとはどんな星ですか？', a: '「火星に対抗する星」という意味の名を持つ赤色超巨星です。' }] },
    },
  },
  {
    slug: 'cygnus-constellation', catalogId: 'Cygnus (CYG)', type: 'constellation',
    raHours: 20.6, decDeg: 40.0, magnitude: '1.25', angularSizeArcmin: 1500, angularSizeLabel: '25°', recommendedFocalMm: 35,
    locales: {
      en: { name: 'Cygnus & Summer Triangle', constellationLabel: 'Cygnus', bestMonths: 'Jun–Nov', metaDescription: 'Check tonight’s elevation for Cygnus (Northern Cross) and Deneb as the autumn Milky Way sails overhead.', summary: 'Flying straight down the Milky Way river, Cygnus forms the Summer Triangle with Vega and Altair and cradles Veil, North America, and Sadr nebulas.', howToFind: 'Find the giant cruciform cross soaring through the brightest summer-autumn Milky Way overhead, headed by golden-blue double Albireo.', photoTips: 'Wait for Deneb near zenith on autumn nights—50mm tracked shots turn Sadr region deep crimson.', faq: [{ q: 'What are the three stars of the Summer Triangle?', a: 'Vega (Lyra), Deneb (Cygnus), and Altair (Aquila)—visible well into late November.' }] },
      zh: { name: '天鹅座（夏季大三角核心）', constellationLabel: '天鹅座', bestMonths: '6–11月', metaDescription: '查询今晚天鹅座与夏季大三角仰角变化，把握深秋近天顶北天银河拍摄窗口。', summary: '展翅翱翔在夏秋银河正中央的「北十字架」，尾端亮星天津四与织女星、牛郎星组成夏季大三角，浑身藏满北美洲星云、面纱星云与蝴蝶星云。', howToFind: '夏季到深秋高挂头顶正上方，十字架长轴正对着银河方向流淌。', photoTips: '哪怕 9–11 月天蝎银心落下后，天鹅座这段北天银河依然高悬头顶，用 35–50mm 接片非常红润浓郁。', faq: [{ q: '天鹅座最适合用什么镜头拍深空星云集群？', a: '35–85mm 改机长曝就能同时拍下天津四、北美洲与天鹅座心脏 γ 区大片红云。' }] },
      'zh-tw': { name: '天鵝座（夏季大三角）', constellationLabel: '天鵝座', bestMonths: '6–11月', metaDescription: '查詢今晚天鵝座天津四今夜方位仰角與北天銀河紅雲撮法。', summary: '猶如大十字架振翅於銀河中央，體內蘊藏大量紅色發射星雲的寶藏星座。', howToFind: '先找到天頂最亮的織女星，附近最顯眼的十字星群即天鵝座。', photoTips: '秋季天鵝座高昇天頂，50–85mm 赤道儀曝光最出彩。', faq: [{ q: '夏季大三角秋天還看得到嗎？', a: '可以！一直到 11 月底入夜後依然高掛西方與天頂附近。' }] },
      ja: { name: 'はくちょう座（夏の大三角）', constellationLabel: 'はくちょう座', bestMonths: '6月〜11月', metaDescription: '今夜のはくちょう座（デネブ）の高度を計算。北天の赤い星雲群が密集する秋までの定番領域。', summary: '北十字（ノーザンクロス）とも呼ばれ、デネブを中心に天の川に沿って羽を広げる美しい星座です。', howToFind: '夏〜秋の夜空で、ベガ・アルタイルと夏の大三角を作るデネブから大きな十字を探します。', photoTips: '35〜85mmの明るい単焦点レンズを赤道儀に載せると、サドル周辺の赤い星雲群が画面いっぱいに写ります。', faq: [{ q: 'はくちょう座はいつまで見られますか？', a: '夏だけでなく秋（10月〜11月）の夜空でも天頂〜西の空でよく見えます。' }] },
    },
  },
  {
    slug: 'crux-southern-cross', catalogId: 'Crux (CRU)', type: 'constellation',
    raHours: 12.45, decDeg: -60.0, magnitude: '0.8–1.6', angularSizeArcmin: 420, angularSizeLabel: '7° × 5°', recommendedFocalMm: 50,
    locales: {
      en: { name: 'Southern Cross (Crux)', constellationLabel: 'Crux', bestMonths: 'Feb–Aug (Year-round South)', metaDescription: 'Find if and when the Southern Cross (Crux) is visible from your latitude tonight, plus Southern Celestial Pole orientation tips.', summary: 'The iconic compact kite-shaped cross of the Southern Hemisphere, nestled beside the dark Coalsack Nebula and Jewel Box cluster.', howToFind: 'South of 25°N look near the southern horizon in spring nights; south of the equator Crux rides high accompanied by bright Alpha & Beta Centauri pointers.', photoTips: '50mm–85mm captures Crux, Coalsack dark cloud, and colorful Alpha/Beta Centauri effortlessly.', faq: [{ q: 'Can you see the Southern Cross from Northern cities like Beijing or Tokyo?', a: 'No—Crux stays permanently below the horizon north of ~26°N. In Hong Kong, Sanya, southern Taiwan, or Hawaii it briefly skims the southern horizon in spring.' }] },
      zh: { name: '南十字座 (Crux)', constellationLabel: '南十字座', bestMonths: '2月–8月（北半球仅 25°N 以南春季短暂可见）', metaDescription: '输入你所在位置立即计算今晚能不能看到南十字座，或去澳洲/新西兰几点南十字仰角最高！', summary: '南半球夜空最具标志性的迷你十字风筝，身旁镶嵌着黑漆漆的煤袋星云与宝石盒星团，也是南半球找正南极方向的关键标杆。', howToFind: '在澳洲、新西兰、智利几乎终夜高悬（南十字旁边还有两颗极亮的指极星半人马座 α 与 β）；我国两广、香港、台湾南部、三亚春季傍晚可在正南贴近海面看到。', photoTips: '50–85mm 镜头可将紧凑亮丽的十字架连同暗黑煤袋星云与橙色十字架一完美收下。', faq: [{ q: '国内哪些城市能看到南十字座？', a: '理论上北纬 26° 以南春季（3–5月）晚间有机会擦着海平面看见完整四颗主星，如三亚、南海诸岛、垦丁及香港东南角海平面。' }] },
      'zh-tw': { name: '南十字座 (Crux)', constellationLabel: '南十字座', bestMonths: '2–8月（台灣南部春季南低空可見）', metaDescription: '即時運算南十字座在當地看得到嗎？台灣墾丁、香港與紐澳觀賞高度與方向查詢。', summary: '南半球最重要的指引星座，緊鄰煤袋暗星雲與半人馬座雙指極星。', howToFind: '春末（3–5月）可在台灣屏東墾丁鵝鑾鼻或台東南方無光害海平線短暫仰望；紐澳則全年皆宜。', photoTips: '50–85mm 鏡頭非常適合特寫緊緻閃耀的十字四星與暗雲剪影。', faq: [{ q: '台北看得到南十字座嗎？', a: '緯度 25°N 幾乎已使最南端十字架二低至海平線下且受大氣消光影響極難看見，建議南下墾丁或出國紐澳欣賞。' }] },
      ja: { name: 'みなみじゅうじ座（南十字星）', constellationLabel: 'みなみじゅうじ座', bestMonths: '2月〜8月（沖縄・石垣島・ハワイ・南半球）', metaDescription: '今夜あなたの緯度から南十字星が見えるか計算！石垣島・沖縄での春の見頃とオーストラリア等南半球での位置ガイド。', summary: '南天で最も小さく最も有名な十字型星座。真っ暗な石炭袋（コールサック）暗黒星雲の縁で輝いています。', howToFind: 'オーストラリア・NZでは年間を通じてよく見え、日本では石垣島・西表島・宮古島など南西諸島で春〜初夏の南の水平線低くに現れます。', photoTips: 'コンパクトな星座のため50〜85mmレンズで背景と合わせて綺麗に写せます。', faq: [{ q: '東京や本州から南十字星は見えますか？', a: 'いいえ、北緯26°より北では地平線の上に4星が完全に出ません。日本国内では沖縄・八重山諸島への遠征が必要です。' }] },
    },
  },
];

export function getSkyTargetBySlug(slug: string): SkyTargetItem | undefined {
  return skyTargets.find((t) => t.slug === slug);
}
