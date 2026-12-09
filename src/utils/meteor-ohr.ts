import {
  getEquatorialHorizontalPosition,
  getLunarDetails,
  getLunarPosition,
  getSolarPosition,
} from './astronomy-engine.ts';

const RAD = Math.PI / 180;

export interface BortleScaleEntry {
  bortle: number;
  nelm: number;
  sqm: number;
}

/**
 * Standard zenith naked-eye limiting magnitude (NELM) and SQM mapping by Bortle class.
 * Aligned with dark-sky photometry and Stargazing Hub's naked-eye visibility model.
 */
export const BORTLE_SCALE: readonly BortleScaleEntry[] = [
  { bortle: 1, nelm: 6.8, sqm: 22.0 },
  { bortle: 2, nelm: 6.5, sqm: 21.85 },
  { bortle: 3, nelm: 6.2, sqm: 21.6 },
  { bortle: 4, nelm: 5.8, sqm: 21.1 },
  { bortle: 5, nelm: 5.3, sqm: 20.1 },
  { bortle: 6, nelm: 4.9, sqm: 19.3 },
  { bortle: 7, nelm: 4.5, sqm: 18.7 },
  { bortle: 8, nelm: 4.1, sqm: 18.1 },
  { bortle: 9, nelm: 3.7, sqm: 17.5 },
] as const;

export interface MeteorShowerModelParams {
  code: string;
  peakUtc: string;
  peakZhr: number;
  populationIndexR: number;
  radiantRaHours: number;
  radiantDecDeg: number;
  /** Half-maximum duration before peak (hours). */
  fwhmBeforeHours: number;
  /** Half-maximum duration after peak (hours). */
  fwhmAfterHours: number;
}

export interface MeteorHourlySample {
  timestampMs: number;
  utcIso: string;
  localTime: string;
  localDate: string;
  offsetHoursFromPeak: number;
  radiantAltDeg: number;
  radiantAzDeg: number;
  compassLabel: string;
  sunAltDeg: number;
  moonAltDeg: number;
  moonIllumPct: number;
  zhrInstant: number;
  ohrInstant: number;
  idealDarkOhr: number;
  effectiveNelm: number;
  moonPenaltyMag: number;
  isDark: boolean;
  isMoonUp: boolean;
}

export interface MeteorNightForecast {
  cityName?: string;
  lat: number;
  lng: number;
  utcOffsetHours: number;
  bortle: number;
  baseNelm: number;
  peakLocalTime: string;
  peakLocalDate: string;
  peakRadiantAltDeg: number;
  peakMoonIllumPct: number;
  maxOhrPerHour: number;
  maxOhrLocalTime: string | null;
  maxIdealDarkOhrPerHour: number;
  estimatedNightTotal: number;
  avgMinutesPerMeteorAtPeak: number | null;
  bestWindowStartLocal: string | null;
  bestWindowEndLocal: string | null;
  usableDarkHours: number;
  maxRadiantAltDuringDarkDeg: number;
  moonRiseLocal: string | null;
  moonSetLocal: string | null;
  nakedEyeScore: number;
  samples: MeteorHourlySample[];
}

export interface BortleComparisonRow {
  bortle: number;
  nelm: number;
  sqm: number;
  maxOhrPerHour: number;
  estimatedNightTotal: number;
  avgMinutesPerMeteor: number | null;
  retentionPercent: number;
}

export interface GlobalCitySpec {
  id: string;
  lat: number;
  lng: number;
  standardOffsetHours: number;
  summerOffsetHours: number;
  standardTzLabel: string;
  summerTzLabel: string;
  hemisphere: 'north' | 'south';
}

export const REFERENCE_CITIES: readonly GlobalCitySpec[] = [
  { id: 'beijing', lat: 39.9042, lng: 116.4074, standardOffsetHours: 8, summerOffsetHours: 8, standardTzLabel: 'CST (UTC+8)', summerTzLabel: 'CST (UTC+8)', hemisphere: 'north' },
  { id: 'tokyo', lat: 35.6762, lng: 139.6503, standardOffsetHours: 9, summerOffsetHours: 9, standardTzLabel: 'JST (UTC+9)', summerTzLabel: 'JST (UTC+9)', hemisphere: 'north' },
  { id: 'london', lat: 51.5074, lng: -0.1278, standardOffsetHours: 0, summerOffsetHours: 1, standardTzLabel: 'GMT (UTC+0)', summerTzLabel: 'BST (UTC+1)', hemisphere: 'north' },
  { id: 'berlin', lat: 52.52, lng: 13.405, standardOffsetHours: 1, summerOffsetHours: 2, standardTzLabel: 'CET (UTC+1)', summerTzLabel: 'CEST (UTC+2)', hemisphere: 'north' },
  { id: 'new-york', lat: 40.7128, lng: -74.006, standardOffsetHours: -5, summerOffsetHours: -4, standardTzLabel: 'EST (UTC-5)', summerTzLabel: 'EDT (UTC-4)', hemisphere: 'north' },
  { id: 'los-angeles', lat: 34.0522, lng: -118.2437, standardOffsetHours: -8, summerOffsetHours: -7, standardTzLabel: 'PST (UTC-8)', summerTzLabel: 'PDT (UTC-7)', hemisphere: 'north' },
  { id: 'sydney', lat: -33.8688, lng: 151.2093, standardOffsetHours: 10, summerOffsetHours: 11, standardTzLabel: 'AEST (UTC+10)', summerTzLabel: 'AEDT (UTC+11)', hemisphere: 'south' },
] as const;

export function resolveCityCivilOffset(city: GlobalCitySpec, peakUtc: string): { utcOffsetHours: number; tzLabel: string } {
  const month = new Date(peakUtc).getUTCMonth() + 1;
  const isSummerDst = city.hemisphere === 'north' ? month >= 4 && month <= 10 : month >= 11 || month <= 3;
  return isSummerDst
    ? { utcOffsetHours: city.summerOffsetHours, tzLabel: city.summerTzLabel }
    : { utcOffsetHours: city.standardOffsetHours, tzLabel: city.standardTzLabel };
}

export function bortleToEntry(bortle: number): BortleScaleEntry {
  const clamped = Math.max(1, Math.min(9, Math.round(bortle)));
  return BORTLE_SCALE[clamped - 1]!;
}

export function bortleToNelm(bortle: number): number {
  return bortleToEntry(bortle).nelm;
}

/**
 * Estimates naked-eye limiting magnitude loss caused by moonlight.
 * Returns 0 when the Moon is below the horizon (-2 deg buffer).
 * Scales non-linearly with lunar phase brightness (opposition surge near full moon)
 * and lunar altitude.
 */
export function computeMoonLimitingMagPenalty(
  moonElevationDeg: number,
  moonIlluminationPercent: number
): number {
  if (moonElevationDeg <= -2 || moonIlluminationPercent <= 2) return 0;
  const altFactor = Math.sin(Math.max(0, Math.min(90, moonElevationDeg)) * RAD);
  const illumFrac = Math.max(0, Math.min(1, moonIlluminationPercent / 100));
  // Full moon is ~9-10x brighter than quarter moon; power ~2.1 approximates Krisciunas-Schaefer sky glow.
  const brightnessWeight = Math.pow(illumFrac, 2.05);
  const penalty = 2.25 * brightnessWeight * Math.pow(altFactor, 0.72);
  return Number(Math.min(2.35, Math.max(0, penalty)).toFixed(2));
}

/**
 * Asymmetric exponential-Gaussian activity profile centered on peak UTC.
 * At |deltaHours| = fwhmHalf, returns ~0.5 * peakZhr.
 */
export function computeInstantZhr(
  peakZhr: number,
  deltaHoursFromPeak: number,
  fwhmBeforeHours: number,
  fwhmAfterHours: number
): number {
  const halfWidth = deltaHoursFromPeak < 0 ? Math.max(1, fwhmBeforeHours) : Math.max(1, fwhmAfterHours);
  const ratio = Math.abs(deltaHoursFromPeak) / halfWidth;
  // Smooth bell-exponential blend matching IMO visual activity profiles
  const decay = Math.pow(0.5, Math.pow(ratio, 1.35));
  return peakZhr * decay;
}

/**
 * Twilight suppression factor for naked-eye meteor detection:
 * - Sun <= -12 deg (nautical/astronomical dark): 1.0
 * - Sun >= -6 deg (civil twilight / daylight): 0.0
 */
export function computeTwilightFactor(sunElevationDeg: number): number {
  if (sunElevationDeg <= -12) return 1;
  if (sunElevationDeg >= -6) return 0;
  return (-6 - sunElevationDeg) / 6;
}

/**
 * Computes naked-eye Observed Hourly Rate (OHR) using the IMO visual reduction formula:
 * OHR = ZHR * sin(radiantAlt) / r^(6.5 - NELM_eff) * twilightFactor
 */
export function computeInstantOhr(params: {
  zhrInstant: number;
  radiantAltDeg: number;
  sunAltDeg: number;
  moonAltDeg: number;
  moonIllumPct: number;
  baseNelm: number;
  populationIndexR: number;
}): { ohr: number; effectiveNelm: number; moonPenaltyMag: number } {
  const twilight = computeTwilightFactor(params.sunAltDeg);
  const moonPenaltyMag = computeMoonLimitingMagPenalty(params.moonAltDeg, params.moonIllumPct);
  const effectiveNelm = Math.max(2.0, Number((params.baseNelm - moonPenaltyMag).toFixed(2)));

  if (twilight <= 0 || params.radiantAltDeg <= 0 || params.zhrInstant <= 0) {
    return { ohr: 0, effectiveNelm, moonPenaltyMag };
  }

  const sinAlt = Math.sin(Math.min(90, params.radiantAltDeg) * RAD);
  const magFactor = Math.pow(params.populationIndexR, -(6.5 - effectiveNelm));
  const rawOhr = params.zhrInstant * sinAlt * magFactor * twilight;
  return {
    ohr: Number(Math.max(0, rawOhr).toFixed(2)),
    effectiveNelm,
    moonPenaltyMag,
  };
}

function formatOffsetDateTime(timestampMs: number, utcOffsetHours: number): { date: string; time: string } {
  const shifted = new Date(timestampMs + utcOffsetHours * 3600000);
  const yyyy = shifted.getUTCFullYear();
  const mm = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(shifted.getUTCDate()).padStart(2, '0');
  const hh = String(shifted.getUTCHours()).padStart(2, '0');
  const min = String(shifted.getUTCMinutes()).padStart(2, '0');
  return { date: `${yyyy}-${mm}-${dd}`, time: `${hh}:${min}` };
}

/**
 * Finds the best local night (18:00 to 07:00 local time) within +/- 18 hours of the UTC peak
 * so that observers in every longitude see the highest-yield observing night around peak.
 */
function chooseObservingWindowStartMs(peakMs: number, utcOffsetHours: number, shower: MeteorShowerModelParams, lat: number, lng: number): number {
  const peakLocal = new Date(peakMs + utcOffsetHours * 3600000);
  const baseMiddayLocalUtcMs =
    Date.UTC(peakLocal.getUTCFullYear(), peakLocal.getUTCMonth(), peakLocal.getUTCDate(), 12, 0, 0) -
    utcOffsetHours * 3600000;

  // Evaluate 3 candidate nights: evening before, evening of, evening after peak local date
  const candidates = [-1, 0, 1].map((dayDelta) => baseMiddayLocalUtcMs + dayDelta * 86400000 + 6 * 3600000); // 18:00 local
  let bestStart = candidates[1]!;
  let bestScore = -1;

  for (const startMs of candidates) {
    let nightSum = 0;
    for (let h = 0; h <= 13; h++) {
      const ts = startMs + h * 3600000;
      const dt = new Date(ts);
      const sun = getSolarPosition(dt, lat, lng);
      const moon = getLunarPosition(dt, lat, lng);
      const rad = getEquatorialHorizontalPosition(dt, lat, lng, shower.radiantRaHours, shower.radiantDecDeg);
      const zhrInst = computeInstantZhr(
        shower.peakZhr,
        (ts - peakMs) / 3600000,
        shower.fwhmBeforeHours,
        shower.fwhmAfterHours
      );
      const { ohr } = computeInstantOhr({
        zhrInstant: zhrInst,
        radiantAltDeg: rad.elevationDeg,
        sunAltDeg: sun.elevationDeg,
        moonAltDeg: moon.elevationDeg,
        moonIllumPct: moon.illuminationPercent,
        baseNelm: 6.2,
        populationIndexR: shower.populationIndexR,
      });
      nightSum += ohr;
    }
    if (nightSum > bestScore) {
      bestScore = nightSum;
      bestStart = startMs;
    }
  }
  return bestStart;
}

/**
 * Computes a complete local-night naked-eye forecast (18:00 to 07:00 local time, hourly steps)
 * for a given meteor shower, location, timezone offset, and Bortle class.
 */
export function computeShowerNightForecast(params: {
  shower: MeteorShowerModelParams;
  lat: number;
  lng: number;
  utcOffsetHours: number;
  bortle: number;
  cityName?: string;
}): MeteorNightForecast {
  const { shower, lat, lng, utcOffsetHours, bortle, cityName } = params;
  const peakMs = Date.parse(shower.peakUtc);
  const baseNelm = bortleToNelm(bortle);
  const startMs = chooseObservingWindowStartMs(peakMs, utcOffsetHours, shower, lat, lng);

  const samples: MeteorHourlySample[] = [];
  let maxOhrPerHour = 0;
  let maxOhrLocalTime: string | null = null;
  let maxIdealDarkOhrPerHour = 0;
  let estimatedNightTotal = 0;
  let usableDarkHours = 0;
  let maxRadiantAltDuringDarkDeg = -90;
  let moonRiseLocal: string | null = null;
  let moonSetLocal: string | null = null;

  let prevMoonAlt: number | null = null;

  // 14 hourly samples from 18:00 to 07:00 local time
  for (let h = 0; h <= 13; h++) {
    const ts = startMs + h * 3600000;
    const dt = new Date(ts);
    const offsetHoursFromPeak = Number(((ts - peakMs) / 3600000).toFixed(1));
    const sun = getSolarPosition(dt, lat, lng);
    const moon = getLunarPosition(dt, lat, lng);
    const rad = getEquatorialHorizontalPosition(dt, lat, lng, shower.radiantRaHours, shower.radiantDecDeg);
    const zhrInstant = Number(
      computeInstantZhr(shower.peakZhr, offsetHoursFromPeak, shower.fwhmBeforeHours, shower.fwhmAfterHours).toFixed(1)
    );

    const { ohr, effectiveNelm, moonPenaltyMag } = computeInstantOhr({
      zhrInstant,
      radiantAltDeg: rad.elevationDeg,
      sunAltDeg: sun.elevationDeg,
      moonAltDeg: moon.elevationDeg,
      moonIllumPct: moon.illuminationPercent,
      baseNelm,
      populationIndexR: shower.populationIndexR,
    });

    const idealDark = computeInstantOhr({
      zhrInstant,
      radiantAltDeg: rad.elevationDeg,
      sunAltDeg: sun.elevationDeg,
      moonAltDeg: -20, // moonless ideal dark sky benchmark (Bortle 2, NELM 6.5)
      moonIllumPct: 0,
      baseNelm: 6.5,
      populationIndexR: shower.populationIndexR,
    });

    const localFmt = formatOffsetDateTime(ts, utcOffsetHours);
    const isDark = sun.elevationDeg <= -12;
    const isMoonUp = moon.elevationDeg > 0;

    if (prevMoonAlt !== null) {
      if (prevMoonAlt <= 0 && moon.elevationDeg > 0 && !moonRiseLocal) {
        const frac = (0 - prevMoonAlt) / Math.max(0.01, moon.elevationDeg - prevMoonAlt);
        moonRiseLocal = formatOffsetDateTime(ts - 3600000 + frac * 3600000, utcOffsetHours).time;
      }
      if (prevMoonAlt > 0 && moon.elevationDeg <= 0 && !moonSetLocal) {
        const frac = prevMoonAlt / Math.max(0.01, prevMoonAlt - moon.elevationDeg);
        moonSetLocal = formatOffsetDateTime(ts - 3600000 + frac * 3600000, utcOffsetHours).time;
      }
    }
    prevMoonAlt = moon.elevationDeg;

    if (isDark) {
      usableDarkHours += 1;
      if (rad.elevationDeg > maxRadiantAltDuringDarkDeg) {
        maxRadiantAltDuringDarkDeg = rad.elevationDeg;
      }
    }
    if (ohr > maxOhrPerHour) {
      maxOhrPerHour = ohr;
      maxOhrLocalTime = localFmt.time;
    }
    if (idealDark.ohr > maxIdealDarkOhrPerHour) {
      maxIdealDarkOhrPerHour = idealDark.ohr;
    }
    // Trapezoidal-like hourly integration (exclude terminal point double counting)
    if (h < 13) {
      estimatedNightTotal += ohr;
    }

    samples.push({
      timestampMs: ts,
      utcIso: dt.toISOString(),
      localTime: localFmt.time,
      localDate: localFmt.date,
      offsetHoursFromPeak,
      radiantAltDeg: Math.round(rad.elevationDeg),
      radiantAzDeg: Math.round(rad.azimuthDeg),
      compassLabel: rad.compassLabel,
      sunAltDeg: Math.round(sun.elevationDeg),
      moonAltDeg: Math.round(moon.elevationDeg),
      moonIllumPct: Math.round(moon.illuminationPercent),
      zhrInstant,
      ohrInstant: ohr,
      idealDarkOhr: idealDark.ohr,
      effectiveNelm,
      moonPenaltyMag,
      isDark,
      isMoonUp,
    });
  }

  // Find contiguous best viewing window (samples >= 55% of maxOhrPerHour and >= 2 meteors/hr)
  const threshold = Math.max(2, maxOhrPerHour * 0.55);
  const qualifying = samples.filter((s) => s.ohrInstant >= threshold);
  const bestWindowStartLocal = qualifying.length > 0 ? qualifying[0]!.localTime : null;
  const bestWindowEndLocal =
    qualifying.length > 0
      ? formatOffsetDateTime(qualifying[qualifying.length - 1]!.timestampMs + 3600000, utcOffsetHours).time
      : null;

  const peakLocal = formatOffsetDateTime(peakMs, utcOffsetHours);
  const peakRad = getEquatorialHorizontalPosition(new Date(peakMs), lat, lng, shower.radiantRaHours, shower.radiantDecDeg);
  const peakMoon = getLunarDetails(new Date(peakMs));

  const roundedMaxOhr = Number(maxOhrPerHour.toFixed(1));
  const roundedTotal = Math.round(estimatedNightTotal);
  const avgMinutesPerMeteorAtPeak = roundedMaxOhr >= 0.5 ? Number((60 / roundedMaxOhr).toFixed(1)) : null;

  // Composite 0–100 naked-eye score: combines absolute rate, total night yield, and radiant elevation
  const rateScore = Math.min(55, (Math.log1p(roundedMaxOhr) / Math.log1p(90)) * 55);
  const yieldScore = Math.min(30, (Math.log1p(roundedTotal) / Math.log1p(350)) * 30);
  const altScore = Math.min(15, Math.max(0, maxRadiantAltDuringDarkDeg / 75) * 15);
  const nakedEyeScore = Math.round(Math.min(100, Math.max(5, rateScore + yieldScore + altScore)));

  return {
    cityName,
    lat,
    lng,
    utcOffsetHours,
    bortle,
    baseNelm,
    peakLocalTime: peakLocal.time,
    peakLocalDate: peakLocal.date,
    peakRadiantAltDeg: Math.round(peakRad.elevationDeg),
    peakMoonIllumPct: Math.round(peakMoon.illuminationPercent),
    maxOhrPerHour: roundedMaxOhr,
    maxOhrLocalTime,
    maxIdealDarkOhrPerHour: Number(maxIdealDarkOhrPerHour.toFixed(1)),
    estimatedNightTotal: roundedTotal,
    avgMinutesPerMeteorAtPeak,
    bestWindowStartLocal,
    bestWindowEndLocal,
    usableDarkHours,
    maxRadiantAltDuringDarkDeg: Math.round(maxRadiantAltDuringDarkDeg),
    moonRiseLocal,
    moonSetLocal,
    nakedEyeScore,
    samples,
  };
}

/**
 * Generates a quantitative Bortle-class naked-eye attenuation table for a location.
 * Shows exactly how light pollution degrades observed meteor count vs. dark sky.
 */
export function computeBortleComparisonMatrix(
  shower: MeteorShowerModelParams,
  lat: number,
  lng: number,
  utcOffsetHours: number,
  bortleLevels: readonly number[] = [2, 4, 6, 8]
): BortleComparisonRow[] {
  const ref = computeShowerNightForecast({ shower, lat, lng, utcOffsetHours, bortle: 2 });
  const refPeak = Math.max(0.1, ref.maxOhrPerHour);

  return bortleLevels.map((bortle) => {
    const entry = bortleToEntry(bortle);
    const fc = bortle === 2 ? ref : computeShowerNightForecast({ shower, lat, lng, utcOffsetHours, bortle });
    return {
      bortle,
      nelm: entry.nelm,
      sqm: entry.sqm,
      maxOhrPerHour: fc.maxOhrPerHour,
      estimatedNightTotal: fc.estimatedNightTotal,
      avgMinutesPerMeteor: fc.avgMinutesPerMeteorAtPeak,
      retentionPercent: Math.round((fc.maxOhrPerHour / refPeak) * 100),
    };
  });
}

/**
 * Generates build-time quantitative snapshots for 7 global reference cities
 * (both Bortle 3 rural dark-sky and Bortle 6 suburban).
 */
export function computeGlobalCitySnapshots(shower: MeteorShowerModelParams) {
  return REFERENCE_CITIES.map((city) => {
    const { utcOffsetHours, tzLabel } = resolveCityCivilOffset(city, shower.peakUtc);
    const rural = computeShowerNightForecast({
      shower,
      lat: city.lat,
      lng: city.lng,
      utcOffsetHours,
      bortle: 3,
    });
    const suburban = computeShowerNightForecast({
      shower,
      lat: city.lat,
      lng: city.lng,
      utcOffsetHours,
      bortle: 6,
    });
    return {
      city: { ...city, utcOffsetHours, tzLabel },
      rural,
      suburban,
    };
  });
}
