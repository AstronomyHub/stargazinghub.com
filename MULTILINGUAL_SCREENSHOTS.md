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
3. The older localized Aurora poster is preserved as `aurora-poster.webp`.
   Only this scene uses the inset store artwork layout. New Play slot 5
   shows the Orion Nebula flight. Keep the interactive sky and photo demos.
4. The press gallery uses the captioned Play / phone / en-US `path`
   images at 1080×1920 WebP (quality 89) in manifest order. Refresh the
   README, download URLs and ZIP together with all eight images and icon.
5. Run `npm run verify`, inspect narrow and wide views, check the press
   ZIP against its source files and compare production image hashes after
   the Cloudflare Pages build on main. Keep the previous assets available
   to cached pages. Revert the website commit to roll back.
