/**
 * Long-form, citable explainers attached to selected feature pages. Copy is
 * factual and deliberately hedged where a product detail is not published:
 * the score is described as a factor set, never as a fixed published formula.
 */

const DEFAULT_SITE_URL = 'https://stargazinghub.com';

export interface DeepDiveTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface DeepDiveSection {
  id: string;
  heading: string;
  body?: string;
  bullets?: string[];
  table?: DeepDiveTable;
  note?: string;
}

export interface DeepDiveDataset {
  name: string;
  description: string;
  variableMeasured: string[];
  temporalCoverage: string;
  measurementTechnique: string;
}

export interface FeatureDeepDive {
  kicker: string;
  heading: string;
  lead: string;
  sections: DeepDiveSection[];
  faqHeading: string;
  faqs: Array<{ question: string; answer: string }>;
  reviewedAt: string;
  dataset?: DeepDiveDataset;
}

const reviewedAt = '2026-11-27';

const enSunsetGlow: FeatureDeepDive = {
  kicker: 'Methodology',
  heading: 'How the sunset glow forecast is built: cloud layers, transparency and solar altitude',
  lead:
    'Fire clouds, alpenglow and rosy twilight are not a “sunny day” score. They happen when low-angle sunlight passes through the right cloud layers in the right direction. The sunset and sunrise glow index combines multi-level cloud cover, atmospheric transparency and solar altitude into one card you can check before driving to a viewpoint.',
  sections: [
    {
      id: 'scoring',
      heading: 'Scoring logic: three cloud layers, transparency and solar altitude',
      bullets: [
        'Cloud structure. High cirrus is the usual canvas for a lit-up sky; mid-level cloud adds body and texture; thick low cloud simply blocks the western or eastern horizon and can cancel a good upper-level setup.',
        'Cloud base height and thickness. The same coverage percentage behaves very differently when clouds are thin and high versus dense and low.',
        'Atmospheric transparency. Aerosol, haze and moisture lower saturation and brightness, so a well-shaped cloud field can still look grey instead of orange.',
        'Solar altitude and azimuth. The geometry near sunrise and sunset decides whether the cloud base or the cloud top is lit, and your azimuth decides whether your position sees the lit face at all.',
        'Time window. The strongest colour usually sits within roughly the last and first tens of minutes around sunset (it shifts with season and latitude), with blue hour afterwards.',
      ],
      note:
        'The index is a relative “worth waiting for” signal, not a guarantee for an individual cloud. The same sky looks very different from another viewpoint, direction or focal length.',
    },
    {
      id: 'refresh',
      heading: 'How often the glow forecast updates',
      bullets: [
        'The glow index shares the same numerical weather source as the stargazing forecast, so it refreshes with new model batches.',
        'Different weather models publish several batches per day on their own schedules, so the index can change through the afternoon.',
        'Re-check the current index before leaving rather than trusting a screenshot taken hours earlier.',
      ],
    },
    {
      id: 'examples',
      heading: 'How the factors combine: illustrative city examples',
      table: {
        caption: 'Illustrative values only — they show how the factors combine, not a live forecast.',
        headers: ['City', 'Scene', 'High cloud', 'Mid cloud', 'Low cloud', 'Transparency', 'Glow index (example)'],
        rows: [
          ['Beijing', 'Sunset', '40%', '50%', '20%', 'Good', 'Elevated'],
          ['Shanghai', 'Sunset', '70%', '40%', '15%', 'Moderate', 'Moderate'],
          ['Chengdu', 'Sunset', '60%', '45%', '35%', 'Poor (haze)', 'Suppressed'],
          ['Urumqi', 'Sunset', '30%', '20%', '5%', 'Excellent', 'Elevated'],
        ],
      },
      note:
        'These numbers are illustrative. Treat the in-app card for your own coordinates as the only authoritative value.',
    },
    {
      id: 'comparison',
      heading: 'How this differs from Lizhi Weather and SunsetBot',
      body:
        'Both are worth keeping. They answer different parts of the same question, and the comparison below only restates what each product publishes about itself.',
      table: {
        headers: ['Dimension', 'Stargazing Hub', 'Lizhi Weather (莉景天气)', 'SunsetBot'],
        rows: [
          [
            'Positioning',
            'Observing-first app where twilight glow is the evening entry point',
            'General landscape and weather platform; its store description lists 23 landscape forecasts including sunrise glow, sunset glow, sea of clouds, rime, starry sky and Milky Way, plus basic weather',
            'Dedicated fire-cloud / rosy-twilight analysis and recording site (sunsetbot.top)',
          ],
          [
            'Scoring inputs',
            'Multi-level cloud cover, atmospheric transparency and solar altitude, in the same workflow as the stargazing forecast',
            'Multi-category landscape forecasts plus basic weather services',
            'Vividness score built from NCEP-GFS / ECMWF cloud fields and CAMS aerosol, considering cloud amount, phase and water content, cloud base height, layer shading and aerosol optical depth',
          ],
          [
            'Update rhythm',
            'Refreshes with new batches from the connected weather models',
            'Refreshes with its own platform models',
            'GFS: four updates a day (major updates around 07:30–08:30 and 19:30–20:30; minor central/eastern updates at 13:30 and 01:30). ECMWF for central/eastern China: four updates at 04:00, 10:00, 16:00 and 22:00.',
          ],
          [
            'Night-sky continuity',
            'Glow at dusk flows into cloud cover, moonlight, Milky Way and aurora forecasts in the same app',
            'Includes an astronomy helper covering stargazing, aurora and the Milky Way',
            'Focused on fire clouds; no stargazing index or deep-sky planning',
          ],
          [
            'Platforms',
            'iOS, Android and the WeChat mini program',
            'iOS and Android',
            'Website',
          ],
        ],
      },
      note:
        'Competitor details come from each product’s own store listing or site as published in November 2026 and can change. SunsetBot publishes its data sources and update times on its own about page; check that page for the current schedule.',
    },
  ],
  faqHeading: 'Sunset and sunrise glow: questions and answers',
  faqs: [
    {
      question: 'How accurate is a fire-cloud (sunset glow) forecast?',
      answer:
        'Every glow forecast is probabilistic. Clouds are chaotic at the scale of a single horizon, so any app can be wrong about one particular evening. Use the index to rank which evenings are worth waiting for, then confirm the cloud field yourself on site.',
    },
    {
      question: 'Why is there no fire cloud even though the sky is not very cloudy?',
      answer:
        'Colour needs lit cloud at the right height and in the right direction. A clear western horizon gives a clean sunset but nothing to light up; thick low cloud hides the lit mid and high cloud behind it; a cloud field to the north or east will not catch the sun at all.',
    },
    {
      question: 'Is sunrise glow or sunset glow easier to plan?',
      answer:
        'They share the same physics. Sunset is easier to scout and to combine with an evening stargazing session, while morning air is often cleaner after overnight settling. Both depend far more on cloud structure and transparency than on the hour itself.',
    },
    {
      question: 'Where do I see the glow forecast in the app?',
      answer:
        'The observing overview shows separate sunrise glow and sunset glow cards. Open one to see the multi-level cloud cover, transparency and the timing of golden hour and blue hour for the selected location.',
    },
    {
      question: 'Do I need the Sun azimuth for a glow shoot?',
      answer:
        'Yes, for choosing the viewpoint. The sunset azimuth and the terrain profile decide whether your position can see the lit face of the cloud. The companion app Compass Altimeter: Sun & Moon gives Sun azimuth and elevation plus a terrain horizon check.',
    },
    {
      question: 'Does a high glow index guarantee vivid colour?',
      answer:
        'No. It means the cloud structure, transparency and solar geometry are favourable. Haze near the horizon, a badly chosen viewpoint or a cloud deck that sits just below the lit layer can still leave you with a flat sky.',
    },
  ],
  reviewedAt,
};

const zhSunsetGlow: FeatureDeepDive = {
  kicker: '评分说明',
  heading: '火烧云预报怎么算：多层云量、透明度与太阳高度角',
  lead:
    '火烧云（朝霞 / 晚霞）不是“晴天概率”。它取决于日出日落时低角度阳光能否照亮正确的云层，以及你所在机位是否看得到受光面。天文通把多层云量、大气透明度与太阳高度角放进同一张指数卡，出门前看一眼就有判断。',
  sections: [
    {
      id: 'scoring',
      heading: '评分逻辑：三层云量 + 大气透明度 + 太阳高度角',
      bullets: [
        '云层结构：高云（卷云层）是最常见的“画布”，被低角度阳光点亮后呈橙红色；中云决定霞光的面积与层次；低云过厚则会直接挡住西 / 东地平线，让上层再好的云也白搭。',
        '云量与云底高度：同样的云量百分比，薄而高的云与厚而低的云受光效果完全不同。',
        '大气透明度：气溶胶、霾与水汽会压低饱和度与亮度，云形很好也可能只是灰蒙蒙一片。',
        '太阳高度角与方位角：日落日出前后的几何关系决定照亮云底还是云顶，方位角决定你的机位能否看到受光面（冬季偏西南、夏季偏西北）。',
        '时间窗口：霞光最强通常出现在日落前、日落后各十余分钟内（随季节与纬度变化），之后接蓝调时刻。',
      ],
      note:
        '指数是“是否值得去蹲守”的相对提示，不是对某一朵云的成像保证。同一片云换一个机位、朝向或焦段，效果差别可能很大。',
    },
    {
      id: 'refresh',
      heading: '更新频率',
      bullets: [
        '火烧云指数与观星预报共用同一套数值天气数据源，随模型新批次一起刷新。',
        '不同气象模式每天按各自排期更新若干次，因此下午的指数可能与上午不同。',
        '出发前请重新查看当前指数，不要沿用几小时前的截图。',
      ],
    },
    {
      id: 'examples',
      heading: '指数如何组合各因子：城市示例',
      table: {
        caption: '示例数值仅用于说明因子组合方式，不代表任何日期的实时预报。',
        headers: ['城市', '场景', '高云', '中云', '低云', '透明度', '霞光指数（示例）'],
        rows: [
          ['北京', '日落', '40%', '50%', '20%', '良', '偏高'],
          ['上海', '日落', '70%', '40%', '15%', '中', '中等'],
          ['成都', '日落', '60%', '45%', '35%', '差（霾）', '偏低'],
          ['乌鲁木齐', '日落', '30%', '20%', '5%', '优', '偏高'],
        ],
      },
      note: '上表为示意数据。请以 App 或微信小程序中你所在坐标的当前指数为准。',
    },
    {
      id: 'comparison',
      heading: '与莉景天气、SunsetBot 的客观差异',
      body:
        '两个产品都值得参考，它们回答的是同一件事的不同部分。下面的差异只转述各自官方商店页或官网公开说明的内容。',
      table: {
        headers: ['维度', '天文通', '莉景天气', 'SunsetBot'],
        rows: [
          [
            '定位',
            '以观星为核心，霞光是傍晚的入口',
            '综合景观与天气平台；商店描述列出朝霞、晚霞、云海、雾凇、星空、银河等 23 项特殊景观预报及基础天气服务',
            '火烧云专项分析与记录站点（sunsetbot.top）',
          ],
          [
            '评分依据',
            '多层云量 + 大气透明度 + 太阳高度角，与观星预报同一工作流',
            '多品类景观预报 + 基础天气服务',
            '基于 NCEP-GFS / ECMWF 云况与 CAMS 气溶胶的鲜艳度评分，考虑云量、云相态与含水量、云底高度、层次间照明遮挡与气溶胶光学厚度',
          ],
          [
            '更新节奏',
            '随所接入天气模型的新批次刷新',
            '随其平台模型刷新',
            'GFS 每天 4 次（大更新约 7:30–8:30、19:30–20:30，中东部小更新 13:30、1:30）；ECMWF 中东部每天 4 次（4:00、10:00、16:00、22:00）',
          ],
          [
            '与观星的衔接',
            '傍晚霞光与夜间云量、月光、银河、极光预报在同一个 App 内',
            '含天文助手（观星 / 极光 / 银河）',
            '专注火烧云，不提供观星指数与深空规划',
          ],
          [
            '平台',
            'iOS、Android 与微信小程序',
            'iOS 与 Android',
            '网站',
          ],
        ],
      },
      note:
        '竞品信息来自各自商店页或官网 2026 年 11 月的公开说明，可能随版本调整。SunsetBot 在其站点上公开了数据源与更新时刻，请以该页面的最新说明为准。',
    },
  ],
  faqHeading: '火烧云与朝霞晚霞：常见问题',
  faqs: [
    {
      question: '火烧云预报准吗？',
      answer:
        '所有火烧云预报都是概率性的。一朵云在单个地平线尺度上高度混沌，任何 App 都可能在某个傍晚“翻车”。更合理的用法是：用指数筛出值得蹲守的傍晚，到现场再自己确认云况。',
    },
    {
      question: '云量不多，为什么没有火烧云？',
      answer:
        '霞光需要“高度对、方向对、被照亮的云”。西边地平线干净时只会得到干净的日落而没有可被点亮的云；低云太厚会挡住后方受光的中高云；云区偏北或偏东时根本收不到低角度阳光。',
    },
    {
      question: '朝霞和晚霞哪个更容易拍？',
      answer:
        '成因相同。晚霞通常更容易安排机位并衔接夜间观星；清晨经过一夜沉降，空气往往更通透。真正决定成败的仍是云层结构与透明度，而不是时段本身。',
    },
    {
      question: '火烧云指数高就一定能拍到吗？',
      answer:
        '不一定。指数只说明云层结构、透明度与太阳几何有利。地平线附近的霾、选错机位、或云层刚好落在受光层下方，都可能让天空依然平淡。',
    },
    {
      question: '在 App 里哪里看火烧云预报？',
      answer:
        '观测总览首页有独立的朝霞与晚霞（火烧云）卡片，展开可以看到该地点多层云量、透明度，以及黄金时刻与蓝调时刻的时间。',
    },
    {
      question: '拍晚霞需要先确认日落方位角吗？',
      answer:
        '需要，它决定机位能否看到受光面。同团队的「海拔指南针 · 日月轨迹」可以给出日落方位角、太阳高度角与地形遮挡，用来提前选点。',
    },
  ],
  reviewedAt,
};

const enStargazingForecast: FeatureDeepDive = {
  kicker: 'Methodology',
  heading: 'What the stargazing index measures: clouds, moonlight, transparency and seeing',
  lead:
    'The stargazing index is a single number for “is tonight worth going out?”. It is not one weather variable — it combines the factors that dominate what you can actually see, from a naked-eye Milky Way to a high-magnification planet.',
  sections: [
    {
      id: 'factors',
      heading: 'Index factors and how each one moves the score',
      table: {
        headers: ['Factor', 'Direction', 'Why it matters'],
        rows: [
          ['Cloud cover (low, mid, high)', 'Dominant; can veto the night', 'Cloud is the only factor that can make everything invisible. Thin high cloud still allows bright stars; solid low cloud ends the session.'],
          ['Moonlight (phase and illumination)', 'Strong negative', 'A bright Moon raises sky background and flattens the contrast of the Milky Way and faint nebulae.'],
          ['Transparency (aerosol, haze, moisture)', 'Moderate to strong negative', 'Sets the limiting magnitude and whether the Milky Way looks crisp or washed out.'],
          ['Seeing', 'Resolution, not brightness', 'Blurs planets, double stars and long-focal-length deep-sky frames; matters little for wide-field Milky Way shots.'],
          ['Sun, twilight and terrain horizon', 'Sets the usable window', 'Decides how many hours of real darkness you get before the next twilight.'],
        ],
      },
      note:
        'The factor weights are tuned by the product team from real observing experience and change between releases; no fixed percentage is published. Use the index for a quick decision and the hourly chart to pick the exact window.',
    },
    {
      id: 'refresh',
      heading: 'Refresh cadence',
      bullets: [
        'The hourly table follows the time step of the connected weather models, most commonly one row per hour.',
        'The index refreshes when the models publish a new batch; numerical models typically publish several batches a day.',
        'Re-check the index before packing gear, since the evening window can shift during the afternoon.',
      ],
    },
    {
      id: 'examples',
      heading: 'Illustrative city examples',
      table: {
        caption: 'Illustrative values only — they show how the index responds to its factors, not a live forecast.',
        headers: ['City', 'Cloud cover', 'Seeing', 'Transparency', 'Moonlight', 'Stargazing index (example)'],
        rows: [
          ['Beijing', '20%', 'Moderate', 'Good', 'Waxing crescent, 25%', 'High'],
          ['Shanghai', '60%', 'Moderate', 'Fair', 'Waxing crescent, 25%', 'Low'],
          ['Lijiang', '10%', 'Excellent', 'Excellent', 'No Moon', 'Very high'],
        ],
      },
      note: 'Illustrative only. The card for your own coordinates is the authoritative value.',
    },
    {
      id: 'decisions',
      heading: 'Using the index for different goals',
      bullets: [
        'Naked-eye Milky Way or a meteor shower: check total cloud cover and moonlight first, then transparency.',
        'Planets, double stars and high-magnification work: read seeing before anything else.',
        'Deep-sky imaging: all three of transparency, moonlight and seeing matter, and the hourly chart matters more than the headline score.',
        'Twilight landscape work: read the separate sunrise glow and sunset glow cards instead.',
      ],
    },
  ],
  faqHeading: 'Stargazing index: questions and answers',
  faqs: [
    {
      question: 'How should I read the stargazing index?',
      answer:
        'Treat it as a ranking of evenings and nights rather than a precise measurement. A high index means the dominant factors are favourable at that location; open the hourly forecast to see when the window starts and ends.',
    },
    {
      question: 'Why was the index high but I could not see the Milky Way?',
      answer:
        'The index describes atmospheric conditions, not skyglow. From a city or a lit car park the Milky Way can be washed out on an otherwise perfect night, which is why the light pollution map is part of the same workflow.',
    },
    {
      question: 'What is the difference between seeing and transparency?',
      answer:
        'Seeing is atmospheric turbulence that blurs fine detail, mostly at long focal lengths. Transparency is how much light the air passes, which sets how faint an object you can reach. A steady, hazy night and a turbulent, crystal-clear night are both mediocre in different ways.',
    },
    {
      question: 'How often does the stargazing index update?',
      answer:
        'It refreshes when the connected weather models publish a new batch, which happens several times a day. Re-check before leaving rather than reusing an older screenshot.',
    },
    {
      question: 'Can I compare several sites at once?',
      answer:
        'Save the candidate sites and open them on the light pollution and planning layers, then compare their hourly forecasts. That is usually faster than judging one forecast number for one coordinate.',
    },
  ],
  reviewedAt,
  dataset: {
    name: 'Stargazing Hub observing conditions and stargazing index',
    description:
      'Hourly astronomy forecast surfaced in the Stargazing Hub iOS and Android apps: cloud cover by layer, seeing, transparency, moonlight and the combined stargazing index for a chosen coordinate, plus twilight glow scores.',
    variableMeasured: [
      'Cloud cover',
      'Seeing',
      'Transparency',
      'Moon illumination',
      'Stargazing index',
      'Sunset glow score',
      'Sunrise glow score',
    ],
    temporalCoverage: 'Hourly forecast for the coming days, plus historical comparison via the in-app Time Machine',
    measurementTechnique:
      'Derived from multiple numerical weather prediction models and combined into a single index; the app presents both the combined score and the individual model curves.',
  },
};

const zhStargazingForecast: FeatureDeepDive = {
  kicker: '评分说明',
  heading: '观星指数怎么算：云量、月光、透明度与视宁度',
  lead:
    '观星指数回答的是“今晚值不值得出门”。它不是某一个气象要素，而是把对目视与拍摄影响最大的几个因子合并成一个综合分，从肉眼银河到高倍行星都涵盖。',
  sections: [
    {
      id: 'factors',
      heading: '指数由哪些因子构成',
      table: {
        headers: ['因子', '作用方向', '为什么重要'],
        rows: [
          ['云量（低云 / 中云 / 高云）', '否决项，权重最高', '云是唯一能让整晚直接报废的因子。高空薄云仍可看到亮星，低云密布基本可以放弃。'],
          ['月光（月相与照度）', '强负向', '满月前后夜空背景亮度上升，银河与暗星云的对比度被显著压低。'],
          ['大气透明度（气溶胶 / 霾 / 水汽）', '中到强负向', '决定极限星等，也决定银河是清晰还是发白。'],
          ['视宁度（Seeing）', '影响解析力，而非亮度', '高倍行星、双星与长焦深空的锐度；对广角银河影响较小。'],
          ['太阳 / 暮光与地形地平线', '决定可用窗口', '决定你实际能拿到几小时真正的暗夜。'],
        ],
      },
      note:
        '各因子的权重由产品团队按实际观测经验调整，并随版本迭代，官方不公布固定百分比。指数用于快速决策，逐小时曲线用于卡具体窗口。',
    },
    {
      id: 'refresh',
      heading: '刷新频率',
      bullets: [
        '逐小时表按所接入气象模型的时间步长展示，多数情况下每小时一行。',
        '指数在模型发布新批次时刷新，数值模式通常每天更新多次。',
        '打包出门前请再看一次，傍晚的窗口在下午可能发生变化。',
      ],
    },
    {
      id: 'examples',
      heading: '城市示例数值',
      table: {
        caption: '示例数值仅用于说明指数如何随因子变化，不代表任何日期的实时预报。',
        headers: ['城市', '云量', '视宁度', '透明度', '月光', '观星指数（示例）'],
        rows: [
          ['北京', '20%', '中', '良', '娥眉月 25%', '高'],
          ['上海', '60%', '中', '中', '娥眉月 25%', '低'],
          ['丽江', '10%', '优', '优', '无月', '很高'],
        ],
      },
      note: '上表为示意数据。请以 App 中你所在坐标的当前指数为准。',
    },
    {
      id: 'decisions',
      heading: '不同目标怎么用指数',
      bullets: [
        '肉眼银河或流星雨：先看总云量与月光，再看透明度。',
        '行星、双星与高倍观测：优先看视宁度。',
        '深空摄影：透明度、月光、视宁度三者都要，逐小时曲线比总分更重要。',
        '风光与火烧云：改看朝霞 / 晚霞卡片。',
      ],
    },
  ],
  faqHeading: '观星指数：常见问题',
  faqs: [
    {
      question: '观星指数怎么看？',
      answer:
        '把它当作“夜晚排序”而不是精确测量值。指数高说明主要因子在该地点有利；想知道具体窗口，展开逐小时预报看起止时间。',
    },
    {
      question: '为什么指数很高却看不到银河？',
      answer:
        '指数描述的是大气条件，不包含地面光害。在市区或停车场，即使天气完美，银河也会被天空辉光冲淡——这正是同一套流程里要配光污染地图的原因。',
    },
    {
      question: '视宁度和透明度有什么区别？',
      answer:
        '视宁度是大气抖动，决定高倍率下的锐度，主要影响长焦观测与拍摄；透明度是大气透过光线的程度，决定你能看到多暗的天体。一个“稳但灰”的夜晚和一个“透但抖”的夜晚都各有短板。',
    },
    {
      question: '观星指数多久更新一次？',
      answer:
        '在所接入气象模型发布新批次时刷新，通常每天多次。出发前请重新查看，而不是沿用旧截图。',
    },
    {
      question: '可以同时比较几个备选地点吗？',
      answer:
        '可以。把候选机位保存下来，在光污染与规划图层中对比它们的逐小时预报，比单看一个坐标的总分更可靠。',
    },
  ],
  reviewedAt,
  dataset: {
    name: '天文通观星条件与观星指数数据',
    description:
      '天文通 iOS 与 Android App 中按坐标展示的逐小时天文预报：分层云量、视宁度、透明度、月光以及合并后的观星指数，并包含朝霞与晚霞评分。',
    variableMeasured: ['云量', '视宁度', '透明度', '月光照度', '观星指数', '晚霞评分', '朝霞评分'],
    temporalCoverage: '未来数天的逐小时预报；可通过 App 内时间机器回看历史时刻的星空',
    measurementTechnique:
      '由多个数值天气预报模式推导，并合并为单一指数；App 同时展示综合分与各模式的逐小时曲线。',
  },
};

const deepDivesByLang: Record<string, Record<string, FeatureDeepDive>> = {
  en: {
    'sunset-glow-forecast': enSunsetGlow,
    'stargazing-forecast': enStargazingForecast,
  },
  zh: {
    'sunset-glow-forecast': zhSunsetGlow,
    'stargazing-forecast': zhStargazingForecast,
  },
};

export function getFeatureDeepDive(lang: string, slug: string): FeatureDeepDive | undefined {
  return deepDivesByLang[lang]?.[slug];
}

export function deepDiveDatasetId(path: string, baseUrl = DEFAULT_SITE_URL) {
  return `${new URL(path, baseUrl).toString()}#dataset`;
}

function escapeMarkdownCell(cell: string): string {
  return cell.replace(/\|/g, '\\|');
}

export function renderFeatureDeepDiveMarkdown(
  deepDive: FeatureDeepDive,
  baseLevel: 2 | 3 = 2
): string {
  const hMain = '#'.repeat(baseLevel);
  const hSub = '#'.repeat(baseLevel + 1);
  const parts: string[] = [`${hMain} ${deepDive.heading}`, '', deepDive.lead];

  for (const section of deepDive.sections) {
    parts.push('', `${hSub} ${section.heading}`);
    if (section.body) parts.push('', section.body);
    if (section.bullets?.length) {
      parts.push('', ...section.bullets.map((item) => `- ${item}`));
    }
    if (section.table) {
      const headers = section.table.headers.map(escapeMarkdownCell);
      const separator = headers.map(() => '---');
      const rows = section.table.rows.map(
        (row) => `| ${row.map(escapeMarkdownCell).join(' | ')} |`
      );
      parts.push('', `| ${headers.join(' | ')} |`, `| ${separator.join(' | ')} |`, ...rows);
      if (section.table.caption) parts.push('', `*${section.table.caption}*`);
    }
    if (section.note) parts.push('', `> ${section.note}`);
  }

  if (deepDive.faqs.length) {
    parts.push('', `${hMain} ${deepDive.faqHeading}`);
    for (const faq of deepDive.faqs) {
      parts.push('', `${hSub} ${faq.question}`, '', faq.answer);
    }
  }

  return parts.join('\n');
}
