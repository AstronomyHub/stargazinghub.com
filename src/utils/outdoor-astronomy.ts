const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;
const STANDARD_SEA_LEVEL_HPA = 1013.25;

export type PressureUnit = 'hPa' | 'inHg' | 'mmHg';

export interface SolarPositionResult {
  azimuthDeg: number;
  elevationDeg: number;
  shadowAzimuthDeg: number;
  shadowRatio: number | null;
  compassLabel: string;
}

export interface LunarPositionResult {
  azimuthDeg: number;
  elevationDeg: number;
  illuminationPercent: number;
  phaseName: string;
  compassLabel: string;
}

const COMPASS_POINTS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];

export function normalizeDegrees(deg: number): number {
  const mod = deg % 360;
  return mod < 0 ? mod + 360 : mod;
}

export function compassDirectionLabel(azimuthDeg: number): string {
  const idx = Math.round(normalizeDegrees(azimuthDeg) / 22.5) % 16;
  return COMPASS_POINTS[idx];
}

/**
 * International Standard Atmosphere (troposphere) barometric altitude formula.
 * Valid up to ~11,000 m with standard sea-level pressure adjustment (QNH).
 */
export function altitudeFromPressureMeters(pressureHpa: number, seaLevelHpa = STANDARD_SEA_LEVEL_HPA): number {
  const p = Math.max(10, pressureHpa);
  const p0 = Math.max(850, Math.min(1100, seaLevelHpa));
  return 44330.769 * (1 - Math.pow(p / p0, 1 / 5.25588));
}

export function pressureFromAltitudeHpa(altitudeMeters: number, seaLevelHpa = STANDARD_SEA_LEVEL_HPA): number {
  const h = Math.max(-500, Math.min(11000, altitudeMeters));
  const p0 = Math.max(850, Math.min(1100, seaLevelHpa));
  return p0 * Math.pow(1 - h / 44330.769, 5.25588);
}

export function convertPressure(value: number, from: PressureUnit, to: PressureUnit): number {
  const hpa = from === 'hPa'
    ? value
    : from === 'inHg'
      ? value * 33.8638866667
      : value * 1.33322387415;

  if (to === 'hPa') return hpa;
  if (to === 'inHg') return hpa / 33.8638866667;
  return hpa / 1.33322387415;
}

export function estimateBoilingPointC(pressureHpa: number): number {
  const p = Math.max(100, pressureHpa);
  // Antoine-like empirical fit for water near 300-1100 hPa
  return 100 + 28.5 * Math.log(p / STANDARD_SEA_LEVEL_HPA);
}

export function relativeOxygenPercent(altitudeMeters: number): number {
  const p = pressureFromAltitudeHpa(altitudeMeters);
  return Math.max(10, Math.min(110, (p / STANDARD_SEA_LEVEL_HPA) * 100));
}

function toJulianDaysSinceJ2000(date: Date): number {
  return date.getTime() / 86400000 - 10957.5;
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

function gmstDegrees(d: number): number {
  return normalizeDegrees(280.46061837 + 360.98564736629 * d);
}

function solarCoordinates(d: number) {
  const g = normalizeDegrees(357.529 + 0.98560028 * d) * RAD;
  const q = normalizeDegrees(280.459 + 0.98564736 * d);
  const L = normalizeDegrees(q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * RAD;
  const e = (23.439 - 0.00000036 * d) * RAD;

  const raRad = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L));
  const decRad = Math.asin(Math.sin(e) * Math.sin(L));
  return { raRad, decRad, eclipticLonRad: L };
}

export function getSolarPosition(date: Date, lat: number, lng: number): SolarPositionResult {
  const d = toJulianDaysSinceJ2000(date);
  const { raRad, decRad } = solarCoordinates(d);
  const { azimuthDeg, elevationDeg } = celestialToHorizontal(raRad, decRad, gmstDegrees(d), lat, lng);
  const shadowAzimuthDeg = normalizeDegrees(azimuthDeg + 180);
  const shadowRatio = elevationDeg > 0.5 ? 1 / Math.tan(elevationDeg * RAD) : null;

  return {
    azimuthDeg,
    elevationDeg,
    shadowAzimuthDeg,
    shadowRatio,
    compassLabel: compassDirectionLabel(azimuthDeg),
  };
}

export function getLunarPosition(date: Date, lat: number, lng: number): LunarPositionResult {
  const d = toJulianDaysSinceJ2000(date);
  const L = normalizeDegrees(218.316 + 13.176396 * d) * RAD;
  const M = normalizeDegrees(134.963 + 13.064993 * d) * RAD;
  const F = normalizeDegrees(93.272 + 13.229350 * d) * RAD;

  const lon = L + (6.289 * RAD) * Math.sin(M);
  const latEcl = (5.128 * RAD) * Math.sin(F);
  const e = (23.4397 - 0.00000036 * d) * RAD;

  const raRad = Math.atan2(Math.sin(lon) * Math.cos(e) - Math.tan(latEcl) * Math.sin(e), Math.cos(lon));
  const decRad = Math.asin(Math.sin(latEcl) * Math.cos(e) + Math.cos(latEcl) * Math.sin(e) * Math.sin(lon));
  const { azimuthDeg, elevationDeg } = celestialToHorizontal(raRad, decRad, gmstDegrees(d), lat, lng);

  const sun = solarCoordinates(d);
  const phaseAngleDeg = normalizeDegrees((lon - sun.eclipticLonRad) * DEG);
  const illuminationPercent = ((1 - Math.cos(phaseAngleDeg * RAD)) / 2) * 100;

  let phaseName = 'Waxing Crescent';
  if (phaseAngleDeg < 22.5 || phaseAngleDeg >= 337.5) phaseName = 'New Moon';
  else if (phaseAngleDeg < 67.5) phaseName = 'Waxing Crescent';
  else if (phaseAngleDeg < 112.5) phaseName = 'First Quarter';
  else if (phaseAngleDeg < 157.5) phaseName = 'Waxing Gibbous';
  else if (phaseAngleDeg < 202.5) phaseName = 'Full Moon';
  else if (phaseAngleDeg < 247.5) phaseName = 'Waning Gibbous';
  else if (phaseAngleDeg < 292.5) phaseName = 'Last Quarter';
  else phaseName = 'Waning Crescent';

  return {
    azimuthDeg,
    elevationDeg,
    illuminationPercent,
    phaseName,
    compassLabel: compassDirectionLabel(azimuthDeg),
  };
}

export function formatCoordinatesDms(lat: number, lng: number): string {
  const formatAxis = (val: number, pos: string, neg: string) => {
    const hemi = val >= 0 ? pos : neg;
    const abs = Math.abs(val);
    const deg = Math.floor(abs);
    const minFloat = (abs - deg) * 60;
    const min = Math.floor(minFloat);
    const sec = ((minFloat - min) * 60).toFixed(1);
    return `${deg}° ${min}′ ${sec}″ ${hemi}`;
  };
  return `${formatAxis(lat, 'N', 'S')}, ${formatAxis(lng, 'E', 'W')}`;
}
