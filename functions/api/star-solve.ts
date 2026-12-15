export interface StarSolveEnv {
  STAR_SOLVE_UPSTREAM_URL?: string;
  STAR_SOLVE_API_TOKEN?: string;
  STAR_SOLVE_DAILY_LIMIT?: string;
  STAR_SOLVE_BURST_LIMIT?: string;
}

export interface SanitizedCentroid {
  x: number;
  y: number;
  brightness: number;
}

export interface SanitizedSolvePayload {
  width: number;
  height: number;
  centroids: SanitizedCentroid[];
  fov_estimate_deg?: number;
}

const MAX_BODY_BYTES = 48 * 1024;
const MIN_EDGE = 128;
const MAX_EDGE = 4096;
const MIN_CENTROIDS = 8;
const MAX_CENTROIDS = 120;
const DEFAULT_BURST_LIMIT = 6;
const DEFAULT_DAILY_LIMIT = 15;
const UPSTREAM_TIMEOUT_MS = 25_000;
const LOCAL_ATLAS_PATH = '/images/tools/constellation-atlas.webp';

const ALLOWED_PROD_ORIGINS = new Set([
  'https://stargazinghub.com',
  'https://www.stargazinghub.com',
]);

const memoryRateBuckets = new Map<string, { count: number; expiresAt: number }>();

const BASE_HEADERS: Record<string, string> = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
  'x-robots-tag': 'noindex, nofollow',
};

function jsonResponse(body: Record<string, unknown>, status: number, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...BASE_HEADERS, ...(extraHeaders || {}) },
  });
}

function isLocalOrigin(origin: string): boolean {
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
}

export function isOriginAllowed(request: Request): boolean {
  const secFetchSite = request.headers.get('sec-fetch-site');
  if (secFetchSite && !['same-origin', 'same-site', 'none'].includes(secFetchSite.toLowerCase())) {
    return false;
  }

  const origin = request.headers.get('origin');
  if (!origin) return true;

  let reqOrigin = '';
  try {
    reqOrigin = new URL(request.url).origin;
  } catch {
    return false;
  }

  if (ALLOWED_PROD_ORIGINS.has(origin)) return true;
  if (origin === reqOrigin && (origin.endsWith('.pages.dev') || isLocalOrigin(origin))) return true;
  if (isLocalOrigin(origin) && isLocalOrigin(reqOrigin)) return true;
  return false;
}

export function validateAndSanitizePayload(raw: unknown): { ok: true; payload: SanitizedSolvePayload } | { ok: false; code: string; message: string } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, code: 'invalid_request', message: 'Request body must be a JSON object.' };
  }
  const input = raw as Record<string, unknown>;
  const width = Number(input.width);
  const height = Number(input.height);
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < MIN_EDGE || width > MAX_EDGE || height < MIN_EDGE || height > MAX_EDGE) {
    return {
      ok: false,
      code: 'invalid_request',
      message: 'Analysis image dimensions must be between 128 and 4096 pixels.',
    };
  }

  if (!Array.isArray(input.centroids) || input.centroids.length < MIN_CENTROIDS || input.centroids.length > MAX_CENTROIDS) {
    return {
      ok: false,
      code: 'too_few_stars',
      message: 'Not enough distinct stars detected in this photo (at least 8 pinpoint stars are required).',
    };
  }

  const centroids: SanitizedCentroid[] = [];
  for (const item of input.centroids) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      return { ok: false, code: 'invalid_request', message: 'Invalid star centroid format.' };
    }
    const c = item as Record<string, unknown>;
    const x = Number(c.x);
    const y = Number(c.y);
    const brightness = Number(c.brightness);
    if (
      !Number.isFinite(x) ||
      !Number.isFinite(y) ||
      !Number.isFinite(brightness) ||
      brightness <= 0 ||
      x < 0 ||
      y < 0 ||
      x >= width ||
      y >= height
    ) {
      return { ok: false, code: 'invalid_request', message: 'Star centroid coordinates or brightness are out of bounds.' };
    }
    centroids.push({
      x: Math.round(x * 100) / 100,
      y: Math.round(y * 100) / 100,
      brightness: Math.round(brightness * 10000) / 10000,
    });
  }

  const payload: SanitizedSolvePayload = { width, height, centroids };
  if (input.fov_estimate_deg !== undefined && input.fov_estimate_deg !== null) {
    const fov = Number(input.fov_estimate_deg);
    if (!Number.isFinite(fov) || fov < 8 || fov > 100) {
      return { ok: false, code: 'invalid_request', message: 'Field-of-view estimate must be between 8° and 100°.' };
    }
    payload.fov_estimate_deg = Math.round(fov * 100) / 100;
  }

  return { ok: true, payload };
}

export function normalizeUpstreamUrl(raw?: string): string | null {
  const trimmed = String(raw || '').trim().replace(/\/+$/, '');
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    const isHttps = parsed.protocol === 'https:';
    const isLocalHttp = parsed.protocol === 'http:' && (parsed.hostname === '127.0.0.1' || parsed.hostname === 'localhost');
    if (!isHttps && !isLocalHttp) return null;
    return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, '');
  } catch {
    return null;
  }
}

function getClientIp(request: Request): string {
  const cfIp = request.headers.get('cf-connecting-ip');
  if (cfIp) return cfIp.trim();
  const xff = request.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  return 'unknown';
}

async function incrementBucket(
  origin: string,
  key: string,
  ttlSeconds: number,
  nowMs: number
): Promise<number> {
  // Prune stale in-memory keys periodically to prevent unbounded growth in long-lived isolates.
  if (memoryRateBuckets.size > 512) {
    for (const [k, entry] of memoryRateBuckets) {
      if (entry.expiresAt <= nowMs) memoryRateBuckets.delete(k);
    }
  }

  let count = 0;
  const mem = memoryRateBuckets.get(key);
  if (mem && mem.expiresAt > nowMs) {
    count = mem.count;
  }

  const cfCache = (globalThis as { caches?: { default?: Cache } }).caches?.default;
  const cacheKeyUrl = `${origin}/__rl/star-solve/${encodeURIComponent(key)}`;
  if (cfCache) {
    try {
      const cached = await cfCache.match(cacheKeyUrl);
      if (cached) {
        const cachedCount = Number(await cached.text());
        if (Number.isFinite(cachedCount) && cachedCount > count) {
          count = cachedCount;
        }
      }
    } catch {
      // Fall back to in-isolate bucket silently.
    }
  }

  const nextCount = count + 1;
  memoryRateBuckets.set(key, { count: nextCount, expiresAt: nowMs + ttlSeconds * 1000 });

  if (cfCache) {
    try {
      await cfCache.put(
        cacheKeyUrl,
        new Response(String(nextCount), {
          headers: { 'cache-control': `public, max-age=${ttlSeconds}` },
        })
      );
    } catch {
      // Ignore cache write errors.
    }
  }

  return nextCount;
}

export function resetMemoryRateBucketsForTest() {
  memoryRateBuckets.clear();
}

async function enforceRateLimits(
  origin: string,
  ip: string,
  env: StarSolveEnv,
  nowMs: number = Date.now()
): Promise<{ allowed: true } | { allowed: false; retryAfter: number }> {
  const burstLimit = Math.max(1, Number(env.STAR_SOLVE_BURST_LIMIT) || DEFAULT_BURST_LIMIT);
  const dailyLimit = Math.max(1, Number(env.STAR_SOLVE_DAILY_LIMIT) || DEFAULT_DAILY_LIMIT);

  const minuteBucket = Math.floor(nowMs / 60_000);
  const burstCount = await incrementBucket(origin, `m:${ip}:${minuteBucket}`, 70, nowMs);
  if (burstCount > burstLimit) {
    return { allowed: false, retryAfter: 60 };
  }

  const dayKey = new Date(nowMs).toISOString().slice(0, 10);
  const dailyCount = await incrementBucket(origin, `d:${ip}:${dayKey}`, 86_400, nowMs);
  if (dailyCount > dailyLimit) {
    return { allowed: false, retryAfter: 3600 };
  }

  return { allowed: true };
}

export function sanitizeSolveResponse(data: Record<string, unknown>): Record<string, unknown> {
  const overlay = data.overlay && typeof data.overlay === 'object' ? { ...(data.overlay as Record<string, unknown>) } : {};
  overlay.atlas_url = LOCAL_ATLAS_PATH;
  return {
    ok: true,
    image_width: data.image_width,
    image_height: data.image_height,
    solve: data.solve,
    matched_centroid_indices: Array.isArray(data.matched_centroid_indices) ? data.matched_centroid_indices : [],
    overlay,
    privacy: 'Photo stayed on your device; only star coordinates were analyzed.',
  };
}

export async function handleStarSolveRequest(
  request: Request,
  env: StarSolveEnv,
  fetchImpl: typeof fetch = fetch
): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse(
      { ok: false, code: 'method_not_allowed', message: 'Only POST requests are accepted.' },
      405,
      { allow: 'POST' }
    );
  }

  if (!isOriginAllowed(request)) {
    return jsonResponse(
      { ok: false, code: 'forbidden_origin', message: 'Cross-origin requests are not allowed.' },
      403
    );
  }

  const contentType = request.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse(
      { ok: false, code: 'unsupported_media_type', message: 'Content-Type must be application/json.' },
      415
    );
  }

  const declaredLength = Number(request.headers.get('content-length'));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return jsonResponse(
      { ok: false, code: 'payload_too_large', message: 'Request payload exceeds the 48 KB limit.' },
      413
    );
  }

  let rawText = '';
  try {
    rawText = await request.text();
  } catch {
    return jsonResponse({ ok: false, code: 'invalid_request', message: 'Unable to read request body.' }, 400);
  }

  if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
    return jsonResponse(
      { ok: false, code: 'payload_too_large', message: 'Request payload exceeds the 48 KB limit.' },
      413
    );
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawText);
  } catch {
    return jsonResponse({ ok: false, code: 'invalid_request', message: 'Invalid JSON body.' }, 400);
  }

  const validated = validateAndSanitizePayload(parsedBody);
  if (!validated.ok) {
    return jsonResponse({ ok: false, code: validated.code, message: validated.message }, 422);
  }

  const upstreamBase = normalizeUpstreamUrl(env.STAR_SOLVE_UPSTREAM_URL);
  if (!upstreamBase) {
    return jsonResponse(
      {
        ok: false,
        code: 'service_unavailable',
        message: 'The online solver is temporarily unavailable. Open Stargazing Hub on iOS or Android to identify stars offline right on your device.',
      },
      503
    );
  }

  const ip = getClientIp(request);
  const reqOrigin = new URL(request.url).origin;
  const limit = await enforceRateLimits(reqOrigin, ip, env);
  if (!limit.allowed) {
    return jsonResponse(
      {
        ok: false,
        code: 'rate_limited',
        message: 'You have reached the free web rate limit for now. Use the free Stargazing Hub app on iOS or Android for unlimited offline photo star recognition.',
      },
      429,
      { 'retry-after': String(limit.retryAfter) }
    );
  }

  const upstreamHeaders: Record<string, string> = {
    'content-type': 'application/json',
    accept: 'application/json',
    'user-agent': 'StargazingHub-StarIdentifier/1.0',
  };
  const apiToken = String(env.STAR_SOLVE_API_TOKEN || '').trim();
  if (apiToken) {
    upstreamHeaders.authorization = `Bearer ${apiToken}`;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS);
  let upstreamRes: Response;
  try {
    upstreamRes = await fetchImpl(`${upstreamBase}/v1/solve`, {
      method: 'POST',
      headers: upstreamHeaders,
      body: JSON.stringify(validated.payload),
      redirect: 'manual',
      signal: controller.signal,
    });
  } catch (error) {
    const isAbort = error instanceof Error && error.name === 'AbortError';
    return jsonResponse(
      {
        ok: false,
        code: isAbort ? 'upstream_timeout' : 'upstream_unreachable',
        message: 'The online solver timed out or is busy right now. Try again shortly, or solve this photo offline in the Stargazing Hub app.',
      },
      503
    );
  } finally {
    clearTimeout(timeoutId);
  }

  if (upstreamRes.status >= 300 && upstreamRes.status < 400) {
    return jsonResponse(
      {
        ok: false,
        code: 'service_unavailable',
        message: 'The online solver is temporarily unavailable. Open Stargazing Hub on iOS or Android to solve photos offline right on your device.',
      },
      502
    );
  }

  let upstreamJson: Record<string, unknown> | null = null;
  try {
    const parsed = await upstreamRes.json();
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      upstreamJson = parsed as Record<string, unknown>;
    }
  } catch {
    upstreamJson = null;
  }

  if (upstreamRes.ok && upstreamJson && upstreamJson.ok === true) {
    return jsonResponse(sanitizeSolveResponse(upstreamJson), 200);
  }

  if (upstreamRes.status === 422) {
    return jsonResponse(
      {
        ok: false,
        code: 'no_solution',
        message: 'Could not match this star field on the lightweight web solver. Narrow-field telephoto frames, faint skies, heavy city glow, or slight star trails often solve better with the deeper offline solver inside the Stargazing Hub app.',
      },
      422
    );
  }

  return jsonResponse(
    {
      ok: false,
      code: 'service_unavailable',
      message: 'The online solver is temporarily unavailable. Open Stargazing Hub on iOS or Android to solve photos offline right on your device.',
    },
    502
  );
}

export async function onRequest(context: { request: Request; env: StarSolveEnv }): Promise<Response> {
  return handleStarSolveRequest(context.request, context.env || {});
}
