# Multilingual website screenshots

The home tour, catalog and detail pages use `src/data/appScreens.ts`.
Match the scene and UI language. Store slot numbers change between versions.

## 4.0 series

The 2026-12-21 refresh uses the prepared 4.0.1 creative set from
`twt_flutter/output/store-4.0.1/manifest.csv`, SHA-256
`ccfb048c9f6c1960483f3c3dbac2a02caead3a55f58d2cc90d3aad5a9d0a1c0e`.
The images show existing features. This refresh does not change a download
or publish a store listing.

1. Verify the manifest, `source_sha256` and `sha256` before exporting.
   Select Apple / iPhone-69 original captures from `source` for home,
   orion, map, recognition, moon and frame. Resize 1320×2868 to 660×1434
   WebP (quality 84, smart subsampling). Do not crop or add overlays.
2. Use site locales en, zh, zh-tw, de, es, fr, it, ja, ko, nl, pl, ru.
   Their Apple locales are en-US, zh-Hans, zh-Hant, de-DE, es-ES, fr-FR,
   it, ja, ko, nl-NL, pl and ru respectively. Keep each locale under
   `public/images/app-4/{lang}/`. For a future refresh use a fresh URL
   because image responses are cached for 30 days.
3. For the extra scenes, follow the capture checklist below. The 12
   localized share and video covers are the original 1024×500 Play
   feature graphics from the same manifest. Preserve the interactive sky,
   photo comparison and demo recording.
4. The press gallery uses the captioned Play / phone / en-US `path`
   images at 1080×1920 WebP (quality 89) in manifest order. Refresh the
   README, download URLs and ZIP together with all eight images and icon.
5. Run `npm run verify`, inspect narrow and wide views, check the press
   ZIP against its source files and compare production image hashes after
   the Cloudflare Pages build on main. Keep the previous assets available
   to cached pages. Revert the website commit to roll back.

## Additional product screens

On 2026-12-21 the website received 57 more screenshots from the same
4.0.0+4000000 iPhone 18 Pro Max simulator build used for the store captures.
The app kernel hash matched the store capture record. Website captures do
not modify the store archive.

- All 12 home pages use the current Aurora screen, with its sky map entry.
  The older numbered Aurora poster survives only for cached links.
- The nine feature locales (en, zh, zh-tw, ja, de, es, fr, ko and it) also
  use five dedicated captures. Tonight's Best shows Frame → Sky Guide
  expanded at night. The other four show the meteor visibility chart,
  comet list, ISS path and polar scope respectively.
- After changing language, re-open any location-dependent screen. Wait for
  the site, data, labels and chart to agree. Reject loading states, transient
  messages, permissions, empty passes and mismatched observation sites.
  Use the full pass filter when needed and keep shadow indicators visible.
  Demo dates and forecast values are examples.
- Match the product and locale mappings in both `src/data/appScreens.ts`
  and the independent checks in `scripts/check-site.mjs`. Verify the
  content visually as well. File paths alone cannot verify an interface.
