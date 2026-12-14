import { compareGuides, type CompareGuide } from './compareGuides.ts';
import { websiteLocales } from './appKnowledge.ts';

/**
 * Localized comparison guides. Every localized guide carries the same
 * `translationKey` as its English counterpart so hreflang alternates can be
 * derived by matching keys instead of assuming identical slugs.
 */
export const localizedCompareLocales = ['zh'] as const;
export type LocalizedCompareLocale = (typeof localizedCompareLocales)[number];

export interface LocalizedCompareBundle {
  brandName: string;
  compareLabel: string;
  indexTitle: string;
  indexDescription: string;
  indexHeading: string;
  indexLead: string;
  indexEyebrow: string;
  readGuide: string;
  indexStructuredName: string;
  indexStructuredDescription: string;
  verdictHeading: string;
  verdictLabels: { bestFor: string; price: string; keyDifference: string };
  comparisonHeading: string;
  tableHeaders: { criterion: string; hub: string; competitor: string };
  hubColumnLabel: string;
  chooseHeading: string;
  alternativeHeading: string;
  faqHeading: string;
  relatedHeading: string;
  relatedLead: string;
  viewAll: string;
  backHome: string;
  reviewedPrefix: string;
  platformNote?: { heading: string; paragraphs: string[] };
  guides: CompareGuide[];
}

const hreflangMap = Object.fromEntries(websiteLocales.map((locale) => [locale.code, locale.hreflang]));

const zhCompareBundle: LocalizedCompareBundle = {
  brandName: '天文通',
  compareLabel: '对比',
  indexTitle: '天文通 App 对比与选购指南 | Star Walk 2、巧摄与免费观星 App 怎么选',
  indexDescription:
    '天文通（Stargazing Hub）与 Star Walk 2、巧摄专业版（PlanIt Pro）及常见免费观星 App 的客观对比：观星指数、光污染地图、拍照认星、价格与平台差异。',
  indexHeading: '按“你实际怎么用”来选观星 App。',
  indexLead:
    '星图、天文天气、光污染选址、天文摄影规划各自解决不同问题。下面每篇都给出结论、功能对比表与常见问题，先看结论再决定装哪个。',
  indexEyebrow: '对比与选购',
  readGuide: '阅读对比 →',
  indexStructuredName: '天文通 App 对比与选购指南',
  indexStructuredDescription:
    '天文通与 Star Walk 2、巧摄专业版（PlanIt Pro）及免费星图类 App 的功能、价格与适用人群对比。',
  verdictHeading: '一句话结论',
  verdictLabels: {
    bestFor: '适合谁',
    price: '价格',
    keyDifference: '核心差异',
  },
  comparisonHeading: '功能对比',
  tableHeaders: { criterion: '对比项', hub: '天文通', competitor: '对比对象' },
  hubColumnLabel: '天文通',
  chooseHeading: '什么时候选天文通',
  alternativeHeading: '什么时候选另一个工具',
  faqHeading: '常见问题',
  relatedHeading: '继续查看相关功能',
  relatedLead: '深入查看观星预报、光污染地图、拍照认星与天文摄影工具。',
  viewAll: '查看全部对比 →',
  backHome: '返回天文通首页 →',
  reviewedPrefix: '内容更新日期：',
  platformNote: {
    heading: '平台与价格说明',
    paragraphs: [
      '天文通提供 iOS（App Store，包含中国区与全球版）与 Android（Google Play，包名 com.twtapp）版本，也可以在微信里搜索「天文通」使用微信小程序查看同样的观星指数与火烧云预报。',
      '文中的竞品价格与功能均以各产品官方商店页或官网在 2026 年 11 月的公开信息为准；价格随地区、促销与版本调整，购买前请再次核对商店页。',
    ],
  },
  guides: [
    {
      slug: 'stargazing-hub-vs-star-walk-2',
      translationKey: 'stargazing-hub-vs-star-walk-2',
      title: '天文通 vs Star Walk 2：观星 App 怎么选（2026）',
      shortTitle: '对比 Star Walk 2',
      eyebrow: 'App 对比',
      metaDescription:
        '天文通与 Star Walk 2 的客观对比：AR 星图、观星指数与逐小时天文天气、光污染选址、拍照认星、价格与平台差异，帮你决定今晚装哪一个。',
      summary:
        'Star Walk 2 是一款以“把手机指向天空”为核心的星图应用，擅长天体识别、3D 星座模型与天象科普。天文通同样有真实星图与 AR 对准，但会先回答更实际的问题：今晚云量、月光和透明度值不值得出门，以及去哪个更暗的机位。',
      citableSummary:
        '天文通与 Star Walk 2 都属于带 AR 对准的星图类 App。天文通额外提供观星指数、多模型逐小时云量/视宁度/透明度/月光、光污染选址图层与本机拍照认星；Star Walk 2 侧重星空可视化、星座模型与天文资讯。',
      competitorLabel: 'Star Walk 2（星图优先）',
      quickVerdict: {
        bestFor: '主要想“对着天空认星”选 Star Walk 2；要为一次出门做取舍、挑暗空机位，选天文通。',
        price:
          '天文通 iOS / Android 免费，部分高阶功能为 Pro 选项。Star Walk 2 Plus 免费含广告，可选订阅（撰写时 App Store 显示 US$0.99/月，含 1 周试用）；另有单独售卖的 Star Walk 2 Pro 付费版（撰写时 US$2.99）。价格随地区与促销变动，请以商店页为准。',
        keyDifference: 'Star Walk 2 给你看星空；天文通先判断这片星空值不值得跑一趟，再给你看星空。',
      },
      comparisonRows: [
        {
          criterion: '主要定位',
          stargazingHub: '出行决策（去不去、去哪、几点）+ 真实星图',
          alternative: '实时 AR 星图、3D 星座模型与天文资讯',
        },
        {
          criterion: '是否回答“今晚值不值得出门”',
          stargazingHub: '有：观星指数 + 多模型逐小时云量、视宁度、透明度与月光',
          alternative: '不含逐小时天文天气，需另外搭配天气 App',
        },
        {
          criterion: '光污染与多机位选址',
          stargazingHub: '光污染、月光、银河与极光图层叠加对比备选机位',
          alternative: '以单点星空展示为主，官方功能列表中不含多机位光污染规划图层',
        },
        {
          criterion: 'AR 实景对准',
          stargazingHub: '支持 AR 对准，并叠加当地地形与地平线遮挡',
          alternative: '支持（Star Spotter 随手机陀螺仪实时跟随）',
        },
        {
          criterion: '识别已拍好的夜空照片',
          stargazingHub: '支持：导入相册照片，本机离线解算星场并在星图中打开',
          alternative: '以实时指向为主，App 内不支持对已有照片做星场解算',
        },
        {
          criterion: '天文摄影规划',
          stargazingHub: '相机/镜头/望远镜/智能望远镜 FOV 框、马赛克规划、极轴镜与导星精度',
          alternative: '非其重点，取景靠星图目视判断',
        },
        {
          criterion: '卫星与彗星',
          stargazingHub: 'ISS、星链过境时间/仰角/方位预测，以及亮彗星追踪',
          alternative: '星图上标出卫星与彗星位置，天象在“What’s new”中介绍',
        },
        {
          criterion: '平台',
          stargazingHub: 'iOS 与 Android',
          alternative: 'iOS 与 Android',
        },
      ],
      whenToChooseStargazingHub: [
        '准备开车去更暗的地方，想先确认云量、视宁度、透明度和月光是否合适。',
        '打算拍银河或深空，需要 FOV 构图框、马赛克规划，或想把昨晚拍的照片认出来。',
        '想看 ISS、星链和亮彗星的具体过境时间与方位，而不只是实时星图。',
      ],
      whenAnotherToolFits: [
        '你更喜欢对着天空探索、看 3D 星座模型，所在地本来就常年晴天。',
        '你想要的是一套完整的“天文馆式”观赏体验，不需要逐小时天文天气。',
      ],
      faqs: [
        {
          question: 'Star Walk 2 有观星指数或逐小时云量预报吗？',
          answer:
            '没有。Star Walk 2 侧重星空可视化、星座模型、时间机器与天文资讯；云量、视宁度、透明度和月光需要另装天气应用查看。天文通则把这些指标和星图放在同一个 App 里。',
        },
        {
          question: '天文通和 Star Walk 2 哪个更适合新手？',
          answer:
            '想学会“抬头认星座”，Star Walk 2 的 AR 体验很直观；但新手最先遇到的其实是“今晚到底能不能看”，天文通会用观星指数先给出判断，再看星图。',
        },
        {
          question: '天文通能识别我已经拍好的星空照片吗？',
          answer:
            '可以。导入夜空照片后在本机离线解算星场，标出星座与天体，并一键跳到星图对应天区。Star Walk 2 以实时指向为主，不支持对已有照片解算。',
        },
        {
          question: '两个 App 都要付费吗？',
          answer:
            '天文通提供免费版本，高阶天气模型与专业工具为 Pro 选项。Star Walk 2 Plus 免费但含广告，可选择订阅解锁全部内容并去广告；另有单独付费的 Star Walk 2 Pro。具体价格请以你所在地区的商店页为准。',
        },
      ],
      relatedFeatureSlugs: ['sky-map', 'stargazing-forecast', 'light-pollution-map', 'sky-recognition'],
      keywords: ['天文通 vs Star Walk 2', 'Star Walk 2 替代', '2026 观星 App 推荐', 'AR 星图 App 对比'],
    },
    {
      slug: 'stargazing-hub-vs-planit',
      translationKey: 'stargazing-hub-vs-planit',
      title: '天文通 vs 巧摄（PlanIt Pro）：天文摄影规划 App 怎么选（2026）',
      shortTitle: '对比巧摄专业版',
      eyebrow: 'App 对比',
      metaDescription:
        '天文通与巧摄专业版（PlanIt Pro）的客观对比：观星指数与逐小时天文天气、光污染选址、日月星历与取景预演、离线高程、价格与平台差异。',
      summary:
        '巧摄专业版（PlanIt Pro，JIDE Software）是一款面向风光摄影师的拍摄规划工具（支持 iOS 与 Android）：提供日出日落与月出月落方位、银河搜索、星轨，以及叠加地图与高程的取景预演。天文通则覆盖同一趟行程的“夜空侧”：今晚天气是否成立、哪里更暗、目标能否越过地平线。',
      citableSummary:
        '巧摄专业版（PlanIt Pro）是一次性付费的风光摄影规划 App（支持 iOS 与 Android），核心是日月星历、银河搜索与取景预演；天文通是 iOS / Android 免费的观星应用，核心是多模型逐小时天文天气、光污染选址、真实星图与本机拍照认星。',
      competitorLabel: '巧摄专业版 / PlanIt Pro（摄影预演）',
      quickVerdict: {
        bestFor: '需要预演风光与银河构图、日月方位和景深参数选巧摄专业版；需要判断今晚天气、月光与暗空机位选天文通。',
        price:
          '天文通 iOS / Android 免费，部分高阶功能为 Pro 选项。巧摄专业版支持 iOS 与 Android，采用一次性付费（撰写时 App Store 美区 US$9.99、中国区 ¥68；Android 国际版上架 Google Play，另有官网 APK 与国内渠道版本），并另有免费的「巧摄现场版」。价格随地区、平台与促销变动，请以商店页为准。',
        keyDifference: '巧摄规划“画面”，天文通规划“夜晚”：天气、月光、光污染与地平线。',
      },
      comparisonRows: [
        {
          criterion: '平台',
          stargazingHub: 'iOS、Android 与微信小程序',
          alternative: 'iOS 与 Android（另有免费的巧摄现场版）',
        },
        {
          criterion: '核心任务',
          stargazingHub: '判断今晚要不要出门、去哪、能看什么',
          alternative: '拍摄前预演风光、城市与银河画面',
        },
        {
          criterion: '逐小时天文天气',
          stargazingHub: '观星指数 + 多模型云量、视宁度、透明度与月光',
          alternative: '以星历与几何规划为主，官方功能列表中不含逐小时云量与视宁度预报',
        },
        {
          criterion: '太阳与月亮规划',
          stargazingHub: '月相、3D 月球、朝霞晚霞预报，星图中查看日月方位',
          alternative: '日出日落、月出月落方位、晨昏时刻、日月寻星、日月食、潮汐与彩虹预测',
        },
        {
          criterion: '银河规划',
          stargazingHub: '规划地图与星图中的银河图层',
          alternative: '专门的银河搜索与夜间规划工具',
        },
        {
          criterion: '取景与构图',
          stargazingHub: '真实星图叠加相机/镜头/望远镜/智能望远镜 FOV 框，支持马赛克规划',
          alternative: 'VR、AR、照片与街景取景预演，含景深、超焦距与曝光/ND 计算',
        },
        {
          criterion: '光污染与暗空机位',
          stargazingHub: '内置光污染规划图层，可对比多个备选机位',
          alternative: '机位侦察含坐标、海拔、距离、爬升与视野检查；天空亮度建议配合天文通或 lightpollutionmap.app',
        },
        {
          criterion: '离线可用性',
          stargazingHub: '拍照认星在本机完成；预报需联网刷新',
          alternative: '可下载离线高程文件与离线地图瓦片',
        },
      ],
      whenToChooseStargazingHub: [
        '你想用观星指数、多模型逐小时天气和光污染地图同时决定“哪天”和“去哪”。',
        '需要 ISS、星链与亮彗星过境信息，或想在现场把刚拍的照片认出来。',
        '希望先用免费版本起步，需要时再升级 Pro。',
      ],
      whenAnotherToolFits: [
        '你是风光或星空摄影师，需要日月方位、景深、曝光/ND 计算、潮汐与星轨序列规划的一体化付费工具。',
        '你在完全没有网络的野外作业，需要预先下载高程数据与离线地图。',
      ],
      faqs: [
        {
          question: '巧摄专业版支持哪些平台？',
          answer:
            '巧摄专业版（PlanIt Pro）同时支持 iOS 与 Android（Android 国际版上架 Google Play，也可通过官网 APK 或国内渠道获取），并另有免费的「巧摄现场版」。天文通同样支持 iOS 与 Android，并额外提供微信小程序。',
        },
        {
          question: '拍银河需要两个都装吗？',
          answer:
            '两者回答不同问题。用天文通挑一个晴朗、月光可控的夜晚并确认机位暗空程度；用巧摄专业版把银河放到具体前景上并预演构图。很多摄影师会保留一个免费规划 App 加一个付费预演 App。',
        },
        {
          question: '天文通有摄影计算器吗？',
          answer:
            '有。包含相机、望远镜与智能望远镜的 FOV 视场框、马赛克规划、等效焦距、导星精度与极轴镜助手。巧摄专业版在曝光、ND 滤镜、景深与超焦距计算上更细。',
        },
        {
          question: '两个 App 分别多少钱？',
          answer:
            '天文通提供免费版本，高阶功能为 Pro 选项。巧摄专业版为一次性付费（撰写时 App Store 美区 US$9.99、中国区 ¥68；Android 定价随商店与地区不同），并另有免费的「巧摄现场版」。价格会随地区与促销变化，购买前请确认商店页。',
        },
      ],
      relatedFeatureSlugs: ['astrophotography-tools', 'light-pollution-map', 'sky-map', 'sunset-glow-forecast'],
      keywords: ['天文通 vs 巧摄', '巧摄专业版 替代', '天文摄影规划 App', '银河拍摄 App 对比'],
    },
    {
      slug: 'best-free-stargazing-app',
      translationKey: 'best-free-stargazing-app',
      title: '2026 免费观星 App 怎么选：天文通、Star Walk 2 与巧摄的取舍',
      shortTitle: '2026 免费观星 App 推荐',
      eyebrow: '选购与使用指南',
      metaDescription:
        '2026 年挑免费观星 App 的实用清单：光污染选址、天文天气、AR 星图、拍照认星与器材规划，以及天文通、Star Walk 2、巧摄各自适合谁。',
      summary:
        '大多数“免费观星 App”只是星图：无论阴天还是满月，它都照样把星星画出来。真正决定一晚成败的是云量、月光、透明度与城市光害。下面按你实际会遇到的场景，说明免费版本能拿到什么。',
      citableSummary:
        '2026 年选择免费观星 App 的关键不是星图好不好看，而是能否回答三个问题：今晚能不能看、去哪看更暗、头顶到底有什么。天文通把光污染地图、逐小时天文天气、真实星图、卫星与彗星追踪、红光模式放进免费版本。',
      competitorLabel: '单一用途的免费星图 / 摄影规划 App',
      quickVerdict: {
        bestFor: '想用一个免费 App 覆盖“今晚能不能看 + 去哪看 + 抬头认什么”的入门与休闲观测者。',
        price: '天文通 iOS / Android 免费，高阶天气模型与专业图层为 Pro 选项；Star Walk 2 免费含广告与可选订阅；巧摄专业版为一次性付费（支持 iOS 与 Android），另有免费现场版。',
        keyDifference: '多数免费 App 从星图开始；天文通从“今晚的天空是否成立”开始，再落到星图。',
      },
      comparisonRows: [
        {
          criterion: '能否回答“今晚能看到星星吗”',
          stargazingHub: '能：观星指数、逐小时云量、视宁度、透明度与月光',
          alternative: '多数免费星图无论阴天或满月都会渲染星空',
        },
        {
          criterion: '能否帮你离开城市光害',
          stargazingHub: '内置光污染与银河规划图层，可与 lightpollutionmap.app 联动',
          alternative: '通常不提供多机位光污染对比图层',
        },
        {
          criterion: '瞬变天象（ISS、星链、彗星、极光）',
          stargazingHub: '全部包含：ISS/星链过境、亮彗星、流星雨与极光提醒',
          alternative: '多数仅覆盖基础星座，或需要另外的插件/App',
        },
        {
          criterion: '夜视保护',
          stargazingHub: '内置红光护眼模式，另有本机拍照认星',
          alternative: '情况不一，部分免费星图夜间仍以高亮白色界面展示广告',
        },
      ],
      whenToChooseStargazingHub: [
        '你希望一个免费 App 同时覆盖天气、光污染、星图、3D 月球、ISS/星链与流星雨，不用装五个 App。',
        '你已经在电脑上用 LightPollutionMap.app，想在手机上继续同一套选址思路。',
      ],
      whenAnotherToolFits: [
        '你其实主要需要白天的海拔、气压与黄金时刻罗盘，同团队的「海拔指南针 · 日月轨迹」就是为此设计的。',
        '你只需要一个 AR 星图来认星座，Star Walk 2 的免费版本已经够用。',
      ],
      faqs: [
        {
          question: '天文通的免费版本包含哪些功能？',
          answer:
            '免费版本在 iOS 与 Android 上包含核心星图、观星总览、天文事件日历与基础规划工具；高阶天气模型、更深的天体目录与专业摄影图层属于 Pro 选项。',
        },
        {
          question: '免费星图 App 之间最大的差别是什么？',
          answer:
            '是否把“天气与光害”纳入决策。星图只告诉你目标在哪里，观星指数与光污染图层才告诉你今晚、这个机位是否值得去。',
        },
        {
          question: '只想要一个免费 App，推荐哪个？',
          answer:
            '如果目标是“周末出门看星星”，建议从包含观星指数、光污染地图与星图的免费 App 起步（例如天文通）；如果只想认星座，Star Walk 2 免费版更轻量。',
        },
        {
          question: '需要额外买硬件吗？',
          answer:
            '不需要。免费版本配合手机即可完成选址、天气判断与认星；双筒望远镜或入门望远镜能明显提升深空目标的观感，但不是必需的。',
        },
      ],
      relatedFeatureSlugs: ['stargazing-forecast', 'light-pollution-map', 'satellite-tracker', 'observing-tools'],
      keywords: ['免费观星 App 推荐', '2026 观星 App', '免费星图 App', '天文通 免费版'],
    },
  ],
};

const localizedCompareBundles: Partial<Record<LocalizedCompareLocale, LocalizedCompareBundle>> = {
  zh: zhCompareBundle,
};

export function isLocalizedCompareLocale(lang: string): lang is LocalizedCompareLocale {
  return Object.prototype.hasOwnProperty.call(localizedCompareBundles, lang);
}

export function getLocalizedCompareBundle(lang: string): LocalizedCompareBundle | undefined {
  return isLocalizedCompareLocale(lang) ? localizedCompareBundles[lang] : undefined;
}

export function localizedCompareGuides(lang: string): CompareGuide[] {
  return getLocalizedCompareBundle(lang)?.guides ?? [];
}

export function comparePath(lang: string, slug?: string): string {
  const base = isLocalizedCompareLocale(lang) ? `/${lang}/compare/` : '/compare/';
  return slug ? `${base}${slug}/` : base;
}

export function getLocalizedCompareGuide(lang: string, slug: string) {
  return localizedCompareGuides(lang).find((guide) => guide.slug === slug);
}

/**
 * hreflang alternates for a comparison page. Only locales that actually
 * publish the same `translationKey` are listed, so the tag set never points at
 * a 404.
 */
export function compareAlternateLinks(translationKey?: string): Array<{ hreflang: string; path: string }> {
  const enGuide = translationKey ? compareGuides.find((guide) => guide.translationKey === translationKey) : undefined;
  if (translationKey && !enGuide) {
    // A localized-only guide: list the locales that publish it.
    const matches = localizedCompareLocales.flatMap((lang) => {
      const guide = getLocalizedCompareGuide(lang, translationKey) ??
        localizedCompareGuides(lang).find((item) => item.translationKey === translationKey);
      return guide ? [{ hreflang: hreflangMap[lang] ?? lang, path: comparePath(lang, guide.slug) }] : [];
    });
    return matches;
  }

  const enPath = enGuide ? comparePath('en', enGuide.slug) : comparePath('en');
  const links = [
    { hreflang: 'x-default', path: enPath },
    { hreflang: 'en', path: enPath },
  ];
  for (const lang of localizedCompareLocales) {
    if (!translationKey) {
      links.push({ hreflang: hreflangMap[lang] ?? lang, path: comparePath(lang) });
      continue;
    }
    const guide = localizedCompareGuides(lang).find((item) => item.translationKey === translationKey);
    if (guide) links.push({ hreflang: hreflangMap[lang] ?? lang, path: comparePath(lang, guide.slug) });
  }
  return links;
}
