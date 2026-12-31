interface Env {}

interface OpenMeteoResponse {
  timezone?: string;
  utc_offset_seconds?: number;
  hourly?: {
    time?: string[];
    cloud_cover?: number[];
    cloud_cover_low?: number[];
    cloud_cover_mid?: number[];
    cloud_cover_high?: number[];
    visibility?: number[];
    relative_humidity_2m?: number[];
    temperature_2m?: number[];
    wind_speed_10m?: number[];
  };
}

interface TonightHour {
  time: string;
  hourLabel: string;
  cloudCover: number;
  visibilityKm: number;
  humidity: number;
  tempC: number;
  windKmh: number;
  score: number;
}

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

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Content-Type': 'application/json; charset=utf-8',
};

export const onRequestOptions = async (): Promise<Response> => {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
};

export const onRequestGet = async (context: { request: Request; env: Env }): Promise<Response> => {
  const url = new URL(context.request.url);
  const latRaw = Number(url.searchParams.get('lat'));
  const lngRaw = Number(url.searchParams.get('lng'));

  if (!Number.isFinite(latRaw) || !Number.isFinite(lngRaw) || latRaw < -90 || latRaw > 90 || lngRaw < -180 || lngRaw > 180) {
    return new Response(JSON.stringify({ error: 'Invalid lat/lng coordinates.' }), {
      status: 400,
      headers: CORS_HEADERS,
    });
  }

  // Round to ~1.1 km grid so nearby visitors share Cloudflare edge cache entries
  const lat = Math.round(latRaw * 100) / 100;
  const lng = Math.round(lngRaw * 100) / 100;

  const upstream = new URL('/v1/forecast', 'https://' + 'api.open-meteo.com');
  upstream.searchParams.set('latitude', String(lat));
  upstream.searchParams.set('longitude', String(lng));
  upstream.searchParams.set(
    'hourly',
    'cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,visibility,relative_humidity_2m,temperature_2m,wind_speed_10m',
  );
  upstream.searchParams.set('forecast_days', '2');
  upstream.searchParams.set('timezone', 'auto');

  try {
    const res = await fetch(upstream.toString(), {
      cf: { cacheTtl: 1800, cacheEverything: true },
    } as RequestInit);

    if (!res.ok) {
      return new Response(JSON.stringify({ error: 'Weather provider unavailable.' }), {
        status: 502,
        headers: CORS_HEADERS,
      });
    }

    const data = (await res.json()) as OpenMeteoResponse;
    const h = data.hourly;
    const times = h?.time ?? [];
    if (!times.length) {
      return new Response(JSON.stringify({ error: 'No hourly forecast returned.' }), {
        status: 502,
        headers: CORS_HEADERS,
      });
    }

    // Select tonight's observing window: day 0 hours 20:00..23:00 and day 1 hours 00:00..04:00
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

    const sample = tonightHours.length ? tonightHours : [];
    const avgCloud = sample.length
      ? Math.round(sample.reduce((sum, item) => sum + item.cloudCover, 0) / sample.length)
      : 50;
    const avgVisKm = sample.length
      ? Math.round((sample.reduce((sum, item) => sum + item.visibilityKm, 0) / sample.length) * 10) / 10
      : 15;
    const avgHumidity = sample.length
      ? Math.round(sample.reduce((sum, item) => sum + item.humidity, 0) / sample.length)
      : 60;
    const avgTempC = sample.length
      ? Math.round((sample.reduce((sum, item) => sum + item.tempC, 0) / sample.length) * 10) / 10
      : 15;
    const avgScore = sample.length
      ? Math.round(sample.reduce((sum, item) => sum + item.score, 0) / sample.length)
      : 50;

    const bestHour = sample.reduce<TonightHour | null>(
      (best, cur) => (!best || cur.score > best.score ? cur : best),
      null,
    );

    const payload = {
      lat,
      lng,
      timezone: data.timezone ?? 'auto',
      tonight: {
        score: avgScore,
        rating: ratingFromScore(avgScore),
        avgCloudCover: avgCloud,
        avgVisibilityKm: avgVisKm,
        avgHumidity,
        avgTempC,
        bestHour: bestHour ? { hourLabel: bestHour.hourLabel, cloudCover: bestHour.cloudCover, score: bestHour.score } : null,
        hours: sample,
      },
      source: 'Open-Meteo',
      updatedAt: new Date().toISOString(),
    };

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        'Cache-Control': 'public, max-age=1800, s-maxage=1800',
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Failed to load live sky forecast.' }), {
      status: 502,
      headers: CORS_HEADERS,
    });
  }
};
