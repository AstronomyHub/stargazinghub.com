export interface BortleTargetLink {
  label: string;
  href: string;
}

export interface BortleClassProfile {
  bortle: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  label: string;
  sqmMin: number;
  sqmMax: number;
  representativeSqm: number;
  nelm: string;
  milkyWayRating: string;
  milkyWayDetail: string;
  widefieldSettings: string;
  deepSkyAdvice: string;
  targets: BortleTargetLink[];
}

export interface BortleCalculationResult {
  sqm: number;
  bortle: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  profile: BortleClassProfile;
  artificialBrightnessRatio: number;
  estimatedNelm: number;
}

export const BORTLE_PROFILES: readonly BortleClassProfile[] = [
  {
    bortle: 1,
    label: 'Excellent dark-sky site',
    sqmMin: 21.75,
    sqmMax: 22.0,
    representativeSqm: 21.9,
    nelm: '7.6–8.0',
    milkyWayRating: 'Casts diffuse shadows',
    milkyWayDetail: 'Complex dust lanes, Scorpius–Sagittarius core structure, zodiacal light, and gegenschein are obvious to the naked eye.',
    widefieldSettings: '14–24mm f/1.4–f/2.0 · 10–15s (NPF) · ISO 1600–3200 · No light-pollution filter needed.',
    deepSkyAdvice: 'Broadband RGB / LRGB shines here. 120–300s tracked sub-exposures capture faint integrated flux nebulae and dark dust.',
    targets: [
      { label: 'Milky Way Core', href: '/sky/milky-way-galactic-core/' },
      { label: 'Andromeda Galaxy (M31)', href: '/sky/andromeda-galaxy-m31/' },
      { label: 'North America Nebula (NGC 7000)', href: '/sky/north-america-nebula-ngc7000/' },
      { label: 'Rosette Nebula (NGC 2237)', href: '/sky/rosette-nebula-ngc2237/' },
    ],
  },
  {
    bortle: 2,
    label: 'Typical truly dark site',
    sqmMin: 21.5,
    sqmMax: 21.75,
    representativeSqm: 21.6,
    nelm: '7.1–7.5',
    milkyWayRating: 'Highly structured & bright',
    milkyWayDetail: 'Summer and winter Milky Way bands show rich mottling; clouds appear as dark silhouettes against the starry background.',
    widefieldSettings: '14–24mm f/1.4–f/2.8 · 10–15s (NPF) · ISO 1600–3200 · Stack 10–20 frames for silky low-noise panoramas.',
    deepSkyAdvice: 'Ideal for broadband galaxies and reflection nebulae (M31, M45, M51) with 120–240s tracked subframes.',
    targets: [
      { label: 'Milky Way Core', href: '/sky/milky-way-galactic-core/' },
      { label: 'Andromeda Galaxy (M31)', href: '/sky/andromeda-galaxy-m31/' },
      { label: 'Lagoon Nebula (M8)', href: '/sky/lagoon-nebula-m8/' },
      { label: 'Whirlpool Galaxy (M51)', href: '/sky/whirlpool-galaxy-m51/' },
    ],
  },
  {
    bortle: 3,
    label: 'Rural sky',
    sqmMin: 21.25,
    sqmMax: 21.5,
    representativeSqm: 21.35,
    nelm: '6.6–7.0',
    milkyWayRating: 'Detailed overhead',
    milkyWayDetail: 'Low light domes appear along the horizon toward distant towns, while the Milky Way remains intricate and vivid above 25° altitude.',
    widefieldSettings: '14–24mm f/1.8–f/2.8 · 10–13s · ISO 1600–3200 · Frame the Galactic Core away from the brightest horizon dome.',
    deepSkyAdvice: 'Excellent for broadband galaxies and nebulae; aim targets above 30° altitude and use 90–180s tracked subframes.',
    targets: [
      { label: 'Milky Way Core', href: '/sky/milky-way-galactic-core/' },
      { label: 'Pleiades (M45)', href: '/sky/pleiades-m45/' },
      { label: 'Lagoon Nebula (M8)', href: '/sky/lagoon-nebula-m8/' },
      { label: 'Hercules Cluster (M13)', href: '/sky/hercules-cluster-m13/' },
    ],
  },
  {
    bortle: 4,
    label: 'Rural / suburban transition',
    sqmMin: 20.4,
    sqmMax: 21.25,
    representativeSqm: 20.8,
    nelm: '6.1–6.5',
    milkyWayRating: 'Clear overhead, fades low',
    milkyWayDetail: 'Town light domes are noticeable in several directions, yet the Milky Way still stands out convincingly overhead on moonless nights.',
    widefieldSettings: '14–24mm f/1.8–f/2.8 · 8–13s · ISO 800–1600 · Stack 15–30 frames to separate Milky Way contrast from horizon glow.',
    deepSkyAdvice: 'Great threshold for weekend trips: broadband targets work well near zenith, while dual-band filters help faint emission nebulae.',
    targets: [
      { label: 'Milky Way Core', href: '/sky/milky-way-galactic-core/' },
      { label: 'Andromeda Galaxy (M31)', href: '/sky/andromeda-galaxy-m31/' },
      { label: 'Orion Nebula (M42)', href: '/sky/orion-nebula-m42/' },
      { label: 'Pleiades (M45)', href: '/sky/pleiades-m45/' },
    ],
  },
  {
    bortle: 5,
    label: 'Suburban sky',
    sqmMin: 19.5,
    sqmMax: 20.4,
    representativeSqm: 19.9,
    nelm: '5.6–6.0',
    milkyWayRating: 'Faint overhead only',
    milkyWayDetail: 'The Milky Way looks washed out near the horizon and faint near zenith; clouds appear noticeably brighter than the darker patches of sky.',
    widefieldSettings: '14–24mm f/1.8–f/2.8 · 6–10s · ISO 800–1600 · Keep histogram peak in the left 1/3 and stack 20+ frames.',
    deepSkyAdvice: 'Use a dual-narrowband (Hα/OIII) filter for emission nebulae (M42, NGC 7000, Rosette) and shorter 60–90s broadband subs for clusters.',
    targets: [
      { label: 'Orion Nebula (M42)', href: '/sky/orion-nebula-m42/' },
      { label: 'Pleiades (M45)', href: '/sky/pleiades-m45/' },
      { label: 'Hercules Cluster (M13)', href: '/sky/hercules-cluster-m13/' },
      { label: 'Cygnus & Summer Triangle', href: '/sky/cygnus-constellation/' },
    ],
  },
  {
    bortle: 6,
    label: 'Bright suburban sky',
    sqmMin: 18.95,
    sqmMax: 19.5,
    representativeSqm: 19.2,
    nelm: '5.1–5.5',
    milkyWayRating: 'Barely visible at zenith',
    milkyWayDetail: 'The sky within 35° of the horizon glows greyish-white; only major constellations, star clusters, and bright nebulae cut through easily.',
    widefieldSettings: '20–35mm f/1.8–f/2.8 · 4–8s · ISO 400–800 · Focus on bright constellations, meteor showers, or tracked narrowband.',
    deepSkyAdvice: 'Dual-band / narrowband filters (3–7nm) unlock emission nebulae dramatically; keep broadband subs to 30–60s to avoid sky-fog clipping.',
    targets: [
      { label: 'Orion Nebula (M42)', href: '/sky/orion-nebula-m42/' },
      { label: 'Ring Nebula (M57)', href: '/sky/ring-nebula-m57/' },
      { label: 'Orion Constellation', href: '/sky/orion-constellation/' },
      { label: 'Cassiopeia', href: '/sky/cassiopeia-constellation/' },
    ],
  },
  {
    bortle: 7,
    label: 'Suburban / urban transition',
    sqmMin: 18.38,
    sqmMax: 18.95,
    representativeSqm: 18.65,
    nelm: '4.6–5.0',
    milkyWayRating: 'Invisible to naked eye',
    milkyWayDetail: 'The entire sky has a pale greyish-white background and strong light sources dominate every horizon. Major constellations remain recognizable.',
    widefieldSettings: '24–50mm f/2.0–f/2.8 · 3–6s · ISO 400–800 · Great for constellation photo-ID, star trails, and bright conjunctions.',
    deepSkyAdvice: 'Stick to narrowband emission nebulae (M42, NGC 7000, Rosette), high-surface-brightness planetary nebulae (M57), and lunar/planetary imaging.',
    targets: [
      { label: 'Orion Nebula (M42)', href: '/sky/orion-nebula-m42/' },
      { label: 'Ring Nebula (M57)', href: '/sky/ring-nebula-m57/' },
      { label: 'Big Dipper & Ursa Major', href: '/sky/ursa-major-big-dipper/' },
      { label: 'Orion Constellation', href: '/sky/orion-constellation/' },
    ],
  },
  {
    bortle: 8,
    label: 'City sky',
    sqmMin: 17.8,
    sqmMax: 18.38,
    representativeSqm: 18.1,
    nelm: '4.1–4.5',
    milkyWayRating: 'Not visible',
    milkyWayDetail: 'The sky glows bright orange or white; only key stars of familiar constellations, bright planets, and the Moon stand out without optics.',
    widefieldSettings: '35–50mm f/2.0–f/2.8 · 2–4s · ISO 400 · Target Moon rises, planetary conjunctions, or upload shots to the Star Identifier.',
    deepSkyAdvice: 'Lunar/planetary lucky imaging and tight 3nm narrowband (Hα/OIII/SII) emission nebulae still produce crisp results from urban rooftops.',
    targets: [
      { label: 'Orion Constellation', href: '/sky/orion-constellation/' },
      { label: 'Big Dipper & Ursa Major', href: '/sky/ursa-major-big-dipper/' },
      { label: 'Orion Nebula (M42)', href: '/sky/orion-nebula-m42/' },
      { label: 'Pleiades (M45)', href: '/sky/pleiades-m45/' },
    ],
  },
  {
    bortle: 9,
    label: 'Inner-city sky',
    sqmMin: 16.5,
    sqmMax: 17.8,
    representativeSqm: 17.4,
    nelm: '≤ 4.0',
    milkyWayRating: 'Completely lost',
    milkyWayDetail: 'Only the Moon, bright planets (Venus, Jupiter, Saturn, Mars), and a few dozen brightest stars survive metro-core skyglow.',
    widefieldSettings: 'Smartphone Night Mode or 35–50mm · 1–3s · ISO 200–400 · Drive 1–2 hrs outside the metro light dome for Milky Way photography.',
    deepSkyAdvice: 'Best for lunar craters, planets, bright double stars, and testing narrowband rigs—check the city escape lookup below to reach Bortle 3–4 skies.',
    targets: [
      { label: 'Orion Constellation', href: '/sky/orion-constellation/' },
      { label: 'Big Dipper & Ursa Major', href: '/sky/ursa-major-big-dipper/' },
      { label: 'Scorpius & Antares', href: '/sky/scorpius-constellation/' },
      { label: 'Southern Cross (Crux)', href: '/sky/crux-southern-cross/' },
    ],
  },
];

export function clampSqm(sqm: number): number {
  if (!Number.isFinite(sqm)) return 20.8;
  return Math.min(22.0, Math.max(16.5, Number(sqm.toFixed(2))));
}

export function sqmToBortleClass(sqmInput: number): 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 {
  const sqm = clampSqm(sqmInput);
  if (sqm >= 21.75) return 1;
  if (sqm >= 21.5) return 2;
  if (sqm >= 21.25) return 3;
  if (sqm >= 20.4) return 4;
  if (sqm >= 19.5) return 5;
  if (sqm >= 18.95) return 6;
  if (sqm >= 18.38) return 7;
  if (sqm >= 17.8) return 8;
  return 9;
}

export function getBortleProfile(bortle: number): BortleClassProfile {
  const idx = Math.min(9, Math.max(1, Math.round(bortle))) - 1;
  return BORTLE_PROFILES[idx]!;
}

/**
 * Computes Bortle class, approximate NELM, and artificial sky brightness ratio
 * relative to a natural 22.0 mag/arcsec² dark sky (10^((22 - SQM) / 2.5)).
 */
export function calculateFromSqm(sqmInput: number): BortleCalculationResult {
  const sqm = clampSqm(sqmInput);
  const bortle = sqmToBortleClass(sqm);
  const profile = getBortleProfile(bortle);
  const artificialBrightnessRatio = Number(Math.pow(10, (22.0 - sqm) / 2.5).toFixed(1));
  // Bortle-table aligned NELM interpolation across SQM 16.5 (3.5 mag) to 22.0 (7.9 mag)
  const estimatedNelm = Number(Math.min(8.0, Math.max(3.5, 3.5 + ((sqm - 16.5) / 5.5) * 4.4)).toFixed(1));

  return {
    sqm,
    bortle,
    profile,
    artificialBrightnessRatio,
    estimatedNelm,
  };
}
