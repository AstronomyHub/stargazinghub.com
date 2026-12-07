import type { GrowthLocale } from './growthHub.ts';

export type DestinationRegion = 'east-asia' | 'north-america' | 'europe' | 'oceania-south-america';

export interface DestinationLocaleCopy {
  name: string;
  regionLabel: string;
  bestSeason: string;
  highlight: string;
  stargazingNotes: string;
  alpenglowNotes: string;
  nearbySpots: string[];
}

export interface DestinationItem {
  slug: string;
  region: DestinationRegion;
  lat: number;
  lng: number;
  utcOffsetHours: number;
  elevationM: number;
  bortle: string;
  locales: Record<GrowthLocale, DestinationLocaleCopy>;
}

const REGION_NAMES: Record<GrowthLocale, Record<DestinationRegion, string>> = {
  en: {
    'east-asia': 'East Asia & High Plateaus',
    'north-america': 'North America',
    europe: 'Europe & Atlantic',
    'oceania-south-america': 'Southern Hemisphere Dark Skies',
  },
  zh: {
    'east-asia': '东亚与高海拔观星摄影地',
    'north-america': '北美暗空公园与城市',
    europe: '欧洲与阿尔卑斯观星地',
    'oceania-south-america': '南半球银河观星圣地',
  },
  'zh-tw': {
    'east-asia': '東亞與高山觀星攝影地',
    'north-america': '北美暗空公園與城市',
    europe: '歐洲與阿爾卑斯名峰',
    'oceania-south-america': '南半球銀河聖地',
  },
  ja: {
    'east-asia': '日本・東アジアの観望地',
    'north-america': '北米の星空スポット',
    europe: 'ヨーロッパ・アルプス',
    'oceania-south-america': '南半球の満天の星空',
  },
};

export function getRegionHeading(region: DestinationRegion, lang: GrowthLocale): string {
  return REGION_NAMES[lang][region];
}

export const destinations: DestinationItem[] = [
  // === East Asia (14) ===
  {
    slug: 'tokyo', region: 'east-asia', lat: 35.6762, lng: 139.6503, utcOffsetHours: 9, elevationM: 40, bortle: 'Bortle 8–9',
    locales: {
      en: { name: 'Tokyo, Japan', regionLabel: 'Kanto · Japan', bestSeason: 'Nov–Feb (crisp dry air)', highlight: 'Urban Moon/planet viewing & weekend escapes to Fuji/Izu', stargazingNotes: 'Downtown skies limit visual observing to Moon, planets, and Orion; drive 90 minutes toward Hakone, Chiba, or Yamanashi for Milky Way clarity.', alpenglowNotes: 'Winter clear evenings often give glowing Mt. Fuji silhouettes west-southwest around sunset.', nearbySpots: ['Mount Fuji Fifth Station', 'Minami-Izu Cape', 'Chichibu Highlands'] },
      zh: { name: '东京', regionLabel: '日本 · 关东', bestSeason: '11月–次年2月（干冷通透）', highlight: '都市观月追亮星 & 1.5小时直达富士山/伊豆暗空', stargazingNotes: '东京都心光害较重（Bortle 8–9），适合肉眼看月亮、木星土星与猎户座；周末驾车 90 分钟到箱根、山梨或伊豆半岛即可见银河。', alpenglowNotes: '冬季干燥傍晚常能看到西偏南方向富士山剪影叠加晚霞。', nearbySpots: ['富士山五合目', '伊豆石廊崎', '长野野边山'] },
      'zh-tw': { name: '東京', regionLabel: '日本 · 關東', bestSeason: '11月–2月（乾燥晴朗）', highlight: '市區行星月球觀測 & 快速出發富士山/伊豆暗空', stargazingNotes: '都心受光害影響適合賞月與行星；往山梨河口湖或南伊豆車程 90 分鐘即可進入高畫質銀河區。', alpenglowNotes: '冬季澄澈黃昏常見西南西方富士山剪影與晚霞同框。', nearbySpots: ['富士山五合目', '伊豆半島', '秩父高原'] },
      ja: { name: '東京', regionLabel: '日本・関東', bestSeason: '11月〜2月（冬晴れ・低湿度）', highlight: '都市部での月・惑星観望と富士山・伊豆への天体遠征拠点', stargazingNotes: '都心はBortle 8〜9のため月や木星・土星が中心。車や電車で90分ほどの山梨（河口湖・朝霧高原）や南伊豆へ出ると天の川が肉眼で見えます。', alpenglowNotes: '冬の夕方は西南西方向に富士山のシルエットと美しい夕焼けが重なります。', nearbySpots: ['富士山五合目', '奥多摩・柳沢峠', '南伊豆・あいあい岬'] },
    },
  },
  {
    slug: 'mount-fuji', region: 'east-asia', lat: 35.3606, lng: 138.7274, utcOffsetHours: 9, elevationM: 2305, bortle: 'Bortle 4',
    locales: {
      en: { name: 'Mount Fuji (5th Station)', regionLabel: 'Yamanashi / Shizuoka · Japan', bestSeason: 'Apr–Nov (summer Milky Way & autumn clarity)', highlight: '2,300m altitude above valley haze with Diamond Fuji sunrises', stargazingNotes: 'Sitting around 2,305 m places you above much of the basin haze; south and southwest horizons toward the Pacific stay relatively dark.', alpenglowNotes: 'Iconic Akafuji (Red Fuji) alpenglow fires on early summer and crisp autumn mornings.', nearbySpots: ['Lake Yamanaka', 'Lake Motosu', 'Asagiri Plateau'] },
      zh: { name: '富士山（五合目）', regionLabel: '日本 · 山梨/静冈', bestSeason: '4月–11月', highlight: '2,305米云海之上 + 红富士朝霞与夏季银河摄影圣地', stargazingNotes: '海拔 2,305 米远离东京湾水汽与低空雾霾，适合从河口湖、山中湖或本栖湖仰拍富士山与银河同框。', alpenglowNotes: '盛夏与深秋晴朗清晨常现「赤富士」日出染红火山锥体的经典画面。', nearbySpots: ['河口湖大石公园', '山中湖', '本栖湖'] },
      'zh-tw': { name: '富士山（五合目）', regionLabel: '日本 · 山梨/靜岡', bestSeason: '4月–11月', highlight: '海拔 2,305m 雲海之上與赤富士朝霞銀河機位', stargazingNotes: '高於盆地霧氣層，南方太平洋方向光害低，適合於富士五湖搭配富士倒影拍攝夏季銀河。', alpenglowNotes: '夏秋晴朗清晨極有機會拍出太陽升起前整座火山泛紅的赤富士景色。', nearbySpots: ['河口湖', '山中湖', '本棲湖'] },
      ja: { name: '富士山（五合目付近）', regionLabel: '日本・山梨/静岡', bestSeason: '4月〜11月', highlight: '標高2,300mの澄んだ空気と赤富士・天の川撮影の聖地', stargazingNotes: '標高2,300m付近は下層の霞を抜け、富士五湖越しに南側の天の川中心部を広く見渡せます。', alpenglowNotes: '夏〜秋の夜明けには朝焼けに染まる「赤富士」やダイヤモンド富士が狙えます。', nearbySpots: ['山中湖パノラマ台', '本栖湖', '精進湖'] },
    },
  },
  {
    slug: 'hokkaido-biei', region: 'east-asia', lat: 43.5914, lng: 142.4667, utcOffsetHours: 9, elevationM: 350, bortle: 'Bortle 3–4',
    locales: {
      en: { name: 'Biei & Furano, Hokkaido', regionLabel: 'Hokkaido · Japan', bestSeason: 'Jun–Oct & Jan–Feb', highlight: 'Rolling patchwork hills under crisp Bortle 3 northern skies', stargazingNotes: 'Sparse rural population preserves deep northern skies, strong winter stars, and occasional low-latitude aurora hints during major G4+ storms.', alpenglowNotes: 'Daisetsuzan peaks to the east glow deep rose at sunset across rolling fields.', nearbySpots: ['Daisetsuzan Asahidake', 'Nakashibetsu Kaiyoudai', 'Rikubetsu Observatory'] },
      zh: { name: '北海道美瑛 / 富良野', regionLabel: '日本 · 北海道', bestSeason: '6–10月（花海银河）与 1–2月（雪原）', highlight: '日本罕见 Bortle 3–4 暗空丘陵，偶遇高纬度红光极光', stargazingNotes: '人口稀疏且光污染极低，夏夜丘陵剪影配银河极出片；遇强地磁暴（Kp≥7）在北方低空也有机会捕捉暗红极光。', alpenglowNotes: '傍晚十胜岳与大雪山连峰朝西斜阳染成粉紫色，配合火烧云极为壮观。', nearbySpots: ['大雪山旭岳', '陆别町银河之森', '知床峠'] },
      'zh-tw': { name: '北海道美瑛 / 富良野', regionLabel: '日本 · 北海道', bestSeason: '6–10月、1–2月', highlight: '丘陵暗空與低緯度極光潛力點', stargazingNotes: '廣闊田野光害極低，適合拍冬季獵戶座雪景與夏季銀河。', alpenglowNotes: '夕陽映照十勝岳連峰，雪季常有粉藍帶霞的マジックアワー。', nearbySpots: ['大雪山旭岳', '十勝岳望岳台', '陸別天文台'] },
      ja: { name: '北海道・美瑛／富良野', regionLabel: '日本・北海道', bestSeason: '6月〜10月・1月〜2月', highlight: 'Bortle 3の澄んだ北の大空と十勝岳の夕映え', stargazingNotes: '市街地を少し離れるだけで非常に暗い夜空が広がり、G4クラス以上の強い太陽嵐時には低緯度オーロラ観測の実績もあります。', alpenglowNotes: '夕暮れの十勝岳連峰のモルゲンロート・アーベントロートが丘陵越しに映えます。', nearbySpots: ['十勝岳望岳台', '旭岳', '陸別町'] },
    },
  },
  {
    slug: 'taipei', region: 'east-asia', lat: 25.0330, lng: 121.5654, utcOffsetHours: 8, elevationM: 15, bortle: 'Bortle 8–9',
    locales: {
      en: { name: 'Taipei, Taiwan', regionLabel: 'Northern Taiwan', bestSeason: 'Jul–Sep & Oct–Nov', highlight: 'Quick mountain escape to Yangmingshan, Wuzhishan & Northeast Coast', stargazingNotes: 'Basin lights limit urban viewing, yet 45 minutes up Yangmingshan Datunshan or driving to Northeast Cape drops sky brightness dramatically.', alpenglowNotes: 'Summer typhoons passing east often ignite spectacular magenta sunset glow over Tamsui and Dadaocheng.', nearbySpots: ['Yangmingshan Datunshan', 'Bitou Cape', 'Taipingshan'] },
      zh: { name: '台北', regionLabel: '中国台湾', bestSeason: '7–11月', highlight: '大稻埕/淡水火烧云 + 40分钟直上阳明山大屯山夜拍', stargazingNotes: '盆地市区适合看月食、行星；开车 40 分钟上大屯山助航站或前往东北角鼻头角即可拍到清晰银河与流星。', alpenglowNotes: '夏季台风外围水汽与傍晚高积云经常引爆震撼大稻埕与淡水夕照火烧云。', nearbySpots: ['阳明山大屯山', '鼻头角', '合欢山（约3.5小时）'] },
      'zh-tw': { name: '台北', regionLabel: '台灣 · 北部', bestSeason: '7月–11月', highlight: '大稻埕火燒雲首選 & 40分鐘上陽明山、五指山觀星', stargazingNotes: '台北盆地市區適合賞月與行星；傍晚驅車至陽明山大屯山助航站、五指山或東北角三貂角即可遠離部分光害看見銀河輪廓。', alpenglowNotes: '夏秋颱風外圍或高層雲出現時，淡水河口與大稻埕極常爆發滿天紅紫火燒雲，記得先看日落方位角！', nearbySpots: ['陽明山大屯山', '東北角三貂角', '桃園拉拉山'] },
      ja: { name: '台北', regionLabel: '台湾・北部', bestSeason: '7月〜11月', highlight: '大稲埕の夕焼けと陽明山へのナイトアクセス', stargazingNotes: '市内は光害が強いものの、車で40分ほどの大屯山や北東部の岬へ抜けると天の川の撮影が可能です。', alpenglowNotes: '夏の夕方、淡水河に沈む夕日と鮮やかなマジックアワーが人気です。', nearbySpots: ['陽明山大屯山', '東北角海岸', '合歓山'] },
    },
  },
  {
    slug: 'hehuanshan', region: 'east-asia', lat: 24.1422, lng: 121.2815, utcOffsetHours: 8, elevationM: 3275, bortle: 'Bortle 2–3',
    locales: {
      en: { name: 'Hehuanshan Dark Sky Park', regionLabel: 'Nantou / Hualien · Taiwan', bestSeason: 'Apr–Nov (Milky Way & winter clear skies)', highlight: 'Asia’s iconic 3,275m IDA International Dark Sky Park', stargazingNotes: 'At 3,275 m, Kunyang, Wuling, and Xiaofengkou sit well above central basin haze with ultra-low Bortle 2–3 southern horizons.', alpenglowNotes: 'Cloud-sea sunrises above Qilai Ridge light up gold and crimson across steep alpine peaks.', nearbySpots: ['Wuling Pass (3,275 m)', 'Kunyang', 'Shimenshan Trail'] },
      zh: { name: '合欢山暗空公园', regionLabel: '中国台湾 · 南投/花莲', bestSeason: '4–11月（银河）与 12–2月（冬季星空）', highlight: '3,275米国际认证暗空公园，公路直达无需重装爬山', stargazingNotes: '武岭、昆阳、小风口海拔超 3,000 米且直达公路，南向银河透明锐利；注意高海拔含氧量仅约海平面 69%，夜拍需防高反与强风低温。', alpenglowNotes: '合欢山主峰与石门山日出日落云海伴随绚丽高山霞光，出片率极高。', nearbySpots: ['武岭', '昆阳', '小风口'] },
      'zh-tw': { name: '合歡山暗空公園', regionLabel: '台灣 · 南投/花蓮', bestSeason: '4月–11月（銀河季）、12月–2月（冬季大三角）', highlight: '海拔 3,275m 國際暗空認證，開車直達的東亞觀星聖地', stargazingNotes: '昆陽、武嶺與小風口高出低層霧霾帶，南向光害極低、銀河細節豐富。提醒 3,275m 氣壓約 676 hPa、含氧量僅海平面約 69%，夜間極冷請留意保暖與高山反應。', alpenglowNotes: '合歡山主峰夕照與石門山面向奇萊連峰的晨曦雲海是台灣最經典高山色溫機位。', nearbySpots: ['昆陽停車場', '武嶺亭', '石門山步道'] },
      ja: { name: '合歓山ダークスカイパーク', regionLabel: '台湾・南投', bestSeason: '4月〜11月', highlight: '標高3,275m・アジア屈指のIDA認定国際星空保護区', stargazingNotes: '車で標高3,275mまでアクセスでき、雲海の上でBortle 2〜3の極上天の川を鑑賞できます。低酸素・防寒対策は必須です。', alpenglowNotes: '奇莱連峰を染めるご来光と雲海、夕方の高層雲が絶景です。', nearbySpots: ['武嶺', '昆陽', '清境農場'] },
    },
  },
  {
    slug: 'alishan', region: 'east-asia', lat: 23.5105, lng: 120.8027, utcOffsetHours: 8, elevationM: 2216, bortle: 'Bortle 3–4',
    locales: {
      en: { name: 'Alishan, Taiwan', regionLabel: 'Chiayi · Taiwan', bestSeason: 'Oct–May (cloud sea & crisp Milky Way)', highlight: '2,200m cedar forest & famed Zhushan cloud-sea sunrises', stargazingNotes: 'Xiaoliyuan Observation Deck offers a 360-degree 2,488 m clear perch above valley moisture.', alpenglowNotes: 'World-famous sunrises over the Central Mountain Range and sea of clouds.', nearbySpots: ['Xiaoliyuan Lookout', 'Tataka (Tatajia)', 'Fenqihu'] },
      zh: { name: '阿里山（小笠原山）', regionLabel: '中国台湾 · 嘉义', bestSeason: '10月–次年5月', highlight: '2,216米森林铁道与世界级云海日出/晚霞观景点', stargazingNotes: '小笠原山观景台视野 360 度无遮挡，邻近塔塔加路段更是热门银河车泊拍摄点。', alpenglowNotes: '祝山与慈云寺兼具云海日出与金色晚霞，秋冬季层次尤为分明。', nearbySpots: ['小笠原山观景台', '塔塔加夫妻树', '二延平步道'] },
      'zh-tw': { name: '阿里山（小笠原山 / 塔塔加）', regionLabel: '台灣 · 嘉義/南投', bestSeason: '10月–5月（雲海乾季）', highlight: '360度無死角高山觀星 & 日出雲海經典地標', stargazingNotes: '小笠原山觀景台海拔約 2,488m，鄰近塔塔加新中橫沿線更是全台頂尖銀河與流星雨拍攝熱點。', alpenglowNotes: '慈雲寺夕照與小笠原山清晨玉山主峰剪影晨曦是必拍黃金時刻角度。', nearbySpots: ['小笠原山觀景台', '塔塔加', '隙頂二延平'] },
      ja: { name: '阿里山（小笠原山）', regionLabel: '台湾・嘉義', bestSeason: '10月〜5月', highlight: '標高2,200mの雲海ご来光と360度の星空パノラマ', stargazingNotes: '小笠原山展望台や近隣の塔塔加エリアは雲海の上に抜け、天の川撮影の名所として知られます。', alpenglowNotes: '玉山連峰から昇るご来光と夕暮れの雲海焼が圧巻です。', nearbySpots: ['小笠原山展望台', '塔塔加', '隙頂'] },
    },
  },
  {
    slug: 'beijing', region: 'east-asia', lat: 39.9042, lng: 116.4074, utcOffsetHours: 8, elevationM: 43, bortle: 'Bortle 8–9',
    locales: {
      en: { name: 'Beijing, China', regionLabel: 'North China', bestSeason: 'Sep–Nov & Mar–May', highlight: 'Northern mountain dark-sky escapes: Miyun, Yanqing & Baihuashan', stargazingNotes: 'Cold northwesterly winds sweep urban haze away within hours; head north 90 km to Miyun Reservoir, Ling Mountain, or Chongli for crisp Bortle 3–4 skies.', alpenglowNotes: 'Post-rain summer and autumn sunsets frequently produce dramatic crimson fire clouds over the Forbidden City corner towers and CBD.', nearbySpots: ['Miyun和不老屯', 'Lingshan Mountain (2,303 m)', 'Chongli / Zhangbei'] },
      zh: { name: '北京', regionLabel: '中国 · 华北', bestSeason: '9–11月 & 北风吹霾后', highlight: '高发「世纪晚霞/火烧云」之都 & 1.5小时直达密云/延庆暗空', stargazingNotes: '城区 Bortle 8–9，但华北干冷西北风过境后大气透明度极佳；向北自驾 1.5–2.5 小时到密云不老屯、延庆四季花海或灵山即可见清晰银河与流星。', alpenglowNotes: '夏季雷雨过境后的傍晚常在故宫角楼、景山、北海爆发整片紫红色火烧云，关注高云+低通透预报窗口。', nearbySpots: ['密云不老屯', '门头沟灵山', '张北草原天路'] },
      'zh-tw': { name: '北京', regionLabel: '中國 · 華北', bestSeason: '9–11月與冷鋒過境後', highlight: '雷雨後極高頻紫紅火燒雲 & 密雲/張北暗空遠征', stargazingNotes: '市區光害高，往北驅車 90 分鐘至密雲、延慶或門頭溝靈山海拔 2,300m 處即可擁抱清晰銀河。', alpenglowNotes: '夏秋強對流午後傍晚常在景山與長城一帶呈現滿天火燒雲奇觀。', nearbySpots: ['密雲不老屯', '北京靈山', '金山嶺長城'] },
      ja: { name: '北京', regionLabel: '中国・華北', bestSeason: '9月〜11月', highlight: '万里の長城周辺の暗空と鮮やかな夕焼け空', stargazingNotes: '市街地は光害がありますが、北部の密雲や金山嶺長城・霊山エリアまで離れると澄んだ星空が広がります。', alpenglowNotes: '雨上がりの夕暮れ時に鮮やかな紫紅色の夕焼け雲が発生しやすい地域です。', nearbySpots: ['金山嶺長城', '密雲', '霊山'] },
    },
  },
  {
    slug: 'shanghai', region: 'east-asia', lat: 31.2304, lng: 121.4737, utcOffsetHours: 8, elevationM: 4, bortle: 'Bortle 9',
    locales: {
      en: { name: 'Shanghai, China', regionLabel: 'East China', bestSeason: 'Jul–Sep & Oct–Nov', highlight: 'Coastal East Sea milky way escapes at Nanhui, Chongming & Shengsi', stargazingNotes: 'Coastal East Sea horizon at Nanhui Dishui Lake (facing southeast away from the metro glow) remains the classic local Milky Way and Perseid spot.', alpenglowNotes: 'Wide riverfront & Pudong skyline make twilight fire-cloud bursts wildly photogenic along the Bund.', nearbySpots: ['Nanhui Zui East Coast', 'Chongming Dongtan', 'Anji Sky Prairie'] },
      zh: { name: '上海', regionLabel: '中国 · 华东', bestSeason: '7–11月', highlight: '外滩黄金火烧云 & 南汇嘴/安吉/嵊泗 2小时追银河圈', stargazingNotes: '市区高光害适合看月掩行星与亮星；自驾 1.5 小时到南汇嘴海堤朝东南太平洋看，夏季下半夜可直接拍出银河银心，去安吉云上草原或舟山嵊泗更佳。', alpenglowNotes: '7–9 月盛夏午后对流频繁，陆家嘴与外滩方向日落火烧云出现率极高，建议提前看好夕阳落位方位角。', nearbySpots: ['浦东南汇嘴观海公园', '崇明东滩湿地', '浙江安吉天荒坪'] },
      'zh-tw': { name: '上海', regionLabel: '中國 · 華東', bestSeason: '7–11月', highlight: '外灘魔都火燒雲 & 南匯嘴、安吉天荒坪觀星圈', stargazingNotes: '市區向東南開至浦東南匯嘴海堤，避開主城區光害後夏夜可直拍東海升起的夏季銀河；週末推薦安吉江南天池。', alpenglowNotes: '盛夏午後對流雲層在黃昏常染紅黃浦江兩岸天際線。', nearbySpots: ['浦東南匯嘴', '安吉江南天池', '舟山嵊泗列島'] },
      ja: { name: '上海', regionLabel: '中国・華東', bestSeason: '7月〜11月', highlight: '外灘のマジックアワーと南匯嘴・安吉の星空エリア', stargazingNotes: '南東の海側へ抜ける南匯嘴海岸や、浙江省安吉の山地へ出ると天の川の撮影が可能です。', alpenglowNotes: '夏の夕方、高層ビル群の背景に広がる夕焼け雲が見事です。', nearbySpots: ['南匯嘴海浜', '崇明東灘', '安吉'] },
    },
  },
  {
    slug: 'hong-kong', region: 'east-asia', lat: 22.3193, lng: 114.1694, utcOffsetHours: 8, elevationM: 32, bortle: 'Bortle 8–9',
    locales: {
      en: { name: 'Hong Kong', regionLabel: 'South China', bestSeason: 'Oct–Jan & Jun–Aug nights', highlight: 'Sai Kung East Country Park & High Island Reservoir East Dam dark coasts', stargazingNotes: 'Despite Victoria Harbour’s glow, High Island Reservoir East Dam and Po Toi Island sit shielded by ridges facing south-southeast toward dark sea horizons.', alpenglowNotes: 'Lantau and West Kowloon deliver vibrant humid tropical sunsets during summer.', nearbySpots: ['High Island East Dam', 'Astropark Chong Hing', 'Shek O / Tai Miu Wan'] },
      zh: { name: '香港', regionLabel: '中国香港', bestSeason: '10月–次年1月 & 6–8月晴夜', highlight: '西贡万宜水库东坝、大屿山南 & 维港绚丽晚霞', stargazingNotes: '背靠九龙山脉遮挡城区强光，西贡万宜水库东坝、石澳大头洲与大屿山水口在南向海面可见清晰夏季银河与宝瓶座流星雨。', alpenglowNotes: '西九海滨长廊、太平山卢吉道与下白泥是绝佳日落火烧云与黄金时刻机位。', nearbySpots: ['西贡万宜水库东坝', '西贡创兴天文公园', '石澳大头洲'] },
      'zh-tw': { name: '香港', regionLabel: '香港', bestSeason: '10月–1月、夏季銀河夜', highlight: '西貢萬宜水庫東壩暗空海岸 & 維港火燒雲機位', stargazingNotes: '雖鄰近都會，但西貢萬宜水庫東壩有群山阻隔北側光害，面向東南南海可清楚拍到夏季銀河與海蝕柱同框。', alpenglowNotes: '下白泥、西九海濱與青馬大橋是極受歡迎的日落晚霞攝影點。', nearbySpots: ['萬宜水庫東壩', '創興水上活動中心天文公園', '大嶼山水口'] },
      ja: { name: '香港', regionLabel: '香港', bestSeason: '10月〜1月', highlight: '西貢（サイクン）東ダムの海の星空とビクトリア湾の夕焼け', stargazingNotes: '市街地は明るいものの、山を挟んで東の海へ開けた西貢・万宜貯水池東ダムからは南向きの天の川がよく見えます。', alpenglowNotes: '西九龍ウォーターフロントやピークからの夕焼けはアジア屈指の景観です。', nearbySpots: ['万宜貯水池東ダム', '大嶼山（ランタオ島）'] },
    },
  },
  {
    slug: 'chengdu', region: 'east-asia', lat: 30.5728, lng: 104.0668, utcOffsetHours: 8, elevationM: 500, bortle: 'Bortle 8–9',
    locales: {
      en: { name: 'Chengdu (Western Sichuan Gateway)', regionLabel: 'Sichuan · China', bestSeason: 'Oct–May (for western plateaus)', highlight: '2–4 hours west leaps straight into 3,600m+ Balangshan & Yuzixi snow-peak skies', stargazingNotes: 'The Chengdu Basin is frequently hazy, yet driving just 2.5–4 hours west over Balangshan Pass takes you from 500 m to 3,800–4,500 m Bortle 2 plateau skies.', alpenglowNotes: 'Chengdu clear mornings often reveal snowy Siguniang & Yaomei Peak glowing amber above the city skyline.', nearbySpots: ['Yuzixi (4,200 m)', 'Balangshan (4,480 m)', 'Niubei Mountain (3,660 m)'] },
      zh: { name: '成都（川西暗空门户）', regionLabel: '中国 · 四川', bestSeason: '10月–次年5月（川西旱季）', highlight: '市区推窗见雪山霞光，往西 3 小时直插 4000m 川西绝顶星空', stargazingNotes: '盆地平流雾多，但西出成都翻越巴朗山只需 3 小时即可从 500 米爬升至 4,000 米级川西暗空（鱼子西、牛背山、红海子），是国内最效率最高的高原星空发射基地。', alpenglowNotes: '晴朗通透晨昏可在成都市区高层遥望幺妹峰、贡嘎雪山「日照金山」奇景。', nearbySpots: ['甘孜鱼子西 (4,200m)', '荥经牛背山 (3,660m)', '阿坝四姑娘山'] },
      'zh-tw': { name: '成都（川西星空門戶）', regionLabel: '中國 · 四川', bestSeason: '10月–5月', highlight: '市區遙望雪山晨曦 & 西行3小時直達4,000m川西銀河', stargazingNotes: '盆地內多霧氣，但往西翻越巴朗山僅數小時即可直達海拔 3,600–4,200m 的魚子西與牛背山頂級暗空。', alpenglowNotes: '大晴天清晨在市區高樓即可拍到雪山群峰映照朝陽的日照金山。', nearbySpots: ['魚子西', '牛背山', '巴朗山'] },
      ja: { name: '成都（川西高原への玄関口）', regionLabel: '中国・四川', bestSeason: '10月〜5月', highlight: '西へ数時間で標高4,000m級の川西アルプス・満天の天の川へ', stargazingNotes: '盆地内は霞みやすいですが、西へ3時間ほど走るだけで標高3,600〜4,200mの牛背山や魚子西など世界屈指の高原暗夜空にアクセスできます。', alpenglowNotes: '空気の澄んだ朝には市街地から四姑娘山など雪山のモルゲンロートが望めます。', nearbySpots: ['魚子西', '牛背山', '四姑娘山'] },
    },
  },
  {
    slug: 'lijiang-yulong', region: 'east-asia', lat: 27.1167, lng: 100.1833, utcOffsetHours: 8, elevationM: 3200, bortle: 'Bortle 2–3',
    locales: {
      en: { name: 'Lijiang & Jade Dragon Snow Mountain', regionLabel: 'Yunnan · China', bestSeason: 'Nov–May (dry winter-spring nights)', highlight: 'Home to Gao Mei Gu Observatory & high-altitude alpine alpenglow', stargazingNotes: 'Lijiang’s dry winter plateaus host the Chinese Academy of Sciences Gaomeigu 2.4 m observatory thanks to crisp seeing and deep Bortle 2–3 skies.', alpenglowNotes: 'Jade Dragon Snow Mountain (5,596 m) catches blazing sunrise alpenglow visible from Ganhaizi and Black Dragon Pool.', nearbySpots: ['Gaomeigu Observatory (3,200 m)', 'Ganhaizi', 'Lugu Lake'] },
      zh: { name: '丽江 / 玉龙雪山（高美古）', regionLabel: '中国 · 云南', bestSeason: '11月–次年5月（旱季晴空率极高）', highlight: '中科院高美古天文台驻地 + 甘海子玉龙雪山「日照金山」经典机位', stargazingNotes: '海拔 2,400–3,200 米且冬季极为干燥，拥有国内顶级的视宁度与暗空表现，猎户座冬季升到近天顶下方、春末银心清晰透亮。', alpenglowNotes: '每日清晨在甘海子与东巴谷面向正西看 5,596 米玉龙十三峰「日照金山」，记得核对季节性日出方位角。', nearbySpots: ['丽江高美古天文台 (3,200m)', '甘海子', '泸沽湖'] },
      'zh-tw': { name: '麗江 / 玉龍雪山（高美古）', regionLabel: '中國 · 雲南', bestSeason: '11月–5月（旱季）', highlight: '高美古暗空觀測帶 & 甘海子日照金山與冬季星空', stargazingNotes: '高海拔低水氣加上絕佳視寧度，高美古一帶為亞洲頂級天文觀測重鎮。', alpenglowNotes: '冬春清晨於甘海子正對玉龍十三峰等待金色朝陽灑落雪巔，是最容易圓夢日照金山的點位之一。', nearbySpots: ['高美古', '甘海子', '瀘沽湖'] },
      ja: { name: '麗江・玉龍雪山', regionLabel: '中国・雲南', bestSeason: '11月〜5月（乾季）', highlight: '標高3,200m級の抜群のシーイングと玉龍雪山のモルゲンロート', stargazingNotes: '乾季の雲南高原は晴天率と気流の安定度が非常に高く、天文台も置かれるアジア有数の星空エリアです。', alpenglowNotes: '甘海子から望む標高5,596mの玉龍雪山が朝日に赤く染まる姿は圧巻です。', nearbySpots: ['高美古天文台エリア', '甘海子', '瀘沽湖'] },
    },
  },
  {
    slug: 'daocheng-yading', region: 'east-asia', lat: 28.4267, lng: 100.2817, utcOffsetHours: 8, elevationM: 3800, bortle: 'Bortle 1–2',
    locales: {
      en: { name: 'Daocheng Yading High Plateau', regionLabel: 'Western Sichuan · China', bestSeason: 'Oct–May (crystal dry plateau air)', highlight: '3,800m+ Bortle 1–2 skies paired with 6,000m snow-peak alpenglow', stargazingNotes: 'With roughly ~64% sea-level oxygen and ultra-low moisture above 3,800 m, starlight gleams sharply down to the ridges; check altitude pacing and hypoxia symptoms carefully.', alpenglowNotes: 'Xiannairi, Yangmaiyong, and Xianuoduoji catch dramatic twilight gold and pink alpenglow.', nearbySpots: ['Chonggu Meadow', 'Haizi Mountain (4,500 m)', 'Shangri-La'] },
      zh: { name: '稻城亚丁（甘孜高原）', regionLabel: '中国 · 四川甘孜', bestSeason: '10月–次年5月', highlight: '3,800–4,500米 Bortle 1–2 极致暗空 + 三神山日照金山', stargazingNotes: '高海拔极低水汽带来近乎太空般的透亮银河，也是高宇宙线/LHAASO 高海拔观测所在区域；注意 3,800 米含氧量约 64%，搬运器材避免剧烈跑跳防高反。', alpenglowNotes: '仙乃日、央迈勇、夏诺多吉三座 6,000 米级雪峰在日出日落黄金时刻呈现出极具震撼力的赤金色彩。', nearbySpots: ['海子山 (4,500m)', '鱼子西', '理塘勒通高原'] },
      'zh-tw': { name: '稻城亞丁', regionLabel: '中國 · 川西', bestSeason: '10月–5月', highlight: '海拔 3,800m+ Bortle 1–2 極限暗空與三神山日照金山', stargazingNotes: '極低空氣含水率使銀河塵埃帶立體感十足；但 3,800–4,500m 含氧僅海平面六成出頭，行前務必搭配高度氣壓表注意高反適應。', alpenglowNotes: '仙乃日與央邁勇等 6,000m 雪峰在金色時刻呈現劇烈紅金色日照金山。', nearbySpots: ['海子山', '桑堆紅草地', '香格里拉'] },
      ja: { name: '稲城亜丁（川西高原）', regionLabel: '中国・四川チベット高原', bestSeason: '10月〜5月', highlight: '標高3,800m超・Bortle 1〜2の極限星空と6,000m級雪山の朝焼け', stargazingNotes: '圧倒的な標高と乾燥した空気により、宇宙に手が届くような天の川が輝きます。酸素量は海面の約64%のため高山病対策が必須です。', alpenglowNotes: '三神山の雪峰が朝夕に黄金から深紅へ染まります。', nearbySpots: ['海子山', '理塘', 'シャングリラ'] },
    },
  },
  {
    slug: 'chaka-salt-lake', region: 'east-asia', lat: 36.7547, lng: 99.0844, utcOffsetHours: 8, elevationM: 3059, bortle: 'Bortle 1–2',
    locales: {
      en: { name: 'Chaka Salt Lake (Qinghai)', regionLabel: 'Qinghai Plateau · China', bestSeason: 'Jun–Oct (mirror Milky Way nights)', highlight: '3,059m "Sky Mirror" reflecting the Galactic Core on still nights', stargazingNotes: 'Sitting above 3,000 m on the Qinghai-Tibet plateau edge near Lenghu’s clear corridor, shallow brine mirrors double the Milky Way reflection on windless nights.', alpenglowNotes: 'Mirror-flat reflections turn sunset fire clouds into full 360° sky-and-earth color fields.', nearbySpots: ['Delingha (3,000 m)', 'Qinghai Lake', 'Lenghu Observatory Corridor'] },
      zh: { name: '茶卡盐湖（青海海西）', regionLabel: '中国 · 青海', bestSeason: '6月–10月（夏银河倒影期）', highlight: '3,059米高原「天空之镜」双倍银河倒影 & 无边际火烧云镜面', stargazingNotes: '地处柴达木盆地东缘高海拔干燥带，无风晴夜浅水盐湖面可直接倒映完整银河拱桥，配合附近大柴旦/冷湖一线构成中国顶级暗空摄影长廊。', alpenglowNotes: '傍晚盐湖静水倒映漫天晚霞火烧云，天地同色极易拍出镜像大片。', nearbySpots: ['冷湖暗夜区', '青海湖黑马河', '大柴旦翡翠湖'] },
      'zh-tw': { name: '茶卡鹽湖', regionLabel: '中國 · 青海', bestSeason: '6月–10月', highlight: '3,059m 天空之鏡雙倍銀河倒影與火燒雲鏡像', stargazingNotes: '海拔 3,059 公尺乾燥高原加上無風靜水面，夏季能拍出星空上下對稱的罕見鏡面銀河。', alpenglowNotes: '黃昏晚霞透過鹽湖水面鏡射，形成滿畫面的金紅紫漸層色彩。', nearbySpots: ['大柴旦翡翠湖', '冷湖暗夜區', '青海湖'] },
      ja: { name: '茶卡塩湖（チャカ塩湖）', regionLabel: '中国・青海高原', bestSeason: '6月〜10月', highlight: '標高3,059mの天空の鏡に映る天の川と夕焼け', stargazingNotes: '乾燥したチベット高原北東端に位置し、無風の夜は塩湖の水面に天の川がくっきりと映り込みます。', alpenglowNotes: '夕暮れのマジックアワーが湖面に反射し上下対称の絶景になります。', nearbySpots: ['青海湖', '大柴旦', '冷湖'] },
    },
  },
  {
    slug: 'seoul', region: 'east-asia', lat: 37.5665, lng: 126.9780, utcOffsetHours: 9, elevationM: 38, bortle: 'Bortle 8–9',
    locales: {
      en: { name: 'Seoul (Gangwon Escape)', regionLabel: 'South Korea', bestSeason: 'Sep–Nov & Feb–May', highlight: '90-minute drive east to Yangpyeong Jungmisan & Cheorwon dark plateaus', stargazingNotes: 'Urban Seoul shines bright, but eastern Gangwon ridges like Anbandegi (1,100 m) and Daegwallyeong clear the metro dome for crisp Milky Way views.', alpenglowNotes: 'Han River bridges and Namsan catch warm fiery autumn sunsets across the river valley.', nearbySpots: ['Yangpyeong Jungmisan', 'Gangneung Anbandegi (1,100 m)', 'Pyeongchang Yukbaekmajigi'] },
      zh: { name: '首尔（江原道暗空圈）', regionLabel: '韩国', bestSeason: '9–11月 & 2–5月', highlight: '汉江晚霞 + 车程 1.5–2.5 小时直达江原道安班德基海拔1,100m银河点', stargazingNotes: '首尔市区光污染高，但向东前往杨平中미山天文台或江陵安班德基（1,100m）海拔高、视野开阔，是韩国摄影圈最热门的银河与日出点位。', alpenglowNotes: '秋季夕阳跨过汉江大桥与南山塔，水面倒影加上高积云非常适合蹲守晚霞。', nearbySpots: ['杨平中미山', '江陵安班德基 (1,100m)', '平昌六百亩地'] },
      'zh-tw': { name: '首爾（江原道觀星圈）', regionLabel: '韓國', bestSeason: '9–11月、2–5月', highlight: '漢江夕照火燒雲 & 江陵安班德基高山銀河點', stargazingNotes: '市區往東開 1.5–2.5 小時抵達楊平中미山或江陵安班德基（1,100m），能有效避開首爾光害看銀河。', alpenglowNotes: '秋季漢江與天空公園黃昏常有柔和暖金晚霞與粉紫藍調時刻。', nearbySpots: ['楊平中미山', '安班德基', '華川光德山'] },
      ja: { name: 'ソウル（江原道アクセス）', regionLabel: '韓国', bestSeason: '9月〜11月・2月〜5月', highlight: '漢江の夕景と標高1,100m安班徳基への星空ドライブ', stargazingNotes: 'ソウル中心部は明るいですが、東の楊平・中미山や江原道・安班徳基（標高1,100m）へ抜けると天の川がしっかり見えます。', alpenglowNotes: '漢江越しの南山タワーに沈む秋の夕焼けが人気です。', nearbySpots: ['楊平 中미山', '江陵 安班徳基', '平昌'] },
    },
  },

  // === North America (12) ===
  {
    slug: 'new-york', region: 'north-america', lat: 40.7128, lng: -74.0060, utcOffsetHours: -5, elevationM: 10, bortle: 'Bortle 9',
    locales: {
      en: { name: 'New York City (Catskills / Montauk Gateway)', regionLabel: 'New York · USA', bestSeason: 'Sep–Nov & May–Aug weekends', highlight: 'Manhattanhenge sunsets + 2h access to Catskills & Cherry Springs dark skies', stargazingNotes: 'Midtown sits at Bortle 9, yet 2–3 hours brings you to Montauk Point (south ocean horizon) or the Catskills, and ~4.5 hours reaches Cherry Springs Bortle 2 skies.', alpenglowNotes: 'High-humidity late summer and crisp autumn evenings turn Hudson River sunsets vivid magenta across the Manhattan skyline.', nearbySpots: ['Montauk Point', 'Catskill Mountains', 'Cherry Springs State Park'] },
      zh: { name: '纽约（大都会与东岸暗空通道）', regionLabel: '美国 · 纽约州', bestSeason: '9–11月 & 5–8月晴夜', highlight: '哈德逊河晚霞/曼哈顿悬日 + 2–4小时前往蒙托克角/樱桃泉 Bortle 2 暗空', stargazingNotes: '曼哈顿城区适合用月亮/亮星配城市剪影；周末开车 2 小时到长岛东端 Montauk Point 朝大西洋海面可看银河，或 4.5 小时直抵美东著名的 Cherry Springs 暗空公园。', alpenglowNotes: '哈德逊河与布鲁克林大桥方向在夏末和深秋常有大片火烧云，曼哈顿悬日前后提前锁定精确太阳方位角。', nearbySpots: ['长岛 Montauk Point', '卡茨基尔山区', '宾夕法尼亚 Cherry Springs'] },
      'zh-tw': { name: '紐約', regionLabel: '美國 · 紐約州', bestSeason: '9–11月', highlight: '哈德遜河夕照 & 週末直達 Montauk / Cherry Springs 暗空', stargazingNotes: '往長島最東端 Montauk Point 或賓州 Cherry Springs 州立公園即可見美東頂級銀河。', alpenglowNotes: '曼哈頓西側河岸秋日夕陽與摩天樓群剪影相當壯觀。', nearbySpots: ['Montauk Point', 'Catskills', 'Cherry Springs'] },
      ja: { name: 'ニューヨーク', regionLabel: 'アメリカ・ニューヨーク州', bestSeason: '9月〜11月', highlight: 'マンハッタンの夕景とキャッツキル・チェリースプリングスへの拠点', stargazingNotes: '都心はBortle 9ですが、ロングアイランド東端モントーク岬や車で北西部のキャッツキル山地・チェリースプリングス州立公園へ抜けると満天の星が広がります。', alpenglowNotes: 'ハドソン川に沈む夕日とマンハッタンヘンジが名物です。', nearbySpots: ['モントーク岬', 'キャッツキル山地', 'チェリースプリングス'] },
    },
  },
  {
    slug: 'los-angeles', region: 'north-america', lat: 34.0522, lng: -118.2437, utcOffsetHours: -8, elevationM: 89, bortle: 'Bortle 8–9',
    locales: {
      en: { name: 'Los Angeles (SoCal Dark-Sky Hub)', regionLabel: 'California · USA', bestSeason: 'Apr–Nov (dry Mediterranean nights)', highlight: '90–150m to Angeles Crest, Joshua Tree, Anza-Borrego & Trona Pinnacles', stargazingNotes: 'A short drive east or north escapes the coastal marine layer into dry Mojave Desert skies with ultra-reliable Milky Way and meteor visibility.', alpenglowNotes: 'Griffith Park and Malibu beaches frequently glow neon orange and rose above coastal clouds.', nearbySpots: ['Joshua Tree National Park', 'Anza-Borrego', 'Trona Pinnacles'] },
      zh: { name: '洛杉矶（南加暗空辐射中心）', regionLabel: '美国 · 加州', bestSeason: '4–11月（南加沙漠旱季极稳）', highlight: '海边晚霞圣地 + 2小时车程覆盖约书亚树、安萨波雷戈与松香石柱', stargazingNotes: '避开市区海雾，往东开车 1.5–2.5 小时进入安吉丽丝高地（1,500m+）或约书亚树国家公园，即可享有全美最稳的沙漠晴夜银河。', alpenglowNotes: '圣莫尼卡、拉古纳海滩与格里菲斯天文台傍晚极易出现紫粉色加州火烧云。', nearbySpots: ['约书亚树国家公园', '安萨波雷戈沙漠', '特罗纳尖峰石林'] },
      'zh-tw': { name: '洛杉磯', regionLabel: '美國 · 加州', bestSeason: '4–11月', highlight: '2小時直達約書亞樹等莫哈韋沙漠頂級暗空', stargazingNotes: '往東駛入高山公路或沙漠暗空區即可遠離海洋霧氣，看清夏季銀河與流星雨。', alpenglowNotes: '馬里布海岸與格里菲斯天文台夕照相當經典。', nearbySpots: ['約書亞樹國家公園', 'Anza-Borrego', 'Trona Pinnacles'] },
      ja: { name: 'ロサンゼルス', regionLabel: 'アメリカ・カリフォルニア州', bestSeason: '4月〜11月', highlight: 'ジョシュアツリーやアンザボレゴへの2時間圏内ドライ天体拠点', stargazingNotes: '海岸の霧を抜けて東へ2時間ほど走れば、乾燥したモハベ砂漠（ジョシュアツリーなど）で極上の天の川と流星群に出会えます。', alpenglowNotes: 'サンタモニカやグリフィス天文台からのピンク〜オレンジの夕焼けが見事です。', nearbySpots: ['ジョシュアツリー国立公園', 'アンザボレゴ', 'トローナ・ピナクルズ'] },
    },
  },
  {
    slug: 'san-francisco', region: 'north-america', lat: 37.7749, lng: -122.4194, utcOffsetHours: -8, elevationM: 16, bortle: 'Bortle 8–9',
    locales: {
      en: { name: 'San Francisco Bay Area', regionLabel: 'Northern California · USA', bestSeason: 'Aug–Nov (clear post-fog autumn)', highlight: 'Point Reyes, Mount Diablo & Sierra Nevada Yosemite/Tahoe escapes', stargazingNotes: 'Summer coastal fog can block Marin Headlands, so autumn nights or driving inland toward Mount Hamilton, Pinnacles, or Yosemite deliver crystal-clear Bortle 2–4 skies.', alpenglowNotes: 'Golden Gate Bridge surrounded by low Karl the Fog catching crimson dusk glow is iconic.', nearbySpots: ['Point Reyes', 'Pinnacles National Park', 'Yosemite / Glacier Point'] },
      zh: { name: '旧金山湾区', regionLabel: '美国 · 北加州', bestSeason: '8–11月（秋季平流雾少、最通透）', highlight: '金门大桥雾夜火烧云 + 3小时进入优胜美地/太浩湖暗空', stargazingNotes: '夏季海边常有平流雾，推荐秋季去雷耶斯角（Point Reyes）或直接向东开 2–3.5 小时进汉密尔顿山、尖顶国家公园或优胜美地高地。', alpenglowNotes: '低空海雾穿过金门大桥时叠加高空晚霞，出片率世界一流。', nearbySpots: ['雷耶斯角海岸', '尖顶国家公园', '优胜美地冰川点'] },
      'zh-tw': { name: '舊金山灣區', regionLabel: '美國 · 北加州', bestSeason: '8–11月', highlight: '金門大橋暮光雲霧 & 優勝美地暗空路線', stargazingNotes: '避開夏季海霧後，秋季海岸與內華達山脈高地視野極其純淨。', alpenglowNotes: '金門大橋霧氣搭配夕陽彩霞是灣區最具代表性的黃金時刻畫面。', nearbySpots: ['Point Reyes', 'Pinnacles', 'Yosemite'] },
      ja: { name: 'サンフランシスコ・ベイエリア', regionLabel: 'アメリカ・カリフォルニア州', bestSeason: '8月〜11月', highlight: 'ゴールデンゲートブリッジの夕景とヨセミテ方面への玄関口', stargazingNotes: '夏の海霧が引く秋以降がベスト。内陸のハミルトン山やピナクルズ、ヨセミテ高地へ出ると非常に暗い夜空が広がります。', alpenglowNotes: '海霧と夕焼けに染まるゴールデンゲートブリッジが人気です。', nearbySpots: ['ポイント・レイズ', 'ピナクルズ国立公園', 'ヨセミテ'] },
    },
  },
  {
    slug: 'denver', region: 'north-america', lat: 39.7392, lng: -104.9903, utcOffsetHours: -7, elevationM: 1609, bortle: 'Bortle 8',
    locales: {
      en: { name: 'Denver (Front Range Gateway)', regionLabel: 'Colorado · USA', bestSeason: 'Jun–Oct & Jan–Mar', highlight: '1,609m "Mile High City" gateway to 3,600m Rocky Mountain passes', stargazingNotes: 'Even at 1,609 m Denver already enjoys thinner air; 90 minutes west into Trail Ridge Road, Loveland Pass, or Great Sand Dunes reaches dark Bortle 1–2 skies.', alpenglowNotes: 'Front Range flatirons and Continental Divide peaks catch intense alpine glow at sunrise.', nearbySpots: ['Rocky Mountain National Park', 'Loveland Pass (3,655 m)', 'Great Sand Dunes'] },
      zh: { name: '丹佛（落基山门户）', regionLabel: '美国 · 科罗拉多', bestSeason: '6–10月 & 1–3月', highlight: '1,609米高原都市，90分钟直插3,600米+落基山国家公园与大沙丘暗空', stargazingNotes: '本身海拔就达 1,609 米（大气压约 834 hPa），空气干燥通透；向西翻入落基山国家公园、拉夫兰山口或向南到大沙丘暗空公园即享 Bortle 1–2 星空。', alpenglowNotes: '清晨阳光从东方大平原直射西侧落基山雪峰，形成绝佳 Front Range 日照金山景观。', nearbySpots: ['落基山国家公园', 'Loveland Pass (3,655m)', '大沙丘国家公园'] },
      'zh-tw': { name: '丹佛（洛磯山門戶）', regionLabel: '美國 · 科羅拉多', bestSeason: '6–10月', highlight: '海拔 1,609m 乾燥起點 & 快速直上 3,600m 洛磯山暗空', stargazingNotes: '低濕度與高海拔優勢，往西 1.5 小時就能在 Trail Ridge Road 或大沙丘看見無遮蔽暗夜銀河。', alpenglowNotes: '清晨東昇陽光直接照亮落磯山脈東麓雪峰，呈現強烈的黃金高山色溫。', nearbySpots: ['洛磯山國家公園', 'Loveland Pass', 'Great Sand Dunes'] },
      ja: { name: 'デンバー（ロッキー山脈の玄関口）', regionLabel: 'アメリカ・コロラド州', bestSeason: '6月〜10月', highlight: '標高1,609mのドライな高原都市から標高3,600m超の暗夜空へ', stargazingNotes: '街自体が標高1,609mと高く、西へ90分走ればロッキー山脈国立公園やグレートサンドデューンズなどBortle 1〜2の星空が広がります。', alpenglowNotes: '朝の光がフロントレンジの雪山を鮮やかに染め上げます。', nearbySpots: ['ロッキーマウンテン国立公園', 'ラブランドパス', 'グレートサンドデューンズ'] },
    },
  },
  {
    slug: 'seattle', region: 'north-america', lat: 47.6062, lng: -122.3321, utcOffsetHours: -8, elevationM: 56, bortle: 'Bortle 8–9',
    locales: {
      en: { name: 'Seattle (Cascades & Rainier Hub)', regionLabel: 'Washington · USA', bestSeason: 'Jul–Sep (dry summer clear window)', highlight: 'Summer Cascade nights at Mount Rainier Sunrise (1,950 m) + aurora odds', stargazingNotes: 'While winter brings heavy Pacific clouds, July–September is startlingly clear across the Cascades—and at 47.6°N Seattle catches strong G3–G5 auroras.', alpenglowNotes: 'Mount Rainier’s 4,392 m snow cone lights up deep magenta on clear summer dusks.', nearbySpots: ['Mt. Rainier Sunrise (1,950 m)', 'North Cascades', 'Artist Point'] },
      zh: { name: '西雅图（雷尼尔山暗空圈）', regionLabel: '美国 · 华盛顿州', bestSeason: '7月–9月（干爽晴朗夜）', highlight: '雷尼尔雪山晚霞银河 + 47.6°N 高纬强地磁暴极光捕捉点', stargazingNotes: '虽然秋冬多雨，但 7–9 月盛夏干燥极晴！驱车前往 1,950 米的雷尼尔山 Sunrise 或北瀑布山，银河映雪山极其经典，且高纬度地磁暴时经常直接看见北极光。', alpenglowNotes: '夏季黄昏雷尼尔火山顶部冰川极易被晚霞映成粉红与火红色。', nearbySpots: ['雷尼尔山 Sunrise 访客中心', '北瀑布国家公园', '奥林匹克国家公园飓风崖'] },
      'zh-tw': { name: '西雅圖', regionLabel: '美國 · 華盛頓州', bestSeason: '7–9月', highlight: '雷尼爾火山日落紅霞銀河 & 強磁暴極光守候區', stargazingNotes: '夏季避開雨季後，前往雷尼爾山或奧林匹克國家公園可拍出雪峰銀河，緯度高達 47.6°N 亦不時迎來極光。', alpenglowNotes: '晴朗夏季黃昏雷尼爾山巔的粉紅高光極具視覺衝擊力。', nearbySpots: ['Mt. Rainier Sunrise', 'North Cascades', 'Hurricane Ridge'] },
      ja: { name: 'シアトル（マウントレーニア拠点）', regionLabel: 'アメリカ・ワシントン州', bestSeason: '7月〜9月（乾季の夏）', highlight: 'レーニア山の夕焼け銀河と高緯度ならではのオーロラチャンス', stargazingNotes: '夏（7〜9月）は晴天率が非常に高く、標高1,950mのレーニア山サンライズ側では氷河と天の川、さらに強い太陽嵐時のオーロラまで狙えます。', alpenglowNotes: '夕暮れのピンクに染まるレーニア山が定番です。', nearbySpots: ['マウントレーニア・サンライズ', 'ノースカスケード'] },
    },
  },
  {
    slug: 'joshua-tree', region: 'north-america', lat: 33.8734, lng: -115.9010, utcOffsetHours: -8, elevationM: 1200, bortle: 'Bortle 2–3',
    locales: {
      en: { name: 'Joshua Tree National Park', regionLabel: 'Mojave Desert · USA', bestSeason: 'Year-round (best Mar–Jun & Sep–Nov)', highlight: 'Classic desert rock spires, dry Bortle 2–3 skies & glowing desert sunsets', stargazingNotes: 'Eastern Pinto Basin and Cottonwood Spring drop to Bortle 2 far away from Coachella Valley lights, offering crisp year-round access from LA.', alpenglowNotes: 'Monzogranite boulders glow fiery coral for 15–20 minutes past sunset.', nearbySpots: ['Arch Rock', 'Cholla Cactus Garden', 'Cottonwood Spring'] },
      zh: { name: '约书亚树国家公园', regionLabel: '美国 · 加州沙漠', bestSeason: '全年（3–6月与9–11月最舒适）', highlight: '莫哈韦沙漠奇石配 Bortle 2–3 干燥晴朗银河', stargazingNotes: '南加州离都市最近的知名暗空国家公园之一；往东南部的 Pinto Basin 与 Cottonwood Spring 走避开西北侧光晕，夜空极黑极通透。', alpenglowNotes: '日落黄金时刻巨石群呈现温暖珊瑚橙，适合先拍夕阳剪影再无缝接力夜拍银河拱桥。', nearbySpots: ['Skull Rock', 'Cholla 仙人掌园', 'Cottonwood Spring'] },
      'zh-tw': { name: '約書亞樹國家公園', regionLabel: '美國 · 加州', bestSeason: '3–6月、9–11月', highlight: '沙漠巨石剪影搭配高穩態晴夜銀河', stargazingNotes: '往園區東部或南部移動光害更低，一年超過 280 個晴夜是南加州夜拍首選。', alpenglowNotes: '日落後岩石呈現溫暖紅銅光暈，無縫銜接藍色時刻與銀河升起。', nearbySpots: ['Arch Rock', 'Keys View', 'Cottonwood'] },
      ja: { name: 'ジョシュアツリー国立公園', regionLabel: 'アメリカ・カリフォルニア州', bestSeason: '3月〜6月・9月〜11月', highlight: '砂漠の奇岩と高い晴天率を誇るBortle 2〜3の星空', stargazingNotes: '乾燥した砂漠気候で年間を通じて晴れやすく、園内東部や南部（コットンスプリング側）ほど光害が少なく暗い夜空が楽しめます。', alpenglowNotes: '夕暮れの珊瑚色に染まる岩山が美しいスポットです。', nearbySpots: ['アーチロック', 'スカルロック', 'キーズビュー'] },
    },
  },
  {
    slug: 'bryce-canyon', region: 'north-america', lat: 37.5930, lng: -112.1871, utcOffsetHours: -7, elevationM: 2450, bortle: 'Bortle 1–2',
    locales: {
      en: { name: 'Bryce Canyon National Park', regionLabel: 'Utah · USA', bestSeason: 'May–Oct', highlight: '2,450m+ plateau hoodoos under pristine Bortle 1–2 skies', stargazingNotes: 'High plateau elevation (2,400–2,775 m) paired with remote southern Utah deserts delivers crisp seeing where 7,500+ stars shine overhead.', alpenglowNotes: 'Sunrise fires deep orange and magenta light directly onto the east-facing limestone hoodoo amphitheater.', nearbySpots: ['Bryce Point', 'Rainbow Point (2,775 m)', 'Grand Staircase-Escalante'] },
      zh: { name: '布莱斯峡谷国家公园', regionLabel: '美国 · 犹他州', bestSeason: '5–10月', highlight: '2,450米海拔 + Bortle 1–2 美西最纯净暗空与石柱日出', stargazingNotes: '高海拔加上四周百公里荒漠，使布莱斯峡谷成为全美最顶尖的暗空保护区，肉眼可轻松分辨银河结构、M31 仙女座星系甚至对日照。', alpenglowNotes: '剧场岩柱全部朝东，日出黄金时刻第一缕红橙阳光直劈石林，堪比天然火烧石柱。', nearbySpots: ['Bryce Point', 'Rainbow Point (2,775m)', '艾斯卡兰特阶梯'] },
      'zh-tw': { name: '布萊斯峽谷國家公園', regionLabel: '美國 · 猶他州', bestSeason: '5–10月', highlight: '海拔 2,450m+ Bortle 1–2 暗空與清晨火紅石林岩柱', stargazingNotes: '極低濕度與高海拔讓冬季與夏季星空透明度達到極致。', alpenglowNotes: '面向東方的天然露天劇場在日出時呈現極濃烈橘紅與粉紫石林光影。', nearbySpots: ['Sunrise Point', 'Bryce Point', 'Rainbow Point'] },
      ja: { name: 'ブライスキャニオン国立公園', regionLabel: 'アメリカ・ユタ州', bestSeason: '5月〜10月', highlight: '標高2,450m・Bortle 1〜2の北米トップクラスの暗い空', stargazingNotes: '高標高と乾燥地帯が重なり、7,500個以上の星やアンドロメダ銀河が肉眼で楽に見える最高品質の星空保護区です。', alpenglowNotes: '東向きのフードゥー岩柱群が朝日で真っ赤に燃え上がります。', nearbySpots: ['ブライスポイント', 'レインボーポイント'] },
    },
  },
  {
    slug: 'sedona', region: 'north-america', lat: 34.8697, lng: -111.7610, utcOffsetHours: -7, elevationM: 1319, bortle: 'Bortle 3–4',
    locales: {
      en: { name: 'Sedona, Arizona', regionLabel: 'Arizona · USA', bestSeason: 'Mar–Jun & Sep–Nov', highlight: 'Dark-Sky Community ordinance + blazing crimson sandstone sunsets', stargazingNotes: 'Strict shielded lighting ordinances keep downtown amazingly dim—just 10 minutes outside town brings rich Bortle 3 desert horizons at 1,319 m.', alpenglowNotes: 'Cathedral Rock and Bell Rock erupt into saturated fiery crimson during evening golden hour.', nearbySpots: ['Cathedral Rock', 'Baldwin Trail', 'Flagstaff Lowell Observatory'] },
      zh: { name: '塞多纳（红岩暗空小镇）', regionLabel: '美国 · 亚利桑那', bestSeason: '3–6月 & 9–11月', highlight: '严格限光法规的国际暗空社区 + 绝美红岩日落火光', stargazingNotes: '全城施行严格防光害遮光灯具管制，距镇区仅 10 分钟车程即能架起三脚架拍清晰银河与高悬猎户座。', alpenglowNotes: '大教堂岩与钟岩面向西南斜阳，傍晚黄金时刻红砂岩会像点燃一样耀眼。', nearbySpots: ['Cathedral Rock', 'Airport Mesa', '弗拉格斯塔夫洛厄尔天文台'] },
      'zh-tw': { name: '塞多納（紅岩暗空小鎮）', regionLabel: '美國 · 亞利桑那', bestSeason: '3–6月、9–11月', highlight: '國際暗空認證城市 & 夕陽點燃紅砂岩奇景', stargazingNotes: '極低光害加上高海拔沙漠乾燥空氣，夜晚星空十分清澈。', alpenglowNotes: '黃昏時西斜陽光直照大教堂岩，呈現天然深紅質感。', nearbySpots: ['Cathedral Rock', 'Bell Rock', 'Flagstaff'] },
      ja: { name: 'セドナ', regionLabel: 'アメリカ・アリゾナ州', bestSeason: '3月〜6月・9月〜11月', highlight: '国際星空コミュニティ認定と夕陽に燃えるレッドロック', stargazingNotes: '街全体の厳格な光害対策により、中心部から少し外れるだけで美しい天の川が鑑賞できます。', alpenglowNotes: '夕暮れのカセドラルロックが真紅に輝きます。', nearbySpots: ['カセドラルロック', 'ベルロック', 'フラッグスタッフ'] },
    },
  },
  {
    slug: 'grand-canyon', region: 'north-america', lat: 36.0544, lng: -112.1401, utcOffsetHours: -7, elevationM: 2100, bortle: 'Bortle 2',
    locales: {
      en: { name: 'Grand Canyon South Rim', regionLabel: 'Arizona · USA', bestSeason: 'May–Oct', highlight: '2,100m rim perched above one of Earth’s grandest canyons under Bortle 2 skies', stargazingNotes: 'Desert View Watchtower and Lipan Point sit well east of village lighting, revealing Bortle 2 Milky Way depth dipping into the Colorado gorge.', alpenglowNotes: 'Canyon walls shift from amber to deep violet through evening golden & blue hours.', nearbySpots: ['Desert View Watchtower', 'Lipan Point', 'North Rim'] },
      zh: { name: '科罗拉多大峡谷南缘', regionLabel: '美国 · 亚利桑那', bestSeason: '5–10月', highlight: '2,100米峡谷峭壁之巅，每年举办大峡谷星空节', stargazingNotes: '前往东侧的 Desert View 瞭望塔或 Lipan Point 避开游客中心灯光，夏季银河直接挂在纵深千米的峡谷上方。', alpenglowNotes: '日落时峡谷岩壁随太阳角度变化呈现琥珀金、火红与蓝色时刻紫色层叠。', nearbySpots: ['Desert View Watchtower', 'Lipan Point', 'Yavapai Point'] },
      'zh-tw': { name: '大峽谷南緣', regionLabel: '美國 · 亞利桑那', bestSeason: '5–10月', highlight: '2,100m 國際暗空認證峽谷與千層岩壁夕照', stargazingNotes: '東端 Desert View 一帶光害極低，適合拍銀河與深谷剪影。', alpenglowNotes: '黃金與藍色時刻讓億萬年岩層呈現從熾金到深紫的豐富色階。', nearbySpots: ['Desert View', 'Lipan Point', 'Hopi Point'] },
      ja: { name: 'グランドキャニオン・サウスリム', regionLabel: 'アメリカ・アリゾナ州', bestSeason: '5月〜10月', highlight: '標高2,100m・大峡谷の上に広がるBortle 2の星空', stargazingNotes: '東端のデザートビュー周辺は明かりが少なく、巨大な峡谷の上に浮かぶ天の川を鑑賞できます。', alpenglowNotes: '夕陽からブルーアワーにかけて峡谷の岩壁が黄金〜紫へと劇的に変化します。', nearbySpots: ['デザートビュー', 'リパンポイント', 'ホピポイント'] },
    },
  },
  {
    slug: 'big-bend', region: 'north-america', lat: 29.2498, lng: -103.2502, utcOffsetHours: -6, elevationM: 1650, bortle: 'Bortle 1',
    locales: {
      en: { name: 'Big Bend / Greater Big Bend Dark Sky', regionLabel: 'West Texas · USA', bestSeason: 'Oct–May', highlight: 'Bortle 1 skies in the world’s largest International Dark Sky Reserve', stargazingNotes: 'Low 29°N latitude lifts the entire Scorpius-Sagittarius Galactic Core high across pitch-black Chisos Mountain horizons.', alpenglowNotes: 'Chisos Basin cliffs ignite coral-pink at sunset across vast Chihuahuan expanses.', nearbySpots: ['Chisos Basin (1,650 m)', 'Sotol Vista', 'McDonald Observatory (Fort Davis)'] },
      zh: { name: '大弯国家公园（大本德暗空保护区）', regionLabel: '美国 · 得州西南部', bestSeason: '10月–次年5月', highlight: '全球面积最大国际暗空保护区，真正的 Bortle 1 极限暗黑夜空', stargazingNotes: '纬度 29°N 既让夏季天蝎-人马座银心极高，又保留极度荒凉的 Bortle 1 黑夜背景，连黄道光都清晰无比；邻近麦克唐纳天文台。', alpenglowNotes: '奇索斯盆地山壁日落时常呈现大片赤红色奇瓦瓦沙漠晚霞。', nearbySpots: ['Chisos Basin', 'Sotol Vista', '麦克唐纳天文台'] },
      'zh-tw': { name: '大彎國家公園（大本德）', regionLabel: '美國 · 德州', bestSeason: '10月–5月', highlight: '全球最大暗空保護區 · Bortle 1 極致暗夜', stargazingNotes: '29°N 低緯度搭配極暗天穹，連黃道光與南天亮星皆清晰映入眼簾。', alpenglowNotes: '奇索斯山群在落日時段閃耀珊瑚紅夕照。', nearbySpots: ['Chisos Basin', 'Sotol Vista', 'McDonald Observatory'] },
      ja: { name: 'ビッグベンド国立公園', regionLabel: 'アメリカ・テキサス州', bestSeason: '10月〜5月', highlight: '世界最大の国際星空保護区・純粋なBortle 1の夜空', stargazingNotes: '周囲に大都市がなく、北緯29°の低緯度によりさそり座〜いて座の天の川中心部が高く昇り、黄道光まで肉眼で見えます。', alpenglowNotes: 'チソス山脈が夕暮れに真っ赤に染まります。', nearbySpots: ['チソス・ベイスン', 'マクドナルド天文台'] },
    },
  },
  {
    slug: 'mauna-kea', region: 'north-america', lat: 19.7595, lng: -155.4561, utcOffsetHours: -10, elevationM: 2800, bortle: 'Bortle 1–2',
    locales: {
      en: { name: 'Mauna Kea VIS (Hawaii)', regionLabel: 'Big Island · Hawaii', bestSeason: 'Year-round (highest clarity Dec–May & Summer)', highlight: '2,800m VIS above Pacific clouds + tropical 19.7°N latitude access to both skies', stargazingNotes: 'Sitting at 2,800 m at 19.7°N lets you see nearly all Northern AND Southern sky showpieces—from Polaris and M31 to Omega Centauri and the Southern Cross!', alpenglowNotes: 'Sunset at the summit or VIS sits directly over a glowing ocean of Pacific clouds.', nearbySpots: ['Mauna Kea VIS (2,800 m)', 'Mauna Kea Summit (4,207 m)', 'Volcanoes National Park'] },
      zh: { name: '夏威夷大岛 · 莫纳克亚山（VIS 2800m）', regionLabel: '美国 · 夏威夷', bestSeason: '全年（最稳观星圣地）', highlight: '世界顶级天文台群所在，北纬 19.7° 同时看遍南北半球星空！', stargazingNotes: '2,800 米游客中心（VIS）位于绝大部分逆温云海之上（含氧约 72%），兼具北天大熊座、仙女座星系与南天十字架、半人马座 ω 星团，视宁度全球顶级。', alpenglowNotes: '站在 2,800–4,200 米云海之巅看夕阳直接沉入云层海洋，日落余晖极尽壮美。', nearbySpots: ['Mauna Kea VIS (2,800m)', '峰顶天文台 (4,207m)', '哈雷阿卡拉火山口'] },
      'zh-tw': { name: '夏威夷莫納克亞山（VIS 2,800m）', regionLabel: '美國 · 夏威夷大島', bestSeason: '全年皆宜', highlight: '全球三大天文觀測聖地，站在雲海之上橫掃南北天球', stargazingNotes: '遊客中心海拔 2,800m，大多數夜晚都在逆溫雲層之上；19.7°N 緯度可同時見證北極星與南十字星！若登頂 4,207m 請注意減壓適應（含氧約 60%）。', alpenglowNotes: '山巔雲海日落與反暮光帶（Belt of Venus）是極罕見的色溫體驗。', nearbySpots: ['Mauna Kea VIS (2,800m)', 'Summit (4,207m)', 'Volcanoes NP'] },
      ja: { name: 'マウナケア（ハワイ島 VIS 2,800m）', regionLabel: 'アメリカ・ハワイ', bestSeason: '通年（雲海の上）', highlight: '世界最高峰の天文台群・北緯19.7°で北天と南十字星の両方を堪能', stargazingNotes: '標高2,800mのオニヅカ・ビジターセンター（VIS）は雲海の上に出ることが多く、南十字星・ω星団から北極星まで一晩で楽しめます。山頂(4,207m)へ行く場合は酸素不足に注意。', alpenglowNotes: '雲海の上に沈む夕日とビーナスベルトが絶景です。', nearbySpots: ['オニヅカVIS (2,800m)', 'マウナケア山頂 (4,207m)'] },
    },
  },
  {
    slug: 'banff', region: 'north-america', lat: 51.1784, lng: -115.5708, utcOffsetHours: -7, elevationM: 1383, bortle: 'Bortle 2–3',
    locales: {
      en: { name: 'Banff & Lake Louise', regionLabel: 'Alberta · Canada', bestSeason: 'Aug–Apr (Northern Lights + crisp Rockies)', highlight: 'Turquoise glacial lakes reflecting Milky Way & Northern Lights under 1,400m+ peaks', stargazingNotes: 'Far from summer solstice twilight, August–April brings dark Bortle 2–3 skies over Vermilion Lakes and Peyto Lake—with strong auroral oval proximity at 51°N.', alpenglowNotes: 'Mount Rundle and Valley of the Ten Peaks flare crimson at sunrise.', nearbySpots: ['Vermilion Lakes', 'Lake Minnewanka', 'Jasper Dark Sky Preserve'] },
      zh: { name: '班夫 / 露易丝湖（加拿大落基山）', regionLabel: '加拿大 · 艾伯塔', bestSeason: '8月–次年4月（极光与暗夜兼得；6月高纬无全黑夜）', highlight: '雪山冰湖倒映银河与北极光 + 十峰谷日照金山', stargazingNotes: '地处 51°N 兼近极光带，秋冬季经常一晚同时拍到银河拱桥与舞动绿红极光；注意 6 月夏至前后高纬度没有真正的天文黑夜，适合重点放在 8 月到次年 4 月。', alpenglowNotes: '梦莲湖十峰谷与朱砂湖朗德尔峰清晨日出染红雪峰，冰面倒影极美。', nearbySpots: ['朱砂湖', '明尼旺卡湖', '贾斯珀暗空保护区'] },
      'zh-tw': { name: '班夫國家公園 & 露易絲湖', regionLabel: '加拿大 · 亞伯達', bestSeason: '8月–4月（6月極晝近白夜）', highlight: '51°N 冰川湖畔同框銀河與極光 + 十峰谷日出晨曦', stargazingNotes: '8月下旬至4月黑夜夠長且極光活動頻繁；避開仲夏夜短時段可拍出最高品質倒影。', alpenglowNotes: '清晨陽光精準照亮朗德爾山與十峰山壁，配朱砂湖倒影極為夢幻。', nearbySpots: ['Vermilion Lakes', 'Moraine Lake', 'Jasper Dark Sky'] },
      ja: { name: 'バンフ国立公園（レイクルイーズ）', regionLabel: 'カナダ・アルバータ州', bestSeason: '8月〜4月（夏至前後は白夜に近い）', highlight: 'ロッキー山脈の氷河湖に映る天の川とオーロラ', stargazingNotes: '北緯51°のためオーロラベルトに近く、8月後半〜冬・春は天の川とオーロラの両方を狙えます（6月は夜が短いため注意）。', alpenglowNotes: '朝の光がランドル山やテンピークスの雪山を鮮やかに染めます。', nearbySpots: ['バーミリオン湖', 'ミネワンカ湖', 'ジャスパー国立公園'] },
    },
  },

  // === Europe (9) ===
  {
    slug: 'london', region: 'europe', lat: 51.5074, lng: -0.1278, utcOffsetHours: 0, elevationM: 25, bortle: 'Bortle 8–9',
    locales: {
      en: { name: 'London (South Downs Gateway)', regionLabel: 'United Kingdom', bestSeason: 'Sep–Apr (avoid June short twilight)', highlight: '60–90 min south to South Downs Dark Sky Reserve & Seven Sisters', stargazingNotes: 'In summer London gets zero full astronomical darkness, so plan dark-sky trips September–April into South Downs National Park or New Forest.', alpenglowNotes: 'Thames and Primrose Hill winter sunsets linger gently at low angles.', nearbySpots: ['South Downs Dark Sky', 'Beachy Head / Seven Sisters', 'Brecon Beacons'] },
      zh: { name: '伦敦（南唐斯暗空圈）', regionLabel: '英国', bestSeason: '9月–次年4月（夏季5–7月无全黑夜）', highlight: '泰晤士河冬日暖阳晚霞 + 1小时车程至南唐斯暗空保护区', stargazingNotes: '伦敦北纬 51.5°，每年 5 月下旬至 7 月中旬整夜都无法进入真正天文黑夜（太阳最深不超过 -15°）；最佳观星集中在 9 月至次年 4 月的南唐斯国家公园或七姐妹白崖。', alpenglowNotes: '秋冬太阳高度角低，泰晤士河与海德公园黄昏持续时间长且色彩温柔。', nearbySpots: ['南唐斯国家公园暗空区', '七姐妹白崖', '布雷肯比肯斯'] },
      'zh-tw': { name: '倫敦', regionLabel: '英國', bestSeason: '9月–4月（5–7月無全黑天文夜）', highlight: '南唐斯暗空保留區 1小時生活圈', stargazingNotes: '高緯度使倫敦夏季幾乎無真正天文黑夜，建議鎖定秋冬季節前往南唐斯或七姊妹白崖。', alpenglowNotes: '秋冬低太陽仰角帶來漫長柔和的黃金時刻。', nearbySpots: ['South Downs', 'Seven Sisters', 'New Forest'] },
      ja: { name: 'ロンドン（サウス・ダウンズ玄関口）', regionLabel: 'イギリス', bestSeason: '9月〜4月（6月前後は白夜気味）', highlight: '車で南へ1時間のサウス・ダウンズ国際星空保護区', stargazingNotes: '北緯51.5°のため夏至前後は完全な天文薄明の終わりがありません。9月〜4月に南部のサウス・ダウンズ国立公園へ出るのがおすすめです。', alpenglowNotes: '冬の太陽角度が低く、ゴールデンアワーが長く続きます。', nearbySpots: ['サウス・ダウンズ', 'セブンシスターズ'] },
    },
  },
  {
    slug: 'paris', region: 'europe', lat: 48.8566, lng: 2.3522, utcOffsetHours: 1, elevationM: 35, bortle: 'Bortle 8–9',
    locales: {
      en: { name: 'Paris (Normandy & Morvan Escapes)', regionLabel: 'France', bestSeason: 'Aug–Apr', highlight: 'Long romantic Seine twilight + weekend trips to Morvan & Normandy coasts', stargazingNotes: 'Urban Île-de-France lights brighten the sky, while ~2.5 hours southeast into Morvan Regional Park or Normandy cliffs opens dark star-filled horizons.', alpenglowNotes: 'Montmartre and Trocadéro shimmer with prolonged pink-gold summer dusks.', nearbySpots: ['Morvan Regional Park', 'Normandy Étretat', 'Pic du Midi Reserve'] },
      zh: { name: '巴黎', regionLabel: '法国', bestSeason: '8月–次年4月', highlight: '塞纳河漫长粉金暮光 + 莫尔旺森林/诺曼底暗空周末圈', stargazingNotes: '48.8°N 带来极其漫长的黄昏黄金时刻与蓝色时刻；想看真正银河可向东南驱车 2.5 小时去勃艮第莫尔旺暗空区，或往诺曼底象鼻山海崖避光看星。', alpenglowNotes: '高纬度漫长黄金时刻让埃菲尔铁塔与塞纳河桥身拥有长达近 1 小时的温柔色温变化。', nearbySpots: ['莫尔旺国家公园', '诺曼底埃特勒塔象鼻山', '比利牛斯南峰'] },
      'zh-tw': { name: '巴黎', regionLabel: '法國', bestSeason: '8月–4月', highlight: '超長黃金時刻賽納河色溫 & 莫爾旺暗空行程', stargazingNotes: '離開法蘭西島往莫爾旺或諾曼底懸崖，8月至4月可輕鬆看見繁星與獵戶座。', alpenglowNotes: '緯度近 49°N 造就夏秋漫長柔和的粉金暮色。', nearbySpots: ['Morvan', 'Étretat', 'Cévennes'] },
      ja: { name: 'パリ', regionLabel: 'フランス', bestSeason: '8月〜4月', highlight: 'セーヌ川の長い黄昏とモルヴァン自然公園の星空', stargazingNotes: '北緯48.8°のためマジックアワーが非常に長いのが魅力。週末にモルヴァン公園やノルマンディー海岸へ出ると暗い空が広がります。', alpenglowNotes: 'エッフェル塔とセーヌ川のピンクがかったマジックアワーが人気です。', nearbySpots: ['モルヴァン', 'エトルタ海岸'] },
    },
  },
  {
    slug: 'berlin', region: 'europe', lat: 52.5200, lng: 13.4050, utcOffsetHours: 1, elevationM: 34, bortle: 'Bortle 8–9',
    locales: {
      en: { name: 'Berlin (Westhavelland Gateway)', regionLabel: 'Germany', bestSeason: 'Aug–Apr (short summer twilight May–Jul)', highlight: '70 min west to Westhavelland—Germany’s very first International Dark Sky Park', stargazingNotes: 'Less than 80 km west in Gülpe/Westhavelland lies one of Germany’s darkest spots; skip May–July when twilight lingers all night.', alpenglowNotes: 'Flat Brandenburg lakes reflect blazing autumn sunsets.', nearbySpots: ['Westhavelland Dark Sky Park (Gülpe)', 'Müritz National Park', 'Rügen Baltic Coast'] },
      zh: { name: '柏林（Westhavelland 暗空走廊）', regionLabel: '德国', bestSeason: '8月–次年4月（5–7月无真黑夜）', highlight: '向西仅 70 公里直达德国首个国际暗空公园 Westhavelland', stargazingNotes: '柏林市区光害高，但往西 1 小时到居尔珀（Gülpe / Westhavelland 暗空公园）就是全德最暗区域之一；注意 5–7 月高纬无全黑夜，重点看 8–4 月。', alpenglowNotes: '勃兰登堡众多湖泊和平原在秋日傍晚常染满整片火红天际。', nearbySpots: ['Westhavelland 暗空公园', '米里茨国家公园', '吕根岛波罗的海'] },
      'zh-tw': { name: '柏林', regionLabel: '德國', bestSeason: '8月–4月', highlight: '距離僅70公里的 Westhavelland 德國首座國際暗空公園', stargazingNotes: '向西 1 小時進入 Westhavelland 即可徹底脫離都市光害，冬季極为通透。', alpenglowNotes: '布蘭登堡湖區日落倒影純淨壯闊。', nearbySpots: ['Westhavelland', 'Müritz', 'Harz'] },
      ja: { name: 'ベルリン（ウェストハーフェルラント拠点）', regionLabel: 'ドイツ', bestSeason: '8月〜4月', highlight: '西へ車で70分・ドイツ初の国際星空保護区ウェストハーフェルラント', stargazingNotes: '5〜7月は薄明が消えないため8月後半〜4月がシーズン。西へ約70分のギュルペ周辺でBortle 2〜3の星空が広がります。', alpenglowNotes: 'ブランデンブルクの湖面に映える秋の夕焼けが美しいです。', nearbySpots: ['ウェストハーフェルラント星空公園', 'ミューリッツ国立公園'] },
    },
  },
  {
    slug: 'munich', region: 'europe', lat: 48.1351, lng: 11.5820, utcOffsetHours: 1, elevationM: 519, bortle: 'Bortle 7–8',
    locales: {
      en: { name: 'Munich (Bavarian Alps Gateway)', regionLabel: 'Bavaria · Germany', bestSeason: 'Aug–Apr & Alpine Summer', highlight: '1h south into Winklmoosalm Dark Sky Park & Zugspitze mountain light', stargazingNotes: 'Munich sits 519 m high right north of the Alps—just 75 minutes reaches Winklmoosalm (1,200 m) International Dark Sky Park in Bavaria.', alpenglowNotes: 'Föhn winds frequently clear alpine horizons and spark intense red Alpenglow on Karwendel and Zugspitze peaks.', nearbySpots: ['Winklmoosalm Dark Sky Park', 'Eibsee / Zugspitze', 'Karwendel / Sylvenstein'] },
      zh: { name: '慕尼黑（巴伐利亚阿尔卑斯门户）', regionLabel: '德国 · 巴伐利亚', bestSeason: '8–4月 & 阿尔卑斯晴夜', highlight: '海拔 519 米起点，1小时直达德国 Winklmoosalm 暗空公园与楚格峰日照金山', stargazingNotes: '德语区登山与观星双料起点！向南 1 小时进入巴伐利亚高山区 Winklmoosalm（1,200m）或奥地利蒂罗尔边境，暗空质量与地形剪影俱佳。', alpenglowNotes: '阿尔卑斯焚风（Föhn）吹过时视线极度清晰，楚格峰与卡尔文德尔山群常见耀眼「阿尔卑斯红（Alpenglow）」。', nearbySpots: ['Winklmoosalm 暗空公园', '艾布湖 Eibsee', 'Sylvenstein 水库'] },
      'zh-tw': { name: '慕尼黑（巴伐利亞阿爾卑斯門戶）', regionLabel: '德國 · 巴伐利亞', bestSeason: '8–4月', highlight: '1小時直達德國暗空公園 Winklmoosalm 與楚格峰群峰晨昏', stargazingNotes: '南下巴伐利亞山區迅速爬升海拔，秋季與冬季夜景透明清晰。', alpenglowNotes: '阿爾卑斯焚風天帶來能見度破百公里的夕照與雪山火紅餘暉。', nearbySpots: ['Winklmoosalm', 'Eibsee / Zugspitze', 'Walchensee'] },
      ja: { name: 'ミュンヘン（バイエルン・アルプス拠点）', regionLabel: 'ドイツ・バイエルン', bestSeason: '8月〜4月', highlight: '南へ1時間・ドイツの国際星空公園ヴィンクルモースアルムとツークシュピッツェ', stargazingNotes: '標高519mのミュンヘンから車で約75分のヴィンクルモースアルム星空公園は、アルプスの稜線と満天の星を楽しめる絶好の拠点です。', alpenglowNotes: 'フェーン現象後の夕方はアルプスの山々が鮮やかに赤く染まります。', nearbySpots: ['ヴィンクルモースアルム', 'アイプゼー（ツークシュピッツェ）'] },
    },
  },
  {
    slug: 'zermatt-matterhorn', region: 'europe', lat: 46.0207, lng: 7.7491, utcOffsetHours: 1, elevationM: 2800, bortle: 'Bortle 2–3',
    locales: {
      en: { name: 'Zermatt / Gornergrat (Matterhorn)', regionLabel: 'Valais · Switzerland', bestSeason: 'Jul–Oct & Dec–Mar', highlight: '3,100m Matterhorn starscapes & world-famous east-face sunrise alpenglow', stargazingNotes: 'Gornergrat (3,089 m) and Riffelsee (2,757 m) offer car-free electric-town clarity with deep Alpine star contrast and zero smog.', alpenglowNotes: 'The east face of the Matterhorn (4,478 m) ignites in famous fiery crimson right at sunrise—best shot from Stellisee or Riffelsee.', nearbySpots: ['Riffelsee (2,757 m)', 'Stellisee (2,537 m)', 'Gornergrat (3,089 m)'] },
      zh: { name: '采尔马特 / 马特洪峰', regionLabel: '瑞士 · 瓦莱州', bestSeason: '7–10月（无雪湖倒影）与 12–3月', highlight: '世界最著名「日照金山」圣地之一 + 2,800–3,100m 阿尔卑斯纯净银河', stargazingNotes: '全镇禁行燃油车且海拔高（镇区 1,620m，利菲尔湖/戈尔内格拉特 2,757–3,089m），夏夜马特洪峰三角形剪影配银河与火星倒影闻名世界。', alpenglowNotes: '马特洪峰东坡正迎清晨阳光，Stellisee 与 Riffelsee 是全球风光摄影师必蹲的「马特洪峰红峰」日出点（含氧约 70%）。', nearbySpots: ['利菲尔湖 Riffelsee', '施泰利湖 Stellisee', '戈尔内格拉特 (3,089m)'] },
      'zh-tw': { name: '策馬特 / 馬特洪峰', regionLabel: '瑞士 · 瓦萊州', bestSeason: '7–10月、12–3月', highlight: '全球攝影迷必朝聖：高山湖馬特洪峰日照金山與銀河倒影', stargazingNotes: '無燃油車干擾且山區海拔高（2,500–3,100m），星空極淨。', alpenglowNotes: '清晨東側岩壁直面初昇太陽，火紅三角形峰頂倒映在施泰利湖面堪稱絕景。', nearbySpots: ['Riffelsee', 'Stellisee', 'Gornergrat'] },
      ja: { name: 'ツェルマット／マッターホルン', regionLabel: 'スイス・ヴァレー州', bestSeason: '7月〜10月・12月〜3月', highlight: '世界屈指のモルゲンロートと標高2,800m超のアルプス天の川', stargazingNotes: 'ガソリン車禁止の山岳リゾートで空気が澄み渡り、リッフェルゼーやシュテリゼーからマッターホルンと天の川を写せます。', alpenglowNotes: '朝焼けに真っ赤に染まるマッターホルンの東壁（モルゲンロート）は世界中の憧れです。', nearbySpots: ['リッフェルゼー', 'シュテリゼー', 'ゴルナーグラート'] },
    },
  },
  {
    slug: 'dolomites', region: 'europe', lat: 46.5405, lng: 12.1357, utcOffsetHours: 1, elevationM: 2200, bortle: 'Bortle 2–3',
    locales: {
      en: { name: 'Dolomites (Tre Cime / Passo Giau)', regionLabel: 'South Tyrol · Italy', bestSeason: 'Jun–Oct & Jan–Mar', highlight: '2,200m+ pale limestone spires catching signature Italian Enrosadira alpenglow', stargazingNotes: 'Passo Giau (2,236 m) and Tre Cime di Lavaredo (2,330 m) sit above valley towns with sweeping Southern Alpine night views.', alpenglowNotes: 'Pale dolomite rock literally glows rose-pink ("Enrosadira") at both sunrise and sunset.', nearbySpots: ['Passo Giau (2,236 m)', 'Tre Cime di Lavaredo', 'Seceda (2,519 m)'] },
      zh: { name: '多洛米蒂（三峰山 / 贾乌山口）', regionLabel: '意大利 · 阿尔卑斯', bestSeason: '6–10月 & 1–3月', highlight: '2,200米+ 白云岩奇峰独有玫瑰红「Enrosadira」晚霞 + 暗夜银河', stargazingNotes: '驱车直达 2,236 米的 Passo Giau 或三峰山停车场，视野通透无遮挡；白云岩高反光特性夜晚配合星芒与银河极具雕塑感。', alpenglowNotes: '多洛米蒂镁钙碳酸盐岩在黄金时刻会发出极具辨识度的粉红玫瑰光芒（意大利语 Enrosadira）。', nearbySpots: ['贾乌山口 Passo Giau (2,236m)', '三峰山 Tre Cime', '刀锋山 Seceda'] },
      'zh-tw': { name: '多洛米蒂（三峰山 / Passo Giau）', regionLabel: '義大利 · 北義', bestSeason: '6–10月、1–3月', highlight: '獨有玫瑰粉晚霞 Enrosadira 與阿爾卑斯鋸齒山脈銀河', stargazingNotes: '高山啞口公路可直達 2,200–2,330m，夜拍山脊輪廓與銀河十分方便。', alpenglowNotes: '夕陽餘暉照耀白雲岩峰頂會呈現如火燃燒般的粉橘色澤。', nearbySpots: ['Passo Giau', 'Tre Cime', 'Alpe di Siusi'] },
      ja: { name: 'ドロミテ（トレ・チーメ／ジャウ峠）', regionLabel: 'イタリア・北イタリア', bestSeason: '6月〜10月・1月〜3月', highlight: '標高2,200m超の岩峰とエンロサディーラ（バラ色の朝夕）', stargazingNotes: 'ジャウ峠(2,236m)やトレ・チーメ周辺は車で高所へ上がれ、鋭い岩峰の上に昇る天の川を撮影できます。', alpenglowNotes: '白いドロマイト岩が朝夕にバラ色へ輝く「エンロサディーラ」は必見です。', nearbySpots: ['ジャウ峠', 'トレ・チーメ', 'セチェーダ'] },
    },
  },
  {
    slug: 'tenerife-teide', region: 'europe', lat: 28.2723, lng: -16.6425, utcOffsetHours: 0, elevationM: 2350, bortle: 'Bortle 1–2',
    locales: {
      en: { name: 'Mount Teide, Tenerife', regionLabel: 'Canary Islands · Spain', bestSeason: 'Year-round (Europe’s premier astro reserve)', highlight: '2,350m volcanic caldera above Atlantic inversion clouds under Bortle 1–2 skies', stargazingNotes: 'Sitting above the trade-wind cloud deck at 2,350 m with 28°N latitude gives European observers a full, high-elevation look at the Galactic Core.', alpenglowNotes: 'The volcano shadow casts an enormous triangle over the Atlantic ocean at sunrise and sunset.', nearbySpots: ['Roque de los Muchachos', 'Mirador de Chipeque', 'Llano de Ucanca'] },
      zh: { name: '特内里费岛 · 泰德峰国家公园', regionLabel: '西班牙 · 加那利群岛', bestSeason: '全年皆宜（欧洲最强冬季观星避寒地）', highlight: '2,350米火山口位于大西洋云海之上，欧洲天文学家后花园', stargazingNotes: '常年位于信风逆温云海之上（2,350m），干燥稳定且纬度只有 28°N，因此也是欧洲观赏天蝎座与人马座银河中心高度最佳的顶级暗空区。', alpenglowNotes: '日落与日出时，巨大的火山三角形投影会投射在云海与大西洋海面之上。', nearbySpots: ['Llano de Ucanca', 'Mirador de Chipeque', '拉帕尔马岛天文台'] },
      'zh-tw': { name: '特內里費島 · 泰德峰', regionLabel: '西班牙 · 加納利群島', bestSeason: '全年皆宜', highlight: '2,350m 大西洋雲海之上的歐洲頂級暗空聖地', stargazingNotes: '長年位處逆溫雲海之上，乾燥且 28°N 低緯度能完整看到高懸的夏季銀河中心與南天星座。', alpenglowNotes: '傍晚與清晨火燒雲映照火山地貌並投下巨型火山金字塔陰影。', nearbySpots: ['Teide Observatory', 'Ucanca', 'La Palma'] },
      ja: { name: 'テイデ国立公園（テネリフェ島）', regionLabel: 'スペイン・カナリア諸島', bestSeason: '通年（欧州トップの星空保護区）', highlight: '標高2,350m・雲海の上にそびえる火山とBortle 1〜2の天の川', stargazingNotes: '貿易風の雲海を抜けた標高2,350mのカルデラは年間晴天率が極めて高く、北緯28°から銀河中心部までくっきり見渡せます。', alpenglowNotes: '日没・日の出時には火山の巨大な影が雲海と大西洋に伸びます。', nearbySpots: ['テイデ天文台', 'ウカンカ平原', 'ラ・パルマ島'] },
    },
  },
  {
    slug: 'reykjavik', region: 'europe', lat: 64.1466, lng: -21.9426, utcOffsetHours: 0, elevationM: 14, bortle: 'Bortle 5–6',
    locales: {
      en: { name: 'Reykjavik (Aurora Oval Capital)', regionLabel: 'Iceland', bestSeason: 'Sep–Apr (northern lights peak; May–Aug bright)', highlight: 'Directly inside the auroral oval—even Kp 2–3 sparks green ribbons overhead', stargazingNotes: 'Between mid-September and early April, just a 20-minute drive to Grotta Lighthouse or Thingvellir gives crisp northern lights and winter constellations.', alpenglowNotes: 'Arctic low-angle winter golden hours stretch for hours across snowfields and sea cliffs.', nearbySpots: ['Grótta Lighthouse', 'Thingvellir National Park', 'Kirkjufell (Snæfellsnes)'] },
      zh: { name: '雷克雅未克（极光之都）', regionLabel: '冰岛', bestSeason: '9月–次年4月（5–8月几乎无黑夜）', highlight: '极光带正下方，Kp 2 即可裸眼见极光 + 漫长北极冬日金色暮光', stargazingNotes: '地处北纬 64.1°，只需从市区开 15–30 分钟到 Grótta 灯塔或辛格韦德利国家公园即可迎候极光爆发；5–7 月接近极昼几乎没有黑夜。', alpenglowNotes: '深秋和冬季太阳贴着地平线滑行，冰岛冰川与黑沙滩常沐浴在长达两三个小时的粉金暮光中。', nearbySpots: ['Grótta 灯塔', '辛格韦德利国家公园', '教会山 Kirkjufell'] },
      'zh-tw': { name: '雷克雅維克', regionLabel: '冰島', bestSeason: '9月–4月（夏季近極晝）', highlight: '正對極光卵區，Kp 2 即可爆發舞動極光', stargazingNotes: '秋冬離市區 20 分鐘即達極光守候點；5至8月為永晝/白夜期間不適合觀星。', alpenglowNotes: '冬日低斜陽光為瀑布與冰原帶來綿長的粉紫黃昏。', nearbySpots: ['Grótta', 'Thingvellir', 'Kirkjufell'] },
      ja: { name: 'レイキャビク（オーロラの都）', regionLabel: 'アイスランド', bestSeason: '9月〜4月（5〜8月は白夜）', highlight: 'オーロラオーバル直下・Kp2でもオーロラ出現＋長い極圏マジックアワー', stargazingNotes: '北緯64°に位置するため秋〜春は街を少し離れるだけで頭上にオーロラが舞います（5〜8月は白夜のため非対応）。', alpenglowNotes: '冬の低い太陽が数時間にわたるピンク〜ゴールドのマジックアワーを生み出します。', nearbySpots: ['グロッタ灯台', 'シングヴェトリル', 'キルキュフェットル山'] },
    },
  },
  {
    slug: 'tromso', region: 'europe', lat: 69.6492, lng: 18.9553, utcOffsetHours: 1, elevationM: 10, bortle: 'Bortle 5–6',
    locales: {
      en: { name: 'Tromsø, Arctic Norway', regionLabel: 'Northern Norway', bestSeason: 'Oct–Mar (polar night & aurora zenith)', highlight: '69.6°N Arctic fjord aurora capital with winter midday pastel horizons', stargazingNotes: 'Located deep inside the Arctic Circle, Tromsø stays directly under the nocturnal auroral oval—clear fjords like Ersfjordbotn and Sommarøy offer dark reflections.', alpenglowNotes: 'Polar night blue-hour twilight glows neon pastel pink-blue even near noon in Dec–Jan.', nearbySpots: ['Ersfjordbotn', 'Kvaløya / Sommarøy', 'Lyngen Alps'] },
      zh: { name: '特罗姆瑟（北极极光门户）', regionLabel: '挪威 · 北极圈内', bestSeason: '10月–次年3月（4–8月极昼白夜）', highlight: '69.6°N 北极峡湾极光圣地 + 极夜粉蓝正午「蓝调奇观」', stargazingNotes: '北纬 69.6° 深处极光卵核心带，哪怕太阳风平稳也有极高概率看到绿紫极光；驱车跨过峡湾至 Ersfjordbotn 或 Sommarøy 避开城区路灯即可。', alpenglowNotes: '12–1 月极夜期间太阳虽不升出地平线，但正午前后会出现持续数小时如梦似幻的粉紫蓝调天空。', nearbySpots: ['Ersfjordbotn 峡湾', 'Sommarøy 渔村', '林根阿尔卑斯山'] },
      'zh-tw': { name: '特羅姆瑟', regionLabel: '挪威 · 北極圈', bestSeason: '10月–3月', highlight: '69.6°N 北極峽灣極光首府 & 極夜粉紫天光', stargazingNotes: '極光出現機率世界前茅，冬季開往 Kvaløya 島峽灣即可捕捉倒映海面的壯麗極光。', alpenglowNotes: '極夜期間白晝不見太陽，卻擁有最漫長柔和的粉藍天際暮光。', nearbySpots: ['Ersfjordbotn', 'Sommarøy', 'Lyngen'] },
      ja: { name: 'トロムソ（北極圏オーロラ基地）', regionLabel: 'ノルウェー', bestSeason: '10月〜3月（夏は白夜）', highlight: '北緯69.6°のフィヨルドと高確率オーロラ・極夜のパステルブルー', stargazingNotes: 'オーロラ帯ど真ん中に位置し、郊外のクヴァル島やエルスフィヨルドへ出ればフィヨルド越しのオーロラが頻繁に現れます。', alpenglowNotes: '冬至前後は一日中パステルピンクとブルーが混ざる幻想的な極夜の薄明が広がります。', nearbySpots: ['エルスフィヨルド', 'ソマロイ', 'リンゲン・アルプス'] },
    },
  },

  // === Oceania & South America (5) ===
  {
    slug: 'sydney', region: 'oceania-south-america', lat: -33.8688, lng: 151.2093, utcOffsetHours: 10, elevationM: 19, bortle: 'Bortle 8–9',
    locales: {
      en: { name: 'Sydney (Blue Mountains & Palm Beach Gateway)', regionLabel: 'NSW · Australia', bestSeason: 'May–Sep (overhead Galactic Core!)', highlight: 'Galactic Core climbs nearly straight overhead (>85° zenith) + Blue Mountains dark skies', stargazingNotes: 'At 33.9°S the Milky Way Core sweeps directly overhead! Drive 75 minutes west into the Blue Mountains or north to Palm Beach/Bombo for dark coastal stars.', alpenglowNotes: 'Winter western skies behind the Blue Mountains turn fiery gold over Sydney Harbour.', nearbySpots: ['Blue Mountains (Govett’s Leap)', 'Palm Beach Barrenjoey', 'Warrumbungle Dark Sky Park'] },
      zh: { name: '悉尼（南半球近天顶银河入口）', regionLabel: '澳大利亚 · 新南威尔士', bestSeason: '5–9月（冬季银河正挂头顶！）', highlight: '银心仰角超 85° 近乎天顶横跨！+ 蓝山与 Kiama 海蚀洞观星圈', stargazingNotes: '33.9°S 的最大魅力在于夏季银心（在南半球是冬夜！）会直接升到 85° 天顶正上方！自驾 1.5 小时到蓝山三姐妹峰以西或南下 Kiama Cathedral Rocks 即可拍下海浪与直立银河。', alpenglowNotes: '冬季港湾大桥与歌剧院在傍晚常被柔和金色晚霞包围。', nearbySpots: ['蓝山国家公园', 'Kiama 大教堂岩', '瓦伦本гл 暗空公园'] },
      'zh-tw': { name: '雪梨', regionLabel: '澳洲 · 新南威爾斯', bestSeason: '5–9月（南半球銀河登頂）', highlight: '銀河核心直衝 85° 天頂！藍山與海崖觀星熱點', stargazingNotes: '南緯 33.9° 讓銀河中心高掛天頂且大麥哲倫星雲全年不落；驅車往藍山或南下 Kiama 即可輕鬆拍下震撼銀河。', alpenglowNotes: '雪梨港灣與藍山夕照層次豐富。', nearbySpots: ['Blue Mountains', 'Kiama Cathedral Rocks', 'Palm Beach'] },
      ja: { name: 'シドニー（ブルーマウンテンズ玄関口）', regionLabel: 'オーストラリア', bestSeason: '5月〜9月（南半球の天頂天の川）', highlight: '銀河中心が天頂85°超に昇る南半球の都市＆ブルーマウンテンズ圏', stargazingNotes: '南緯33.9°では冬の夜（5〜9月）に天の川中心部がほぼ真上を通過！車で西のブルーマウンテンズや南のキアマ海岸へ出れば圧倒的な星空が見られます。', alpenglowNotes: 'ハーバーブリッジ越しに広がる夕焼けが人気です。', nearbySpots: ['ブルーマウンテンズ', 'キアマ', 'ワランバングル'] },
    },
  },
  {
    slug: 'melbourne', region: 'oceania-south-america', lat: -37.8136, lng: 144.9631, utcOffsetHours: 10, elevationM: 31, bortle: 'Bortle 8–9',
    locales: {
      en: { name: 'Melbourne (Great Ocean Road Gateway)', regionLabel: 'Victoria · Australia', bestSeason: 'Apr–Sep (overhead Core & Aurora Australis)', highlight: 'Gateway to Twelve Apostles Milky Way stacks & Mornington coastal aurora', stargazingNotes: 'At 37.8°S you get overhead Galactic Core plus Southern Lights (Aurora Australis) along Mornington Peninsula and the Great Ocean Road on Kp 5+ nights.', alpenglowNotes: 'Limestone stacks along the Great Ocean Road glow vibrant amber at evening golden hour.', nearbySpots: ['Twelve Apostles / Port Campbell', 'Mornington Cape Schanck', 'Wilsons Promontory'] },
      zh: { name: '墨尔本（大洋路暗空门户）', regionLabel: '澳大利亚 · 维多利亚', bestSeason: '4–9月（天顶银河 + 南极光机会）', highlight: '十二门徒岩暗空海景 + 37.8°S 南极光追逐前哨', stargazingNotes: '从墨尔本出发 2–3 小时沿大洋路到达十二门徒岩或莫宁顿半岛灯塔，不仅天蝎-人马座银心直冲 81° 天顶，强地磁暴时南极地平线还能看到粉红色南极光柱。', alpenglowNotes: '十二门徒海蚀石灰岩在傍晚黄金时刻闪耀温暖橙金色。', nearbySpots: ['大洋路十二门徒岩', '莫宁顿半岛 Cape Schanck', '威尔逊岬'] },
      'zh-tw': { name: '墨爾本', regionLabel: '澳洲 · 維多利亞州', bestSeason: '4–9月', highlight: '大洋路十二門徒銀河與莫寧頓半島南極光', stargazingNotes: '南緯 37.8° 兼具超高銀河拱橋與大磁暴期可見南極光的雙重驚喜。', alpenglowNotes: '夕陽餘暉映照大洋路海岸石灰岩柱最為經典。', nearbySpots: ['Twelve Apostles', 'Cape Schanck', 'Grampians'] },
      ja: { name: 'メルボルン（グレートオーシャンロード拠点）', regionLabel: 'オーストラリア', bestSeason: '4月〜9月', highlight: '12使徒の天の川とモーニントン半島の南極オーロラ', stargazingNotes: '南緯37.8°は天の川中心が天頂近くを通るだけでなく、強い太陽嵐時にはケープシャンクなどでピンク色のオーロラも見られます。', alpenglowNotes: 'グレートオーシャンロードの奇岩に当たる夕陽が壮大です。', nearbySpots: ['12使徒', 'ケープ・シャンク', 'ウィルソンズ・プロモントリー'] },
    },
  },
  {
    slug: 'lake-tekapo', region: 'oceania-south-america', lat: -44.0047, lng: 170.4771, utcOffsetHours: 12, elevationM: 710, bortle: 'Bortle 1–2',
    locales: {
      en: { name: 'Lake Tekapo (Aoraki Mackenzie Reserve)', regionLabel: 'South Island · New Zealand', bestSeason: 'Year-round (prime Mar–Oct)', highlight: 'World’s flagship Gold-Tier Aoraki Mackenzie International Dark Sky Reserve', stargazingNotes: 'Protected by strict basin lighting rules since 1981, Lake Tekapo (710 m) & Mt John Observatory look south toward the Magellanic Clouds, Southern Cross, and overhead winter Galactic Core.', alpenglowNotes: 'Southern Alps snowy ranges ignite rose-gold at dusk behind the Church of the Good Shepherd.', nearbySpots: ['Church of the Good Shepherd', 'Mt John Observatory (1,029 m)', 'Aoraki / Mount Cook'] },
      zh: { name: '特卡波湖（南岛国际暗空保护区）', regionLabel: '新西兰 · 南岛麦肯齐', bestSeason: '全年（3–10月银河最佳）', highlight: '全球首屈一指「黄金级」暗空保护区，好牧羊人教堂银河倒影', stargazingNotes: '1981 年起严格实施暗空防光害法规，海拔 710 米冰川盆地极为透亮：南半球大/小麦哲伦星云、南十字星全夜高悬，冬夜银心高挂 75°。', alpenglowNotes: '傍晚库克山与南阿尔卑斯雪峰被落日染成粉金，搭配特卡波湖蓝色水面极度治愈。', nearbySpots: ['好牧羊人教堂', '约翰山天文台 (1,029m)', '库克山国家公园'] },
      'zh-tw': { name: '蒂卡波湖（麥肯齊暗空保護區）', regionLabel: '紐西蘭 · 南島', bestSeason: '全年皆宜（3–10月銀河最壯觀）', highlight: '世界代表性黃金級國際暗空保護區 & 教堂南半球星空', stargazingNotes: '極低光害加上 44°S 南半球視野，大麥哲倫星雲、船底座星雲與正頂銀河肉眼震撼度極高。', alpenglowNotes: '日出日落南阿爾卑斯雪山在好牧羊人教堂後方綻放粉紫高山光影。', nearbySpots: ['好牧羊人教堂', 'Mt John 天文台', '庫克山'] },
      ja: { name: 'テカポ湖（アオラキ・マッケンジー星空保護区）', regionLabel: 'ニュージーランド南島', bestSeason: '通年（3〜10月は天の川抜群）', highlight: '世界最高峰ゴールド認定の国際星空保護区・善き羊飼いの教会', stargazingNotes: '厳しい光害規制で守られた標高710mの空には、大小マゼラン雲・南十字星・真上の天の川が肉眼で立体的に広がります。', alpenglowNotes: '夕暮れの南アルプス山脈のバラ色とターコイズブルーの湖面の対比が圧巻です。', nearbySpots: ['善き羊飼いの教会', 'マウントジョン天文台', 'マウントクック'] },
    },
  },
  {
    slug: 'queenstown', region: 'oceania-south-america', lat: -45.0312, lng: 168.6626, utcOffsetHours: 12, elevationM: 310, bortle: 'Bortle 2–3',
    locales: {
      en: { name: 'Queenstown & Glenorchy', regionLabel: 'Otago · New Zealand', bestSeason: 'Mar–Oct (Galactic Core & Aurora Australis)', highlight: 'Alpine Lake Wakatipu backdrops + 45°S Southern Aurora hunts', stargazingNotes: 'Drive 35 minutes northwest along Lake Wakatipu to Bennett’s Bluff or Glenorchy to escape town lights and capture the Remarkables under crisp Milky Way & Southern Lights.', alpenglowNotes: 'The west-facing Remarkables mountain range catches famous purple-pink evening alpenglow every clear dusk.', nearbySpots: ['Glenorchy', 'Moke Lake', 'Cardrona / Crown Range'] },
      zh: { name: '皇后镇 / 格林诺奇', regionLabel: '新西兰 · 南岛', bestSeason: '3–10月（南十字、银河与南极光）', highlight: '卓越山脉著名紫色火烧山脊 + 格林诺奇无光害极光守候地', stargazingNotes: '沿瓦卡蒂普湖向西北开 25 分钟到 Moke Lake 或格林诺奇，不仅光害极低，45°S 纬度每逢地磁暴更是新西兰看粉绿南极光的首选。', alpenglowNotes: '正西向的卓越山脉（The Remarkables）每逢晴朗黄昏都会被落日染上极具标志性的紫色晚霞光辉。', nearbySpots: ['格林诺奇 Glenorchy', 'Moke Lake', '皇冠山脉 Crown Range'] },
      'zh-tw': { name: '皇后鎮 / 格林諾奇', regionLabel: '紐西蘭 · 南島', bestSeason: '3–10月', highlight: '卓越山脈黃昏粉紫光影 & 45°S 南極光追蹤熱點', stargazingNotes: '往 Moke Lake 或格林諾奇車程半小時內即達純淨 Bortle 2 湖畔。', alpenglowNotes: '面向西方落日的卓越山脈於黃金與藍色時刻極度上相。', nearbySpots: ['Glenorchy', 'Moke Lake', 'Wanaka'] },
      ja: { name: 'クイーンズタウン／グレノーキー', regionLabel: 'ニュージーランド南島', bestSeason: '3月〜10月', highlight: 'リマーカブルズ山脈の夕映えと南緯45°の南極オーロラ', stargazingNotes: 'モーク湖やグレノーキーへ少し走るだけで街明かりを抜け、天の川や強い太陽嵐時のオーロラ撮影を楽しめます。', alpenglowNotes: '夕暮れ時にリマーカブルズ山脈が紫〜ピンク色に輝きます。', nearbySpots: ['グレノーキー', 'モーク湖', 'ワナカ'] },
    },
  },
  {
    slug: 'atacama-desert', region: 'oceania-south-america', lat: -22.9087, lng: -68.1997, utcOffsetHours: -4, elevationM: 2408, bortle: 'Bortle 1',
    locales: {
      en: { name: 'Atacama Desert (San Pedro)', regionLabel: 'Antofagasta · Chile', bestSeason: 'Apr–Nov (world’s driest high-desert sky)', highlight: '2,400–5,000m high desert hosting ALMA & ELT—Earth’s ultimate Bortle 1 sky', stargazingNotes: 'With near-zero atmospheric moisture at 2,408 m, faint nebulas, Eta Carinae, and the Magellanic Clouds shine sharply enough to cast faint shadows on moonless nights.', alpenglowNotes: 'Licancabur Volcano (5,916 m) glows deep magenta-red at sunset across Valle de la Luna.', nearbySpots: ['Valle de la Luna', 'Chajnantor Plateau (5,000 m)', 'Lagunas Altiplanicas'] },
      zh: { name: '智利阿塔卡马沙漠（圣佩德罗）', regionLabel: '智利 · 全球终极观星圣地', bestSeason: '4–11月（全年超 300 晴夜）', highlight: '地球地表极限 Bortle 1 暗空！ALMA 射电阵所在地，银河能照出地面影子', stargazingNotes: '2,408 米极端干旱高原让大气水汽几乎归零，全球最尖端望远镜（ALMA / VLT / ELT）均驻扎于此；无月晴夜银心高悬 84°，肉眼即可清晰看清船底座星云与银河暗尘。', alpenglowNotes: '日落时分在月亮谷远眺 5,916 米利坎卡武尔火山被霞光染红，是最具火星感的天文与风光体验。', nearbySpots: ['月亮谷 Valle de la Luna', '查南托高原 (5,000m)', '盐湖高原湖泊群'] },
      'zh-tw': { name: '智利阿塔卡馬沙漠', regionLabel: '智利 · 安托法加斯塔', bestSeason: '4–11月（全年逾300晴夜）', highlight: '地表最強 Bortle 1 天文觀測聖地，銀河亮到能映出人影', stargazingNotes: '2,408m 極乾燥高原加上零光害，使大小麥哲倫星雲與銀河中心擁有無可比擬的通透度。', alpenglowNotes: '月亮谷黃昏的利坎卡武爾火山深紅餘暉宛如火星地表。', nearbySpots: ['月亮谷', 'ALMA 高原', 'Laguna Cejar'] },
      ja: { name: 'アタカマ砂漠（サン・ペドロ・デ・アタカマ）', regionLabel: 'チリ', bestSeason: '4月〜11月（年間晴天率300日以上）', highlight: '地球上で最も暗いBortle 1の空・ALMA望遠鏡群を擁する天文聖地', stargazingNotes: '標高2,408m・世界一乾燥した砂漠がもたらす透明度は別格。新月の夜は天の川の明かりだけで地面に影が落ちるほどの迫力です。', alpenglowNotes: '月の谷から望む標高5,916mリカンカブール火山の夕焼けはまるで火星の景色です。', nearbySpots: ['月の谷', 'アルマ天文台高原'] },
    },
  },
];

export function getDestinationBySlug(slug: string): DestinationItem | undefined {
  return destinations.find((d) => d.slug === slug);
}
