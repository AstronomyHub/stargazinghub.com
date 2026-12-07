import {
  compassDirectionLabel,
  estimateBoilingPointC,
  getLunarPosition,
  getSolarPosition,
  normalizeDegrees,
  pressureFromAltitudeHpa,
  relativeOxygenPercent,
} from './outdoor-astronomy.ts';

export { getLunarPosition, getSolarPosition };

const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;
const SYNODIC_MONTH_DAYS = 29.530588853;
const J2000_NEW_MOON_EPOCH_MS = Date.UTC(2000, 0, 6, 18, 14, 0);

export const GALACTIC_CORE_RA_HOURS = 17.7611;
export const GALACTIC_CORE_DEC_DEG = -29.0078;

export type MoonPhaseKey =
  | 'new'
  | 'waxing-crescent'
  | 'first-quarter'
  | 'waxing-gibbous'
  | 'full'
  | 'waning-gibbous'
  | 'last-quarter'
  | 'waning-crescent';

export type NightVisibilityRating = 'prime' | 'good' | 'fair' | 'low' | 'below';

export interface EquatorialHorizontalPosition {
  azimuthDeg: number;
  elevationDeg: number;
  compassLabel: string;
}

export interface LunarDetails {
  ageDays: number;
  illuminationPercent: number;
  phaseAngleDeg: number;
  phaseKey: MoonPhaseKey;
  distanceKm: number;
}

export interface NextLunarPhases {
  newMoon: Date;
  firstQuarter: Date;
  fullMoon: Date;
  lastQuarter: Date;
}

export interface DailySolarEvents {
  sunrise: string | null;
  sunset: string | null;
  sunriseAzimuthDeg: number | null;
  sunsetAzimuthDeg: number | null;
  morningGoldenStart: string | null;
  morningGoldenEnd: string | null;
  eveningGoldenStart: string | null;
  eveningGoldenEnd: string | null;
  eveningBlueStart: string | null;
  eveningBlueEnd: string | null;
  astroDusk: string | null;
  astroDawn: string | null;
  darkHours: number;
}

export interface TargetNightSummary {
  riseTime: string | null;
  transitTime: string | null;
  setTime: string | null;
  maxAltitudeDeg: number;
  riseAzimuthDeg: number | null;
  setAzimuthDeg: number | null;
  darkVisibleHours: number;
  moonIlluminationPercent: number;
  rating: NightVisibilityRating;
}

export interface MonthlyMilkyWayDay {
  day: number;
  dateStr: string;
  darkVisibleHours: number;
  maxAltitudeDeg: number;
  moonIlluminationPercent: number;
  riseTime: string | null;
  transitTime: string | null;
  setTime: string | null;
  bestNight: boolean;
}

export interface AnnualMonthRecord {
  month: number;
  darkHours: number;
  sunrise: string | null;
  sunset: string | null;
  sunriseAzimuthDeg: number | null;
  sunsetAzimuthDeg: number | null;
  milkyWayMaxAltDeg: number;
  milkyWayDarkHours: number;
  milkyWayRating: NightVisibilityRating;
}

export interface AnnualLocationProfile {
  months: AnnualMonthRecord[];
  elevationM: number;
  elevationFt: number;
  pressureHpa: number;
  boilingPointC: number;
  oxygenPercent: number;
}

export interface FovAndExposureResult {
  fovWidthDeg: number;
  fovHeightDeg: number;
  fovDiagonalDeg: number;
  arcsecPerPixel: number;
  rule500Sec: number;
  npfSec: number;
}

function toJulianDaysSinceJ2000(date: Date): number {
  return date.getTime() / 86400000 - 10957.5;
}

function gmstDegrees(d: number): number {
  return normalizeDegrees(280.46061837 + 360.98564736629 * d);
}

function celestialToHorizontal(raRad: number, decRad: number, gmstDeg: number, latDeg: number, lngDeg: number) {
  const lstRad = normalizeDegrees(gmstDeg + lngDeg) * RAD;
  const haRad = lstRad - raRad;
  const latRad = latDeg * RAD;

  const sinAlt = Math.sin(latRad) * Math.sin(decRad) + Math.cos(latRad) * Math.cos(decRad) * Math.cos(haRad);
  const altRad = Math.asin(Math.max(-1, Math.min(1, sinAlt)));

  const y = -Math.sin(haRad);
  const x = Math.tan(decRad) * Math.cos(latRad) - Math.sin(latRad) * Math.cos(haRad);
  const azDeg = normalizeDegrees(Math.atan2(y, x) * DEG);

  return { azimuthDeg: azDeg, elevationDeg: altRad * DEG };
}

function solarEclipticLongitudeDeg(d: number): number {
  const g = normalizeDegrees(357.529 + 0.98560028 * d) * RAD;
  const q = normalizeDegrees(280.459 + 0.98564736 * d);
  return normalizeDegrees(q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g));
}

function moonPhaseAngleDegAt(date: Date): number {
  const d = toJulianDaysSinceJ2000(date);
  const L = normalizeDegrees(218.316 + 13.176396 * d) * RAD;
  const M = normalizeDegrees(134.963 + 13.064993 * d) * RAD;
  const moonLonDeg = normalizeDegrees((L * DEG) + 6.289 * Math.sin(M));
  const sunLonDeg = solarEclipticLongitudeDeg(d);
  return normalizeDegrees(moonLonDeg - sunLonDeg);
}

function formatLocalMinutes(totalMinutes: number): string {
  const wrapped = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const h = Math.floor(wrapped / 60);
  const m = wrapped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function localOffsetMidnightMs(year: number, month: number, day: number, utcOffsetHours: number): number {
  return Date.UTC(year, month - 1, day, 0, 0, 0) - utcOffsetHours * 3600000;
}

export function getEquatorialHorizontalPosition(
  date: Date,
  lat: number,
  lng: number,
  raHours: number,
  decDeg: number
): EquatorialHorizontalPosition {
  const d = toJulianDaysSinceJ2000(date);
  const raRad = raHours * 15 * RAD;
  const decRad = decDeg * RAD;
  const { azimuthDeg, elevationDeg } = celestialToHorizontal(raRad, decRad, gmstDegrees(d), lat, lng);
  return {
    azimuthDeg,
    elevationDeg,
    compassLabel: compassDirectionLabel(azimuthDeg),
  };
}

export function getLunarDetails(date: Date): LunarDetails {
  const phaseAngleDeg = moonPhaseAngleDegAt(date);
  const illuminationPercent = ((1 - Math.cos(phaseAngleDeg * RAD)) / 2) * 100;

  let phaseKey: MoonPhaseKey = 'waxing-crescent';
  if (phaseAngleDeg < 22.5 || phaseAngleDeg >= 337.5) phaseKey = 'new';
  else if (phaseAngleDeg < 67.5) phaseKey = 'waxing-crescent';
  else if (phaseAngleDeg < 112.5) phaseKey = 'first-quarter';
  else if (phaseAngleDeg < 157.5) phaseKey = 'waxing-gibbous';
  else if (phaseAngleDeg < 202.5) phaseKey = 'full';
  else if (phaseAngleDeg < 247.5) phaseKey = 'waning-gibbous';
  else if (phaseAngleDeg < 292.5) phaseKey = 'last-quarter';
  else phaseKey = 'waning-crescent';

  const d = toJulianDaysSinceJ2000(date);
  const M = normalizeDegrees(134.963 + 13.064993 * d) * RAD;
  const D = phaseAngleDeg * RAD;
  // Approximate Earth-Moon distance (km) from mean distance & primary eccentricity + evection terms
  const distanceKm = Math.round(385001 - 20905 * Math.cos(M) - 3699 * Math.cos(2 * D - M) - 2956 * Math.cos(2 * D));

  const cyclesSinceEpoch = (date.getTime() - J2000_NEW_MOON_EPOCH_MS) / (SYNODIC_MONTH_DAYS * 86400000);
  const fracCycle = cyclesSinceEpoch - Math.floor(cyclesSinceEpoch);
  const ageDays = Number((fracCycle * SYNODIC_MONTH_DAYS).toFixed(1));

  return {
    ageDays,
    illuminationPercent,
    phaseAngleDeg,
    phaseKey,
    distanceKm,
  };
}

function signedAngleDiff(angle: number, target: number): number {
  let diff = (angle - target + 540) % 360 - 180;
  return diff;
}

function findPhaseCrossing(startDate: Date, targetDeg: number): Date {
  const stepMs = 3 * 3600000;
  const maxSteps = Math.ceil((31 * 24) / 3);
  let prevTime = startDate.getTime();
  let prevDiff = signedAngleDiff(moonPhaseAngleDegAt(new Date(prevTime)), targetDeg);

  for (let i = 1; i <= maxSteps; i++) {
    const currTime = startDate.getTime() + i * stepMs;
    const currDiff = signedAngleDiff(moonPhaseAngleDegAt(new Date(currTime)), targetDeg);
    if (prevDiff < 0 && currDiff >= 0 && Math.abs(currDiff - prevDiff) < 90) {
      let lo = prevTime;
      let hi = currTime;
      for (let iter = 0; iter < 8; iter++) {
        const mid = (lo + hi) / 2;
        const midDiff = signedAngleDiff(moonPhaseAngleDegAt(new Date(mid)), targetDeg);
        if (midDiff < 0) lo = mid;
        else hi = mid;
      }
      return new Date(Math.round((lo + hi) / 2));
    }
    prevTime = currTime;
    prevDiff = currDiff;
  }
  return new Date(startDate.getTime() + 15 * 86400000);
}

export function findNextLunarPhases(startDate: Date): NextLunarPhases {
  return {
    newMoon: findPhaseCrossing(startDate, 0),
    firstQuarter: findPhaseCrossing(startDate, 90),
    fullMoon: findPhaseCrossing(startDate, 180),
    lastQuarter: findPhaseCrossing(startDate, 270),
  };
}

function interpolateCrossingMinutes(
  t1Min: number,
  val1: number,
  t2Min: number,
  val2: number,
  threshold: number
): number {
  const denom = val2 - val1;
  if (Math.abs(denom) < 1e-6) return (t1Min + t2Min) / 2;
  const frac = Math.max(0, Math.min(1, (threshold - val1) / denom));
  return t1Min + frac * (t2Min - t1Min);
}

export function computeDailySolarEvents(
  year: number,
  month: number,
  day: number,
  lat: number,
  lng: number,
  utcOffsetHours: number
): DailySolarEvents {
  const stepMin = 10;
  const baseMs = localOffsetMidnightMs(year, month, day, utcOffsetHours);
  const samples: Array<{ min: number; elev: number; az: number }> = [];

  for (let m = 0; m <= 1440; m += stepMin) {
    const pos = getSolarPosition(new Date(baseMs + m * 60000), lat, lng);
    samples.push({ min: m, elev: pos.elevationDeg, az: pos.azimuthDeg });
  }

  let sunrise: string | null = null;
  let sunset: string | null = null;
  let sunriseAzimuthDeg: number | null = null;
  let sunsetAzimuthDeg: number | null = null;
  let morningGoldenStart: string | null = null;
  let morningGoldenEnd: string | null = null;
  let eveningGoldenStart: string | null = null;
  let eveningGoldenEnd: string | null = null;
  let eveningBlueStart: string | null = null;
  let eveningBlueEnd: string | null = null;
  let astroDusk: string | null = null;
  let astroDawn: string | null = null;
  let darkSamples = 0;

  for (let i = 0; i < samples.length; i++) {
    if (i < samples.length - 1 && samples[i]!.elev <= -18) darkSamples++;
    if (i === 0) continue;
    const prev = samples[i - 1]!;
    const curr = samples[i]!;

    // Sunrise / Sunset (-0.83 deg for apparent radius + refraction)
    const sunHorizon = -0.83;
    if (prev.elev < sunHorizon && curr.elev >= sunHorizon && !sunrise) {
      const mCross = interpolateCrossingMinutes(prev.min, prev.elev, curr.min, curr.elev, sunHorizon);
      sunrise = formatLocalMinutes(mCross);
      sunriseAzimuthDeg = Math.round(getSolarPosition(new Date(baseMs + mCross * 60000), lat, lng).azimuthDeg);
    }
    if (prev.elev >= sunHorizon && curr.elev < sunHorizon && !sunset) {
      const mCross = interpolateCrossingMinutes(prev.min, prev.elev, curr.min, curr.elev, sunHorizon);
      sunset = formatLocalMinutes(mCross);
      sunsetAzimuthDeg = Math.round(getSolarPosition(new Date(baseMs + mCross * 60000), lat, lng).azimuthDeg);
    }

    // Golden hour (-4 deg to +6 deg)
    if (prev.elev < -4 && curr.elev >= -4 && !morningGoldenStart) {
      morningGoldenStart = formatLocalMinutes(interpolateCrossingMinutes(prev.min, prev.elev, curr.min, curr.elev, -4));
    }
    if (prev.elev < 6 && curr.elev >= 6 && !morningGoldenEnd) {
      morningGoldenEnd = formatLocalMinutes(interpolateCrossingMinutes(prev.min, prev.elev, curr.min, curr.elev, 6));
    }
    if (prev.elev >= 6 && curr.elev < 6 && !eveningGoldenStart) {
      eveningGoldenStart = formatLocalMinutes(interpolateCrossingMinutes(prev.min, prev.elev, curr.min, curr.elev, 6));
    }
    if (prev.elev >= -4 && curr.elev < -4 && !eveningGoldenEnd) {
      const m = interpolateCrossingMinutes(prev.min, prev.elev, curr.min, curr.elev, -4);
      eveningGoldenEnd = formatLocalMinutes(m);
      eveningBlueStart = eveningGoldenEnd;
    }

    // Blue hour ends at -6 deg
    if (prev.elev >= -6 && curr.elev < -6 && !eveningBlueEnd) {
      eveningBlueEnd = formatLocalMinutes(interpolateCrossingMinutes(prev.min, prev.elev, curr.min, curr.elev, -6));
    }

    // Astronomical twilight (-18 deg)
    if (prev.elev >= -18 && curr.elev < -18 && !astroDusk) {
      astroDusk = formatLocalMinutes(interpolateCrossingMinutes(prev.min, prev.elev, curr.min, curr.elev, -18));
    }
    if (prev.elev < -18 && curr.elev >= -18 && !astroDawn) {
      astroDawn = formatLocalMinutes(interpolateCrossingMinutes(prev.min, prev.elev, curr.min, curr.elev, -18));
    }
  }

  return {
    sunrise,
    sunset,
    sunriseAzimuthDeg,
    sunsetAzimuthDeg,
    morningGoldenStart,
    morningGoldenEnd,
    eveningGoldenStart,
    eveningGoldenEnd,
    eveningBlueStart,
    eveningBlueEnd,
    astroDusk,
    astroDawn,
    darkHours: Number(((darkSamples * stepMin) / 60).toFixed(1)),
  };
}

export function computeTargetNightSummary(
  year: number,
  month: number,
  day: number,
  lat: number,
  lng: number,
  utcOffsetHours: number,
  raHours: number,
  decDeg: number
): TargetNightSummary {
  const stepMin = 15;
  // Scan from 12:00 local on (year, month, day) to 12:00 next day
  const noonBaseMs = localOffsetMidnightMs(year, month, day, utcOffsetHours) + 12 * 3600000;
  let riseTime: string | null = null;
  let transitTime: string | null = null;
  let setTime: string | null = null;
  let riseAzimuthDeg: number | null = null;
  let setAzimuthDeg: number | null = null;
  let maxAltitudeDeg = -90;
  let darkVisibleMinutes = 0;

  let prevElev = getEquatorialHorizontalPosition(new Date(noonBaseMs), lat, lng, raHours, decDeg).elevationDeg;
  for (let m = 0; m <= 1440; m += stepMin) {
    const t = new Date(noonBaseMs + m * 60000);
    const pos = getEquatorialHorizontalPosition(t, lat, lng, raHours, decDeg);
    const sun = getSolarPosition(t, lat, lng);

    if (pos.elevationDeg > maxAltitudeDeg) {
      maxAltitudeDeg = pos.elevationDeg;
      transitTime = formatLocalMinutes(720 + m);
    }

    if (m < 1440 && pos.elevationDeg >= 15 && sun.elevationDeg <= -12) {
      darkVisibleMinutes += stepMin;
    }

    if (m > 0) {
      if (prevElev < 0 && pos.elevationDeg >= 0 && !riseTime) {
        const frac = Math.max(0, Math.min(1, (0 - prevElev) / Math.max(1e-6, pos.elevationDeg - prevElev)));
        const crossMin = 720 + (m - stepMin) + frac * stepMin;
        riseTime = formatLocalMinutes(crossMin);
        riseAzimuthDeg = Math.round(
          getEquatorialHorizontalPosition(new Date(noonBaseMs + (m - stepMin + frac * stepMin) * 60000), lat, lng, raHours, decDeg)
            .azimuthDeg
        );
      }
      if (prevElev >= 0 && pos.elevationDeg < 0 && !setTime) {
        const frac = Math.max(0, Math.min(1, (0 - prevElev) / Math.min(-1e-6, pos.elevationDeg - prevElev)));
        const crossMin = 720 + (m - stepMin) + frac * stepMin;
        setTime = formatLocalMinutes(crossMin);
        setAzimuthDeg = Math.round(
          getEquatorialHorizontalPosition(new Date(noonBaseMs + (m - stepMin + frac * stepMin) * 60000), lat, lng, raHours, decDeg)
            .azimuthDeg
        );
      }
    }
    prevElev = pos.elevationDeg;
  }

  const midnightDate = new Date(noonBaseMs + 12 * 3600000);
  const moonIlluminationPercent = Math.round(getLunarPosition(midnightDate, lat, lng).illuminationPercent);
  const darkVisibleHours = Number((darkVisibleMinutes / 60).toFixed(1));
  const roundedMaxAlt = Math.round(maxAltitudeDeg);

  let rating: NightVisibilityRating = 'below';
  if (roundedMaxAlt < 5) rating = 'below';
  else if (darkVisibleHours >= 3.0 && roundedMaxAlt >= 25) rating = 'prime';
  else if (darkVisibleHours >= 1.5 && roundedMaxAlt >= 15) rating = 'good';
  else if (darkVisibleHours >= 0.5) rating = 'fair';
  else rating = 'low';

  return {
    riseTime,
    transitTime,
    setTime,
    maxAltitudeDeg: roundedMaxAlt,
    riseAzimuthDeg,
    setAzimuthDeg,
    darkVisibleHours,
    moonIlluminationPercent,
    rating,
  };
}

export function computeMonthlyMilkyWaySummary(
  year: number,
  month: number,
  lat: number,
  lng: number,
  utcOffsetHours: number
): MonthlyMilkyWayDay[] {
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const days: MonthlyMilkyWayDay[] = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const summary = computeTargetNightSummary(
      year,
      month,
      day,
      lat,
      lng,
      utcOffsetHours,
      GALACTIC_CORE_RA_HOURS,
      GALACTIC_CORE_DEC_DEG
    );
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const bestNight =
      summary.darkVisibleHours >= 1.5 && summary.maxAltitudeDeg >= 15 && summary.moonIlluminationPercent <= 30;
    days.push({
      day,
      dateStr,
      darkVisibleHours: summary.darkVisibleHours,
      maxAltitudeDeg: summary.maxAltitudeDeg,
      moonIlluminationPercent: summary.moonIlluminationPercent,
      riseTime: summary.riseTime,
      transitTime: summary.transitTime,
      setTime: summary.setTime,
      bestNight,
    });
  }

  return days;
}

export function computeAnnualLocationProfile(
  year: number,
  lat: number,
  lng: number,
  utcOffsetHours: number,
  elevationM: number
): AnnualLocationProfile {
  const months: AnnualMonthRecord[] = [];
  for (let month = 1; month <= 12; month++) {
    const solar = computeDailySolarEvents(year, month, 15, lat, lng, utcOffsetHours);
    const mw = computeTargetNightSummary(
      year,
      month,
      15,
      lat,
      lng,
      utcOffsetHours,
      GALACTIC_CORE_RA_HOURS,
      GALACTIC_CORE_DEC_DEG
    );
    months.push({
      month,
      darkHours: solar.darkHours,
      sunrise: solar.sunrise,
      sunset: solar.sunset,
      sunriseAzimuthDeg: solar.sunriseAzimuthDeg,
      sunsetAzimuthDeg: solar.sunsetAzimuthDeg,
      milkyWayMaxAltDeg: mw.maxAltitudeDeg,
      milkyWayDarkHours: mw.darkVisibleHours,
      milkyWayRating: mw.rating,
    });
  }

  const pressureHpa = Number(pressureFromAltitudeHpa(elevationM).toFixed(1));
  return {
    months,
    elevationM: Math.round(elevationM),
    elevationFt: Math.round(elevationM * 3.28084),
    pressureHpa,
    boilingPointC: Number(estimateBoilingPointC(pressureHpa).toFixed(1)),
    oxygenPercent: Math.round(relativeOxygenPercent(elevationM)),
  };
}

export function computeFovAndExposure(
  sensorWidthMm: number,
  sensorHeightMm: number,
  focalLengthMm: number,
  apertureF: number,
  pixelPitchUm: number,
  decDeg = 0
): FovAndExposureResult {
  const f = Math.max(1, focalLengthMm);
  const n = Math.max(0.7, apertureF);
  const p = Math.max(0.5, pixelPitchUm);
  const w = Math.max(1, sensorWidthMm);
  const h = Math.max(1, sensorHeightMm);

  const fovWidthDeg = 2 * Math.atan(w / (2 * f)) * DEG;
  const fovHeightDeg = 2 * Math.atan(h / (2 * f)) * DEG;
  const diag = Math.sqrt(w * w + h * h);
  const fovDiagonalDeg = 2 * Math.atan(diag / (2 * f)) * DEG;
  const arcsecPerPixel = (206.265 * p) / f;
  const rule500Sec = 500 / f;
  const cosDec = Math.max(0.2, Math.cos(decDeg * RAD));
  const npfSec = (35 * n + 30 * p) / (f * cosDec);

  return {
    fovWidthDeg: Number(fovWidthDeg.toFixed(2)),
    fovHeightDeg: Number(fovHeightDeg.toFixed(2)),
    fovDiagonalDeg: Number(fovDiagonalDeg.toFixed(2)),
    arcsecPerPixel: Number(arcsecPerPixel.toFixed(2)),
    rule500Sec: Number(rule500Sec.toFixed(1)),
    npfSec: Number(npfSec.toFixed(1)),
  };
}
