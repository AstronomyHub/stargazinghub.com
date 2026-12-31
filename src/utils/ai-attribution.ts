export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface VisitAttributionInput {
  search: string;
  referrer: string;
  pathname: string;
  ownHosts?: string[];
}

export interface VisitAttribution {
  source: string;
  channel: 'ai' | 'external' | 'direct';
  raw: string;
  aiSource: string | null;
  landing: string;
}

export interface FirstTouchRecord {
  source: string;
  channel: 'ai' | 'external' | 'direct';
  raw: string;
  landing: string;
  ts: number;
}

export interface FirstAiRecord {
  source: string;
  raw: string;
  landing: string;
  ts: number;
}

export interface StoredAttribution {
  first_source: FirstTouchRecord;
  first_ai: FirstAiRecord | null;
}

export const ATTRIBUTION_STORAGE_KEY = 'sh_attribution_v1';

const DEFAULT_OWN_HOSTS = ['stargazinghub.com', 'www.stargazinghub.com'];

const AI_SOURCE_RULES: Array<{ name: string; pattern: RegExp }> = [
  { name: 'chatgpt', pattern: /(?:^|\.)(?:chatgpt\.com|openai\.com)$|^chatgpt$/i },
  { name: 'perplexity', pattern: /(?:^|\.)perplexity\.ai$|^perplexity$/i },
  { name: 'claude', pattern: /(?:^|\.)(?:claude\.ai|anthropic\.com)$|^claude$/i },
  { name: 'gemini', pattern: /(?:^|\.)(?:gemini\.google\.com|bard\.google\.com|aistudio\.google\.com)$|^gemini$/i },
  { name: 'copilot', pattern: /(?:^|\.)(?:copilot\.microsoft\.com|copilot\.com)$|^copilot$/i },
  { name: 'grok', pattern: /(?:^|\.)(?:grok\.com|x\.ai)$|^grok$/i },
  { name: 'deepseek', pattern: /(?:^|\.)deepseek\.com$|^deepseek$/i },
  { name: 'doubao', pattern: /(?:^|\.)doubao\.com$|^doubao$/i },
  { name: 'kimi', pattern: /(?:^|\.)(?:kimi\.moonshot\.cn|kimi\.com|kimi\.ai)$|^kimi$/i },
  { name: 'qwen', pattern: /(?:^|\.)(?:tongyi\.aliyun\.com|qianwen\.aliyun\.com|qwen\.ai)$|^qwen$|^tongyi$/i },
  { name: 'yuanbao', pattern: /(?:^|\.)yuanbao\.tencent\.com$|^yuanbao$/i },
  { name: 'poe', pattern: /(?:^|\.)poe\.com$|^poe$/i },
  { name: 'you', pattern: /(?:^|\.)you\.com$/i },
  { name: 'phind', pattern: /(?:^|\.)phind\.com$|^phind$/i },
];

function normalizePath(pathname: string): string {
  const trimmed = (pathname || '/').trim();
  if (!trimmed) return '/';
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

function extractHostname(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  try {
    return new URL(trimmed).hostname.toLowerCase();
  } catch {
    return trimmed.toLowerCase().replace(/^https?:\/\//, '').split(/[/?#]/)[0] || '';
  }
}

export function classifyAiSource(rawValue: string): string | null {
  const normalized = extractHostname(rawValue);
  if (!normalized) return null;
  for (const rule of AI_SOURCE_RULES) {
    if (rule.pattern.test(normalized)) {
      return rule.name;
    }
  }
  return null;
}

export function resolveVisitAttribution(input: VisitAttributionInput): VisitAttribution {
  const landing = normalizePath(input.pathname);
  const ownHosts = new Set((input.ownHosts ?? DEFAULT_OWN_HOSTS).map((h) => h.toLowerCase()));

  const params = new URLSearchParams(input.search || '');
  const utmSource = (params.get('utm_source') || '').trim();
  if (utmSource) {
    const aiSource = classifyAiSource(utmSource);
    if (aiSource) {
      return {
        source: aiSource,
        channel: 'ai',
        raw: utmSource.toLowerCase(),
        aiSource,
        landing,
      };
    }
    return {
      source: utmSource.toLowerCase(),
      channel: 'external',
      raw: utmSource.toLowerCase(),
      aiSource: null,
      landing,
    };
  }

  const refHost = extractHostname(input.referrer || '');
  if (refHost && !ownHosts.has(refHost)) {
    const aiSource = classifyAiSource(refHost);
    if (aiSource) {
      return {
        source: aiSource,
        channel: 'ai',
        raw: refHost,
        aiSource,
        landing,
      };
    }
    return {
      source: refHost,
      channel: 'external',
      raw: refHost,
      aiSource: null,
      landing,
    };
  }

  return {
    source: 'direct',
    channel: 'direct',
    raw: 'direct',
    aiSource: null,
    landing,
  };
}

function readStoredAttribution(storage: StorageLike | null): StoredAttribution | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredAttribution>;
    if (!parsed || typeof parsed !== 'object' || !parsed.first_source?.source) {
      return null;
    }
    return {
      first_source: parsed.first_source,
      first_ai: parsed.first_ai?.source ? parsed.first_ai : null,
    };
  } catch {
    return null;
  }
}

export function updateStoredAttribution(
  storage: StorageLike | null,
  visit: VisitAttribution,
  now = Date.now(),
): StoredAttribution {
  const existing = readStoredAttribution(storage);

  const first_source: FirstTouchRecord = existing?.first_source ?? {
    source: visit.source,
    channel: visit.channel,
    raw: visit.raw,
    landing: visit.landing,
    ts: now,
  };

  const first_ai: FirstAiRecord | null = existing?.first_ai
    ?? (visit.aiSource
      ? {
          source: visit.aiSource,
          raw: visit.raw,
          landing: visit.landing,
          ts: now,
        }
      : null);

  const next: StoredAttribution = { first_source, first_ai };

  if (storage) {
    try {
      storage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota or privacy-mode storage errors.
    }
  }

  return next;
}
