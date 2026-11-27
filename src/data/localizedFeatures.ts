import { featurePages, faqItems, websiteLocales } from './appKnowledge';

export const localizedFeatureLocales = ['zh', 'zh-tw', 'ja', 'de', 'es', 'fr', 'ko', 'it'] as const;
export type LocalizedFeatureLocale = (typeof localizedFeatureLocales)[number];

export interface LocalizedFeatureCopy {
  title: string;
  shortTitle: string;
  metaDescription: string;
  summary: string;
  caption: string;
  capabilities: string[];
  useCases: string[];
}

export interface LocalizedFeatureBundle {
  brandName: string;
  featuresLabel: string;
  faqLabel: string;
  indexTitle: string;
  indexDescription: string;
  indexHeading: string;
  indexLead: string;
  spotlightHeading: string;
  spotlightLead: string;
  moreHeading: string;
  moreLead: string;
  whatYouCanDo: string;
  whenUseful: string;
  limitsTitle: string;
  limitsSubtitle: string;
  limits: string[];
  relatedTitle: string;
  relatedLead: string;
  viewAllFeatures: string;
  backHome: string;
  reviewedPrefix: string;
  faqTitle: string;
  faqMetaTitle: string;
  faqMetaDescription: string;
  faqLead: string;
  quickNav: string;
  featureGuidesTitle: string;
  features: Record<string, LocalizedFeatureCopy>;
  faqs: Array<{ question: string; answer: string; hrefSlug?: string; linkLabel?: string }>;
}

const hreflangMap = Object.fromEntries(websiteLocales.map((l) => [l.code, l.hreflang]));

export function isLocalizedFeatureLocale(lang: string): lang is LocalizedFeatureLocale {
  return (localizedFeatureLocales as readonly string[]).includes(lang);
}

export function featurePath(lang: string, slug?: string): string {
  const base = isLocalizedFeatureLocale(lang) ? `/${lang}/features/` : '/features/';
  return slug ? `${base}${slug}/` : base;
}

export function faqPath(lang: string): string {
  return isLocalizedFeatureLocale(lang) ? `/${lang}/faq/` : '/faq/';
}

const compareLabels: Record<string, string> = {
  zh: '对比',
  'zh-tw': '對比',
  ja: '比較',
  de: 'Vergleich',
  es: 'Comparar',
  fr: 'Comparer',
  ko: '비교',
  it: 'Confronto',
};

const toolsLabels: Record<string, string> = {
  zh: '工具箱',
  'zh-tw': '工具箱',
  ja: 'ツール',
  de: 'Tools',
  es: 'Herramientas',
  fr: 'Outils',
  ko: '도구',
  it: 'Strumenti',
};

export function navCompareLabel(lang: string): string {
  return compareLabels[lang] ?? 'Compare';
}

export function navToolsLabel(lang: string): string {
  return toolsLabels[lang] ?? 'Tools';
}

export function featureAlternateLinksFor(slug?: string): Array<{ hreflang: string; path: string }> {
  const enPath = slug ? `/features/${slug}/` : '/features/';
  return [
    { hreflang: 'x-default', path: enPath },
    { hreflang: 'en', path: enPath },
    ...localizedFeatureLocales.map((lang) => ({
      hreflang: hreflangMap[lang] || lang,
      path: featurePath(lang, slug),
    })),
  ];
}

export function faqAlternateLinks(): Array<{ hreflang: string; path: string }> {
  return [
    { hreflang: 'x-default', path: '/faq/' },
    { hreflang: 'en', path: '/faq/' },
    ...localizedFeatureLocales.map((lang) => ({
      hreflang: hreflangMap[lang] || lang,
      path: faqPath(lang),
    })),
  ];
}

const zhBundle: LocalizedFeatureBundle = {
  brandName: '天文通',
  featuresLabel: '功能介绍',
  faqLabel: '常见问题',
  indexTitle: '天文通功能大全 | 星图、观星预报、光污染地图与天文工具',
  indexDescription: '全面了解天文通（Stargazing Hub）的真实星图、观星指数、光污染地图、拍照认星、极光预报、ISS/星链过境、亮彗星与天文摄影规划工具。',
  indexHeading: '看清今晚星空，规划下一次观测。',
  indexLead: '把光污染地图、多模型天文天气、AR 实景星图、拍照认星和相机视场框装进同一个观星工作流。',
  spotlightHeading: '从找地点、看天气到抬头认星',
  spotlightLead: '先挑暗空地点、再核对云量与月光，最后在真实星图里预览目标与地平线。',
  moreHeading: '更多专业观星与摄影工具',
  moreLead: '涵盖极光预警、3D 月球、流星雨、国际空间站与星链、亮彗星、今晚精选和红光护眼模式。',
  whatYouCanDo: '核心能力',
  whenUseful: '适用场景',
  limitsTitle: '使用提醒与边界',
  limitsSubtitle: '将预报和模拟作为出行规划参考，出发前请再次核对当地天气与安全状况。',
  limits: [
    '天文模拟、天气预报、卫星过境和极光预报均用于观测规划，不能替代安全导航依据。',
    '云量与极光条件变化较快，出发前往野外暗空地点前建议再次确认实时天气。',
    '光污染与地形图层为模型估算结果，现场实际天空亮度仍受月光、空气透明度与周边照明影响。',
  ],
  relatedTitle: '继续查看相关功能',
  relatedLead: '深入查看天文天气、选址地图、天体追踪或摄影构图工具。',
  viewAllFeatures: '查看全部功能 →',
  backHome: '返回天文通首页 →',
  reviewedPrefix: '内容更新日期：',
  faqTitle: '天文通常见问题',
  faqMetaTitle: '天文通常见问题 FAQ | 免费功能、光污染地图与拍照认星',
  faqMetaDescription: '解答天文通（Stargazing Hub）是否免费、光污染地图、拍照认星、ISS/星链追踪、红光模式、深空摄影及多语言支持等常见问题。',
  faqLead: '关于价格版本、光污染选址、天气预报、拍照认星、天体追踪与支持设备的快速解答。',
  quickNav: '问题目录',
  featureGuidesTitle: '核心功能指南',
  features: {
    'sky-map': {
      title: '真实星图与 AR 实景星空',
      shortTitle: '真实星图',
      metaDescription: '按选定地点与时间显示星座、地形地平线遮挡、银河、人造卫星、AR 对准以及相机与望远镜视场框。',
      summary: '设置任意地点与时间，真实还原当时的夜空。支持地形与地平线遮挡判断目标是否升起，并内置 AR 实景指星与器材视场框。',
      caption: '在真实星图中结合地形地平线与星座连线预览目标位置。',
      capabilities: ['实时展示恒星、行星、星座、银河、人造卫星和深空天体', '自动遮挡地平线以下天体并叠加周边地形轮廓', '开启 AR 模式随手机朝向实时对齐真实夜空', '支持相机、镜头、望远镜与智能望远镜 FOV 视场框预览'],
      useCases: ['出门前先确认亮星、行星或银河方位', '提前判断深空目标是否被山体或地平线遮挡', '规划长焦镜头或望远镜摄影构图'],
    },
    'light-pollution-map': {
      title: '光污染地图与暗空选址图层',
      shortTitle: '光污染地图',
      metaDescription: '在同一张地图中切换光污染、云量天气、极光、日月和银河图层，快速对比多个备选观星点。',
      summary: '自驾出发前先对比几处备选机位，在地图上自由切换光污染等级、天气云量、月光、银河与极光图层。',
      caption: '出门前在地图上对比不同观星点的光污染与夜空规划图层。',
      capabilities: ['对比备选观星点周边的光污染等级（Bortle / SQM）', '叠加天气云量、极光概率、太阳、月亮和银河可见性图层', '自由切换未来任意日期与地点，不只局限在当前位置', '一键联动打开该地点的逐小时观星预报与星图'],
      useCases: ['在城市周边筛选真正的暗空观星机位', '排查月光是否会干扰当晚深空摄影', '结合极光、暮光和云量窗口规划长途观星路线'],
    },
    'stargazing-forecast': {
      title: '观星指数与多模型逐小时天文天气',
      shortTitle: '观星预报',
      metaDescription: '一站查看观星指数、云量、视宁度、透明度、月光、朝霞晚霞与多天气模型逐小时天文预报。',
      summary: '观星指数帮你几秒钟判断今晚值不值得出门；展开逐小时预报，还能对比多个气象模型的云量、视宁度、透明度与月光影响。',
      caption: '观星预报整合观星指数、月相和逐小时多模型天文天气。',
      capabilities: ['用直观的观星指数快速评估当前与今晚观测条件', '首页独立展示朝霞、晚霞、太阳可见性与月相状态', '并排对比多个气象模型的逐小时预报曲线', '拆解低中高云量、大气视宁度（Seeing）与透明度'],
      useCases: ['下班或周末快速决定今晚要不要架设备', '卡点寻找晴空窗口与无月光时段', '提前筛选大气视宁度稳定的行星或深空拍摄时段'],
    },
    'sky-recognition': {
      title: '夜空拍照认星（本地星野解算）',
      shortTitle: '拍照认星',
      metaDescription: '导入一张夜空照片，在手机本地直接解算星场、标出星座与天体，并一键跳转到星图对应区域。',
      summary: '手机或相机拍完星空不知道拍到了什么？导入照片即可在本地离线解算星野，自动标注星座与天体并在星图中继续查看。',
      caption: '导入夜空照片后在本地直接标出星座并同步到星图。',
      capabilities: ['直接导入相册中的夜空照片进行识别，无需手动搜星', '在设备本地离线完成星场解析，野外无信号也能用', '清晰标出照片里的星座连线与天体位置', '一键在交互星图中打开同一片天区继续探索'],
      useCases: ['秒懂手机随手拍的银河或星空里有哪些星座', '深空拍摄盲拍校验当前镜头是否对准目标星云', '野外电子罗盘受磁场干扰时用照片反向定位星空'],
    },
    'aurora-forecast': {
      title: '极光预报、概率地图与提醒',
      shortTitle: '极光预报',
      metaDescription: '查看极光概率地图、KP/Bz 趋势、提醒通知，并结合当地云量与暗空环境一起规划追极光。',
      summary: '光看极光指数不够，还要看头顶有没有云。天文通把极光概率、提醒通知与当地天气、光污染地图放在同一个页面里。',
      caption: '出发追极光前结合极光概率图与 KP 预报判断机会。',
      capabilities: ['展示实时极光卵分布概率地图与活跃度详情', '支持在极光条件走强时推送提醒通知', '与当前地点的云量、能见度和暗空环境联动比对', '支持查看未来时段趋势以安排守候时间'],
      useCases: ['高纬度旅行时随时盯紧极光爆发窗口', '搭配云图避开阴天区域再驱车出发', '在同一款 App 里兼顾极光与常规观星拍摄'],
    },
    '3d-moon': {
      title: '3D 月球、月相日历与月食模拟',
      shortTitle: '3D 月球',
      metaDescription: '旋转查看高精度 3D 月球表面地标，查询每日月相、升降时间、照度以及月食模拟过程。',
      summary: '自由旋转 3D 月球并浏览月海与环形山地标名称，同时掌握当前月相照度、升降时刻与即将到来的日月食变化。',
      caption: '在 3D 月球上查看月面地标分类、月相与食相模拟。',
      capabilities: ['高精度 3D 月球渲染，支持月海、环形山等命名地标检索', '直观展示每日月相、月龄、照度百分比与升降时间', '在观星预报中同步评估月光对深空目标的影响', '支持月食与月相动态时间轴模拟'],
      useCases: ['判断今晚月亮几点落下、什么时候适合拍银河或深空', '用望远镜赏月时对照识别月面地标', '提前演练月食食既、生光和方位角变化'],
    },
    'meteor-shower-calendar': {
      title: '流星雨日历与极大期观测预报',
      shortTitle: '流星雨日历',
      metaDescription: '查询全年主要流星雨极大期时间、预测流量、辐射点高度、月光干扰与当地晴天条件。',
      summary: '快速查看英仙座、双子座等全年主要流星雨的极大窗口，并结合月光、辐射点高度与当地天气挑选真正值得熬夜的夜晚。',
      caption: '结合极大期、辐射点与月相天气规划流星雨观测夜。',
      capabilities: ['收录全年主要流星雨时间表与极大期窗口', '整合月相照度、当地云量与光污染条件评估可见性', '提供辐射点升降高度与最佳观测时段参考', '支持重要流星雨高峰前日程提醒'],
      useCases: ['提前锁定英仙座、象限仪座、双子座流星雨黄金窗口', '避开满月干扰或阴云时段选择更靠谱的观测夜', '搭配光污染地图筛选郊外流星雨露营地'],
    },
    'astrophotography-tools': {
      title: '天文摄影构图、马赛克与工具箱',
      shortTitle: '天文摄影工具',
      metaDescription: '在星图上实时预览相机镜头/望远镜视场框（FOV）、规划多面板马赛克，并计算等效焦距与导星精度。',
      summary: '选定相机传感器与镜头/望远镜焦距，直接在星图上查看真实构图视场；同时提供马赛克拼接规划、等效焦距和导星精度计算器。',
      caption: '直接在星图上为相机和望远镜套用真实 FOV 视场框。',
      capabilities: ['内置主流相机、镜头、望远镜、双筒与智能望远镜 FOV 框', '直接在真实星图上拖拽旋转预览拍摄构图', '支持大面积星云的多面板马赛克（Mosaic）规划', '集成等效焦距、导星精度（角秒/像素）等摄影计算工具'],
      useCases: ['买器材或出门前确认天体是否能完整装进画幅', '提前规划 2×2 或更大范围马赛克拼接重叠率', '核对不同赤道仪与导星组合的像素采样精度'],
    },
    'satellite-tracker': {
      title: '国际空间站（ISS）、星链与卫星过境追踪',
      shortTitle: '卫星过境追踪',
      metaDescription: '精准预测国际空间站（ISS）、中国空间站与 Starlink 星链卫星列车的过境时间、仰角、亮度与星图轨迹。',
      summary: '想知道今晚头顶几点能看到空间站或刚刚发射的星链列车？按你的精确经纬度计算过境时间、最高仰角与方向轨迹。',
      caption: '在星图上查看空间站与人造卫星的过境路径与方位角。',
      capabilities: ['按当地坐标预测国际空间站（ISS）与亮卫星可见过境', '追踪 Starlink 星链卫星列车与过境飞行轨迹', '提供出现时间、最高仰角、罗盘方位与预测星等', '直接在真实星图上叠加卫星飞行路线与时间节点'],
      useCases: ['带家人或孩子在晚饭后守候明亮的空间站飞越头顶', '追看近期发射的 Starlink 星链“小火车”队列', '避开或抓拍人造卫星穿过深空摄影画幅的瞬间'],
    },
    'comet-tracker': {
      title: '亮彗星追踪与最新彗星观测指南',
      shortTitle: '亮彗星追踪',
      metaDescription: '持续跟踪当前亮彗星与新发现彗星的实时位置、星等变化、距角、地平线仰角与星图寻星图。',
      summary: '不用再到处翻英文星历表。随时查看当前亮彗星与新彗星的实时坐标、预计亮度、最佳晨昏窗口以及地形地平线遮挡情况。',
      caption: '在星图中快速定位当前亮彗星位置与地平线高度。',
      capabilities: ['汇总当前值得观测的亮彗星与新发现彗星列表', '显示彗星所在星座、实时星等估计与太阳距角', '结合当地地形地平线与暮光时段预览最佳高度角', '一键跳转星图，用相机 FOV 框直接规划长焦拍彗星'],
      useCases: ['第一时间知道近期有哪些肉眼或双筒可见的亮彗星', '卡准日落后或日出前短短几十分钟的低空观测窗口', '搭配云图与光污染地图挑选朝向无遮挡的西/东地平线机位'],
    },
    'tonights-best': {
      title: '今晚精选天体 — 梅西耶（Messier）与 NGC 深空指南',
      shortTitle: '今晚精选',
      metaDescription: '根据你的位置、时间和月相筛选今晚最佳行星、梅西耶天体（Messier）与明亮 NGC 星云星系星团。',
      summary: '不再对着几千个早已落到地平线下的目标清单发愁。今晚精选按你的纬度、时间和当晚月光，直接推荐当下位置最好、最容易观测的精选目标。',
      caption: '结合星图与天文天气挑选今晚高度与亮度俱佳的精选目标。',
      capabilities: ['按当下位置、季节与时间自动筛选今晚值得观测的天体', '涵盖行星、梅西耶天体目录（M1–M110）与常见 NGC 目标', '标注中天时间、最高仰角、角大小与亮度信息', '点击即可在星图上查看天体方位并套用相机 FOV 构图'],
      useCases: ['周末用双筒或入门望远镜快速列出一晚观测清单', '挑选接近中天、受低空雾霾和城市光害影响最小的目标', '配合天文摄影工具直接挑选适合当晚焦段的星系与星云'],
    },
    'observing-tools': {
      title: '红光护眼模式、极轴镜校准与实用工具',
      shortTitle: '观星实用工具',
      metaDescription: '内置保护暗视力的红光模式、赤道仪极轴镜（Polar Scope）对极轴向导、时间机器回放与多单位换算。',
      summary: '为真实户外夜晚打磨的实用小工具合集：不刺眼的红光护眼模式、直观的极轴镜校准刻度、任意日期时间机器，以及便捷单位设置。',
      caption: '集齐星图时间轴、极轴校准与天文实用工具以适配夜间现场使用。',
      capabilities: ['红光护眼模式降低屏幕蓝白光眩光，保护人眼夜间暗适应', '极轴镜（Polar Scope）助手实时显示北极星时角刻度位置', '时间机器支持前后拖动查看过去或未来任意时刻星空变化', '内置等效焦距、导星精度及公英制单位切换'],
      useCases: ['在黑夜观测现场频繁看手机星图时不伤眼、不影响他人', '黄昏架设赤道仪时快速完成极轴粗对准', '随时排查未来几周某晚某个时刻的星座和月亮高度'],
    },
    'sunset-glow-forecast': {
      title: '火烧云预报与朝霞晚霞指数',
      shortTitle: '火烧云预报',
      metaDescription: '查看每日朝霞、晚霞与火烧云预报，结合高低中云量、大气透明度与黄金时刻时间规划风光日出日落拍摄。',
      summary: '好的观星夜往往从一场绚丽的晚霞开始。天文通首页内置朝霞与晚霞独立预报卡片，结合多层云量与透明度评估火烧云概率，并无缝衔接夜间银河与星空预报。',
      caption: '在天文通观测总览中一站查看朝霞、晚霞火烧云指数与云层条件。',
      capabilities: ['首页独立展示朝霞、晚霞（火烧云）预报指数与详情', '结合高中低多层云量结构与空气透明度判断霞光概率', '串联黄金时刻、蓝色时刻与太阳地平线可见时间', '傍晚拍完晚霞后可直接无缝切换夜间观星与银河预报'],
      useCases: ['出门前快速判断今晚或明早值不值得蹲守火烧云', '城市地标、海边与雪山日出日落风光照前瞻规划', '搭配「海拔指南针」精准确认日落方位角与机位朝向'],
    },
  },
  faqs: [
    { question: '天文通（Stargazing Hub）是免费的吗？', answer: '是的。天文通在 iOS 与 Android 均提供免费版本，涵盖核心星图、观星总览与基础规划功能；部分高阶天气模型、专业工具与数据图层提供 Pro 会员选项。' },
    { question: '天文通可以看光污染地图吗？', answer: '可以。App 内置光污染规划图层，并可与天气云量、极光、太阳、月亮和银河图层叠加对比，也能与我们的免费网页版 lightpollutionmap.app 联动。', hrefSlug: 'light-pollution-map', linkLabel: '查看光污染地图功能' },
    { question: '可以用夜空照片识别星座和星星吗？', answer: '可以。导入夜空照片即可在手机本地离线解算星野，直接标注星座与天体，并跳转到星图同一天区。', hrefSlug: 'sky-recognition', linkLabel: '了解拍照认星' },
    { question: '天文通支持火烧云和朝霞晚霞预报吗？', answer: '支持。首页设有独立的朝霞与晚霞预报模块，结合多层云量和透明度帮你评估傍晚火烧云和清晨朝霞机会。', hrefSlug: 'sunset-glow-forecast', linkLabel: '查看火烧云预报功能' },
    { question: '支持追踪国际空间站（ISS）、星链和亮彗星吗？', answer: '支持。你可以查看当地可见的 ISS、Starlink 星链列车过境预报，以及当前亮彗星的实时位置和星图走势。', hrefSlug: 'satellite-tracker', linkLabel: '查看卫星追踪功能' },
    { question: '适合天文摄影（深空 / 银河）使用吗？', answer: '非常适合。App 内置相机/望远镜视场框（FOV）、马赛克拼接规划、极轴镜校准、等效焦距与导星精度计算等全套摄影工具。', hrefSlug: 'astrophotography-tools', linkLabel: '查看天文摄影工具' },
    { question: '晚上在野外看手机屏幕会太亮吗？', answer: '不会，你可以一键开启「红光模式（Red Light Mode）」，大幅减弱眩光以保护夜间暗适应视力。', hrefSlug: 'observing-tools', linkLabel: '查看红光与实用工具' },
    { question: 'App 支持哪些语言？', answer: 'App 支持简体中文、繁体中文、英语、日语、韩语、德语、法语、西班牙语、意大利语、俄语、荷兰语、波兰语、阿拉伯语及巴西葡萄牙语共 14 种语言。' },
  ],
};

function makeLocalizedBundle(
  lang: LocalizedFeatureLocale,
  ui: Omit<LocalizedFeatureBundle, 'features' | 'faqs'>,
  featureOverrides: Record<string, Partial<LocalizedFeatureCopy>>,
  faqs: LocalizedFeatureBundle['faqs'],
): LocalizedFeatureBundle {
  const features: Record<string, LocalizedFeatureCopy> = {};
  for (const base of featurePages) {
    const zh = zhBundle.features[base.slug];
    const ov = featureOverrides[base.slug] || {};
    features[base.slug] = {
      title: ov.title || base.title,
      shortTitle: ov.shortTitle || base.shortTitle,
      metaDescription: ov.metaDescription || base.metaDescription,
      summary: ov.summary || base.summary,
      caption: ov.caption || zh?.caption || base.citableSummary,
      capabilities: ov.capabilities || base.capabilities,
      useCases: ov.useCases || base.useCases,
    };
  }
  return { ...ui, features, faqs };
}

const zhTwBundle = makeLocalizedBundle(
  'zh-tw',
  {
    brandName: '天文通',
    featuresLabel: '功能介紹',
    faqLabel: '常見問題',
    indexTitle: '天文通功能總覽 | 星圖、觀星預報、光害地圖與攝影工具',
    indexDescription: '了解天文通（Stargazing Hub）的真實星圖、觀星指數、光害地圖、拍照認星、極光預報、ISS/星鏈追蹤、亮彗星與天文攝影規劃工具。',
    indexHeading: '看清今晚星空，規劃下一次觀測。',
    indexLead: '把光害地圖、多模型天文天氣、AR 實景星圖、拍照認星與相機視場框放進同一個觀星工作流程。',
    spotlightHeading: '從找地點、看天氣到抬頭認星',
    spotlightLead: '先挑選暗空地點、再核對雲量與月光，最後在真實星圖預覽目標與地平線。',
    moreHeading: '更多觀星與攝影工具',
    moreLead: '涵蓋極光預報、3D 月球、流星雨、國際太空站與星鏈、亮彗星、今晚精選與紅光護眼模式。',
    whatYouCanDo: '核心功能',
    whenUseful: '適用情境',
    limitsTitle: '使用提醒與界線',
    limitsSubtitle: '請將預報與模擬作為出行規劃參考，出發前務必再次核對當地天氣與安全條件。',
    limits: [
      '天文模擬、天氣預報、衛星過境與極光預報僅供觀測規劃參考，不可作為安全導航依據。',
      '雲量與極光條件可能快速變化，前往野外暗空地點前建議再次確認即時天氣。',
      '光害與地形圖層為模型估算結果，現場實際天空亮度仍會受月光、透明度與周邊燈光影響。',
    ],
    relatedTitle: '繼續探索相關功能',
    relatedLead: '查看其他觀星預報、選址地圖、天體追蹤或攝影構圖功能頁。',
    viewAllFeatures: '查看全部功能 →',
    backHome: '返回天文通首頁 →',
    reviewedPrefix: '內容更新日期：',
    faqTitle: '天文通常見問題',
    faqMetaTitle: '天文通常見問題 FAQ | 免費版本、光害地圖與拍照認星',
    faqMetaDescription: '解答天文通（Stargazing Hub）是否免費、光害地圖、拍照認星、ISS/星鏈追蹤、紅光模式、天文攝影與支援語言等常見問題。',
    faqLead: '關於方案價格、光害選址、天氣預報、拍照認星與支援語言的常見問答。',
    quickNav: '問題目錄',
    featureGuidesTitle: '核心功能指南',
  },
  {
    'sky-map': {
      title: '真實星圖與 AR 實景星空',
      shortTitle: '真實星圖',
      metaDescription: '設定地點與時間，在真實星圖上查看星座、地形地平線遮擋、銀河、衛星、AR 對齊與相機視場框。',
      summary: '設定任意地點與時間，預覽真實夜空樣貌。支援地形與地平線遮擋顯示目標是否升起，並提供 AR 模式與構圖框。',
      capabilities: ['顯示恆星、行星、星座、銀河、人造衛星與深空天體', '自動遮蔽當地地平線以下目標並呈現周遭地形', 'AR 模式依照手機指向即時對齊實際星空', '提供相機、鏡頭與望遠鏡 FOV 視場框疊加'],
      useCases: ['出門前先確認目標星座或行星方位', '提前確認深空目標是否會被山巒地形擋住', '規劃長焦鏡頭與望遠鏡攝影構圖'],
    },
    'light-pollution-map': {
      title: '光害地圖與夜空規劃圖層',
      shortTitle: '光害地圖',
      metaDescription: '在同一張地圖比較多個觀星點的光害等級、天氣雲量、極光、日月與銀河可見性。',
      summary: '開車出發前先比較幾個候選地點，在圖層間切換光害、天氣、月光、銀河與極光預報。',
      capabilities: ['比較候選觀星點周邊的光害等級（Bortle / SQM）', '疊加天氣、極光、太陽、月亮與銀河規劃圖層', '自由切換任意地點與未來日期，不只限於住家附近', '一鍵開啟該地點的觀星預報與真實星圖'],
      useCases: ['在市郊外找出更黑暗的觀星地點', '確認月光是否會影響當晚深空觀測', '結合極光、暮光與雲量窗口規劃暗空旅行'],
    },
    'stargazing-forecast': {
      title: '觀星指數與多模型逐小時天文天氣',
      shortTitle: '觀星預報',
      metaDescription: '查看觀星指數、雲量、視寧度、透明度、月光、朝霞晚霞與多模型逐小時天文天氣預報。',
      summary: '觀星指數快速評估現在與今晚的天空條件；打開逐小時預報即可對比多組氣象模型的雲量、視寧度、透明度與月光。',
      capabilities: ['以觀星指數迅速掌握目前與今晚整體觀測條件', '獨立顯示朝霞、晚霞、太陽可見度與月相資訊', '對比多套氣象模型的逐小時預報細節', '細分雲量、大氣視寧度（Seeing）、透明度與月光干擾'],
      useCases: ['快速決定今晚是否值得攜帶設備出門', '避開雲層與月光找出清晰觀星時段', '挑選大氣較穩定的時段拍攝行星或深空'],
    },
    'sky-recognition': {
      title: '夜空拍照認星（本機星野解算）',
      shortTitle: '拍照認星',
      metaDescription: '匯入夜空照片，在裝置本機解算星場並標註星座與天體，一鍵開啟對應星圖區域。',
      summary: '匯入你拍下的夜空照片，App 會在裝置本機直接解算星野、標註出星座與天體，並帶你在星圖裡繼續探索。',
      capabilities: ['直接從相簿匯入夜空照片進行辨識', '於裝置本機離線完成星野解算，偏遠山區也能使用', '清楚標示照片中的星座與天區資訊', '一鍵在互動星圖上開啟辨識結果與相鄰目標'],
      useCases: ['快速看懂手機或相機拍到的星空是哪幾個星座', '深空攝影盲拍確認構圖是否對準目標', '當現場羅盤受干擾時用照片反向校對星空方向'],
    },
    'aurora-forecast': {
      title: '極光預報、機率圖與提醒',
      shortTitle: '極光預報',
      metaDescription: '查看極光機率圖、KP 預報、通知提醒，並結合雲量與地點規劃追極光行程。',
      summary: '即時掌握極光機率與通知提醒，同時對比當地雲量覆蓋與觀星地點條件再出發。',
      capabilities: ['顯示目前極光活動度與機率分佈細節', '極光條件轉佳時發送推播提醒', '把極光機率與當地雲量、光害條件並列評估', '持續追蹤未來時段極光趨勢'],
      useCases: ['高緯度旅遊時掌握極光爆發機會', '先避開厚雲區域再整理攝影器材出發', '在同一個 App 兼顧極光與星空規劃'],
    },
    '3d-moon': {
      title: '3D 月球、月相日曆與月食模擬',
      shortTitle: '3D 月球',
      metaDescription: '旋轉 3D 月球檢視月面命名地標，查詢每日月相、照度與月食模擬。',
      summary: '自由旋轉 3D 月球並查看月海與隕石坑地標名稱，同時檢查當下月相、照度比例與接下來的月球天象。',
      capabilities: ['以 3D 方式呈現月球與命名月面地標', '顯示目前月相、月齡與月光照明比例', '與觀星預報同步顯示月光對觀測的影響', '提供月相變化與月食過程模擬'],
      useCases: ['確認月光會不會影響深空攝影', '用望遠鏡賞月時對照月面地標名稱', '規劃滿月或月食攝影的方位與仰角'],
    },
    'meteor-shower-calendar': {
      title: '流星雨日曆與極大期預報',
      shortTitle: '流星雨日曆',
      metaDescription: '查看全年流星雨極大期時間、預期流量、月光條件與當地天氣預報。',
      summary: '查詢主要流星雨的極大期時段，並結合月亮照度、當地雲量與光害篩選出最值得守候的夜晚。',
      capabilities: ['完整收錄年度主要流星雨與極大期窗口', '在極大期旁同步顯示月相、天氣與天空亮度條件', '支援將流星雨加入天文事件日曆', '重要流星雨登場前提供提醒通知'],
      useCases: ['掌握英仙座、雙子座等流星雨極大期', '挑出沒有月光干擾且晴朗的最佳觀測夜', '搭配光害地圖挑選遠離市區的觀星點'],
    },
    'astrophotography-tools': {
      title: '天文攝影視場框與規劃工具',
      shortTitle: '天文攝影工具',
      metaDescription: '在星圖上預覽相機、鏡頭與望遠鏡 FOV 視場框，並使用馬賽克、等效焦距與導星精度計算工具。',
      summary: '選擇你的相機與鏡頭或望遠鏡，直接在星圖預覽實際視場大小，並搭配馬賽克規劃、等效焦距與導星精度工具。',
      capabilities: ['內建相機、鏡頭、望遠鏡、雙筒與智慧望遠鏡 FOV 框', '直接在真實星圖上疊加並調整構圖框', '規劃大型深空目標的多面板馬賽克（Mosaic）', '計算等效焦距與導星精度需求'],
      useCases: ['確認手上的焦段與感光元件是否剛好容納目標天體', '出發前完成多面板馬賽克分區規劃', '比較不同望遠鏡與相機組合的取景視角'],
    },
    'satellite-tracker': {
      title: 'ISS 國際太空站、星鏈與衛星過境追蹤',
      shortTitle: '衛星過境追蹤',
      metaDescription: '追蹤國際太空站（ISS）、Starlink 星鏈列車與明亮人造衛星過境時間、仰角與星圖軌跡。',
      summary: '查看國際太空站、Starlink 星鏈列車與明亮衛星何時飛越你的夜空，並預覽過境路徑與最高仰角。',
      capabilities: ['依當地座標預測 ISS 與明亮衛星過境時刻', '追蹤 Starlink 星鏈列車軌道與飛行方向', '標示過境起始時間、最高仰角、方位與星等', '直接在真實星圖上疊加衛星過境軌跡'],
      useCases: ['傍晚或清晨帶家人朋友看太空站飛越頭頂', '觀賞剛發射的 Starlink 星鏈列車', '事前掌握衛星是否會經過深空拍攝畫面'],
    },
    'comet-tracker': {
      title: '亮彗星追蹤與可見度預報',
      shortTitle: '亮彗星追蹤',
      metaDescription: '追蹤當前亮彗星與新發現彗星的即時座標、亮度預估、地平線高度與星圖位置。',
      summary: '不必到處翻找星曆表，即可追蹤最新亮彗星的座標、亮度預估與晨昏地平線可視窗口。',
      capabilities: ['整理目前值得觀測的亮彗星與新發現彗星清單', '顯示彗星星座位置、亮度估算與太陽距角', '結合當地地形地平線與暮光時段評估可看高度', '直接跳轉星圖使用雙筒或相機 FOV 框規劃拍攝'],
      useCases: ['快速知道近期夜空有哪些亮彗星可看', '掌握低仰角亮彗星短暫的晨昏觀測窗口', '搭配雲量與光害圖挑選視野開闊的機位'],
    },
    'tonights-best': {
      title: '今晚精選天體 — 梅西耶與 NGC 深空指南',
      shortTitle: '今晚精選',
      metaDescription: '依你的地點、時間與月光條件，精選今晚最適合觀測的行星、梅西耶天體與 NGC 深空目標。',
      summary: '依照你的所在地點與日期，挑出今晚高度佳、亮度合適的行星、梅西耶天體與 NGC 深空目標。',
      capabilities: ['依座標、時間與地平線條件篩選今晚精選目標', '涵蓋行星、梅西耶目錄（Messier）與明亮 NGC 天體', '顯示中天時刻、最高仰角與目標尺寸資訊', '一鍵開啟星圖位置與相機構圖框'],
      useCases: ['快速整理今晚雙筒或入門望遠鏡的觀測清單', '避開地平線霧霾挑選仰角較高的深空目標', '為當晚拍攝搭配合適焦段的星系與星雲'],
    },
    'observing-tools': {
      title: '紅光護眼模式、極軸鏡校準與實用工具',
      shortTitle: '觀星實用工具',
      metaDescription: '包含保護暗適應的紅光模式、赤道儀極軸鏡對極軸輔助、時間機器與單位設定。',
      summary: '專為戶外觀星現場打造的輔助工具：減少螢幕眩光的紅光模式、極軸鏡校準刻度與任意日期時間機器。',
      capabilities: ['紅光模式降低螢幕眩光，協助維持夜間暗適應視力', '極軸鏡對極軸助手顯示北極星時角刻度方位', '時間機器可前後拖曳預覽任意日期與時刻的星空', '內建等效焦距、導星精度與公英制單位切換'],
      useCases: ['夜間現場查看星圖時不刺眼、不干擾周圍同好', '架設赤道儀時加快極軸校準效率', '免費體驗核心觀星功能與基礎工具'],
    },
    'sunset-glow-forecast': {
      title: '火燒雲預報與朝霞晚霞指數',
      shortTitle: '火燒雲預報',
      metaDescription: '查看每日朝霞、晚霞與火燒雲預報，結合多層雲量、大氣透明度與黃金時刻規劃風景日出日落攝影。',
      summary: '好的觀星夜往往從一場絢麗的晚霞開始。天文通首頁內建朝霞與晚霞獨立預報卡片，結合多層雲量與透明度評估火燒雲機率，並無縫銜接夜間星空預報。',
      caption: '在天文通觀測總覽中一站檢視朝霞、晚霞火燒雲指數與雲層條件。',
      capabilities: ['首頁獨立顯示朝霞、晚霞（火燒雲）預報指數', '結合高中低雲層結構與大氣透明度判斷霞光機率', '串聯黃金時刻、藍色時刻與太陽地平線時間', '傍晚拍完晚霞後可直接切換夜間觀星與銀河預報'],
      useCases: ['出發前快速判斷今晚或明早是否值得等候火燒雲', '規劃海岸、高山與城市天際線日出日落風景攝影', '搭配「海拔指南針」精準確認日落方位角與機位朝向'],
    },
  },
  [
    { question: '天文通（Stargazing Hub）免費嗎？', answer: '是的，天文通提供 iOS 與 Android 免費版本，包含核心星圖、觀測總覽與基礎工具；進階氣象模型與部分專業圖層可依需求升級 Pro 方案。' },
    { question: '可以查看光害地圖嗎？', answer: '可以。App 內建光害、天氣、極光、日月與銀河圖層，也可搭配我們的免費網頁版 lightpollutionmap.app 一起使用。', hrefSlug: 'light-pollution-map', linkLabel: '查看光害地圖功能' },
    { question: '天文通支援火燒雲與朝霞晚霞預報嗎？', answer: '支援。首頁設有獨立的朝霞與晚霞預報模組，結合雲層高度與透明度協助評估火燒雲機會。', hrefSlug: 'sunset-glow-forecast', linkLabel: '查看火燒雲預報' },
    { question: '能用夜空照片辨識星星和星座嗎？', answer: '可以。匯入夜空照片即可在裝置本機離線解算星野，自動標註星座並在星圖中開啟同一區域。', hrefSlug: 'sky-recognition', linkLabel: '了解拍照認星' },
    { question: '支援追蹤 ISS 太空站、星鏈與亮彗星嗎？', answer: '支援。可查詢當地可見的 ISS 與 Starlink 過境時間，以及當前亮彗星位置。', hrefSlug: 'satellite-tracker', linkLabel: '查看衛星追蹤功能' },
    { question: '支援哪些語言？', answer: 'App 支援繁體中文、簡體中文、英語、日語、韓語、德語、法語、西班牙語、義大利語、俄語、荷蘭語、波蘭語、阿拉伯語與巴西葡萄牙語共 14 種語言。' },
  ],
);

const jaBundle = makeLocalizedBundle(
  'ja',
  {
    brandName: 'Stargazing Hub',
    featuresLabel: '機能',
    faqLabel: 'よくある質問',
    indexTitle: 'Stargazing Hub 機能一覧 | 星図・天体予報・光害マップ',
    indexDescription: 'Stargazing Hub（スターゲイジングハブ）のリアル星図、星空指数、光害マップ、星空写真認識、オーロラ予報、ISS・スターリンク追跡、彗星・天体写真ツールを紹介。',
    indexHeading: '今夜の空を読み、次の観望を計画する。',
    indexLead: '光害マップ、複数モデルの天体気象予報、AR星図、写真プレートソルビング、カメラ画角プランナーをひとつに。',
    spotlightHeading: '場所選び・天気確認・星空の同定をひとつの流れで',
    spotlightLead: '暗い場所を比較し、雲量と月明かりを確認してから、実際の地平線つき星図で対象をプレビューできます。',
    moreHeading: 'さらに充実した観望・撮影ツール',
    moreLead: 'オーロラ警報、3D月面、流星群、ISS/Starlink、明るい彗星、今夜の見どころ、赤色ナイトモードまで収録。',
    whatYouCanDo: '主な機能',
    whenUseful: '活用シーン',
    limitsTitle: 'ご利用上の注意',
    limitsSubtitle: '予報やシミュレーションは観望計画の補助として使い、出発前に現地の最新状況をご確認ください。',
    limits: [
      '天文シミュレーション、天気予報、衛星通過およびオーロラ予測は計画補助であり、安全上の航法データとして使用しないでください。',
      '天候やオーロラ活動は急変することがあります。出発前に必ず現地の最新予報を確認してください。',
      '光害・地形マップはモデル推定値であり、実際の夜空の明るさは月光や大気透明度、周辺照明で変化します。',
    ],
    relatedTitle: '関連機能をチェック',
    relatedLead: '気象予報、観測地探し、衛星・彗星追跡、撮影ツールを詳しく見る。',
    viewAllFeatures: 'すべての機能を見る →',
    backHome: 'Stargazing Hub トップへ →',
    reviewedPrefix: '最終確認日：',
    faqTitle: 'よくある質問（FAQ）',
    faqMetaTitle: 'Stargazing Hub FAQ | 無料版・光害マップ・星空写真認識',
    faqMetaDescription: 'Stargazing Hub の料金、光害マップ、写真からの星座認識、ISS・Starlink 追跡、赤色ライトモード、対応言語に関するよくある質問。',
    faqLead: '無料版の範囲、光害マップ、写真認識、天体写真向け機能、対応言語についての回答。',
    quickNav: '質問一覧',
    featureGuidesTitle: '主な機能ガイド',
  },
  {
    'sky-map': { title: 'リアル星図 & AR 星空チャート', shortTitle: 'リアル星図', metaDescription: '指定した場所と日時の星座、地形・地平線マスク、天の川、衛星、AR表示、カメラ画角フレームを表示。' },
    'light-pollution-map': { title: '光害マップ & 暗空ロケーション比較', shortTitle: '光害マップ', metaDescription: '光害、天気、オーロラ、太陽・月、天の川レイヤーを切り替えて最適な観望地を比較。' },
    'stargazing-forecast': { title: '星空指数 & 複数モデル時間別天体予報', shortTitle: '天体天気予報', metaDescription: '星空指数、雲量、シーイング、透明度、月明かりを複数の気象モデルで時間ごとに比較。' },
    'sky-recognition': { title: '夜空の写真認識（オフライン星野解析）', shortTitle: '写真で星座認識', metaDescription: '撮影した夜空の写真を読み込み、端末内で星野を解析して星座と天体を特定、星図で表示。' },
    'aurora-forecast': { title: 'オーロラ予報 & アラート', shortTitle: 'オーロラ予報', metaDescription: 'オーロラ発生確率マップやKP予測を、現地の雲量・光害とあわせて確認。' },
    '3d-moon': { title: '3D 月面・月齢カレンダー & 月食シミュレーション', shortTitle: '3D 月面', metaDescription: 'クレーターや海の名前つき3D月面、月齢・輝面比、月食シミュレーションを確認。' },
    'meteor-shower-calendar': { title: '流星群カレンダー & 極大予報', shortTitle: '流星群カレンダー', metaDescription: '主要流星群の極大日時、予想出現数、月明かり条件、現地の天気をまとめてチェック。' },
    'astrophotography-tools': { title: '天体写真 構図フレーム & モザイク計画', shortTitle: '天体撮影ツール', metaDescription: 'カメラ・レンズ・望遠鏡の画角（FOV）を星図上に表示し、モザイク撮影やガイド精度を計算。' },
    'satellite-tracker': { title: 'ISS（国際宇宙ステーション）・Starlink 通過予報', shortTitle: '衛星トラッカー', metaDescription: 'ISS やスターリンク衛星トレインの通過時刻、最大仰角、方位角を星図上で確認。' },
    'comet-tracker': { title: '明るい彗星トラッカー & 観測ガイド', shortTitle: '彗星トラッカー', metaDescription: '現在見られる明るい彗星や新発見彗星の座標、予想等級、薄明時間帯の高度を確認。' },
    'tonights-best': { title: '今夜のおすすめ天体（メシエ & NGC ガイド）', shortTitle: '今夜の見どころ', metaDescription: '現在地・時刻・月条件に合わせて今夜見頃の惑星、メシエ天体、NGC 深空対象を提案。' },
    'observing-tools': { title: '赤色ライトモード・極軸望遠鏡・観望ユーティリティ', shortTitle: '観望ツール', metaDescription: '暗順応を守る赤色画面モード、赤道儀の極軸合わせ補助、タイムマシン、換算ツールを搭載。' },
    'sunset-glow-forecast': { title: '夕焼け・朝焼け予報（マジックアワー＆雲予報）', shortTitle: '夕焼け・朝焼け予報', metaDescription: 'ホーム画面で朝焼け・夕焼けの焼ける確率と雲高度・透明度を毎日チェックして風景撮影を計画。' },
  },
  [
    { question: 'Stargazing Hub は無料で使えますか？', answer: 'はい。iOS と Android 向けに無料版があり、基本の星図・観望予報・イベントカレンダーを利用できます。一部の高度な予報モデルや専門機能には Pro プランがあります。' },
    { question: '夕焼けや朝焼けの予報も見られますか？', answer: 'はい。ホーム画面に夕焼け・朝焼け予報カードがあり、雲の高さや透明度とあわせてマジックアワー撮影の期待度を確認できます。', hrefSlug: 'sunset-glow-forecast', linkLabel: '夕焼け・朝焼け予報を見る' },
    { question: '光害マップはアプリ内で見られますか？', answer: 'はい。光害レイヤーに加え、雲量・オーロラ・月明かり・天の川レイヤーを比較でき、Web版 lightpollutionmap.app とも連携できます。', hrefSlug: 'light-pollution-map', linkLabel: '光害マップ機能を見る' },
    { question: '撮った夜空の写真から星や星座を調べられますか？', answer: 'はい。写真を読み込むと端末内でオフライン星野解析を行い、星座や天体を特定して星図上の同じ位置を開けます。', hrefSlug: 'sky-recognition', linkLabel: '写真認識を見る' },
    { question: 'ISS や Starlink、彗星にも対応していますか？', answer: 'はい。国際宇宙ステーション（ISS）やスターリンク衛星の通過予報、明るい彗星の位置追跡に対応しています。', hrefSlug: 'satellite-tracker', linkLabel: '衛星トラッカーを見る' },
    { question: '対応言語は何種類ですか？', answer: '日本語、英語、中国語（簡体・繁体）、韓国語、ドイツ語、フランス語、スペイン語など14言語に対応しています。' },
  ],
);

const deBundle = makeLocalizedBundle(
  'de',
  {
    brandName: 'Stargazing Hub',
    featuresLabel: 'Funktionen',
    faqLabel: 'FAQ',
    indexTitle: 'Stargazing Hub Funktionen | Sternkarte, Wetter & Lichtverschmutzung',
    indexDescription: 'Alle Funktionen von Stargazing Hub: Sternkarte mit Horizont, Astronomie-Wetter, Lichtverschmutzungskarte, Foto-Sternerkennung, Polarlichter, ISS & Kometen.',
    indexHeading: 'Die Nacht planen. Den Himmel verstehen.',
    indexLead: 'Lichtverschmutzungskarten, stündliche Astronomie-Prognosen, reale Sternkarte, Foto-Erkennung und Bildfeld-Planer in einer App.',
    spotlightHeading: 'Vom dunklen Standort bis zum Blick durchs Okular',
    spotlightLead: 'Vergleiche dunkle Orte, prüfe Wolken und Mondlicht und sieh dir die Objekte direkt vorab am Horizont an.',
    moreHeading: 'Weitere Werkzeuge für Beobachtung & Astrofotografie',
    moreLead: 'Polarlicht-Warnungen, 3D-Mond, Meteorströme, ISS & Starlink, helle Kometen, Highlights für heute Nacht und Rotlicht-Modus.',
    whatYouCanDo: 'Funktionen im Detail',
    whenUseful: 'Typische Einsatzbereiche',
    limitsTitle: 'Hinweise & Grenzen',
    limitsSubtitle: 'Nutze Prognosen als Planungshilfe und prüfe die lokalen Bedingungen vor der Abfahrt erneut.',
    limits: [
      'Astronomische Simulationen, Wetter-, Satelliten- und Polarlichtprognosen sind Planungshilfen und keine sicherheitskritischen Navigationsdaten.',
      'Wetter und Polarlichter können sich schnell ändern — prüfe vor Ort stets die aktuelle Lage.',
      'Lichtverschmutzungs- und Geländekarten zeigen modellierte Richtwerte, keine garantierte Vor-Ort-Himmelhelligkeit.',
    ],
    relatedTitle: 'Weitere Funktionen entdecken',
    relatedLead: 'Entdecke Astronomie-Wetter, Lichtverschmutzung, Satelliten-Tracking und Astrofotografie-Tools.',
    viewAllFeatures: 'Alle Funktionen ansehen →',
    backHome: 'Zurück zur Startseite →',
    reviewedPrefix: 'Geprüft am ',
    faqTitle: 'Stargazing Hub FAQ',
    faqMetaTitle: 'Stargazing Hub FAQ | Kosten, Lichtverschmutzung & Sternerkennung',
    faqMetaDescription: 'Antworten zu Stargazing Hub: kostenlose Version, Lichtverschmutzungskarte, Foto-Sternerkennung, ISS & Starlink, Rotlicht-Modus und Sprachen.',
    faqLead: 'Preise, unterstützte Geräte, Sprachen und Antworten zu den wichtigsten Funktionen.',
    quickNav: 'Schnellnavigation',
    featureGuidesTitle: 'Funktionsübersicht',
  },
  {
    'sky-map': { title: 'Reale Sternkarte & AR-Himmelsansicht', shortTitle: 'Sternkarte', metaDescription: 'Sternbilder, Gelände-Horizont, Satelliten, Milchstraße, AR-Modus und Kamera-Bildfeldrahmen für jeden Ort und Zeitpunkt.' },
    'light-pollution-map': { title: 'Lichtverschmutzungskarte & Standortplanung', shortTitle: 'Lichtverschmutzung', metaDescription: 'Vergleiche Beobachtungsorte mit Kartenebenen für Lichtverschmutzung, Wetter, Polarlicht, Mond und Milchstraße.' },
    'stargazing-forecast': { title: 'Stargazing-Index & Multi-Modell-Astronomiewetter', shortTitle: 'Beobachtungsprognose', metaDescription: 'Stargazing-Index, Bewölkung, Seeing, Transparenz und Mondlicht über mehrere Wettermodelle stündlich vergleichen.' },
    'sky-recognition': { title: 'Nachthimmel-Fotoerkennung (On-Device)', shortTitle: 'Foto-Erkennung', metaDescription: 'Nachthimmel-Foto importieren, Sternfeld lokal auf dem Gerät lösen und direkt auf der Sternkarte öffnen.' },
    'aurora-forecast': { title: 'Polarlicht-Vorhersage & Warnungen', shortTitle: 'Polarlichter', metaDescription: 'Polarlicht-Wahrscheinlichkeit, KP-Prognose und Alerts zusammen mit Bewölkung und Standort prüfen.' },
    '3d-moon': { title: '3D-Mond, Mondphasen & Finsternis-Simulation', shortTitle: '3D-Mond', metaDescription: 'Interaktiver 3D-Mond mit benannten Mondformationen, Beleuchtung und Mondfinsternis-Simulation.' },
    'meteor-shower-calendar': { title: 'Meteorstrom-Kalender & Peak-Prognosen', shortTitle: 'Meteorströme', metaDescription: 'Perseiden, Geminiden und alle wichtigen Meteorströme mit Mondlicht- und Wetterabgleich.' },
    'astrophotography-tools': { title: 'Astrofotografie-Bildfeld & Mosaik-Planer', shortTitle: 'Astrofotografie', metaDescription: 'FOV-Rahmen für Kameras, Objektive und Teleskope auf der Sternkarte plus Mosaik- und Guiding-Rechner.' },
    'satellite-tracker': { title: 'ISS-, Starlink- & Satelliten-Tracker', shortTitle: 'Satelliten-Tracker', metaDescription: 'Sichtbare Überflüge der ISS und Starlink-Satellitenzüge mit Uhrzeit, Höhe und Himmelsrichtung verfolgen.' },
    'comet-tracker': { title: 'Kometen-Tracker & Sichtbarkeitszeiten', shortTitle: 'Kometen-Tracker', metaDescription: 'Helle und neu entdeckte Kometen mit Position, Helligkeitsschätzung und Horizont-Sichtbarkeit.' },
    'tonights-best': { title: 'Highlights heute Nacht — Messier & NGC Guide', shortTitle: 'Heute Nacht', metaDescription: 'Die besten Planeten, Messier-Objekte und NGC-Deep-Sky-Ziele passend zu deinem Standort und Mondlicht.' },
    'observing-tools': { title: 'Rotlicht-Modus, Polsucher & Feld-Werkzeuge', shortTitle: 'Feld-Werkzeuge', metaDescription: 'Augenschonender Rotlicht-Modus, Polsucher-Ausrichtung, Zeitmaschine und Einheitenrechner für draußen.' },
    'sunset-glow-forecast': { title: 'Sonnenuntergang- & Abendrot-Prognose', shortTitle: 'Abendrot-Prognose', metaDescription: 'Tägliche Morgenrot- und Abendrot-Vorhersagen kombiniert mit Wolkenhöhen, Transparenz und Goldener Stunde.' },
  },
  [
    { question: 'Ist Stargazing Hub kostenlos?', answer: 'Ja. Stargazing Hub bietet eine kostenlose Version für iOS und Android; erweiterte Modelle und Profi-Ebenen sind optional per Abo verfügbar.' },
    { question: 'Zeigt die App Lichtverschmutzung an?', answer: 'Ja. Die Planungskarte kombiniert Lichtverschmutzung mit Wolken, Polarlichtern, Mondlicht und Milchstraße und ergänzt lightpollutionmap.app ideal.', hrefSlug: 'light-pollution-map', linkLabel: 'Zur Lichtverschmutzungskarte' },
    { question: 'Kann die App Sterne auf einem Foto erkennen?', answer: 'Ja. Importierte Nachthimmel-Fotos werden lokal auf dem Gerät gelöst (Plate Solving) und direkt auf der Sternkarte markiert.', hrefSlug: 'sky-recognition', linkLabel: 'Zur Foto-Erkennung' },
    { question: 'Werden ISS, Starlink und Kometen unterstützt?', answer: 'Ja. Sichtbare ISS- und Starlink-Überflüge sowie aktuelle helle Kometen werden direkt auf der Sternkarte angezeigt.', hrefSlug: 'satellite-tracker', linkLabel: 'Zum Satelliten-Tracker' },
    { question: 'Welche Sprachen werden unterstützt?', answer: 'Die App unterstützt 14 Sprachen, darunter Deutsch, Englisch, Französisch, Spanisch, Italienisch, Japanisch, Chinesisch und Koreanisch.' },
  ],
);

const esBundle = makeLocalizedBundle(
  'es',
  {
    brandName: 'Stargazing Hub',
    featuresLabel: 'Funciones',
    faqLabel: 'FAQ',
    indexTitle: 'Funciones de Stargazing Hub | Mapa Estelar, Clima y Contaminación Lumínica',
    indexDescription: 'Explora el mapa estelar con horizonte, previsión astronómica, mapa de contaminación lumínica, reconocimiento de fotos, auroras, ISS, Starlink y cometas.',
    indexHeading: 'Planifica la noche. Conoce tu cielo.',
    indexLead: 'Combina mapas de contaminación lumínica, pronósticos astronómicos por hora, mapa estelar real y reconocimiento de fotos en el campo.',
    spotlightHeading: 'De elegir lugar oscuros a mirar por el ocular',
    spotlightLead: 'Compara ubicaciones, verifica nubes y luna, y previsualiza objetivos sobre tu horizonte real.',
    moreHeading: 'Más herramientas en la app',
    moreLead: 'Alertas de auroras, Luna 3D, lluvias de meteoros, seguimiento de ISS y Starlink, cometas brillantes, Lo mejor de esta noche y modo luz roja.',
    whatYouCanDo: 'Qué puedes hacer',
    whenUseful: 'Cuándo es útil',
    limitsTitle: 'Límites y comprobaciones',
    limitsSubtitle: 'Usa las previsiones como guía de planificación y vuelve a comprobar las condiciones locales antes de salir.',
    limits: [
      'Las simulaciones astronómicas y previsiones meteorológicas o de auroras son ayudas de planificación, no datos críticos de navegación.',
      'El clima y las auroras cambian rápido; confirma el cielo local antes de viajar.',
      'Los mapas de contaminación lumínica son estimaciones modeladas y no garantizan el brillo exacto en cada punto.',
    ],
    relatedTitle: 'Funciones relacionadas',
    relatedLead: 'Explora más guías sobre clima astronómico, contaminación lumínica y astrofotografía.',
    viewAllFeatures: 'Ver todas las funciones →',
    backHome: 'Volver a Stargazing Hub →',
    reviewedPrefix: 'Revisado el ',
    faqTitle: 'Preguntas frecuentes de Stargazing Hub',
    faqMetaTitle: 'FAQ de Stargazing Hub | Gratis, Mapas y Reconocimiento Estelar',
    faqMetaDescription: 'Respuestas sobre la versión gratuita de Stargazing Hub, contaminación lumínica, identificación de fotos, ISS, Starlink, modo rojo e idiomas.',
    faqLead: 'Precios, dispositivos compatibles, idiomas y funciones principales de astronomía.',
    quickNav: 'Navegación rápida',
    featureGuidesTitle: 'Guías de funciones',
  },
  {
    'sky-map': { title: 'Mapa Estelar Real y Carta Celeste AR', shortTitle: 'Mapa Estelar', metaDescription: 'Visualiza constelaciones, horizonte del terreno, satélites, Vía Láctea, vista AR y encuadres de cámara.' },
    'light-pollution-map': { title: 'Mapa de Contaminación Lumínica y Sitios Oscuros', shortTitle: 'Contaminación Lumínica', metaDescription: 'Compara sitios de observación con capas de contaminación lumínica, nubes, auroras, Sol, Luna y Vía Láctea.' },
    'stargazing-forecast': { title: 'Índice de Observación y Clima Astronómico por Hora', shortTitle: 'Previsión Astronómica', metaDescription: 'Consulta nubosidad, seeing, transparencia, luz lunar y modelos horarios para decidir cuándo salir.' },
    'sky-recognition': { title: 'Reconocimiento de Fotos del Cielo Nocturno', shortTitle: 'Reconocimiento de Fotos', metaDescription: 'Importa una foto nocturna, resuelve el campo estelar en tu dispositivo y ábrelo en el mapa del cielo.' },
    'aurora-forecast': { title: 'Previsión y Alertas de Auroras', shortTitle: 'Auroras', metaDescription: 'Consulta probabilidad de auroras, pronóstico KP y alertas junto con nubosidad y ubicación.' },
    '3d-moon': { title: 'Luna 3D, Fases Lunares y Eclipses', shortTitle: 'Luna 3D', metaDescription: 'Explora un globo lunar 3D con accidentes geográficos, fase actual, iluminación y eclipses.' },
    'meteor-shower-calendar': { title: 'Calendario de Lluvias de Meteoros', shortTitle: 'Lluvias de Meteoros', metaDescription: 'Consulta picos de Perseidas, Gemínidas y más lluvias con condiciones de Luna y nubes.' },
    'astrophotography-tools': { title: 'Encuadre FOV y Herramientas de Astrofotografía', shortTitle: 'Astrofotografía', metaDescription: 'Previsualiza el campo de visión de cámara o telescopio, planifica mosaicos y calcula precisión de guiado.' },
    'satellite-tracker': { title: 'Rastreador de ISS, Starlink y Satélites', shortTitle: 'Satélites e ISS', metaDescription: 'Sigue pasos visibles de la Estación Espacial Internacional (ISS) y trenes de satélites Starlink.' },
    'comet-tracker': { title: 'Rastreador de Cometas Brillantes', shortTitle: 'Cometas', metaDescription: 'Sigue cometas brillantes y recién descubiertos con coordenadas, magnitud estimada y ventana de visibilidad.' },
    'tonights-best': { title: 'Lo Mejor de Esta Noche — Catálogo Messier y NGC', shortTitle: 'Esta Noche', metaDescription: 'Descubre planetas, objetos Messier y nebulosas o galaxias NGC mejor situadas esta noche.' },
    'observing-tools': { title: 'Modo Luz Roja, Buscador Polar y Utilidades', shortTitle: 'Utilidades de Campo', metaDescription: 'Protege la visión nocturna con modo luz roja, alinea el buscador polar y usa la máquina del tiempo.' },
    'sunset-glow-forecast': { title: 'Previsión de Atardeceres y Amaneceres (Candilazo)', shortTitle: 'Atardecer y Amanecer', metaDescription: 'Consulta el índice de resplandor al alba y ocaso junto con altura de nubes, transparencia y hora dorada.' },
  },
  [
    { question: '¿Stargazing Hub es gratis?', answer: 'Sí. Tiene una versión gratuita para iOS y Android con mapa estelar, previsión y eventos; las funciones Pro avanzadas son opcionales.' },
    { question: '¿Incluye mapa de contaminación lumínica?', answer: 'Sí. Permite comparar contaminación lumínica junto con clima, auroras, Luna y Vía Láctea, complementando lightpollutionmap.app.', hrefSlug: 'light-pollution-map', linkLabel: 'Ver mapa de contaminación lumínica' },
    { question: '¿Puede identificar estrellas desde una foto?', answer: 'Sí. Importa una foto nocturna y la app resuelve las estrellas localmente sin conexión y las abre en el mapa.', hrefSlug: 'sky-recognition', linkLabel: 'Ver reconocimiento de fotos' },
    { question: '¿Rastrea la ISS, Starlink y cometas?', answer: 'Sí. Muestra pasos visibles de la ISS, trenes Starlink y la posición de cometas brillantes.', hrefSlug: 'satellite-tracker', linkLabel: 'Ver rastreador de satélites' },
    { question: '¿Qué idiomas admite?', answer: 'La aplicación está disponible en 14 idiomas, incluidos español, inglés, alemán, francés, italiano, japonés, chino y coreano.' },
  ],
);

const frBundle = makeLocalizedBundle(
  'fr',
  {
    brandName: 'Stargazing Hub',
    featuresLabel: 'Fonctionnalités',
    faqLabel: 'FAQ',
    indexTitle: 'Fonctionnalités Stargazing Hub | Carte du Ciel, Météo & Pollution Lumineuse',
    indexDescription: 'Découvrez la carte du ciel réaliste, l’indice d’observation, la pollution lumineuse, la reconnaissance photo, les aurores, l’ISS, Starlink et les comètes.',
    indexHeading: 'Préparez votre nuit. Lisez le ciel.',
    indexLead: 'Réunissez cartes de pollution lumineuse, prévisions météo astronomiques heure par heure, carte du ciel et reconnaissance photo sur le terrain.',
    spotlightHeading: 'Du choix du site jusqu’à l’observation',
    spotlightLead: 'Comparez des sites sombres, vérifiez nuages et clair de Lune, puis prévisualisez le ciel au-dessus de votre horizon.',
    moreHeading: 'Plus d’outils pour observer et photographier',
    moreLead: 'Alertes aurores, Lune 3D, essaims de météores, passages ISS & Starlink, comètes brillantes, cibles du soir et mode lumière rouge.',
    whatYouCanDo: 'Ce que vous pouvez faire',
    whenUseful: 'Cas d’usage',
    limitsTitle: 'Limites et vérifications',
    limitsSubtitle: 'Utilisez ces prévisions comme guide de planification et vérifiez les conditions locales avant de partir.',
    limits: [
      'Les simulations astronomiques, prévisions météo, passages de satellites et aurores sont des aides à la planification, pas des données de navigation critiques.',
      'La météo et les aurores évoluent vite : vérifiez les conditions locales avant votre trajet.',
      'Les cartes de pollution lumineuse fournissent des estimations modélisées.',
    ],
    relatedTitle: 'Fonctionnalités associées',
    relatedLead: 'Explorez les prévisions météo, les cartes de ciel noir et les outils d’astrophotographie.',
    viewAllFeatures: 'Voir toutes les fonctionnalités →',
    backHome: 'Retour à l’accueil →',
    reviewedPrefix: 'Mis à jour le ',
    faqTitle: 'FAQ Stargazing Hub',
    faqMetaTitle: 'FAQ Stargazing Hub | Gratuit, Pollution Lumineuse & Reconnaissance Photo',
    faqMetaDescription: 'Réponses sur la version gratuite, la carte de pollution lumineuse, la reconnaissance photo du ciel, l’ISS, Starlink, le mode rouge et les langues.',
    faqLead: 'Tarifs, appareils pris en charge, langues et principales fonctionnalités astronomiques.',
    quickNav: 'Navigation rapide',
    featureGuidesTitle: 'Guides des fonctionnalités',
  },
  {
    'sky-map': { title: 'Carte du Ciel Réaliste et Vue AR', shortTitle: 'Carte du Ciel', metaDescription: 'Constellations, relief d’horizon, satellites, Voie lactée, réalité augmentée et cadrages photo.' },
    'light-pollution-map': { title: 'Carte de Pollution Lumineuse et Sites', shortTitle: 'Pollution Lumineuse', metaDescription: 'Comparez plusieurs lieux avec les couches pollution lumineuse, météo, aurores, Lune et Voie lactée.' },
    'stargazing-forecast': { title: 'Indice d’Observation et Météo Astronomique', shortTitle: 'Prévisions Astro', metaDescription: 'Nuages, seeing, transparence, lumière lunaire et prévisions horaires multi-modèles.' },
    'sky-recognition': { title: 'Reconnaissance Photo du Ciel Nocturne', shortTitle: 'Reconnaissance Photo', metaDescription: 'Importez une photo de nuit pour identifier les étoiles localement hors ligne et ouvrir la carte.' },
    'aurora-forecast': { title: 'Prévisions et Alertes d’Aurores', shortTitle: 'Aurores', metaDescription: 'Probabilité d’aurores, indice KP et alertes combinés à la couverture nuageuse locale.' },
    '3d-moon': { title: 'Lune 3D, Phases et Éclipses', shortTitle: 'Lune 3D', metaDescription: 'Globe lunaire 3D avec sites nommés, phases, illumination et simulation d’éclipses.' },
    'meteor-shower-calendar': { title: 'Calendrier des Pluies de Météores', shortTitle: 'Météores', metaDescription: 'Pics d’activité des Perséides, Géminides et autres essaims avec Lune et météo locale.' },
    'astrophotography-tools': { title: 'Cadrage FOV et Outils Astrophotographie', shortTitle: 'Astrophotographie', metaDescription: 'Cadres capteur/télescope sur la carte du ciel, planification de mosaïques et suivi.' },
    'satellite-tracker': { title: 'Suivi ISS, Starlink et Satellites', shortTitle: 'Suivi Satellites', metaDescription: 'Prédictions des passages visibles de l’ISS et des trains Starlink au-dessus de votre position.' },
    'comet-tracker': { title: 'Suivi des Comètes Brillantes', shortTitle: 'Comètes', metaDescription: 'Position, magnitude estimée et fenêtre d’observation des comètes brillantes actuelles.' },
    'tonights-best': { title: 'Sélection du Soir — Catalogue Messier & NGC', shortTitle: 'Cibles du Soir', metaDescription: 'Planètes, objets Messier et nébuleuses/galaxies NGC les mieux placés ce soir.' },
    'observing-tools': { title: 'Mode Lumière Rouge, Viseur Polaire & Outils', shortTitle: 'Outils Terrain', metaDescription: 'Écran rouge nocturne, alignement polaire, machine à remonter le temps et calculateurs.' },
    'sunset-glow-forecast': { title: 'Prévisions de Coucher et Lever du Soleil', shortTitle: 'Lueurs du Crépuscule', metaDescription: 'Évaluez les couleurs du ciel à l’aube et au crépuscule avec l’altitude des nuages et la transparence.' },
  },
  [
    { question: 'Stargazing Hub est-il gratuit ?', answer: 'Oui, une version gratuite est disponible sur iOS et Android avec carte du ciel et prévisions; des options Pro débloquent les outils avancés.' },
    { question: 'L’app montre-t-elle la pollution lumineuse ?', answer: 'Oui, avec des couches de pollution lumineuse, nuages, aurores, Lune et Voie lactée en complément de lightpollutionmap.app.', hrefSlug: 'light-pollution-map', linkLabel: 'Voir la carte de pollution lumineuse' },
    { question: 'Peut-on identifier des étoiles sur une photo ?', answer: 'Oui. La reconnaissance photo résout le champ stellaire localement sur votre appareil et l’affiche sur la carte.', hrefSlug: 'sky-recognition', linkLabel: 'Découvrir la reconnaissance photo' },
    { question: 'Suit-elle l’ISS, Starlink et les comètes ?', answer: 'Oui, les passages visibles de l’ISS, les trains Starlink et les comètes brillantes sont intégrés.', hrefSlug: 'satellite-tracker', linkLabel: 'Voir le suivi satellites' },
    { question: 'Quelles langues sont prises en charge ?', answer: 'L’application prend en charge 14 langues dont le français, l’anglais, l’allemand, l’espagnol, l’italien, le japonais, le chinois et le coréen.' },
  ],
);

const koBundle = makeLocalizedBundle(
  'ko',
  {
    brandName: 'Stargazing Hub',
    featuresLabel: '기능',
    faqLabel: '자주 묻는 질문',
    indexTitle: 'Stargazing Hub 기능 | 별자리 지도, 천문 날씨 & 광공해 지도',
    indexDescription: '실시간 지형 별자리 지도, 관측 지수, 광공해 지도, 밤하늘 사진 별 찾기, 오로라 예보, ISS/스타링크 추적 및 천체사진 도구를 확인하세요.',
    indexHeading: '오늘 밤 하늘을 읽고, 관측을 계획하세요.',
    indexLead: '광공해 지도, 시간별 천문 날씨 예보, AR 별자리 지도, 사진 별 인식, 카메라 화각 프레임을 한곳에서 활용하세요.',
    spotlightHeading: '관측지 선택부터 날씨 확인, 별 찾기까지',
    spotlightLead: '어두운 관측지를 비교하고 구름과 달빛을 확인한 뒤 실제 지평선이 반영된 별자리 지도로 대상을 미리 보세요.',
    moreHeading: '더 많은 관측 및 천체사진 도구',
    moreLead: '오로라 알림, 3D 달, 유성우 달력, ISS·스타링크 위성 추적, 밝은 혜성, 오늘 밤 추천 천체, 적색 화면 모드 지원.',
    whatYouCanDo: '주요 기능',
    whenUseful: '활용 예시',
    limitsTitle: '확인 사항 및 한계',
    limitsSubtitle: '예보와 시뮬레이션은 관측 계획용 참고 자료이며, 출발 전 현지 기상과 안전을 다시 확인하세요.',
    limits: [
      '천문 시뮬레이션, 기상·위성·오로라 예보는 계획 보조 도구이며 안전 필수 항법 데이터로 사용할 수 없습니다.',
      '날씨와 오로라 조건은 빠르게 바뀔 수 있으므로 출발 전 다시 확인하세요.',
      '광공해 및 지형 지도는 모델링 추정치로, 실제 하늘 밝기와 다를 수 있습니다.',
    ],
    relatedTitle: '관련 기능 보기',
    relatedLead: '날씨 예보, 광공해 지도, 위성 추적, 촬영 프레이밍 가이드를 살펴보세요.',
    viewAllFeatures: '전체 기능 보기 →',
    backHome: '홈으로 돌아가기 →',
    reviewedPrefix: '검토일: ',
    faqTitle: 'Stargazing Hub 자주 묻는 질문',
    faqMetaTitle: 'Stargazing Hub FAQ | 무료 버전, 광공해 지도 & 사진 별 인식',
    faqMetaDescription: 'Stargazing Hub 무료 여부, 광공해 지도, 사진 별 인식, ISS·스타링크 추적, 적색 모드 및 지원 언어 안내.',
    faqLead: '요금, 지원 기기, 언어 및 핵심 관측 기능에 대한 답변입니다.',
    quickNav: '질문 목록',
    featureGuidesTitle: '기능 가이드',
  },
  {
    'sky-map': { title: '실제 별자리 지도 & AR 스카이 차트', shortTitle: '별자리 지도', metaDescription: '위치와 시간별 별자리, 지형 지평선 가림, 은하수, 위성, AR 보기 및 카메라 화각 프레임.' },
    'light-pollution-map': { title: '광공해 지도 & 밤하늘 관측지 계획', shortTitle: '광공해 지도', metaDescription: '광공해, 날씨, 오로라, 태양·달, 은하수 레이어를 비교해 최적의 관측지를 찾으세요.' },
    'stargazing-forecast': { title: '관측 지수 & 다중 모델 시간별 천문 날씨', shortTitle: '관측 예보', metaDescription: '구름량, 시상(Seeing), 투명도, 달빛을 여러 기상 모델로 시간별 비교.' },
    'sky-recognition': { title: '밤하늘 사진 별 인식 (온디바이스 분석)', shortTitle: '사진 별 인식', metaDescription: '밤하늘 사진을 불러오면 기기에서 오프라인으로 별자리를 분석해 지도에서 바로 열어줍니다.' },
    'aurora-forecast': { title: '오로라 예보 & 알림', shortTitle: '오로라 예보', metaDescription: '오로라 확률 지도, KP 추세, 구름량과 관측 위치를 함께 확인하세요.' },
    '3d-moon': { title: '3D 달, 월령 달력 & 월식 시뮬레이션', shortTitle: '3D 달', metaDescription: '지명이 표시된 3D 달, 위상과 조도, 월식 시뮬레이션을 확인하세요.' },
    'meteor-shower-calendar': { title: '유성우 달력 & 극대기 예보', shortTitle: '유성우 달력', metaDescription: '주요 유성우 극대 시간, 예상 출현율, 달빛 및 현지 날씨 확인.' },
    'astrophotography-tools': { title: '천체사진 화각(FOV) & 모자이크 계획', shortTitle: '천체사진 도구', metaDescription: '카메라·망원경 화각 미리보기, 모자이크 분할, 환산 초점거리 및 가이드 정밀도 계산.' },
    'satellite-tracker': { title: 'ISS, 스타링크 & 인공위성 통과 추적', shortTitle: '위성 추적', metaDescription: '국제우주정거장(ISS)과 스타링크 위성 열차의 통과 시각, 고도, 방위각 추적.' },
    'comet-tracker': { title: '밝은 혜성 추적 & 관측 시간 안내', shortTitle: '혜성 추적', metaDescription: '현재 관측 가능한 밝은 혜성의 위치, 예상 등급, 지평선 고도 확인.' },
    'tonights-best': { title: '오늘 밤 추천 천체 — 메시에 & NGC 가이드', shortTitle: '오늘 밤 추천', metaDescription: '현재 위치와 달빛 조건에 맞는 행성, 메시에, NGC 딥스카이 대상 추천.' },
    'observing-tools': { title: '적색 광원 모드, 극축망원경 & 관측 도구', shortTitle: '관측 유틸리티', metaDescription: '암순응 보호 적색 화면 모드, 극축 정렬 도우미, 타임머신 및 단위 설정.' },
    'sunset-glow-forecast': { title: '노을·일출·일몰 하늘빛 예보', shortTitle: '노을 예보', metaDescription: '매일 일출·일몰 노을 지수와 구름 높이, 투명도, 골든 아워 시간을 함께 확인하세요.' },
  },
  [
    { question: 'Stargazing Hub는 무료인가요?', answer: '네, iOS와 Android에서 기본 별자리 지도와 예보가 포함된 무료 버전을 제공하며 고급 기능은 Pro 플랜으로 이용할 수 있습니다.' },
    { question: '광공해 지도를 볼 수 있나요?', answer: '네. 구름, 오로라, 달빛, 은하수 레이어와 함께 광공해 지도를 제공하며 lightpollutionmap.app과 함께 쓰기 좋습니다.', hrefSlug: 'light-pollution-map', linkLabel: '광공해 지도 보기' },
    { question: '사진으로 별이나 별자리를 찾을 수 있나요?', answer: '네. 밤하늘 사진을 불러오면 기기 자체에서 오프라인으로 성도를 해석해 지도 위 같은 영역을 열어줍니다.', hrefSlug: 'sky-recognition', linkLabel: '사진 인식 보기' },
    { question: 'ISS, 스타링크, 혜성 추적도 지원하나요?', answer: '네. ISS 및 스타링크 통과 예보와 밝은 혜성 위치 추적을 모두 지원합니다.', hrefSlug: 'satellite-tracker', linkLabel: '위성 추적 보기' },
    { question: '어떤 언어를 지원하나요?', answer: '한국어, 영어, 일본어, 중국어(간체/번체), 독일어, 프랑스어, 스페인어 등 14개 언어를 지원합니다.' },
  ],
);

const itBundle = makeLocalizedBundle(
  'it',
  {
    brandName: 'Stargazing Hub',
    featuresLabel: 'Funzionalità',
    faqLabel: 'FAQ',
    indexTitle: 'Funzionalità Stargazing Hub | Mappa Stellare, Meteo e Inquinamento Luminoso',
    indexDescription: 'Scopri mappa stellare con orizzonte, previsioni astronomiche, mappa inquinamento luminoso, riconoscimento foto del cielo, aurore, ISS, Starlink e comete.',
    indexHeading: 'Pianifica la notte. Conosci il tuo cielo.',
    indexLead: 'Mappe di inquinamento luminoso, previsioni orarie multi-modello, mappa stellare reale e riconoscimento fotografico sul campo.',
    spotlightHeading: 'Dalla scelta del sito buio alla vista nel cielo',
    spotlightLead: 'Confronta siti osservativi, verifica nuvole e Luna e visualizza gli oggetti sopra il tuo orizzonte reale.',
    moreHeading: 'Altri strumenti nell’app',
    moreLead: 'Avvisi aurore, Luna 3D, sciami meteorici, passaggi ISS e Starlink, comete luminose, migliori target di stasera e modalità luce rossa.',
    whatYouCanDo: 'Cosa puoi fare',
    whenUseful: 'Quando è utile',
    limitsTitle: 'Limiti e verifiche',
    limitsSubtitle: 'Usa le previsioni come guida e ricontrolla le condizioni locali prima di partire.',
    limits: [
      'Simulazioni astronomiche, meteo, satelliti e previsioni di aurore sono strumenti di pianificazione e non dati critici di navigazione.',
      'Meteo e aurore cambiano rapidamente: verifica sempre le condizioni locali prima del viaggio.',
      'Le mappe di inquinamento luminoso sono stime basate su modelli.',
    ],
    relatedTitle: 'Funzionalità correlate',
    relatedLead: 'Approfondisci meteo astronomico, mappe del cielo buio e strumenti per astrofotografia.',
    viewAllFeatures: 'Vedi tutte le funzionalità →',
    backHome: 'Torna a Stargazing Hub →',
    reviewedPrefix: 'Aggiornato il ',
    faqTitle: 'FAQ Stargazing Hub',
    faqMetaTitle: 'FAQ Stargazing Hub | Versione Gratuita, Mappe e Riconoscimento Stelle',
    faqMetaDescription: 'Domande frequenti su Stargazing Hub: versione gratuita, mappa inquinamento luminoso, riconoscimento foto, ISS, Starlink, luce rossa e lingue.',
    faqLead: 'Prezzi, dispositivi supportati, lingue e principali funzioni astronomiche.',
    quickNav: 'Indice domande',
    featureGuidesTitle: 'Guide alle funzionalità',
  },
  {
    'sky-map': { title: 'Mappa Stellare Reale e Carta Celeste AR', shortTitle: 'Mappa Stellare', metaDescription: 'Costellazioni, profilo dell’orizzonte, satelliti, Via Lattea, vista AR e riquadri fotocamera.' },
    'light-pollution-map': { title: 'Mappa Inquinamento Luminoso e Siti Osservativi', shortTitle: 'Inquinamento Luminoso', metaDescription: 'Confronta siti di osservazione con livelli di inquinamento luminoso, meteo, aurore, Luna e Via Lattea.' },
    'stargazing-forecast': { title: 'Indice di Osservazione e Meteo Astronomico', shortTitle: 'Previsioni Meteo Astro', metaDescription: 'Nuvole, seeing, trasparenza, luce lunare e previsioni orarie multi-modello.' },
    'sky-recognition': { title: 'Riconoscimento Foto del Cielo Notturno', shortTitle: 'Riconoscimento Foto', metaDescription: 'Importa una foto notturna, risolvi il campo stellare sul dispositivo offline e aprilo sulla mappa.' },
    'aurora-forecast': { title: 'Previsioni e Avvisi Aurore', shortTitle: 'Aurore', metaDescription: 'Probabilità di aurora, indice KP e avvisi insieme a nuvolosità e posizione locale.' },
    '3d-moon': { title: 'Luna 3D, Fasi Lunari ed Eclissi', shortTitle: 'Luna 3D', metaDescription: 'Globo lunare 3D con crateri nominati, fasi, illuminazione e simulazione delle eclissi.' },
    'meteor-shower-calendar': { title: 'Calendario Sciami Meteorici', shortTitle: 'Stelle Cadenti', metaDescription: 'Date e picchi di Perseidi, Geminidi e sciami annuali con Luna e meteo locale.' },
    'astrophotography-tools': { title: 'Inquadratura FOV e Strumenti Astrofotografia', shortTitle: 'Astrofotografia', metaDescription: 'Anteprima FOV su mappa stellare, pianificazione mosaici e calcoli di guida.' },
    'satellite-tracker': { title: 'Tracciamento ISS, Starlink e Satelliti', shortTitle: 'Satelliti e ISS', metaDescription: 'Previsioni di passaggio della ISS e dei treni Starlink con ora, altezza e direzione.' },
    'comet-tracker': { title: 'Tracciamento Comete Luminose', shortTitle: 'Comete', metaDescription: 'Coordinate, magnitudine stimata e finestre di visibilità delle comete luminose.' },
    'tonights-best': { title: 'Il Meglio di Stasera — Messier & NGC', shortTitle: 'Stasera nel Cielo', metaDescription: 'Pianeti, oggetti Messier e target NGC consigliati per la tua località e fase lunare.' },
    'observing-tools': { title: 'Modalità Luce Rossa, Cannocchiale Polare e Utility', shortTitle: 'Strumenti Campo', metaDescription: 'Schermo rosso notturno, allineamento polare e macchina del tempo celeste.' },
    'sunset-glow-forecast': { title: 'Previsioni Tramonto, Alba ed Enrosadira', shortTitle: 'Previsioni Tramonto', metaDescription: 'Controlla ogni giorno le probabilità di colori all’alba e al tramonto con nuvole, trasparenza e ora d’oro.' },
  },
  [
    { question: 'Stargazing Hub è gratuita?', answer: 'Sì. È disponibile una versione gratuita per iOS e Android con mappa stellare, previsioni e calendario eventi; gli strumenti Pro avanzati sono opzionali.' },
    { question: 'Mostra l’inquinamento luminoso?', answer: 'Sì, integra livelli di inquinamento luminoso con meteo, aurore, Luna e Via Lattea in abbinamento a lightpollutionmap.app.', hrefSlug: 'light-pollution-map', linkLabel: 'Vedi mappa inquinamento luminoso' },
    { question: 'Può riconoscere le stelle da una foto?', answer: 'Sì. Risolve localmente il campo stellare dalle foto notturne importate e lo apre sulla mappa stellare.', hrefSlug: 'sky-recognition', linkLabel: 'Scopri il riconoscimento foto' },
    { question: 'Supporta ISS, Starlink e comete?', answer: 'Sì, include passaggi visibili di ISS, treni Starlink e posizione delle comete luminose.', hrefSlug: 'satellite-tracker', linkLabel: 'Vedi tracciamento satelliti' },
    { question: 'Quali lingue sono supportate?', answer: 'L’app supporta 14 lingue tra cui italiano, inglese, francese, tedesco, spagnolo, giapponese, cinese e coreano.' },
  ],
);

const bundles: Record<LocalizedFeatureLocale, LocalizedFeatureBundle> = {
  zh: zhBundle,
  'zh-tw': zhTwBundle,
  ja: jaBundle,
  de: deBundle,
  es: esBundle,
  fr: frBundle,
  ko: koBundle,
  it: itBundle,
};

export function getLocalizedFeatureBundle(lang: string): LocalizedFeatureBundle {
  return bundles[isLocalizedFeatureLocale(lang) ? lang : 'zh'];
}
