import { extractStarCentroidsFromRgba, type StarCentroid } from '../utils/star-centroid-extractor';
import {
  DEFAULT_WATERMARK,
  localizeOverlay,
  renderSolvedOverlay,
  summarizeIdentifiedObjects,
  type OverlayColorPreset,
  type RenderOptions,
  type SolveApiResponse,
} from '../utils/star-identifier-overlay';
import type { StarIdentifierClientStrings } from '../data/starIdentifierI18n';

const MAX_ANALYSIS_EDGE = 1280;
const MAX_EXPORT_EDGE = 2400;

const FALLBACK_UI: StarIdentifierClientStrings = {
  showOriginal: 'Show Original',
  showAnnotations: 'Show Annotations',
  watermark: DEFAULT_WATERMARK,
  unsupportedTitle: 'Unsupported file type',
  unsupportedBody: 'Please select a JPG, PNG, or WebP night-sky photo.',
  readingTitle: 'Reading photo locally on your device…',
  readingDetail: 'Your photo stays in your browser and is never uploaded.',
  tooFewTitle: 'Too few pinpoint stars detected for web matching',
  tooFewBody: 'Try a sharper wide-field photo or open the free Stargazing Hub app.',
  detectedMeta: 'Detected {count} candidate star points locally in {ms} ms.',
  matchingTitle: 'Matching star patterns against all-sky catalog…',
  matchingDetail: 'Extracted {count} bright star coordinates locally ({total} peaks in {ms} ms).',
  rateLimitedTitle: 'Free web limit reached for now',
  noSolutionTitle: 'No web match found — try the deeper App solver',
  genericErrorTitle: 'Online solver could not finish this photo',
  genericErrorBody: 'Try selecting a lens FOV hint above, or solve offline in Stargazing Hub.',
  analyzedMeta: 'Analyzed {count} local star centroids ({w}×{h}px).',
  processErrorTitle: 'Could not process this photo in the browser',
  processErrorSuffix: 'You can also solve photos offline in Stargazing Hub.',
  noneConstellation: 'None labeled in frame',
  noneStars: 'Faint field stars only',
  noneDso: 'No bright Messier/NGC objects in frame',
  starsUnit: 'stars',
};

function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}

interface SolverUiState {
  image: HTMLImageElement | null;
  objectUrl: string | null;
  fileName: string;
  analysisWidth: number;
  analysisHeight: number;
  centroids: StarCentroid[];
  result: SolveApiResponse | null;
  atlasImage: HTMLImageElement | null;
  atlasPromise: Promise<HTMLImageElement | null> | null;
  showOriginal: boolean;
  renderOptions: RenderOptions;
}

function formatRa(deg: number): string {
  const normalized = ((deg % 360) + 360) % 360;
  const totalHours = normalized / 15;
  const h = Math.floor(totalHours);
  const m = Math.floor((totalHours - h) * 60);
  return `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m (${normalized.toFixed(1)}°)`;
}

function formatDec(deg: number): string {
  const sign = deg >= 0 ? '+' : '−';
  const abs = Math.abs(deg);
  const d = Math.floor(abs);
  const m = Math.floor((abs - d) * 60);
  return `${sign}${d}° ${String(m).padStart(2, '0')}′`;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image decode failed.'));
    img.src = src;
  });
}

function createChip(label: string, tone: 'constellation' | 'star' | 'dso'): HTMLSpanElement {
  const span = document.createElement('span');
  span.className = `si-chip si-chip-${tone}`;
  span.textContent = label;
  return span;
}

export function mountStarIdentifier() {
  const root = document.getElementById('star-identifier-root');
  if (!root) return;

  const locale = root.dataset.lang || 'en';
  let ui: StarIdentifierClientStrings = FALLBACK_UI;
  if (root.dataset.ui) {
    try {
      ui = { ...FALLBACK_UI, ...(JSON.parse(root.dataset.ui) as Partial<StarIdentifierClientStrings>) };
    } catch {
      ui = FALLBACK_UI;
    }
  }

  const fileInput = document.getElementById('si-file-input') as HTMLInputElement | null;
  const dropzone = document.getElementById('si-dropzone');
  const fovSelect = document.getElementById('si-fov-hint') as HTMLSelectElement | null;
  const statusPanel = document.getElementById('si-status-panel');
  const statusTitle = document.getElementById('si-status-title');
  const statusDetail = document.getElementById('si-status-detail');
  const errorPanel = document.getElementById('si-error-panel');
  const errorHeading = document.getElementById('si-error-heading');
  const errorBody = document.getElementById('si-error-body');
  const errorMeta = document.getElementById('si-error-meta');
  const retryBtn = document.getElementById('si-retry-btn');
  const resultSection = document.getElementById('si-result-section');
  const canvas = document.getElementById('si-result-canvas') as HTMLCanvasElement | null;
  const compareBtn = document.getElementById('si-compare-btn');
  const downloadBtn = document.getElementById('si-download-btn');
  const newPhotoBtn = document.getElementById('si-new-photo-btn');
  const opacityInput = document.getElementById('si-opacity') as HTMLInputElement | null;
  const themeButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-si-theme]')];
  const toggleLines = document.getElementById('si-toggle-lines') as HTMLInputElement | null;
  const toggleLabels = document.getElementById('si-toggle-labels') as HTMLInputElement | null;
  const toggleArt = document.getElementById('si-toggle-art') as HTMLInputElement | null;
  const toggleStars = document.getElementById('si-toggle-stars') as HTMLInputElement | null;
  const toggleDso = document.getElementById('si-toggle-dso') as HTMLInputElement | null;
  const metaFov = document.getElementById('si-meta-fov');
  const metaCoords = document.getElementById('si-meta-coords');
  const metaScale = document.getElementById('si-meta-scale');
  const metaMatches = document.getElementById('si-meta-matches');
  const constellationsWrap = document.getElementById('si-list-constellations');
  const starsWrap = document.getElementById('si-list-stars');
  const dsoWrap = document.getElementById('si-list-dso');

  if (!fileInput || !dropzone || !canvas) return;

  const state: SolverUiState = {
    image: null,
    objectUrl: null,
    fileName: 'night-sky',
    analysisWidth: 0,
    analysisHeight: 0,
    centroids: [],
    result: null,
    atlasImage: null,
    atlasPromise: null,
    showOriginal: false,
    renderOptions: {
      showLines: true,
      showLabels: true,
      showStarNames: true,
      showDeepSky: true,
      showIllustrations: false,
      showWatermark: true,
      watermarkText: ui.watermark,
      colorPreset: 'classic',
      opacity: 0.92,
    },
  };

  function setVisible(el: HTMLElement | null, show: boolean) {
    if (!el) return;
    el.hidden = !show;
  }

  function showStatus(title: string, detail: string) {
    if (statusTitle) statusTitle.textContent = title;
    if (statusDetail) statusDetail.textContent = detail;
    setVisible(statusPanel, true);
    setVisible(errorPanel, false);
    setVisible(resultSection, false);
  }

  function showFailure(heading: string, body: string, meta?: string) {
    if (errorHeading) errorHeading.textContent = heading;
    if (errorBody) errorBody.textContent = body;
    if (errorMeta) {
      errorMeta.textContent = meta || '';
      errorMeta.hidden = !meta;
    }
    setVisible(statusPanel, false);
    setVisible(errorPanel, true);
    setVisible(resultSection, false);
  }

  function ensureAtlasLoaded(): Promise<HTMLImageElement | null> {
    if (state.atlasImage) return Promise.resolve(state.atlasImage);
    if (!state.atlasPromise) {
      state.atlasPromise = loadImage('/images/tools/constellation-atlas.webp')
        .then((img) => {
          state.atlasImage = img;
          return img;
        })
        .catch(() => null);
    }
    return state.atlasPromise;
  }

  async function redraw() {
    if (!canvas || !state.image || !state.result) return;
    if (state.showOriginal) {
      canvas.width = state.result.image_width;
      canvas.height = state.result.image_height;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(state.image, 0, 0, canvas.width, canvas.height);
      return;
    }
    let atlas: HTMLImageElement | null = null;
    if (state.renderOptions.showIllustrations && state.result.overlay.illustrations.length > 0) {
      atlas = await ensureAtlasLoaded();
    }
    renderSolvedOverlay(canvas, state.image, state.result, state.centroids, state.renderOptions, atlas);
  }

  function populateSummary(result: SolveApiResponse, extractMs: number) {
    const s = result.solve;
    if (metaFov) metaFov.textContent = `${s.fov_deg.toFixed(1)}°`;
    if (metaCoords) metaCoords.textContent = `${formatRa(s.ra_deg)} · ${formatDec(s.dec_deg)}`;
    if (metaScale) metaScale.textContent = `${s.pixel_scale_arcsec.toFixed(1)}″/px`;
    if (metaMatches) {
      const totalMs = Math.round(s.total_time_ms + extractMs);
      metaMatches.textContent = `${s.num_matches} ${ui.starsUnit} · ${totalMs >= 1000 ? `${(totalMs / 1000).toFixed(1)}s` : `${totalMs} ms`}`;
    }

    const summary = summarizeIdentifiedObjects(result);

    if (constellationsWrap) {
      constellationsWrap.innerHTML = '';
      if (summary.constellations.length === 0) {
        constellationsWrap.appendChild(createChip(ui.noneConstellation, 'constellation'));
      } else {
        for (const c of summary.constellations) {
          constellationsWrap.appendChild(createChip(c.name, 'constellation'));
        }
      }
    }

    if (starsWrap) {
      starsWrap.innerHTML = '';
      if (summary.stars.length === 0) {
        starsWrap.appendChild(createChip(ui.noneStars, 'star'));
      } else {
        for (const star of summary.stars) {
          starsWrap.appendChild(createChip(`${star.name} (${star.magnitude.toFixed(1)}m)`, 'star'));
        }
      }
    }

    if (dsoWrap) {
      dsoWrap.innerHTML = '';
      if (summary.deepSky.length === 0) {
        dsoWrap.appendChild(createChip(ui.noneDso, 'dso'));
      } else {
        for (const dso of summary.deepSky) {
          dsoWrap.appendChild(createChip(dso.name, 'dso'));
        }
      }
    }
  }

  async function processFile(file: File) {
    if (!file.type.startsWith('image/') && !/\.(jpe?g|png|webp|avif|gif)$/i.test(file.name)) {
      showFailure(ui.unsupportedTitle, ui.unsupportedBody);
      return;
    }

    if (state.objectUrl) {
      URL.revokeObjectURL(state.objectUrl);
      state.objectUrl = null;
    }

    state.fileName = file.name.replace(/\.[^.]+$/, '') || 'night-sky';
    state.result = null;
    state.showOriginal = false;
    if (compareBtn) compareBtn.textContent = ui.showOriginal;

    showStatus(ui.readingTitle, ui.readingDetail);

    try {
      const objectUrl = URL.createObjectURL(file);
      state.objectUrl = objectUrl;
      const img = await loadImage(objectUrl);
      state.image = img;

      const longest = Math.max(img.naturalWidth, img.naturalHeight);
      const scale = longest > MAX_ANALYSIS_EDGE ? MAX_ANALYSIS_EDGE / longest : 1;
      const width = Math.max(128, Math.round(img.naturalWidth * scale));
      const height = Math.max(128, Math.round(img.naturalHeight * scale));
      state.analysisWidth = width;
      state.analysisHeight = height;

      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const ctx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!ctx) throw new Error('Canvas 2D unavailable.');
      ctx.drawImage(img, 0, 0, width, height);
      const imageData = ctx.getImageData(0, 0, width, height);

      const t0 = performance.now();
      const { centroids, totalDetected } = extractStarCentroidsFromRgba(imageData.data, width, height);
      const extractMs = performance.now() - t0;
      state.centroids = centroids;

      if (centroids.length < 8) {
        showFailure(
          ui.tooFewTitle,
          ui.tooFewBody,
          fmt(ui.detectedMeta, { count: centroids.length, ms: Math.round(extractMs) })
        );
        return;
      }

      showStatus(
        ui.matchingTitle,
        fmt(ui.matchingDetail, { count: centroids.length, total: totalDetected, ms: Math.round(extractMs) })
      );

      const payload: Record<string, unknown> = { width, height, centroids };
      const fovHint = Number(fovSelect?.value || 0);
      if (Number.isFinite(fovHint) && fovHint >= 8 && fovHint <= 100) {
        payload.fov_estimate_deg = fovHint;
      }

      const response = await fetch('/api/star-solve', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const body = await response.json().catch(() => null);
      if (!response.ok || !body || body.ok !== true) {
        const code = body?.code || 'unknown';
        const message = locale === 'en' && body?.message ? body.message : ui.genericErrorBody;
        const heading =
          code === 'rate_limited'
            ? ui.rateLimitedTitle
            : code === 'no_solution'
              ? ui.noSolutionTitle
              : ui.genericErrorTitle;

        showFailure(
          heading,
          message,
          fmt(ui.analyzedMeta, { count: centroids.length, w: width, h: height })
        );
        return;
      }

      const localized = localizeOverlay(body as SolveApiResponse, locale);
      state.result = localized;
      populateSummary(localized, extractMs);
      setVisible(statusPanel, false);
      setVisible(errorPanel, false);
      setVisible(resultSection, true);
      await redraw();
      resultSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch {
      showFailure(ui.processErrorTitle, ui.processErrorSuffix);
    }
  }

  dropzone.addEventListener('click', () => fileInput.click());
  dropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fileInput.click();
    }
  });

  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('si-drop-active');
  });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('si-drop-active'));
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('si-drop-active');
    const file = e.dataTransfer?.files?.[0];
    if (file) void processFile(file);
  });

  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (file) void processFile(file);
    fileInput.value = '';
  });

  window.addEventListener('paste', (e) => {
    const item = [...(e.clipboardData?.items || [])].find((it) => it.type.startsWith('image/'));
    const file = item?.getAsFile();
    if (file) void processFile(file);
  });

  retryBtn?.addEventListener('click', () => fileInput.click());
  newPhotoBtn?.addEventListener('click', () => fileInput.click());

  compareBtn?.addEventListener('click', () => {
    state.showOriginal = !state.showOriginal;
    compareBtn.textContent = state.showOriginal ? ui.showAnnotations : ui.showOriginal;
    void redraw();
  });

  downloadBtn?.addEventListener('click', async () => {
    if (!state.image || !state.result) return;
    const exportCanvas = document.createElement('canvas');
    const longest = Math.max(state.image.naturalWidth, state.image.naturalHeight);
    const scale = longest > MAX_EXPORT_EDGE ? MAX_EXPORT_EDGE / longest : 1;
    const outW = Math.round(state.image.naturalWidth * scale);
    const outH = Math.round(state.image.naturalHeight * scale);
    let atlas: HTMLImageElement | null = null;
    if (state.renderOptions.showIllustrations && state.result.overlay.illustrations.length > 0) {
      atlas = await ensureAtlasLoaded();
    }
    renderSolvedOverlay(exportCanvas, state.image, state.result, state.centroids, state.renderOptions, atlas, outW, outH);
    const link = document.createElement('a');
    link.download = `${state.fileName}-stargazinghub-stars.png`;
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
  });

  const bindToggle = (el: HTMLInputElement | null, key: keyof RenderOptions) => {
    el?.addEventListener('change', () => {
      (state.renderOptions[key] as boolean) = el.checked;
      state.showOriginal = false;
      if (compareBtn) compareBtn.textContent = ui.showOriginal;
      void redraw();
    });
  };
  bindToggle(toggleLines, 'showLines');
  bindToggle(toggleLabels, 'showLabels');
  bindToggle(toggleArt, 'showIllustrations');
  bindToggle(toggleStars, 'showStarNames');
  bindToggle(toggleDso, 'showDeepSky');

  opacityInput?.addEventListener('input', () => {
    state.renderOptions.opacity = Number(opacityInput.value) / 100;
    void redraw();
  });

  for (const btn of themeButtons) {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.siTheme as OverlayColorPreset;
      if (!preset) return;
      state.renderOptions.colorPreset = preset;
      for (const other of themeButtons) other.classList.toggle('active', other === btn);
      state.showOriginal = false;
      if (compareBtn) compareBtn.textContent = ui.showOriginal;
      void redraw();
    });
  }
}

mountStarIdentifier();
