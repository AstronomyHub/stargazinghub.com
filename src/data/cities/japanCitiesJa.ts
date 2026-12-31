export interface JapanEscapeSpotJa {
  name: string;
  direction: string;
  driveTime: string;
  distanceKm: number;
  bortle: string;
  highlight: string;
}

export interface JapanCityJaItem {
  slug: string;
  jaName: string;
  prefecture: string;
  areaLabel: string;
  bestMonths: string;
  canSeeFromCity: string;
  localConditions: string;
  escapeSpots: JapanEscapeSpotJa[];
}

export const japanCitiesJa: JapanCityJaItem[] = [
  {
    slug: 'tokyo',
    jaName: '東京',
    prefecture: '東京都',
    areaLabel: '関東',
    bestMonths: '11月〜3月（乾燥した冬の晴天）・5月〜8月（高原での天の川）',
    canSeeFromCity:
      '東京23区内は光害が非常に強く（Bortle 9）、肉眼で見えるのは月・木星・土星・金星とシリウスやベガなど1等星中心です。天の川を見るには関東平野の光害ドームから抜ける必要があります。',
    localConditions:
      '関東は11月〜3月の冬型気圧配置で晴天率が最も高くなります。6〜7月の梅雨期は雲が多いものの、中央道で山梨・長野の高原（標高1,000m以上）へ上がると低層の霞を抜けて透明度が劇的に改善します。',
    escapeSpots: [
      {
        name: '野辺山高原（長野県南牧村）',
        direction: '西北西',
        driveTime: '約2時間45分',
        distanceKm: 185,
        bortle: 'Bortle 3',
        highlight: '標高1,350mの国立天文台エリア。東京圏から週末に行ける王道の暗空高原。',
      },
      {
        name: '富士山五合目・本栖湖周辺（山梨県）',
        direction: '西南西',
        driveTime: '約2時間15分',
        distanceKm: 130,
        bortle: 'Bortle 3–4',
        highlight: '標高が高く関東の霞を抜けやすく、富士山と天の川を同時に狙える定番撮影地。',
      },
      {
        name: '神津島（東京都・星空保護区）',
        direction: '南',
        driveTime: '高速ジェット船 約3時間45分',
        distanceKm: 178,
        bortle: 'Bortle 2',
        highlight: '国際ダークスカイ協会認定の星空保護区。東京都内でありながら外洋の漆黒の夜空を体験可能。',
      },
    ],
  },
  {
    slug: 'yokohama',
    jaName: '横浜',
    prefecture: '神奈川県',
    areaLabel: '関東',
    bestMonths: '11月〜3月（冬の澄んだ空）・5月〜8月（伊豆・朝霧高原の天の川）',
    canSeeFromCity:
      'みなとみらいや臨海部の照明により市内は Bortle 9 ですが、月・主要惑星やオリオン座など明るい星座は晴れた夜に確認できます。',
    localConditions:
      '東京都心に比べて東名・小田原厚木道路経由で箱根・伊豆・富士西麓へアクセスしやすいのが強みです。南方向の相模湾・駿河湾側は光害が少なく、夏の天の川中心部を狙いやすい条件です。',
    escapeSpots: [
      {
        name: '城ヶ島・三浦半島南端',
        direction: '南',
        driveTime: '約1時間',
        distanceKm: 52,
        bortle: 'Bortle 4–5',
        highlight: '南側に外洋が開けており、横浜から最短で天の川方向（南東〜南）の視界を確保可能。',
      },
      {
        name: '西伊豆スカイライン・達磨山（静岡県）',
        direction: '南西',
        driveTime: '約1時間50分',
        distanceKm: 115,
        bortle: 'Bortle 3–4',
        highlight: '標高約900mの稜線から駿河湾と富士山の向こうに広がる星空を一望。',
      },
      {
        name: '朝霧高原（静岡県富士宮市）',
        direction: '西',
        driveTime: '約1時間55分',
        distanceKm: 125,
        bortle: 'Bortle 3',
        highlight: '富士山が東京湾側の光害を遮る標高850mの高原。夏の天の川・流星群の定番地。',
      },
    ],
  },
  {
    slug: 'osaka',
    jaName: '大阪',
    prefecture: '大阪府',
    areaLabel: '関西',
    bestMonths: '10月〜3月（乾燥した秋〜冬）・4月〜8月（紀伊半島の天の川）',
    canSeeFromCity:
      '大阪市内・ベイエリアは光害が強く（Bortle 9）、肉眼では月・惑星と主な1〜2等星に限られます。天の川には奈良東部や和歌山南部への移動が必須です。',
    localConditions:
      '大阪の真南に紀伊山地がそびえるため、南へ抜けるほど都市光が山並みに遮られ、太平洋側では天の川中心部（いて座方向）に光害のほとんどない南天が広がります。',
    escapeSpots: [
      {
        name: '曽爾高原（奈良県曽爾村）',
        direction: '東',
        driveTime: '約1時間45分',
        distanceKm: 85,
        bortle: 'Bortle 4',
        highlight: '大阪・京都から日帰りしやすい開けたススキ高原。秋〜冬の星空観望に人気。',
      },
      {
        name: '大台ヶ原（奈良・三重県境）',
        direction: '南東',
        driveTime: '約2時間45分',
        distanceKm: 135,
        bortle: 'Bortle 2–3',
        highlight: '標高1,600mの本格暗空スポット。晴れれば関西トップクラスの透明度。',
      },
      {
        name: '串本・潮岬（和歌山県）',
        direction: '南',
        driveTime: '約3時間',
        distanceKm: 210,
        bortle: 'Bortle 2–3',
        highlight: '本州最南端。南側が完全な太平洋のため、夏の天の川アーチが水平線からくっきり昇る。',
      },
    ],
  },
  {
    slug: 'kyoto',
    jaName: '京都',
    prefecture: '京都府',
    areaLabel: '関西',
    bestMonths: '10月〜3月（澄んだ乾季）・4月〜8月（京都北部・奥琵琶湖の天の川）',
    canSeeFromCity:
      '京都市街地は盆地内に都市光がこもるため月・惑星・明るい星座中心ですが、北側の山地を越えると光害が一気に減ります。',
    localConditions:
      '京都は北上して美山・丹後半島・奥琵琶湖方面へ向かうと、大阪・京都の光害ドームを山並みで背後に隠せるため、日帰りでも Bortle 3 クラスの夜空に届きます。',
    escapeSpots: [
      {
        name: '美山かやぶきの里周辺（南丹市）',
        direction: '北北西',
        driveTime: '約1時間15分',
        distanceKm: 58,
        bortle: 'Bortle 3–4',
        highlight: '山に囲まれた盆地が京都市街の光害を遮蔽。平日の夜でも行きやすい暗空エリア。',
      },
      {
        name: '奥琵琶湖・マキノ高原（滋賀県）',
        direction: '北東',
        driveTime: '約1時間30分',
        distanceKm: 85,
        bortle: 'Bortle 3–4',
        highlight: '湖面と星空のリフレクションを狙える開放的な北湖エリア。',
      },
      {
        name: '丹後半島・経ヶ岬（京丹後市）',
        direction: '北西',
        driveTime: '約2時間15分',
        distanceKm: 145,
        bortle: 'Bortle 2–3',
        highlight: '日本海に突き出た最北端。北・西方向の水平線が真っ暗で星景写真に最適。',
      },
    ],
  },
  {
    slug: 'kobe',
    jaName: '神戸',
    prefecture: '兵庫県',
    areaLabel: '関西',
    bestMonths: '10月〜3月（秋〜冬の晴天）・4月〜8月（淡路島・西播磨の天の川）',
    canSeeFromCity:
      '六甲山と大阪湾に挟まれた市街地は Bortle 9 の光害がありますが、明石海峡大橋や中国道を使えば1時間強で暗い空へ抜けられます。',
    localConditions:
      '六甲山系を北へ越えるか淡路島南部へ渡ると大阪湾の光害ドームから一気に距離を取れます。兵庫県西部の佐用町周辺は国内屈指の公開天文台があるほど空の暗さに定評があります。',
    escapeSpots: [
      {
        name: '猪名川天文台・丹波篠山高原',
        direction: '北',
        driveTime: '約1時間10分',
        distanceKm: 62,
        bortle: 'Bortle 4',
        highlight: '六甲山北側で気軽にアクセスできる高原エリア。流星群や惑星観望向き。',
      },
      {
        name: '淡路島南岸（南あわじ市）',
        direction: '南西',
        driveTime: '約1時間15分',
        distanceKm: 90,
        bortle: 'Bortle 3–4',
        highlight: '紀伊水道に開けた南天で、春〜夏の天の川中心部が見やすいロケーション。',
      },
      {
        name: '兵庫県立大学 西はりま天文台周辺（佐用町）',
        direction: '西北西',
        driveTime: '約1時間45分',
        distanceKm: 120,
        bortle: 'Bortle 3',
        highlight: '公開望遠鏡「なゆた」を擁する本格暗空地帯。肉眼でも天の川の濃淡が明瞭。',
      },
    ],
  },
  {
    slug: 'nagoya',
    jaName: '名古屋',
    prefecture: '愛知県',
    areaLabel: '中部・東海',
    bestMonths: '10月〜3月（冬の晴天率が高い）・5月〜8月（阿智村・茶臼山の天の川）',
    canSeeFromCity:
      '濃尾平野の広大な光害（Bortle 9）により市内では月・惑星と1等星中心ですが、中央道で北東へ向かうと日本屈指の星空エリアに直結します。',
    localConditions:
      '名古屋は中央自動車道1本で長野県阿智村や奥三河の標高1,000m超エリアへ1時間半前後で到達できるため、大都市圏の中でも天の川遠征のコスパが非常に高い立地です。',
    escapeSpots: [
      {
        name: '阿智村・ヘブンスそのはら（長野県）',
        direction: '北東',
        driveTime: '約1時間35分',
        distanceKm: 110,
        bortle: 'Bortle 3',
        highlight: '「日本一の星空」として全国的に有名な標高1,400mの高原ナイトツアー拠点。',
      },
      {
        name: '茶臼山高原（愛知・長野県境）',
        direction: '東北東',
        driveTime: '約1時間45分',
        distanceKm: 105,
        bortle: 'Bortle 3–4',
        highlight: '愛知県最高峰（標高1,415m）の開けた高原。濃尾平野の霞を抜けて視界良好。',
      },
      {
        name: '白川郷・乗鞍高原エリア（岐阜県）',
        direction: '北',
        driveTime: '約2時間30分',
        distanceKm: 165,
        bortle: 'Bortle 2–3',
        highlight: '北アルプスの山々に囲まれ、光害が極めて少ない本格星景撮影エリア。',
      },
    ],
  },
  {
    slug: 'shizuoka',
    jaName: '静岡',
    prefecture: '静岡県',
    areaLabel: '中部・東海',
    bestMonths: '10月〜3月（冬の太平洋側晴天）・5月〜8月（朝霧高原・伊豆の天の川）',
    canSeeFromCity:
      '静岡市街では明るい惑星や冬の1等星が中心ですが、車で1時間圏内に富士山麓・南アルプス麓・太平洋の岬が揃う恵まれた環境です。',
    localConditions:
      '太平洋側の静岡は11月〜2月の晴天率が全国トップクラス。冬の乾燥した空気のもとでは富士山とオリオン座・冬の大三角の撮影条件が抜群です。',
    escapeSpots: [
      {
        name: '朝霧高原（富士宮市）',
        direction: '北東',
        driveTime: '約1時間10分',
        distanceKm: 65,
        bortle: 'Bortle 3',
        highlight: '富士山を前景にした天の川・星景撮影の国内屈指の名所。',
      },
      {
        name: '御前崎・南伊豆（石廊崎周辺）',
        direction: '南南西・南東',
        driveTime: '約1時間15分',
        distanceKm: 68,
        bortle: 'Bortle 3',
        highlight: '南側が完全な太平洋のため、夏場の天の川中心部と水平線がクリアに抜ける。',
      },
      {
        name: '寸又峡・井川高原（南アルプス麓）',
        direction: '北北西',
        driveTime: '約1時間35分',
        distanceKm: 75,
        bortle: 'Bortle 2–3',
        highlight: '深い山間部が駿河湾側の都市光を完全に遮断する Bortle 2〜3 の暗空。',
      },
    ],
  },
  {
    slug: 'sapporo',
    jaName: '札幌',
    prefecture: '北海道',
    areaLabel: '北海道',
    bestMonths: '5月〜10月（梅雨がなく夏〜秋が好条件）・冬は道東エリアが快晴率高',
    canSeeFromCity:
      '札幌中心部は Bortle 8 の光害がありますが、周囲に大都市が連続していないため、車で1時間走るだけで満天の天の川が見られます。',
    localConditions:
      '本州と違い本格的な梅雨がないため、6月〜8月の天の川シーズンとペルセウス座流星群の晴天期待値が高いのが大きな魅力。冬は日本海側の降雪が増えますが、十勝・釧路方面は晴天率が極めて高くなります。',
    escapeSpots: [
      {
        name: '支笏湖・美笛峠',
        direction: '南',
        driveTime: '約1時間',
        distanceKm: 55,
        bortle: 'Bortle 3–4',
        highlight: '札幌から最短でアクセスできるカルデラ湖。無風夜は湖面に星が映り込む。',
      },
      {
        name: '美瑛・十勝岳望岳台周辺',
        direction: '東北東',
        driveTime: '約2時間15分',
        distanceKm: 155,
        bortle: 'Bortle 2–3',
        highlight: '丘陵地帯と十勝岳連峰を前景に、北海道らしいスケール感の天の川を撮影可能。',
      },
      {
        name: '摩周湖・弟子屈エリア（道東）',
        direction: '東',
        driveTime: '約4時間30分',
        distanceKm: 335,
        bortle: 'Bortle 1–2',
        highlight: '日本最暗クラスのカルデラ展望台。秋〜冬の乾燥期は星がこぼれ落ちるほどの透明度。',
      },
    ],
  },
  {
    slug: 'sendai',
    jaName: '仙台',
    prefecture: '宮城県',
    areaLabel: '東北',
    bestMonths: '9月〜11月（秋の澄んだ空）・4月〜6月（蔵王・磐梯の天の川）',
    canSeeFromCity:
      '仙台市街は Bortle 8 ですが、東北は人口密度が低いため、西の奥羽山脈や東の三陸海岸へ1時間強走れば Bortle 2〜3 の本格的な暗空に到達します。',
    localConditions:
      '冬でも太平洋側の仙台平野は比較的晴れ間が多く、春〜秋は蔵王エコーラインや磐梯吾妻スカイラインなど標高1,600m級の山岳道路から雲海の上の星空を楽しめます。',
    escapeSpots: [
      {
        name: '蔵王エコーライン・御釜周辺（標高1,600m）',
        direction: '南西',
        driveTime: '約1時間15分',
        distanceKm: 62,
        bortle: 'Bortle 3',
        highlight: '4月下旬〜11月初旬に開通する高標高エリア。平野部の霞を抜けたクリアな夜空。',
      },
      {
        name: '牡鹿半島・金華山対岸',
        direction: '東',
        driveTime: '約1時間40分',
        distanceKm: 95,
        bortle: 'Bortle 2–3',
        highlight: '太平洋に開けた東・南の水平線から昇る夏の天の川が絶景。',
      },
      {
        name: '磐梯吾妻スカイライン・浄土平（福島県）',
        direction: '南南西',
        driveTime: '約1時間50分',
        distanceKm: 115,
        bortle: 'Bortle 2',
        highlight: '標高1,600mに天文台を併設する東北屈指の星空聖地。',
      },
    ],
  },
  {
    slug: 'fukuoka',
    jaName: '福岡',
    prefecture: '福岡県',
    areaLabel: '九州',
    bestMonths: '10月〜3月（秋〜冬の晴天）・4月〜8月（阿蘇・くじゅうの天の川）',
    canSeeFromCity:
      '博多・天神エリアは光害が強く（Bortle 8–9）月・惑星中心ですが、車で45分の糸島や2時間の阿蘇・くじゅう連山で九州最高峰の星空が広がります。',
    localConditions:
      '6〜7月の梅雨期は雨が多いものの、秋の高気圧や冬〜春の晴れ間には空気が澄み渡ります。阿蘇外輪山は標高1,000m前後の草原が広がり、360度のパノラマ星空が楽しめます。',
    escapeSpots: [
      {
        name: '糸島半島（芥屋・二見ヶ浦周辺）',
        direction: '西',
        driveTime: '約45分',
        distanceKm: 35,
        bortle: 'Bortle 4–5',
        highlight: '福岡市内から最も近い海辺の星空スポット。玄界灘に沈む夕景から夜空へ連続観望。',
      },
      {
        name: '平尾台カルスト高原（北九州市）',
        direction: '東北東',
        driveTime: '約1時間15分',
        distanceKm: 75,
        bortle: 'Bortle 4',
        highlight: '石灰岩の草原が広がる開放的な高台。流星群シーズンに人気。',
      },
      {
        name: '阿蘇・くじゅう高原（草千里・大観峰）',
        direction: '南南東',
        driveTime: '約2時間',
        distanceKm: 130,
        bortle: 'Bortle 2–3',
        highlight: '九州を代表する Bortle 2〜3 の大草原。天の川中心部が圧倒的な迫力で浮かび上がる。',
      },
    ],
  },
  {
    slug: 'hiroshima',
    jaName: '広島',
    prefecture: '広島県',
    areaLabel: '中国',
    bestMonths: '10月〜3月（瀬戸内海の晴天）・5月〜8月（中国山地の天の川）',
    canSeeFromCity:
      '広島市街地は Bortle 8–9 ですが、瀬戸内気候で年間晴天日数が多く、北の中国山地や東の岡山県美星町へ1時間半前後で極上の暗空に届きます。',
    localConditions:
      '瀬戸内海側は全国的にも降水量が少なく晴天率が高いのが魅力。車で約1時間半の岡山県井原市美星町は、アジア初の国際認定「星空保護区（コミュニティ部門）」です。',
    escapeSpots: [
      {
        name: '八幡高原・芸北エリア（北広島町）',
        direction: '北北西',
        driveTime: '約1時間15分',
        distanceKm: 72,
        bortle: 'Bortle 3',
        highlight: '標高800mの高原盆地で瀬戸内沿岸の光害を遮蔽。日帰り天の川観望に最適。',
      },
      {
        name: '美星町（岡山県井原市・星空保護区）',
        direction: '東',
        driveTime: '約1時間35分',
        distanceKm: 115,
        bortle: 'Bortle 3',
        highlight: 'アジア初のIDA星空保護区認定地。光害防止条例により守られた美しい夜空と天文台。',
      },
      {
        name: '道後山・比婆道後帝釈高原',
        direction: '北東',
        driveTime: '約2時間',
        distanceKm: 125,
        bortle: 'Bortle 2–3',
        highlight: '標高1,200mの中国山地稜線。360度視界が開け流星群や全天星景に抜群。',
      },
    ],
  },
  {
    slug: 'kanazawa',
    jaName: '金沢',
    prefecture: '石川県',
    areaLabel: '北陸',
    bestMonths: '5月〜10月（北陸の晴天シーズン・冬は降雪と雲が多い）',
    canSeeFromCity:
      '金沢市街地は Bortle 8 ですが、南の白山麓や北の能登半島、さらに福井県大野市の星空保護区へ1時間強で移動できる恵まれた立地です。',
    localConditions:
      '北陸の冬（12月〜2月）は日本海側の雲と雪が多いため、観望のベストは5月〜10月。夏〜秋の快晴夜には白山麓や能登の海辺で澄み渡った天の川が広がります。',
    escapeSpots: [
      {
        name: '白山麓・一里野高原',
        direction: '南南東',
        driveTime: '約1時間15分',
        distanceKm: 65,
        bortle: 'Bortle 2–3',
        highlight: '白山連峰の山懐に抱かれた暗空エリア。沿岸部の光害から完全に隔離される。',
      },
      {
        name: '六呂師高原（福井県大野市・星空保護区）',
        direction: '南',
        driveTime: '約1時間40分',
        distanceKm: 105,
        bortle: 'Bortle 2–3',
        highlight: 'アジア初のアーバン・ナイトスカイプレイス認定地。広大な牧草地と満天の星。',
      },
      {
        name: '能登半島先端（禄剛崎・見附島周辺）',
        direction: '北北東',
        driveTime: '約2時間',
        distanceKm: 125,
        bortle: 'Bortle 2–3',
        highlight: '三方を日本海に囲まれた漆黒の水平線。人工光の極めて少ない海岸星景。',
      },
    ],
  },
  {
    slug: 'nagano',
    jaName: '長野',
    prefecture: '長野県',
    areaLabel: '甲信越',
    bestMonths: '5月〜11月（高標高の澄んだ大気と鮮明な天の川）',
    canSeeFromCity:
      '長野市は標高370mの盆地にあり大都市圏より光害が控えめ（Bortle 7–8）。車で45分〜1時間半で標高1,200〜2,100m級の日本屈指の星空高原へ到達できます。',
    localConditions:
      '内陸の高標高エリアは湿気が少なく大気の透明度が抜群。秋〜冬の早朝に盆地霧が発生しても、志賀高原や美ヶ原など標高1,500m以上へ上がれば雲海の上で満天の星が広がります。',
    escapeSpots: [
      {
        name: '戸隠高原・鏡池',
        direction: '北西',
        driveTime: '約45分',
        distanceKm: 28,
        bortle: 'Bortle 3',
        highlight: '長野市街から45分で標高1,200mへ。戸隠連峰と星空の静謐なリフレクション。',
      },
      {
        name: '志賀高原・横手山周辺（標高2,100m）',
        direction: '東北東',
        driveTime: '約1時間15分',
        distanceKm: 55,
        bortle: 'Bortle 2–3',
        highlight: '日本最高地点の国道沿い。下界の雲と光害を見下ろす極上の透明度。',
      },
      {
        name: '美ヶ原高原（標高2,000m）',
        direction: '南',
        driveTime: '約1時間40分',
        distanceKm: 85,
        bortle: 'Bortle 2',
        highlight: '360度開けた日本有数の星景メッカ。肉眼でも天の川の暗黒帯がくっきり。',
      },
    ],
  },
  {
    slug: 'niigata',
    jaName: '新潟',
    prefecture: '新潟県',
    areaLabel: '甲信越・北陸',
    bestMonths: '5月〜10月（夏〜秋の晴天夜・冬は雪雲が多い）',
    canSeeFromCity:
      '新潟市街地は Bortle 8 ですが、西の日本海側や南の魚沼・妙高エリアへ出ると人工光が急減し、Bortle 2〜3 の豊かな星空が広がります。',
    localConditions:
      '12月〜3月は日本海側の季節風による雲や雪が多い一方、5月〜10月は晴天率が上がり、特に夏〜秋の妙高笹ヶ峰高原や魚沼の山間部は圧巻の暗さです。',
    escapeSpots: [
      {
        name: '弥彦山スカイライン・日本海沿岸',
        direction: '南西',
        driveTime: '約1時間',
        distanceKm: 48,
        bortle: 'Bortle 4',
        highlight: '日本海側の暗い西空が開けており、新潟市から気軽に星空観望が可能。',
      },
      {
        name: '魚沼・只見方面の山間高原',
        direction: '南',
        driveTime: '約1時間50分',
        distanceKm: 120,
        bortle: 'Bortle 2',
        highlight: '人口密度が極めて低い越後の山間部。本州でも屈指の Bortle 2 暗空。',
      },
      {
        name: '妙高・笹ヶ峰高原（標高1,300m）',
        direction: '南南西',
        driveTime: '約2時間10分',
        distanceKm: 145,
        bortle: 'Bortle 2–3',
        highlight: 'ブナ林と牧草地に囲まれた高標高スポット。夏の天の川撮影に大人気。',
      },
    ],
  },
  {
    slug: 'kagoshima',
    jaName: '鹿児島',
    prefecture: '鹿児島県',
    areaLabel: '九州',
    bestMonths: '10月〜3月（冬の澄んだ南天）・4月〜8月（高く昇る夏の天の川）',
    canSeeFromCity:
      '鹿児島市街は Bortle 8 ですが、北緯31.6°と低緯度なため夏の天の川中心部が高く昇り、冬にはカノープスも狙いやすい好立地です。',
    localConditions:
      '桜島の降灰風向きを事前確認しておくと光学機器の保護に役立ちます。霧島えびの高原や佐多岬まで足を延ばせば、九州本土最暗クラスの太平洋・火山高原の夜空が広がります。',
    escapeSpots: [
      {
        name: '指宿・長崎鼻・開聞岳周辺',
        direction: '南',
        driveTime: '約1時間20分',
        distanceKm: 62,
        bortle: 'Bortle 3',
        highlight: '開聞岳のシルエットと南天の天の川・カノープスを同時に狙える絶景地。',
      },
      {
        name: '霧島・えびの高原（標高1,200m）',
        direction: '北北東',
        driveTime: '約1時間25分',
        distanceKm: 75,
        bortle: 'Bortle 2–3',
        highlight: '錦江湾の湿気と都市光を抜けた火山高原。視界が広く天体写真家に人気。',
      },
      {
        name: '佐多岬（大隅半島最南端）',
        direction: '南',
        driveTime: '約2時間20分',
        distanceKm: 115,
        bortle: 'Bortle 2',
        highlight: '九州本土最南端。南側に人工光が一切ない太平洋の漆黒の空。',
      },
    ],
  },
  {
    slug: 'naha',
    jaName: '那覇・沖縄',
    prefecture: '沖縄県',
    areaLabel: '沖縄',
    bestMonths: '6月下旬〜10月（梅雨明け後の安定した夏空と天頂付近の天の川）',
    canSeeFromCity:
      '那覇市街地は Bortle 8 ですが、北緯26.2°の低緯度のため春には南十字星が南の水平線上に姿を見せ、夏は天の川中心部が頭上高く通過します。',
    localConditions:
      '沖縄は6月中旬〜下旬に本州より早く梅雨明けするため、7月〜10月は台風接近時を除き晴天率が高い絶好の天の川シーズン。本島北部のやんばるや八重山諸島は日本最高峰の星空保護区です。',
    escapeSpots: [
      {
        name: '古宇利島・残波岬エリア',
        direction: '北',
        driveTime: '約1時間〜1時間30分',
        distanceKm: 75,
        bortle: 'Bortle 4',
        highlight: '那覇からドライブで行きやすい海辺の星空スポット。東シナ海に沈む星々が美しい。',
      },
      {
        name: '辺戸岬・やんばる国立公園（沖縄本島北部）',
        direction: '北北東',
        driveTime: '約2時間',
        distanceKm: 115,
        bortle: 'Bortle 3',
        highlight: '那覇の光害から完全に離れた本島最北端。全天に星々が広がる本格暗空。',
      },
      {
        name: '西表石垣国立公園（日本初の星空保護区）',
        direction: '南西',
        driveTime: '飛行機 約1時間',
        distanceKm: 410,
        bortle: 'Bortle 2',
        highlight: '全88星座のうち84星座を観測できる日本初の国際認定ダークスカイパーク。',
      },
    ],
  },
];

export const JAPAN_JA_SLUGS = new Set(japanCitiesJa.map((c) => c.slug));

export function getJapanCityJaBySlug(slug: string): JapanCityJaItem | undefined {
  return japanCitiesJa.find((item) => item.slug === slug);
}
