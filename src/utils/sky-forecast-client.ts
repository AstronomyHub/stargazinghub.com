export interface TonightHour {
  time: string;
  hourLabel: string;
  cloudCover: number;
  visibilityKm: number;
  humidity: number;
  tempC: number;
  windKmh: number;
  score: number;
}

export interface TonightForecast {
  score: number;
  rating: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  avgCloudCover: number;
  avgVisibilityKm: number;
  avgHumidity: number;
  avgTempC: number;
  bestHour: { hourLabel: string; cloudCover: number; score: number } | null;
  hours: TonightHour[];
}

interface OpenMeteoResponse {
  hourly?: {
    time?: string[];
    cloud_cover?: number[];
    visibility?: number[];
    relative_humidity_2m?: number[];
    temperature_2m?: number[];
    wind_speed_10m?: number[];
  };
}

const CACHE_TTL_MS = 30 * 60 * 1000;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function computeHourScore(cloudCover: number, visibilityM: number, humidity: number, windKmh: number): number {
  const cloudPenalty = cloudCover * 0.72;
  const visKm = visibilityM / 1000;
  const visPenalty = visKm >= 20 ? 0 : clamp((20 - visKm) * 1.1, 0, 18);
  const humidityPenalty = humidity <= 70 ? 0 : clamp((humidity - 70) * 0.35, 0, 10);
  const windPenalty = windKmh <= 20 ? 0 : clamp((windKmh - 20) * 0.2, 0, 6);
  return Math.round(clamp(100 - cloudPenalty - visPenalty - humidityPenalty - windPenalty, 0, 100));
}

function ratingFromScore(score: number): 'Excellent' | 'Good' | 'Fair' | 'Poor' {
  if (score >= 78) return 'Excellent';
  if (score >= 58) return 'Good';
  if (score >= 35) return 'Fair';
  return 'Poor';
}

export async function fetchLiveSkyForecast(latRaw: number, lngRaw: number): Promise<TonightForecast | null> {
  const lat = Math.round(latRaw * 100) / 100;
  const lng = Math.round(lngRaw * 100) / 100;
  const cacheKey = `sh_sky_fc_v1_${lat}_${lng}`;

  try {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached) as { exp: number; data: TonightForecast };
      if (parsed.exp > Date.now() && parsed.data) return parsed.data;
    }
  } catch {
    // Ignore storage access errors in private browsing
  }

  const upstream = new URL('/v1/forecast', 'https://' + 'api.open-meteo.com');
  upstream.searchParams.set('latitude', String(lat));
  upstream.searchParams.set('longitude', String(lng));
  upstream.searchParams.set(
    'hourly',
    'cloud_cover,visibility,relative_humidity_2m,temperature_2m,wind_speed_10m',
  );
  upstream.searchParams.set('forecast_days', '2');
  upstream.searchParams.set('timezone', 'auto');

  const res = await fetch(upstream.toString());
  if (!res.ok) return null;

  const data = (await res.json()) as OpenMeteoResponse;
  const h = data.hourly;
  const times = h?.time ?? [];
  if (!times.length) return null;

  const firstDate = times[0].slice(0, 10);
  const secondDate = times.find((t) => t.slice(0, 10) !== firstDate)?.slice(0, 10) ?? '';

  const tonightHours: TonightHour[] = [];
  for (let i = 0; i < times.length; i++) {
    const ts = times[i];
    const datePart = ts.slice(0, 10);
    const hourNum = Number(ts.slice(11, 13));
    const isTonight =
      (datePart === firstDate && hourNum >= 20) ||
      (datePart === secondDate && hourNum <= 4);

    if (!isTonight) continue;

    const cloudCover = Math.round(h?.cloud_cover?.[i] ?? 50);
    const visM = h?.visibility?.[i] ?? 15000;
    const humidity = Math.round(h?.relative_humidity_2m?.[i] ?? 60);
    const tempC = Math.round((h?.temperature_2m?.[i] ?? 15) * 10) / 10;
    const windKmh = Math.round(h?.wind_speed_10m?.[i] ?? 10);
    const score = computeHourScore(cloudCover, visM, humidity, windKmh);

    tonightHours.push({
      time: ts,
      hourLabel: ts.slice(11, 16),
      cloudCover,
      visibilityKm: Math.round((visM / 1000) * 10) / 10,
      humidity,
      tempC,
      windKmh,
      score,
    });
  }

  if (!tonightHours.length) return null;

  const avgCloud = Math.round(tonightHours.reduce((s, x) => s + x.cloudCover, 0) / tonightHours.length);
  const avgVisKm = Math.round((tonightHours.reduce((s, x) => s + x.visibilityKm, 0) / tonightHours.length) * 10) / 10;
  const avgHumidity = Math.round(tonightHours.reduce((s, x) => s + x.humidity, 0) / tonightHours.length);
  const avgTempC = Math.round((tonightHours.reduce((s, x) => s + x.tempC, 0) / tonightHours.length) * 10) / 10;
  const avgScore = Math.round(tonightHours.reduce((s, x) => s + x.score, 0) / tonightHours.length);
  const bestHour = tonightHours.reduce<TonightHour | null>(
    (best, cur) => (!best || cur.score > best.score ? cur : best),
    null,
  );

  const result: TonightForecast = {
    score: avgScore,
    rating: ratingFromScore(avgScore),
    avgCloudCover: avgCloud,
    avgVisibilityKm: avgVisKm,
    avgHumidity,
    avgTempC,
    bestHour: bestHour ? { hourLabel: bestHour.hourLabel, cloudCover: bestHour.cloudCover, score: bestHour.score } : null,
    hours: tonightHours,
  };

  try {
    sessionStorage.setItem(cacheKey, JSON.stringify({ exp: Date.now() + CACHE_TTL_MS, data: result }));
  } catch {
    // Ignore quota/storage errors
  }

  return result;
}
