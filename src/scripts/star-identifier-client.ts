import { extractStarCentroidsFromRgba, type StarCentroid } from '../utils/star-centroid-extractor';
import {
  localizeOverlayToEnglish,
  renderSolvedOverlay,
  summarizeIdentifiedObjects,
  type OverlayColorPreset,
  type RenderOptions,
  type SolveApiResponse,
} from '../utils/star-identifier-overlay';

const MAX_ANALYSIS_EDGE = 1280;
const MAX_EXPORT_EDGE = 2400;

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
    img.onerror = () => reject(new Error('Could not decode this image file in your browser. Please use JPG, PNG, or WebP.'));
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
      metaMatches.textContent = `${s.num_matches} stars · ${totalMs >= 1000 ? `${(totalMs / 1000).toFixed(1)}s` : `${totalMs} ms`}`;
    }

    const summary = summarizeIdentifiedObjects(result);

    if (constellationsWrap) {
      constellationsWrap.innerHTML = '';
      if (summary.constellations.length === 0) {
        constellationsWrap.appendChild(createChip('None labeled in frame', 'constellation'));
      } else {
        for (const c of summary.constellations) {
          constellationsWrap.appendChild(createChip(c.name, 'constellation'));
        }
      }
    }

    if (starsWrap) {
      starsWrap.innerHTML = '';
      if (summary.stars.length === 0) {
        starsWrap.appendChild(createChip('Faint field stars only', 'star'));
      } else {
        for (const star of summary.stars) {
          starsWrap.appendChild(createChip(`${star.name} (${star.magnitude.toFixed(1)}m)`, 'star'));
        }
      }
    }

    if (dsoWrap) {
      dsoWrap.innerHTML = '';
      if (summary.deepSky.length === 0) {
        dsoWrap.appendChild(createChip('No bright Messier/NGC objects in frame', 'dso'));
      } else {
        for (const dso of summary.deepSky) {
          dsoWrap.appendChild(createChip(dso.name, 'dso'));
        }
      }
    }
  }

  async function processFile(file: File) {
    if (!file.type.startsWith('image/') && !/\.(jpe?g|png|webp|avif|gif)$/i.test(file.name)) {
      showFailure(
        'Unsupported file type',
        'Please select a JPG, PNG, or WebP night-sky photo. For RAW/DNG or Apple ProRAW night shots, open Stargazing Hub on iOS or Android to identify stars directly from your photo library.'
      );
      return;
    }

    if (state.objectUrl) {
      URL.revokeObjectURL(state.objectUrl);
      state.objectUrl = null;
    }

    state.fileName = file.name.replace(/\.[^.]+$/, '') || 'night-sky';
    state.result = null;
    state.showOriginal = false;
    if (compareBtn) compareBtn.textContent = 'Show Original';

    showStatus('Reading photo locally on your device…', 'Your photo stays in your browser and is never uploaded.');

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
      if (!ctx) throw new Error('Browser canvas 2D context is unavailable.');
      ctx.drawImage(img, 0, 0, width, height);
      const imageData = ctx.getImageData(0, 0, width, height);

      const t0 = performance.now();
      const { centroids, totalDetected } = extractStarCentroidsFromRgba(imageData.data, width, height);
      const extractMs = performance.now() - t0;
      state.centroids = centroids;

      if (centroids.length < 8) {
        showFailure(
          'Too few pinpoint stars detected for web matching',
          'Only a handful of sharp star points were found in this image (common with heavy clouds, bright city glow, motion blur, or very short exposures). Try a sharper wide-field photo—or open the free Stargazing Hub app to point the live AR Sky Map at the sky or run our deeper offline solver.',
          `Detected ${centroids.length} candidate star points locally in ${Math.round(extractMs)} ms.`
        );
        return;
      }

      showStatus(
        'Matching star patterns against all-sky catalog…',
        `Extracted ${centroids.length} bright star coordinates locally (${totalDetected} peaks in ${Math.round(extractMs)} ms). Sending coordinates only — photo never uploaded.`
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
        const message =
          body?.message ||
          'We could not match this star field online. Try selecting a lens field-of-view hint above, or solve it offline with the deeper engine inside Stargazing Hub.';

        const heading =
          code === 'rate_limited'
            ? 'Free web limit reached for now'
            : code === 'no_solution'
              ? 'No web match found — try the deeper App solver'
              : 'Online solver could not finish this photo';

        showFailure(
          heading,
          message,
          `Analyzed ${centroids.length} local star centroids (${width}×${height}px) · photo never left your browser.`
        );
        return;
      }

      const localized = localizeOverlayToEnglish(body as SolveApiResponse);
      state.result = localized;
      populateSummary(localized, extractMs);
      setVisible(statusPanel, false);
      setVisible(errorPanel, false);
      setVisible(resultSection, true);
      await redraw();
      resultSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unexpected error while analyzing photo.';
      showFailure(
        'Could not process this photo in the browser',
        `${msg} You can also open Stargazing Hub on iOS or Android to solve photos directly from your camera roll offline.`
      );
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
    compareBtn.textContent = state.showOriginal ? 'Show Annotations' : 'Show Original';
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
      if (compareBtn) compareBtn.textContent = 'Show Original';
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
      if (compareBtn) compareBtn.textContent = 'Show Original';
      void redraw();
    });
  }
}

mountStarIdentifier();
