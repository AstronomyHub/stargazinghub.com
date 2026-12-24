import {
  normalizeStarLocale,
  resolveConstellationName,
  resolveDeepSkyName,
  resolveStarName,
  type StarIdentifierLocale,
} from '../data/starIdentifierCatalog.ts';
import type { StarCentroid } from './star-centroid-extractor.ts';

export interface SolveSummary {
  ra_deg: number;
  dec_deg: number;
  roll_deg: number;
  fov_deg: number;
  pixel_scale_arcsec: number;
  parity_flip: boolean;
  num_matches: number;
  rmse_arcsec: number;
  rmse_pixels: number;
  probability: number;
  solve_time_ms: number;
  total_time_ms: number;
}

export interface LineOverlay {
  iau: string;
  name: string;
  points: [[number, number], [number, number]];
}

export interface LabelOverlay {
  iau: string;
  name: string;
  x: number;
  y: number;
}

export interface IllustrationOverlay {
  iau: string;
  name: string;
  source_rect: [number, number, number, number];
  source_size: [number, number];
  transform: [number, number, number, number, number, number];
}

export interface StarOverlay {
  iau: string;
  hr: number;
  name: string;
  x: number;
  y: number;
  magnitude: number;
}

export interface DeepSkyOverlay {
  catalog_id: string;
  name: string;
  kind: string;
  x: number;
  y: number;
  magnitude?: number | null;
  size_arcmin_major?: number | null;
  size_arcmin_minor?: number | null;
}

export interface OverlayResult {
  lines: LineOverlay[];
  labels: LabelOverlay[];
  illustrations: IllustrationOverlay[];
  stars: StarOverlay[];
  deep_sky_objects: DeepSkyOverlay[];
  atlas_url: string;
}

export interface SolveApiResponse {
  ok: true;
  image_width: number;
  image_height: number;
  solve: SolveSummary;
  matched_centroid_indices: number[];
  overlay: OverlayResult;
  privacy?: string;
}

export type OverlayColorPreset = 'classic' | 'moonlight' | 'ember' | 'monochrome';

export interface RenderOptions {
  showLines: boolean;
  showLabels: boolean;
  showStarNames: boolean;
  showDeepSky: boolean;
  showIllustrations: boolean;
  showWatermark: boolean;
  watermarkText?: string;
  colorPreset: OverlayColorPreset;
  opacity: number;
}

export const OVERLAY_PALETTES: Record<
  OverlayColorPreset,
  { line: string; label: string; brightStar: string; deepSky: string }
> = {
  classic: { line: '#40E0D0', label: '#66F0E3', brightStar: '#FFD76A', deepSky: '#C4A7FF' },
  moonlight: { line: '#72B7FF', label: '#A8D4FF', brightStar: '#F0F7FF', deepSky: '#C6B7FF' },
  ember: { line: '#FF9A3A', label: '#FFC47D', brightStar: '#FFF0BD', deepSky: '#FFB4D4' },
  monochrome: { line: '#E7E7E7', label: '#F5F5F5', brightStar: '#FFFFFF', deepSky: '#D6D6D6' },
};

export const DEFAULT_WATERMARK = 'Identified with Stargazing Hub · stargazinghub.com';

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function localizeOverlay(result: SolveApiResponse, lang: string = 'en'): SolveApiResponse {
  const locale: StarIdentifierLocale = normalizeStarLocale(lang);
  const overlay = result.overlay || {
    lines: [],
    labels: [],
    illustrations: [],
    stars: [],
    deep_sky_objects: [],
    atlas_url: '/images/tools/constellation-atlas.webp',
  };

  return {
    ...result,
    overlay: {
      atlas_url: '/images/tools/constellation-atlas.webp',
      lines: (overlay.lines || []).map((line) => ({
        ...line,
        name: resolveConstellationName(locale, line.iau, line.name),
      })),
      labels: (overlay.labels || []).map((label) => ({
        ...label,
        name: resolveConstellationName(locale, label.iau, label.name),
      })),
      illustrations: (overlay.illustrations || []).map((ill) => ({
        ...ill,
        name: resolveConstellationName(locale, ill.iau, ill.name),
      })),
      stars: (overlay.stars || []).map((star) => ({
        ...star,
        name: resolveStarName(locale, star.hr, star.name),
      })),
      deep_sky_objects: (overlay.deep_sky_objects || []).map((dso) => ({
        ...dso,
        name: resolveDeepSkyName(locale, dso.catalog_id, dso.name),
      })),
    },
  };
}

export function localizeOverlayToEnglish(result: SolveApiResponse): SolveApiResponse {
  return localizeOverlay(result, 'en');
}

export function summarizeIdentifiedObjects(result: SolveApiResponse) {
  const constellationMap = new Map<string, string>();
  for (const label of result.overlay.labels || []) {
    if (label.iau && !constellationMap.has(label.iau)) {
      constellationMap.set(label.iau, label.name);
    }
  }
  for (const line of result.overlay.lines || []) {
    if (line.iau && !constellationMap.has(line.iau)) {
      constellationMap.set(line.iau, line.name);
    }
  }

  const stars = (result.overlay.stars || [])
    .filter((s) => Boolean(s.name))
    .slice()
    .sort((a, b) => a.magnitude - b.magnitude)
    .slice(0, 12);

  const deepSky = (result.overlay.deep_sky_objects || [])
    .filter((d) => Boolean(d.name))
    .slice()
    .sort((a, b) => (a.magnitude ?? 99) - (b.magnitude ?? 99))
    .slice(0, 12);

  return {
    constellations: [...constellationMap.entries()].map(([iau, name]) => ({ iau, name })),
    stars,
    deepSky,
  };
}

function getUiScale(width: number, height: number): number {
  return Math.min(width, height) / 380;
}

function getStarGap(pixelScaleArcsec: number, width: number, height: number): number {
  const pixelScale = Number(pixelScaleArcsec) > 0 ? Number(pixelScaleArcsec) : 50;
  const gapFactor = clamp(50 / pixelScale, 0.6, 2.8);
  return 3 * gapFactor * getUiScale(width, height);
}

function splitSegmentForStarGaps(
  points: [[number, number], [number, number]],
  stars: StarCentroid[],
  brightThreshold: number,
  baseGap: number,
  uiScale: number
): Array<[[number, number], [number, number]]> {
  const [start, end] = points;
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const lengthSq = dx * dx + dy * dy;
  const length = Math.sqrt(lengthSq);
  if (!Number.isFinite(length) || length <= 0) return [];

  const endpointRatio = clamp(baseGap / length, 0, 0.48);
  const intervals: Array<[number, number]> =
    endpointRatio > 0 ? [[0, endpointRatio], [1 - endpointRatio, 1]] : [];

  const strokeClearance = uiScale * 1.9;
  for (const star of stars) {
    const rawT = ((star.x - start[0]) * dx + (star.y - start[1]) * dy) / lengthSq;
    if (rawT < -0.02 || rawT > 1.02) continue;
    const t = clamp(rawT, 0, 1);
    const px = start[0] + dx * t;
    const py = start[1] + dy * t;
    const perp = Math.hypot(star.x - px, star.y - py);
    const isBright = star.brightness >= brightThreshold;
    const clearance = Math.max(baseGap, (isBright ? 3.2 : 1.7) * uiScale + strokeClearance);
    if (perp > clearance) continue;
    const along = Math.sqrt(Math.max(0, clearance * clearance - perp * perp));
    intervals.push([clamp(t - along / length, 0, 1), clamp(t + along / length, 0, 1)]);
  }

  intervals.sort((a, b) => a[0] - b[0]);
  const merged: Array<[number, number]> = [];
  for (const iv of intervals) {
    const prev = merged[merged.length - 1];
    if (prev && iv[0] <= prev[1]) prev[1] = Math.max(prev[1], iv[1]);
    else merged.push([iv[0], iv[1]]);
  }

  const pointAt = (t: number): [number, number] => [start[0] + dx * t, start[1] + dy * t];
  const fragments: Array<[[number, number], [number, number]]> = [];
  let cursor = 0;
  for (const iv of merged) {
    if (iv[0] - cursor > 0.0002) fragments.push([pointAt(cursor), pointAt(iv[0])]);
    cursor = Math.max(cursor, iv[1]);
  }
  if (1 - cursor > 0.0002) fragments.push([pointAt(cursor), pointAt(1)]);
  return fragments;
}

interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

function drawLabelText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  occupied: Rect[],
  width: number,
  height: number,
  uiScale: number,
  color: string,
  opts: { fontScale?: number; fontWeight?: number; anchorRadius?: number; skipOnOverlap?: boolean } = {}
) {
  const fontSize = Math.max(11, 11 * uiScale * (opts.fontScale || 1));
  ctx.font = `${opts.fontWeight || 600} ${fontSize}px "DM Sans", -apple-system, BlinkMacSystemFont, sans-serif`;
  const textWidth = ctx.measureText(text).width;
  const textHeight = fontSize * 1.25;
  const gap = (opts.anchorRadius || 0) + 3 * uiScale;
  const pad = 4 * uiScale;

  const candidates: Array<[number, number]> = [
    [x + gap, y - textHeight / 2],
    [x - textWidth - gap, y - textHeight / 2],
    [x - textWidth / 2, y - textHeight - gap],
    [x - textWidth / 2, y + gap],
  ];

  const clampRect = ([cx, cy]: [number, number]): Rect => ({
    x: clamp(cx, pad, Math.max(pad, width - textWidth - pad)),
    y: clamp(cy, pad, Math.max(pad, height - textHeight - pad)),
    width: textWidth,
    height: textHeight,
  });

  const overlaps = (a: Rect, b: Rect) =>
    a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;

  const chosen = candidates.map(clampRect).find((rect) => !occupied.some((o) => overlaps(rect, o)));
  if (!chosen && opts.skipOnOverlap) return;
  const finalRect = chosen || clampRect(candidates[0]);
  occupied.push({
    x: finalRect.x - pad * 0.6,
    y: finalRect.y - pad * 0.6,
    width: finalRect.width + pad * 1.2,
    height: finalRect.height + pad * 1.2,
  });

  ctx.fillStyle = color;
  ctx.shadowColor = 'rgba(0, 0, 0, 0.92)';
  ctx.shadowBlur = 3 * uiScale;
  ctx.shadowOffsetX = 0.8 * uiScale;
  ctx.shadowOffsetY = 0.8 * uiScale;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(text, finalRect.x, finalRect.y);
}

export function renderSolvedOverlay(
  canvas: HTMLCanvasElement,
  sourceImage: CanvasImageSource,
  result: SolveApiResponse,
  centroids: StarCentroid[],
  options: RenderOptions,
  atlasImage?: HTMLImageElement | null,
  targetWidth?: number,
  targetHeight?: number
) {
  const width = result.image_width;
  const height = result.image_height;
  const outW = targetWidth || width;
  const outH = targetHeight || height;
  canvas.width = outW;
  canvas.height = outH;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, outW, outH);
  ctx.save();
  ctx.scale(outW / width, outH / height);
  ctx.drawImage(sourceImage, 0, 0, width, height);

  const uiScale = getUiScale(width, height);
  const palette = OVERLAY_PALETTES[options.colorPreset] || OVERLAY_PALETTES.classic;
  const opacity = clamp(options.opacity, 0.15, 1);

  const matchedStars = (result.matched_centroid_indices || [])
    .map((idx) => centroids[idx])
    .filter((s): s is StarCentroid => Boolean(s));
  const sortedB = matchedStars.map((s) => s.brightness).sort((a, b) => b - a);
  const brightThreshold = sortedB[Math.max(0, Math.ceil(sortedB.length * 0.12) - 1)] || Infinity;

  if (options.showIllustrations && atlasImage && result.overlay.illustrations.length > 0) {
    ctx.save();
    ctx.globalAlpha = 0.32 * opacity;
    ctx.globalCompositeOperation = 'screen';
    for (const ill of result.overlay.illustrations) {
      const [sx, sy, sw, sh] = ill.source_rect;
      const [sourceW, sourceH] = ill.source_size;
      const [a, b, c, d, e, f] = ill.transform;
      ctx.save();
      ctx.transform(a, b, c, d, e, f);
      ctx.drawImage(atlasImage, sx, sy, sw, sh, 0, 0, sourceW, sourceH);
      ctx.restore();
    }
    ctx.restore();
  }

  if (options.showLines && result.overlay.lines.length > 0) {
    const baseGap = getStarGap(result.solve.pixel_scale_arcsec, width, height);
    ctx.save();
    ctx.globalAlpha = 0.68 * opacity;
    ctx.strokeStyle = palette.line;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(1, uiScale * 1.05);
    for (const line of result.overlay.lines) {
      const fragments = splitSegmentForStarGaps(line.points, matchedStars, brightThreshold, baseGap, uiScale);
      for (const [p0, p1] of fragments) {
        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]);
        ctx.lineTo(p1[0], p1[1]);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  const visibleDso = options.showDeepSky
    ? (result.overlay.deep_sky_objects || [])
        .filter((obj) => obj.magnitude == null || obj.magnitude <= 8.5)
        .slice(0, 14)
    : [];

  const dsoRadii = new Map<DeepSkyOverlay, number>();
  if (visibleDso.length > 0) {
    ctx.save();
    ctx.globalAlpha = 0.9 * opacity;
    ctx.strokeStyle = palette.deepSky;
    ctx.lineWidth = Math.max(1, uiScale * 0.85);
    ctx.setLineDash([2.8 * uiScale, 2.6 * uiScale]);
    for (const obj of visibleDso) {
      const angularRadius =
        obj.size_arcmin_major && obj.size_arcmin_major > 0
          ? (obj.size_arcmin_major * 30) / Math.max(1, result.solve.pixel_scale_arcsec)
          : 0;
      const radius = clamp(angularRadius, 4 * uiScale, 26 * uiScale);
      dsoRadii.set(obj, radius);
      ctx.beginPath();
      ctx.arc(obj.x, obj.y, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  if (options.showLabels || options.showStarNames || visibleDso.length > 0) {
    ctx.save();
    ctx.globalAlpha = 0.94 * opacity;
    const occupied: Rect[] = visibleDso.map((obj) => {
      const r = dsoRadii.get(obj) || 4 * uiScale;
      return { x: obj.x - r, y: obj.y - r, width: r * 2, height: r * 2 };
    });

    if (options.showLabels) {
      for (const label of result.overlay.labels || []) {
        if (!label.name) continue;
        drawLabelText(ctx, label.name, label.x, label.y, occupied, width, height, uiScale, palette.label, {
          fontScale: 1.02,
          fontWeight: 600,
        });
      }
    }

    for (const obj of visibleDso) {
      if (!obj.name) continue;
      drawLabelText(ctx, obj.name, obj.x, obj.y, occupied, width, height, uiScale, palette.deepSky, {
        anchorRadius: dsoRadii.get(obj) || 4 * uiScale,
        fontScale: 0.84,
        fontWeight: 500,
        skipOnOverlap: true,
      });
    }

    if (options.showStarNames) {
      const namedStars = (result.overlay.stars || [])
        .filter((star) => Boolean(star.name) && star.magnitude <= 3.5)
        .slice()
        .sort((a, b) => a.magnitude - b.magnitude)
        .slice(0, 18);
      for (const star of namedStars) {
        drawLabelText(ctx, star.name, star.x, star.y, occupied, width, height, uiScale, palette.brightStar, {
          anchorRadius: 2 * uiScale,
          fontScale: 0.82,
          fontWeight: 500,
          skipOnOverlap: true,
        });
      }
    }

    ctx.restore();
  }

  if (options.showWatermark) {
    const fontSize = Math.max(12, Math.round(width / 64));
    const watermark = options.watermarkText || DEFAULT_WATERMARK;
    ctx.save();
    ctx.font = `500 ${fontSize}px "DM Sans", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans", sans-serif`;
    ctx.fillStyle = 'rgba(241, 246, 255, 0.72)';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
    ctx.shadowBlur = 4;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText(watermark, width - fontSize * 0.9, height - fontSize * 0.75);
    ctx.restore();
  }

  ctx.restore();
}
