# Off-Site Growth, ASO & Standalone Domain Playbook

This playbook complements the technical SEO, GEO, and cross-site funnels already implemented in `lpm.io` (`lightpollutionmap.app`) and `stargazinghub.com`.

---

## 1. App Store Optimization (ASO) Templates

### A. Stargazing Hub (`id1478601599` / `com.twtapp`)
- **English (US / Global)**
  - **Title (30 chars)**: `Stargazing Hub: Sky Map`
  - **Subtitle (30 chars)**: `Light Pollution, Aurora & Stars`
  - **Keywords (100 chars)**: `stargazing,star chart,bortle,astronomy weather,iss tracker,comet,sky guide,moon phase,aurora,night`
  - **Screenshot 1–3 Hook**:
    1. `Find Bortle 1–4 Dark Skies` (Light Pollution + Milky Way Map)
    2. `Know If Tonight Is Clear` (Stargazing Index + Seeing + Cloud Cover)
    3. `Identify Stars From Any Photo` (Local Sky Recognition -> Star Chart)
- **Simplified Chinese (`天文通`)**
  - **Title**: `天文通 - 星图·观星指数·光污染`
  - **Subtitle**: `天文天气预报、极光与拍照认星`
  - **Keywords**: `观星,星图,光污染地图,天文天气,拍银河,极光预报,流星雨,空间站,星链,彗星,暗空`
- **Japanese / German Priority Locales**
  - **JA**: `Stargazing Hub：星図・星空予報・光害マップ` / Keywords: `星空,天体観測,光害マップ,星座早見盤,オーロラ予報,ISS,流星群,月齢`
  - **DE**: `Stargazing Hub: Sternkarte` / Keywords: `sternkarte,lichtverschmutzung,astronomie wetter,polarlicht,komet,iss,sternenhimmel`

### B. Compass Altimeter: Sun & Moon (`id6752685064` / `com.knockdream.compass`)
Position outside astronomy as a **hiking altimeter + landscape photography light planner**:
- **English (US / Global)**
  - **Title (30 chars)**: `Compass Altimeter: Sun & Moon`
  - **Subtitle (30 chars)**: `Elevation, Barometer & Light`
  - **Keywords (100 chars)**: `altimeter,elevation,barometer,compass,true north,golden hour,sun position,hiking,gps,moonrise`
- **Simplified Chinese (`海拔指南针 · 日月轨迹`)**
  - **Title**: `海拔指南针 · 日月轨迹`
  - **Subtitle**: `户外海拔气压计与黄金时刻方位`
  - **Keywords**: `海拔表,实时海拔,气压计,指南针,真北,日月轨迹,日照金山,黄金时刻,徒步,防高反`

### C. Raising US/EU/JP App Store Review Counts
- Trigger Apple `SKStoreReviewController` / Google Play In-App Review **only after a clear win**:
  - Stargazing Hub: right after a successful **Sky Photo Recognition** solve or saving an observing location after checking the **Stargazing Index**.
  - Compass Altimeter: after the user sets a **Base Point** for ascent tracking or saves a **Sun/Moon widget**.

---

## 2. Third-Party Authority & AI Citation Seeding

Search engines and AI assistants (ChatGPT, Perplexity, Google AI Overviews) weight third-party directories and communities heavily when answering *"best stargazing app"* or *"how to identify stars from a photo"*.

1. **Software Alternative Directories**
   - **AlternativeTo**: Submit `Stargazing Hub` as an alternative to *Stellarium*, *Star Walk 2*, *SkyView*, and *Clear Outside*. Submit `Compass Altimeter: Sun & Moon` as an alternative to *PhotoPills*, *Sun Surveyor*, and *My Altitude*.
   - **Product Hunt / SaaSHub**: Launch a "2026 Dark-Sky & Field Toolkit" update highlighting on-device sky photo recognition + `lightpollutionmap.app` handoff.
2. **Community Distribution (Value-First, Never Spam)**
   - **Reddit**: `r/astronomy`, `r/stargazing`, `r/astrophotography`, `r/AskAstrophotography`, `r/LandscapePhotography`, `r/hiking`. Share the free web tools (`lightpollutionmap.app/astrophotography-exposure-calculator/`, `lightpollutionmap.app/dark-sky-places/`, `stargazinghub.com/compass-altimeter/tools/`) and mention the matching mobile app in one natural closing line.
   - **Cloudy Nights / AstroBin / 小红书 / B站 / 知乎**: Publish seasonal guides 3–5 days before major meteor showers (Perseids, Geminids), bright comets, or alpenglow mountain travel peaks.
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
