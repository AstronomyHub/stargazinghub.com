# Off-Site Growth, ASO & Standalone Domain Playbook

This playbook is formatted as a **release-agent-ready runbook** complementing the technical SEO, GEO, and cross-site funnels implemented in `lpm.io` (`lightpollutionmap.app`) and `stargazinghub.com`.

---

## 1. App Store Optimization (ASO) Metadata — Ready to Paste

> **Rules for Release Agents (iOS App Store Connect)**:
> 1. Title (`≤30 chars`), Subtitle (`≤30 chars`), and Keywords (`≤100 chars`) are combined automatically by Apple search indexing—**never repeat the same word/token across those three fields**.
> 2. English keywords must be comma-separated with **no spaces** (e.g. `aurora,northern,lights`), singular forms only, and omit filler words (`app`, `free`, `best`).
> 3. **US Storefront Cross-Localization**: The U.S. App Store indexes both `English (U.S.)` AND `Spanish (Mexico)` (`es-MX`), effectively giving two Title/Subtitle/Keyword slots for English + Spanish high-intent terms.
> 4. **Simplified Chinese (`zh-Hans`)**: Do **NOT** change Stargazing Hub's established main Title (`天文通-星图、观星指数、极光天象、星空指南`) so existing keyword rankings stay stable; only update Subtitle & Keywords to capture `火烧云` / `朝霞晚霞`. For Compass Altimeter, keep `天文通` in the Title so brand/referral searches find it reliably while filling the remaining Chinese Title characters with high-volume terms.

---

### A. Stargazing Hub (`id1478601599` / `com.twtapp`)

#### iOS App Store Connect Localizations

| Locale | Title (`≤30`) | Subtitle (`≤30`) | Keywords (`≤100`, no duplicate tokens) |
| :--- | :--- | :--- | :--- |
| **`en-US`** *(Primary)* | `Stargazing Hub: Star Map` *(24)* | `Light Pollution, Weather, Sky` *(29)* | `aurora,northern,lights,bortle,dark,astronomy,forecast,seeing,sunset,sunrise,moon,iss,starlink,comet` *(99)* |
| **`es-MX`** *(US 2nd Slot + LATAM)* | `Stargazing Hub: Mapa Estelar` *(28)* | `Contaminación, Clima y Aurora` *(29)* | `alpenglow,golden,hour,constellation,milky,way,meteor,shower,telescope,fov,photo,identify,phase` *(94)* |
| **`zh-Hans`** *(Keep Main Title!)* | `天文通-星图、观星指数、极光天象、星空指南` *(20 — DO NOT ALTER)* | `火烧云朝霞晚霞预报、光污染地图、拍照认星、流星雨` *(24)* | `观星,星空,晚霞,朝霞,日出,日落,光污染,拍银河,暗空,月相,空间站,星链,彗星,星座,望远镜,天文摄影,视宁度,云量,红光,深空,梅西耶,星轨,日食,月食` |
| **`zh-Hant`** | `天文通 - 星圖與光害地圖` *(13)* | `火燒雲晚霞預報、觀星指數、極光與拍照認星` *(20)* | `觀星,星空,火燒雲,朝霞,日出,日落,銀河,暗空,月相,流星雨,太空站,星鏈,彗星,星座,望遠鏡,天文攝影,視寧度,雲量,紅光,深空,梅西耶,天氣預報` |
| **`ja`** | `Stargazing Hub: 星図・光害マップ` *(25)* | `星空予報・オーロラ・夕焼け・星座認識` *(19)* | `天体観測,プラネタリウム,朝焼け,マジックアワー,天の川,月齢,流星群,彗星,ISS,スターリンク,天体写真,シーイング,雲量,星見,星空指数,望遠鏡,赤道儀` |
| **`de`** | `Stargazing Hub: Sternkarte` *(26)* | `Lichtverschmutzung & Wetter` *(27)* | `sternenhimmel,astronomie,polarlicht,abendrot,sonnenuntergang,milchstraße,mond,komet,iss,starlink` *(97)* |
| **`fr`** | `Stargazing Hub: Carte du Ciel` *(29)* | `Pollution Lumineuse & Météo` *(27)* | `étoiles,astronomie,aurore,coucher,soleil,voie,lactée,lune,comète,iss,starlink,météores,télescope` *(98)* |
| **`es-ES`** | `Stargazing Hub: Mapa Estelar` *(28)* | `Contaminación Lumínica, Clima` *(29)* | `estrellas,astronomía,aurora,atardecer,amanecer,vía,láctea,luna,cometa,iss,starlink,meteoros,cielo` *(99)* |
| **`ko`** | `Stargazing Hub: 별자리·광공해 지도` *(25)* | `천문 날씨, 오로라, 노을, 사진 별 찾기` *(22)* | `밤하늘,관측,일출,일몰,은하수,달위상,유성우,혜성,국제우주정거장,스타링크,천체사진,망원경,시상,구름,별보기,천문학,성도,적색모드` |

#### Google Play Console (`com.twtapp`)
- **English (`en-US`)**:
  - **Title (`28/30`)**: `Stargazing Hub: Star Sky Map`
  - **Short Description (`79/80`)**: `Light pollution map, astro weather, sunset glow, aurora alerts & photo solver.`
  - **Long Description Priority Keywords (first 200 words)**: `light pollution map`, `Bortle scale`, `astronomy weather forecast`, `stargazing index`, `seeing & transparency`, `sunset & sunrise glow forecast`, `alpenglow / fire clouds`, `AR star map`, `identify stars from photo`, `aurora forecast`, `ISS & Starlink tracker`, `comet tracker`, `Messier & NGC`, `red light mode`, `astrophotography FOV`.
- **Screenshot 1–3 Storyboard**:
  1. `Find Dark Skies (Bortle Map)` — Light Pollution + Milky Way Map
  2. `Clear Sky & Sunset Glow` — Stargazing Index + Seeing + Sunrise/Sunset Glow
  3. `Identify Stars From Any Photo` — Local Sky Recognition -> Star Chart

---

### B. Compass Altimeter: Sun & Moon (`id6752685064` / `com.knockdream.compass`)

> **Positioning**: Outdoor hiking altimeter/barometer + landscape photography golden-hour & sun/moon light planner. In `zh-Hans` / `zh-Hant`, **keep `天文通` in the Title** (dropping only low-search filler words like `出品`) so users searching `天文通` or `天文通 指南针` still find it immediately while capturing high-volume elevation/barometer searches.

#### iOS App Store Connect Localizations

| Locale | Title (`≤30`) | Subtitle (`≤30`) | Keywords (`≤100`, no duplicate tokens) |
| :--- | :--- | :--- | :--- |
| **`en-US`** *(Primary)* | `Compass Altimeter: Sun & Moon` *(29)* | `Elevation, Barometer, Hiking` *(28)* | `altitude,meter,gps,pressure,true,north,magnetic,golden,hour,blue,sunrise,sunset,moonrise,offline` *(96)* |
| **`es-MX`** *(US 2nd Slot + LATAM)* | `Brújula Altímetro: Sol y Luna` *(29)* | `Elevación GPS y Barómetro` *(25)* | `height,above,sea,level,azimuth,shadow,direction,photography,trail,mountain,camping,widget,altura` *(96)* |
| **`zh-Hans`** *(Keep `天文通`)* | `海拔指南针：实时高度气压计、日月银河、黄金时刻 - 天文通` *(29)* | `户外登山徒步离线海拔表·真北罗盘·日出日落小组件` *(24)* | `高反,高原,露营,日照金山,蓝调,磁北,经纬度,无网,方位角,gps,观星,测量,天气,气压,指南,探险,摄影,月亮,月相,海拔高度` |
| **`zh-Hant`** *(Keep `天文通`)* | `海拔指南針：即時高度氣壓計、日月銀河、黃金時刻 - 天文通` *(29)* | `登山健行百岳離線海拔表·真北羅盤·日出日落小工具` *(24)* | `海拔表,高山,露營,藍調,磁北,經緯度,無網,方位角,gps,觀星,測量,氣壓,指南,探險,風景攝影,月亮,月相,高度計` |
| **`ja`** | `高度計コンパス：気圧・太陽と月` *(15)* | `登山GPS標高・真北・マジックアワー` *(17)* | `高度,標高,気圧計,方位磁石,オフライン,ハイキング,トレッキング,日の出,日の入,月の出,風景写真,ゴールデンアワー,緯度経度,ウィジェット` |
| **`de`** | `Kompass & Höhenmesser: GPS` *(26)* | `Barometer, Sonne & Wandern` *(26)* | `höhe,luftdruck,nord,magnetisch,goldene,stunde,sonnenaufgang,sonnenuntergang,mond,offline,berg,foto` *(98)* |
| **`fr`** | `Boussole Altimètre GPS` *(22)* | `Baromètre, Soleil, Lune, Rando` *(30)* | `altitude,pression,nord,vrai,heure,dorée,lever,coucher,randonnée,montagne,photo,hors,ligne,widget` *(95)* |

#### Google Play Console (`com.knockdream.compass`)
- **English (`en-US`)**:
  - **Title (`29/30`)**: `Compass Altimeter: Sun & Moon`
  - **Short Description (`78/80`)**: `Offline GPS elevation, barometer, true north compass & golden hour sun tracker.`
  - **Long Description Priority Keywords**: `GPS altimeter`, `barometric pressure`, `current elevation`, `true north vs magnetic north`, `offline hiking compass`, `golden hour & blue hour`, `sun & moon azimuth`, `landscape photography`, `home screen widgets`.

---

### C. High-ROI Store Tactics (In-App Events & Review Velocity)
1. **App Store In-App Events (Stargazing Hub)**: Schedule free events 7–14 days before major meteor showers (Perseids, Geminids), bright comets, lunar eclipses, or aurora storms. Apple indexes Event Titles & Short Descriptions separately in search and doubles your search result footprint.
2. **High-Intent Review Prompts (`SKStoreReviewController` / Google Play In-App Review)**:
   - **Stargazing Hub**: trigger immediately after a successful **Sky Photo Recognition** solve or saving an observing site after checking the **Stargazing Index**.
   - **Compass Altimeter**: trigger after setting a **Base Point** for ascent tracking or pinning a **Sun/Moon Widget**.
   - **Target**: Push US, JP, DE, FR, ES ratings from `<15` reviews to `30–50+` five-star reviews per storefront.

---

## 2. Third-Party Authority & AI Citation Seeding

Search engines and AI assistants (ChatGPT, Perplexity, Google AI Overviews) weight third-party directories and communities heavily when answering *"best stargazing app"* or *"how to identify stars from a photo"*.

1. **Software Alternative Directories**
   - **AlternativeTo**: Submit `Stargazing Hub` as an alternative to *Stellarium*, *Star Walk 2*, *SkyView*, and *Clear Outside*. Submit `Compass Altimeter: Sun & Moon` as an alternative to *PhotoPills*, *Sun Surveyor*, and *My Altitude*.
   - **Product Hunt / SaaSHub**: Launch a "2026 Dark-Sky & Field Toolkit" update highlighting on-device sky photo recognition + sunset/sunrise glow forecast + `lightpollutionmap.app` handoff.
2. **Community Distribution (Value-First, Never Spam)**
   - **Reddit**: `r/astronomy`, `r/stargazing`, `r/astrophotography`, `r/AskAstrophotography`, `r/LandscapePhotography`, `r/hiking`. Share the free web tools (`lightpollutionmap.app/astrophotography-exposure-calculator/`, `lightpollutionmap.app/dark-sky-places/`, `stargazinghub.com/compass-altimeter/tools/`) and mention the matching mobile app in one natural closing line.
   - **Cloudy Nights / AstroBin / 小红书 / B站 / 知乎**: Publish seasonal guides 3–5 days before major meteor showers (Perseids, Geminids), bright comets, high-probability sunset fire clouds (火烧云), or alpenglow mountain travel peaks.
3. **Micro-Creator Press Kit Outreach**
   - Target 20–30 astro/landscape YouTubers and bloggers (10k–100k subscribers) using your existing media kit at `https://stargazinghub.com/press/` plus `https://stargazinghub.com/compare/identify-stars-from-photo/` and 3–5 Pro promo codes.

---

## 3. Spinning Compass Altimeter Onto a Standalone Domain Later

`/compass-altimeter/tools/` and `src/utils/outdoor-astronomy.ts` are intentionally decoupled from Stargazing Hub's astronomy UI so you can lift them onto a dedicated domain (e.g., `altitudetool.app` or `compassaltimeter.app`) once search traffic validates the niche:

1. **Copy cleanly**: Move `src/utils/outdoor-astronomy.ts`, `src/utils/outdoor-astronomy.test.ts`, `src/components/CompassFieldTools.astro`, `src/components/CompassLanding.astro`, `src/data/compassContent.ts`, `src/data/compassExtras.ts`, and `public/compass/*` into the new repo.
2. **Expand high-volume web tools on the new domain**:
   - "What is my altitude / elevation?" (geolocation + map click DEM lookup)
   - Magnetic declination & true-north calculator (IGRF/WMM model)
   - Mountain pass & trekking elevation lookup pages
3. **Preserve SEO equity via 301 Redirects**:
   - In `stargazinghub.com/public/_redirects` (Cloudflare Pages):
     ```
     /compass-altimeter/ https://YOUR_NEW_DOMAIN/ 301
     /compass-altimeter/tools/ https://YOUR_NEW_DOMAIN/tools/ 301
     /:lang/compass-altimeter/ https://YOUR_NEW_DOMAIN/:lang/ 301
     ```
   - Update `GoldenHourCta.astro`, `EcosystemAppCta.astro`, and `knowledge/site.json` in `lpm.io` to point directly to the new domain.

---

## 4. Dec 2026 Retrospective Action Items (For Release Agents)

Live App Store Connect audit (`2026-12-07`) showed:
- `Stargazing Hub` (`1478601599`) already shipped the updated ASO copy across `en-US`, `es-MX`, `zh-Hans`, `zh-Hant`, `ja`, `de-DE`, `fr-FR`, `es-ES`, and `ko`—driving **+33.0% overseas downloads** and **+47.5% overseas search impressions** (9d post-launch vs 9d pre-launch). However, `en-GB`, `en-AU`, `en-CA`, and `it` remained on legacy copy even as GB (+29%), AU (+83%), and CA (+77%) grew rapidly.
- `Compass Altimeter` (`6752685064`, v`1.5.5`) has **not** shipped Section 1.B yet, and suffers from a **5.1% Web-Referrer conversion rate** (`156 PV → 8 downloads`) and only 15 total reviews (latest `2026-10-17`).

### Missing `Stargazing Hub` (`1478601599`) App Store Localizations

| Locale | Title (`≤30`) | Subtitle (`≤30`) | Keywords (`≤100`, comma-separated) |
| :--- | :--- | :--- | :--- |
| **`en-GB`** | `Stargazing Hub: Star Map` *(24)* | `Light Pollution, Weather, Sky` *(29)* | `aurora,northern,lights,bortle,dark,astronomy,forecast,seeing,sunset,sunrise,moon,iss,starlink,comet` *(99)* |
| **`en-AU`** | `Stargazing Hub: Star Map` *(24)* | `Milky Way, Weather, Dark Sky` *(28)* | `aurora,southern,lights,bortle,astronomy,forecast,seeing,sunset,sunrise,moon,iss,starlink,comet` *(95)* |
| **`en-CA`** | `Stargazing Hub: Star Map` *(24)* | `Aurora, Light Pollution, Sky` *(28)* | `northern,lights,bortle,dark,astronomy,forecast,seeing,sunset,sunrise,moon,iss,starlink,comet` *(93)* |
| **`it`** | `Stargazing Hub: Mappa Stelle` *(28)* | `Meteo Astronomica e Aurore` *(26)* | `inquinamento,luminoso,bortle,stelle,tramonto,alba,via,lattea,luna,cometa,iss,starlink,meteore` *(94)* |

### Published In-App Event (`1478601599`) — Geminids 2026

App Store Connect already lists `Geminids Meteor Shower 2026` as published. It runs from December 10 through December 17 UTC and covers the December 14 peak. Use this event in the release handoff. [App Store event](https://apps.apple.com/app/id1478601599?eventid=6839949015)

### Compass Altimeter (`6752685064`) Immediate Release Checklist
1. Ship **all 7 localized App Store updates from Section 1.B** (`en-US`, `es-MX`, `zh-Hans` keeping `天文通`, `zh-Hant`, `ja`, `de-DE`, `fr-FR`).
2. Add **2 localized tools pages** (`/ja/compass-altimeter/tools/` and `/de/compass-altimeter/tools/`) — **DONE in repo**.
3. Fix the **5.1% storefront conversion bottleneck**: make Screenshot 1–3 show live elevation + sunrise/alpenglow azimuth + free widget clearly, ensure pricing expectations match web CTAs, and add a non-intrusive `SKStoreReviewController` prompt when users set a base elevation point or add a widget.

---

## 5. Cross-Site Link Equity, Geminids Launch Blitz & Weekly Freshness

### 5.1 Semantic Anchor Map (`lpm.io` → `stargazinghub.com`)
When updating `lightpollutionmap.app`, always use **clean canonical URLs with zero `?utm_` query strings** on SEO cross-links:
- **Meteor Shower Calendar & Visibility pages** (`lpm.io`) → `https://stargazinghub.com/meteor-showers/` + `https://stargazinghub.com/meteor-showers/geminids/` (or locale match `/zh/`, `/zh-tw/`, `/ja/`, `/de/`, `/fr/`, `/es/`, `/ko/`) — anchor: *2027 Complete Meteor Showers Naked-Eye OHR Guide* / *Geminids 2026 vs 2027 Quantitative OHR Analysis* (**SHIPPED in `lpm.io` commit `c37f8f5`**)
- **Astrophotography Exposure Calculator** (`lpm.io`) → `https://stargazinghub.com/tools/fov-calculator/` — anchor: *Simulate camera FOV & compare 500-Rule vs NPF shutter*
- **Dark-Sky Places & Clear Sky Map** (`lpm.io`) → `https://stargazinghub.com/tools/milky-way-calendar/` + `https://stargazinghub.com/destinations/` — anchor: *Check 2026–2027 moonless Milky Way nights & 12-month dark hours*
- **Golden Hour pages** (`lpm.io`) → `https://stargazinghub.com/compass-altimeter/tools/` (clean URL, no `?utm_`) — anchor: *Check barometric elevation & Sun/Moon azimuth dial*

### 5.2 Geminids 2026 Community Posts (December 10–14)

The predicted peak is around 14:00 UTC on December 14 (25% waxing crescent setting ~20:00–21:35 local time — best Geminids until 2029, since 2027 is a 99% Full Moon and 2028 is 94%!). [International Meteor Organization’s 2026 calendar](https://www.imo.net/files/meteor-shower/cal2026.pdf#page=20)

- **Reddit (`r/astronomy` / `r/stargazing`) / Cloudy Nights** — `I modeled why Dec 14, 2026 is the best Geminids until 2029 (2026 ~99/hr vs 2027 Full Moon ~21/hr naked-eye OHR)` linking cleanly to [English Quantitative OHR Analysis](https://stargazinghub.com/meteor-showers/geminids/) and [2027 Meteor Showers Overview](https://stargazinghub.com/meteor-showers/).
- **小红书／知乎** — 以《别等明年了！用数据算完发现：12 月 14 日是 2029 年前条件最好的双子座流星雨（2026 暗空 ~99 颗/时 vs 2027 满月暴跌 80%）》为主题，引用 Bortle 2/4/6/8 肉眼实看衰减表，附 [简体中文量化分析](https://stargazinghub.com/zh/meteor-showers/geminids/)｜[2027 全年 13 场流星雨总览](https://stargazinghub.com/zh/meteor-showers/)｜[繁體中文分析](https://stargazinghub.com/zh-tw/meteor-showers/geminids/)。

### 5.3 Weekly Freshness & IndexNow Setup

1. For the first submission, verify that the production key file at `/8f4c2a9d1e7b4036a5c8f12e9d6b3401.txt` matches the copy in `public/` and that all URLs from `npm run indexnow -- --dry-run` are in the live sitemap. Run `npm run indexnow` once to notify participating search engines. [IndexNow protocol](https://www.indexnow.org/documentation)
2. In Cloudflare Pages, open `stargazinghub-com` → Settings → Build → Deploy Hooks. Use `github-weekly-freshness` on `main`, and save its URL as `CF_DEPLOY_HOOK_URL` in the GitHub repository's Actions secrets. [Cloudflare Deploy Hooks](https://developers.cloudflare.com/pages/configuration/deploy-hooks/)
3. `weekly-freshness.yml` runs every Monday at 06:00 UTC (14:00 Beijing time). It verifies the site, triggers the production build, waits for the updated public sitemap, then submits to IndexNow. For a deployment-only test, run `gh workflow run weekly-freshness.yml --ref main -f submit_indexnow=false`.
