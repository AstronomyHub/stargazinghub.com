export interface StarCentroid {
  x: number;
  y: number;
  brightness: number;
}

export interface StarExtractorOptions {
  innerRadius?: number;
  outerRadius?: number;
  centroidRadius?: number;
  minResponse?: number;
  minPeak?: number;
  minSeparation?: number;
  uniformGrid?: number;
  maxCandidates?: number;
  maxCentroids?: number;
}

export const DEFAULT_EXTRACTOR_OPTIONS = Object.freeze({
  innerRadius: 1,
  outerRadius: 7,
  centroidRadius: 3,
  minResponse: 1.2,
  minPeak: 2.5,
  minSeparation: 4,
  uniformGrid: 3,
  maxCandidates: 3000,
  maxCentroids: 120,
});

function buildIntegralImage(luminance: Float32Array, width: number, height: number): Float64Array {
  const stride = width + 1;
  const integral = new Float64Array(stride * (height + 1));
  for (let y = 0; y < height; y++) {
    let rowSum = 0;
    for (let x = 0; x < width; x++) {
      rowSum += luminance[y * width + x];
      integral[(y + 1) * stride + x + 1] = integral[y * stride + x + 1] + rowSum;
    }
  }
  return integral;
}

function boxSum(integral: Float64Array, stride: number, x0: number, y0: number, x1: number, y1: number): number {
  return (
    integral[y1 * stride + x1] -
    integral[y0 * stride + x1] -
    integral[y1 * stride + x0] +
    integral[y0 * stride + x0]
  );
}

function isLocalMaximum(response: Float32Array, width: number, index: number, score: number): boolean {
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if ((dx || dy) && response[index + dy * width + dx] >= score) return false;
    }
  }
  return true;
}

function suppressNearbyCandidates<T extends StarCentroid>(
  candidates: T[],
  minSeparation: number,
  maxCandidates: number
): T[] {
  const cellSize = Math.max(1, minSeparation);
  const buckets = new Map<string, T[]>();
  const accepted: T[] = [];

  for (const candidate of candidates) {
    const cellX = Math.floor(candidate.x / cellSize);
    const cellY = Math.floor(candidate.y / cellSize);
    let overlaps = false;
    for (let dy = -1; dy <= 1 && !overlaps; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const nearby = buckets.get(`${cellX + dx},${cellY + dy}`);
        if (nearby && nearby.some((other) => Math.hypot(candidate.x - other.x, candidate.y - other.y) < minSeparation)) {
          overlaps = true;
          break;
        }
      }
    }
    if (overlaps) continue;
    accepted.push(candidate);
    const key = `${cellX},${cellY}`;
    const list = buckets.get(key);
    if (list) list.push(candidate);
    else buckets.set(key, [candidate]);
    if (accepted.length >= maxCandidates) break;
  }

  return accepted;
}

function selectSpatiallyBalanced(
  candidates: StarCentroid[],
  width: number,
  height: number,
  gridSize: number,
  maxCentroids: number
): StarCentroid[] {
  const cells: StarCentroid[][] = Array.from({ length: gridSize * gridSize }, () => []);
  for (const candidate of candidates) {
    const cellX = Math.min(gridSize - 1, Math.floor((candidate.x / width) * gridSize));
    const cellY = Math.min(gridSize - 1, Math.floor((candidate.y / height) * gridSize));
    cells[cellY * gridSize + cellX].push(candidate);
  }
  const selected: StarCentroid[] = [];
  for (let depth = 0; selected.length < maxCentroids; depth++) {
    let added = 0;
    for (const cell of cells) {
      if (!cell[depth]) continue;
      selected.push(cell[depth]);
      added++;
      if (selected.length >= maxCentroids) break;
    }
    if (!added) break;
  }
  selected.sort((a, b) => b.brightness - a.brightness);
  return selected;
}

/**
 * Extract star centroids locally from RGBA pixels using integral-image local
 * background subtraction so Milky Way glow, clouds, horizons and sky gradients
 * cancel out while compact stellar PSFs remain ranked at the top.
 */
export function extractStarCentroidsFromRgba(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
  options: StarExtractorOptions = {}
): { centroids: StarCentroid[]; totalDetected: number } {
  const config = { ...DEFAULT_EXTRACTOR_OPTIONS, ...options };
  if (!rgba || rgba.length !== width * height * 4) {
    throw new Error('RGBA buffer length does not match image dimensions.');
  }
  if (width <= config.outerRadius * 2 + 2 || height <= config.outerRadius * 2 + 2) {
    return { centroids: [], totalDetected: 0 };
  }

  const luminance = new Float32Array(width * height);
  for (let index = 0; index < luminance.length; index++) {
    const source = index * 4;
    luminance[index] = rgba[source] * 0.2126 + rgba[source + 1] * 0.7152 + rgba[source + 2] * 0.0722;
  }

  const integral = buildIntegralImage(luminance, width, height);
  const stride = width + 1;
  const response = new Float32Array(width * height);
  const { innerRadius, outerRadius, centroidRadius } = config;
  const innerArea = (innerRadius * 2 + 1) ** 2;
  const outerArea = (outerRadius * 2 + 1) ** 2;
  const annulusArea = outerArea - innerArea;
  const centroidArea = (centroidRadius * 2 + 1) ** 2;

  for (let y = outerRadius; y < height - outerRadius; y++) {
    for (let x = outerRadius; x < width - outerRadius; x++) {
      const inner = boxSum(integral, stride, x - innerRadius, y - innerRadius, x + innerRadius + 1, y + innerRadius + 1);
      const outer = boxSum(integral, stride, x - outerRadius, y - outerRadius, x + outerRadius + 1, y + outerRadius + 1);
      response[y * width + x] = inner / innerArea - (outer - inner) / annulusArea;
    }
  }

  const candidates: StarCentroid[] = [];
  for (let y = outerRadius + 1; y < height - outerRadius - 1; y++) {
    for (let x = outerRadius + 1; x < width - outerRadius - 1; x++) {
      const index = y * width + x;
      const score = response[index];
      if (score < config.minResponse || !isLocalMaximum(response, width, index, score)) continue;

      const outer = boxSum(integral, stride, x - outerRadius, y - outerRadius, x + outerRadius + 1, y + outerRadius + 1);
      const core = boxSum(integral, stride, x - centroidRadius, y - centroidRadius, x + centroidRadius + 1, y + centroidRadius + 1);
      const background = (outer - core) / (outerArea - centroidArea);

      let mass = 0;
      let weightedX = 0;
      let weightedY = 0;
      let weightedXX = 0;
      let weightedYY = 0;
      let weightedXY = 0;
      let peak = 0;

      for (let py = y - centroidRadius; py <= y + centroidRadius; py++) {
        for (let px = x - centroidRadius; px <= x + centroidRadius; px++) {
          const value = Math.max(0, luminance[py * width + px] - background);
          mass += value;
          weightedX += px * value;
          weightedY += py * value;
          weightedXX += px * px * value;
          weightedYY += py * py * value;
          weightedXY += px * py * value;
          if (value > peak) peak = value;
        }
      }

      if (mass <= 0 || peak < config.minPeak) continue;
      const centroidX = weightedX / mass;
      const centroidY = weightedY / mass;
      const cxx = Math.max(0, weightedXX / mass - centroidX * centroidX);
      const cyy = Math.max(0, weightedYY / mass - centroidY * centroidY);
      const cxy = weightedXY / mass - centroidX * centroidY;
      const trace = cxx + cyy;
      const determinant = cxx * cyy - cxy * cxy;
      const discriminant = Math.sqrt(Math.max(0, trace * trace - 4 * determinant));
      const major = Math.max(0.04, (trace + discriminant) / 2);
      const minor = Math.max(0.04, (trace - discriminant) / 2);
      const axisRatio = Math.sqrt(major / minor);
      const concentration = peak / mass;

      const axisWeight = Math.max(0.58, Math.min(1.04, 1.08 - Math.max(0, axisRatio - 1) * 0.12));
      const concentrationWeight = Math.max(0.72, Math.min(1.06, 0.72 + concentration * 2.8));

      candidates.push({
        x: Math.round(centroidX * 100) / 100,
        y: Math.round(centroidY * 100) / 100,
        brightness: Math.round(score * axisWeight * concentrationWeight * 10000) / 10000,
      });
    }
  }

  candidates.sort((a, b) => b.brightness - a.brightness);
  const separated = suppressNearbyCandidates(candidates, config.minSeparation, config.maxCandidates);
  const centroids = selectSpatiallyBalanced(separated, width, height, config.uniformGrid, config.maxCentroids);

  return { centroids, totalDetected: separated.length };
}
