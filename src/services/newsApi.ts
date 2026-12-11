import {
  CategoryInfo,
  CategorySlug,
  NewsArticle,
  PortalConfig,
  PortalId,
  SpecificPortalId,
} from '../types/news';
import { FIGMA_ASSETS } from '../assets/figmaAssets';

export const PRIMARY_API_BASE = 'https://berita-indo-api-next.vercel.app';
export const BACKUP_API_BASE = 'https://api-berita-indonesia-iota.vercel.app';

export const CATEGORIES: CategoryInfo[] = [
  { slug: 'beranda', label: 'Beranda', inTopNav: true },
  { slug: 'terbaru', label: 'Terbaru', inTopNav: true },
  { slug: 'hiburan', label: 'Hiburan', inTopNav: true },
  { slug: 'gaya-hidup', label: 'Gaya Hidup', inTopNav: true },
  { slug: 'olahraga', label: 'Olahraga', inTopNav: true },
  { slug: 'nasional', label: 'Nasional', inTopNav: true },
  { slug: 'internasional', label: 'Internasional', inTopNav: true },
  { slug: 'ekonomi', label: 'Ekonomi', inTopNav: true },
  { slug: 'teknologi', label: 'Teknologi', inTopNav: true },
];

export const PORTALS: PortalConfig[] = [
  {
    id: 'cnn',
    name: 'CNN Indonesia',
    shortName: 'CNN',
    badgeColor: '#CC0000',
    primaryApiPrefix: '/api/cnn-news',
    backupCategories: {
      terbaru: '/cnn/terbaru/',
      nasional: '/cnn/nasional/',
      internasional: '/cnn/internasional/',
      ekonomi: '/cnn/ekonomi/',
      olahraga: '/cnn/olahraga/',
      teknologi: '/cnn/teknologi/',
      hiburan: '/cnn/hiburan/',
      'gaya-hidup': '/cnn/gayaHidup/',
    },
    primaryCategories: {
      terbaru: '',
      nasional: '/nasional',
      internasional: '/internasional',
      ekonomi: '/ekonomi',
      olahraga: '/olahraga',
      teknologi: '/teknologi',
      hiburan: '/hiburan',
      'gaya-hidup': '/gaya-hidup',
    },
  },
  {
    id: 'antara',
    name: 'Antara News',
    shortName: 'Antara',
    badgeColor: '#B91C1C',
    primaryApiPrefix: '/api/antara-news',
    backupCategories: {
      terbaru: '/antara/terbaru/',
      nasional: '/antara/politik/',
      internasional: '/antara/dunia/',
      ekonomi: '/antara/ekonomi/',
      olahraga: '/antara/olahraga/',
      teknologi: '/antara/tekno/',
      hiburan: '/antara/hiburan/',
      'gaya-hidup': '/antara/lifestyle/',
    },
    primaryCategories: {
      terbaru: '/terkini',
      nasional: '/politik',
      internasional: '/dunia',
      ekonomi: '/ekonomi',
      olahraga: '/olahraga',
      teknologi: '/tekno',
      hiburan: '/hiburan',
      'gaya-hidup': '/lifestyle',
    },
  },
  {
    id: 'sindonews',
    name: 'SINDOnews',
    shortName: 'SINDOnews',
    badgeColor: '#0284C7',
    primaryApiPrefix: '/api/sindonews',
    backupCategories: {
      terbaru: '/sindonews/terbaru/',
      nasional: '/sindonews/nasional/',
      internasional: '/sindonews/international/',
      ekonomi: '/sindonews/ekbis/',
      olahraga: '/sindonews/sports/',
      teknologi: '/sindonews/tekno/',
      hiburan: '/sindonews/lifestyle/',
      'gaya-hidup': '/sindonews/lifestyle/',
    },
    primaryCategories: {
      terbaru: '',
      nasional: '/nasional',
      internasional: '/international',
      ekonomi: '/ekbis',
      olahraga: '/sports',
      teknologi: '/tekno',
      hiburan: '/lifestyle',
      'gaya-hidup': '/lifestyle',
    },
  },
  {
    id: 'cnbc',
    name: 'CNBC Indonesia',
    shortName: 'CNBC',
    badgeColor: '#1D4ED8',
    primaryApiPrefix: '/api/cnbc-news',
    backupCategories: {
      terbaru: '/cnbc/terbaru/',
      nasional: '/cnbc/news/',
      internasional: '/cnbc/market/',
      ekonomi: '/cnbc/investment/',
      teknologi: '/cnbc/tech/',
      'gaya-hidup': '/cnbc/lifestyle/',
    },
    primaryCategories: {
      terbaru: '',
      nasional: '/news',
      internasional: '/market',
      ekonomi: '/investment',
      teknologi: '/tech',
      'gaya-hidup': '/lifestyle',
    },
  },
  {
    id: 'republika',
    name: 'Republika',
    shortName: 'Republika',
    badgeColor: '#047857',
    primaryApiPrefix: '/api/republika-news',
    backupCategories: {
      terbaru: '/republika/terbaru/',
      nasional: '/republika/news/',
      internasional: '/republika/internasional/',
      olahraga: '/republika/bola/',
      hiburan: '/republika/leisure/',
      'gaya-hidup': '/republika/leisure/',
    },
    primaryCategories: {
      terbaru: '',
      nasional: '/news',
      internasional: '/internasional',
      olahraga: '/bola',
      hiburan: '/leisure',
      'gaya-hidup': '/leisure',
    },
  },
];

const CACHE_TTL_MS = 5 * 60 * 1000;
const feedCache = new Map<string, { timestamp: number; articles: NewsArticle[] }>();
const articleStore = new Map<string, NewsArticle>();
const SESSION_STORAGE_KEY = 'berita_kini_articles_v1';

// Circuit breaker for primary API so if primary Vercel deployment is disabled, subsequent fetches don't wait
let primaryApiAvailable = true;

function loadStoredArticles(): Record<string, NewsArticle> {
  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, NewsArticle>;
  } catch {
    return {};
  }
}

function persistArticles(articles: NewsArticle[]) {
  articles.forEach((a) => articleStore.set(a.id, a));
  try {
    const existing = loadStoredArticles();
    for (const a of articles.slice(0, 120)) {
      existing[a.id] = a;
    }
    const keys = Object.keys(existing);
    if (keys.length > 250) {
      for (const k of keys.slice(0, keys.length - 250)) {
        delete existing[k];
      }
    }
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage quota errors
  }
}

export function createArticleId(portalId: string, link: string, title: string): string {
  const source = `${portalId}:${link || title}`;
  let hash = 5381;
  for (let i = 0; i < source.length; i++) {
    hash = (hash * 33) ^ source.charCodeAt(i);
  }
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 48);
  return `${portalId}-${(hash >>> 0).toString(36)}-${slug || 'berita'}`;
}

export function getCategoryLabel(slug: CategorySlug): string {
  return CATEGORIES.find((c) => c.slug === slug)?.label ?? 'Nasional';
}

function inferCategoryFromUrl(
  link: string,
  fallbackSlug: Exclude<CategorySlug, 'beranda'>
): { slug: Exclude<CategorySlug, 'beranda'>; label: string } {
  const lower = link.toLowerCase();
  if (lower.includes('/olahraga') || lower.includes('/sport') || lower.includes('/bola')) {
    return { slug: 'olahraga', label: 'Olahraga' };
  }
  if (lower.includes('/ekonomi') || lower.includes('/ekbis') || lower.includes('/market') || lower.includes('/investment') || lower.includes('/bisnis')) {
    return { slug: 'ekonomi', label: 'Ekonomi' };
  }
  if (lower.includes('/internasional') || lower.includes('/international') || lower.includes('/dunia')) {
    return { slug: 'internasional', label: 'Internasional' };
  }
  if (lower.includes('/teknologi') || lower.includes('/tekno') || lower.includes('/tech')) {
    return { slug: 'teknologi', label: 'Teknologi' };
  }
  if (lower.includes('/hiburan') || lower.includes('/seleb') || lower.includes('/celebrity') || lower.includes('/entertainment')) {
    return { slug: 'hiburan', label: 'Hiburan' };
  }
  if (lower.includes('/gaya-hidup') || lower.includes('/lifestyle') || lower.includes('/leisure')) {
    return { slug: 'gaya-hidup', label: 'Gaya Hidup' };
  }
  if (lower.includes('/nasional') || lower.includes('/politik') || lower.includes('/hukum') || lower.includes('/news')) {
    return { slug: 'nasional', label: 'Nasional' };
  }
  if (fallbackSlug === 'terbaru') {
    return { slug: 'terbaru', label: 'Terbaru' };
  }
  return { slug: fallbackSlug, label: getCategoryLabel(fallbackSlug) };
}

export function upgradeImageResolution(url: string | undefined | null, highRes = false): string {
  if (!url || typeof url !== 'string' || !url.startsWith('http')) {
    return FIGMA_ASSETS.fallbackHeadline;
  }
  if (url.includes('akcdn.detik.net.id') && url.includes('w=360')) {
    return url.replace('w=360', highRes ? 'w=900' : 'w=600');
  }
  return url;
}

function cleanDescription(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 6500): Promise<unknown> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      const text = await response.text();
      return JSON.parse(text);
    }
    return await response.json();
  } finally {
    window.clearTimeout(timer);
  }
}

function parseRawArticles(
  payload: unknown,
  portal: PortalConfig,
  requestedCategory: Exclude<CategorySlug, 'beranda'>
): NewsArticle[] {
  if (!payload || typeof payload !== 'object') return [];
  const obj = payload as Record<string, unknown>;

  let rawPosts: unknown[] = [];
  if (Array.isArray(obj.data)) {
    rawPosts = obj.data;
  } else if (obj.data && typeof obj.data === 'object') {
    const dataObj = obj.data as Record<string, unknown>;
    if (Array.isArray(dataObj.posts)) {
      rawPosts = dataObj.posts;
    }
  } else if (Array.isArray(obj.posts)) {
    rawPosts = obj.posts;
  }

  const articles: NewsArticle[] = [];

  for (const item of rawPosts) {
    if (!item || typeof item !== 'object') continue;
    const post = item as Record<string, unknown>;
    const title = typeof post.title === 'string' ? post.title.trim() : '';
    const link = typeof post.link === 'string' ? post.link.trim() : '';
    if (!title) continue;

    let thumb = '';
    if (typeof post.thumbnail === 'string') {
      thumb = post.thumbnail;
    } else if (post.image && typeof post.image === 'object') {
      const imgObj = post.image as Record<string, unknown>;
      thumb =
        (typeof imgObj.large === 'string' && imgObj.large) ||
        (typeof imgObj.small === 'string' && imgObj.small) ||
        '';
    } else if (typeof post.image === 'string') {
      thumb = post.image;
    }

    const pubDate =
      (typeof post.pubDate === 'string' && post.pubDate) ||
      (typeof post.isoDate === 'string' && post.isoDate) ||
      new Date().toISOString();

    const description =
      cleanDescription(post.description) ||
      cleanDescription(post.contentSnippet) ||
      cleanDescription(post.content) ||
      `${title} — Simak informasi selengkapnya dari ${portal.name}.`;

    const inferred =
      requestedCategory === 'terbaru'
        ? inferCategoryFromUrl(link, requestedCategory)
        : { slug: requestedCategory, label: getCategoryLabel(requestedCategory) };

    articles.push({
      id: createArticleId(portal.id, link, title),
      title,
      link,
      description,
      pubDate,
      thumbnail: upgradeImageResolution(thumb, false),
      categorySlug: inferred.slug,
      categoryLabel: inferred.label,
      portalId: portal.id,
      portalName: portal.name,
      portalShortName: portal.shortName,
    });
  }

  return articles;
}

export function portalSupportsCategory(
  portalId: PortalId,
  category: CategorySlug
): boolean {
  const effectiveCategory: Exclude<CategorySlug, 'beranda'> =
    category === 'beranda' ? 'terbaru' : category;
  if (portalId === 'all') return true;
  const portal = PORTALS.find((p) => p.id === portalId);
  if (!portal) return false;
  return Boolean(portal.backupCategories[effectiveCategory]);
}

async function fetchSinglePortalCategory(
  portal: PortalConfig,
  category: Exclude<CategorySlug, 'beranda'>
): Promise<NewsArticle[]> {
  const backupPath = portal.backupCategories[category];
  if (!backupPath) return [];

  const cacheKey = `${portal.id}:${category}`;
  const cached = feedCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.articles;
  }

  // Try Primary API first if still marked healthy, then immediately failover to Backup API
  if (primaryApiAvailable) {
    const primarySuffix = portal.primaryCategories[category];
    if (primarySuffix !== undefined) {
      try {
        const primaryData = await fetchJsonWithTimeout(
          `${PRIMARY_API_BASE}${portal.primaryApiPrefix}${primarySuffix}`,
          2500
        );
        const parsed = parseRawArticles(primaryData, portal, category);
        if (parsed.length > 0) {
          feedCache.set(cacheKey, { timestamp: Date.now(), articles: parsed });
          persistArticles(parsed);
          return parsed;
        }
      } catch {
        primaryApiAvailable = false;
      }
    }
  }

  const backupData = await fetchJsonWithTimeout(`${BACKUP_API_BASE}${backupPath}`, 7500);
  const parsed = parseRawArticles(backupData, portal, category);
  if (parsed.length > 0) {
    feedCache.set(cacheKey, { timestamp: Date.now(), articles: parsed });
    persistArticles(parsed);
  }
  return parsed;
}

export async function fetchNewsFeed(
  portalId: PortalId,
  categorySlug: CategorySlug
): Promise<{ articles: NewsArticle[]; activePortalsCount: number }> {
  const effectiveCategory: Exclude<CategorySlug, 'beranda'> =
    categorySlug === 'beranda' ? 'terbaru' : categorySlug;

  if (portalId !== 'all') {
    const portal = PORTALS.find((p) => p.id === portalId);
    if (!portal) return { articles: [], activePortalsCount: 0 };
    const articles = await fetchSinglePortalCategory(portal, effectiveCategory);
    const sorted = [...articles].sort(
      (a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
    );
    return { articles: sorted, activePortalsCount: sorted.length > 0 ? 1 : 0 };
  }

  const eligiblePortals = PORTALS.filter((p) => Boolean(p.backupCategories[effectiveCategory]));
  const results = await Promise.allSettled(
    eligiblePortals.map((portal) => fetchSinglePortalCategory(portal, effectiveCategory))
  );

  let successPortals = 0;
  const perPortalLists: NewsArticle[][] = [];

  for (const res of results) {
    if (res.status === 'fulfilled' && res.value.length > 0) {
      successPortals += 1;
      perPortalLists.push(res.value);
    }
  }

  if (perPortalLists.length === 0) {
    throw new Error('Gagal memuat berita dari seluruh sumber portal. Periksa koneksi internet Anda.');
  }

  // Interleave top items & sort by date so all 5 portals get balanced visibility
  const combined = perPortalLists.flat();
  const seenLinks = new Set<string>();
  const deduplicated: NewsArticle[] = [];

  for (const item of combined) {
    const dedupKey = item.link || item.title;
    if (!seenLinks.has(dedupKey)) {
      seenLinks.add(dedupKey);
      deduplicated.push(item);
    }
  }

  deduplicated.sort(
    (a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
  );

  return { articles: deduplicated, activePortalsCount: successPortals };
}

export async function resolveArticleById(id: string): Promise<{
  article: NewsArticle | null;
  related: NewsArticle[];
  popular: NewsArticle[];
}> {
  let found: NewsArticle | null = articleStore.get(id) ?? loadStoredArticles()[id] ?? null;

  const portalPrefix = id.split('-')[0] as SpecificPortalId | undefined;
  const matchedPortal = PORTALS.find((p) => p.id === portalPrefix);

  let pool: NewsArticle[] = [];
  try {
    const feed = await fetchNewsFeed(
      matchedPortal ? matchedPortal.id : 'all',
      found ? found.categorySlug : 'terbaru'
    );
    pool = feed.articles;
    if (!found) {
      found = pool.find((a) => a.id === id) ?? null;
    }
  } catch {
    pool = Array.from(articleStore.values());
  }

  if (!found && matchedPortal) {
    try {
      const latestFeed = await fetchNewsFeed(matchedPortal.id, 'terbaru');
      found = latestFeed.articles.find((a) => a.id === id) ?? latestFeed.articles[0] ?? null;
      if (pool.length === 0) pool = latestFeed.articles;
    } catch {
      // Ignore fallback errors
    }
  }

  const filteredPool = pool.filter((a) => a.id !== found?.id);
  const popular = filteredPool.slice(0, 3);
  const related = filteredPool.slice(3, 6).length >= 3
    ? filteredPool.slice(3, 6)
    : filteredPool.slice(0, 3);

  return { article: found, related, popular };
}

const INDONESIAN_MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];

const INDONESIAN_MONTHS_LONG = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function formatDateShort(isoString: string): string {
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return '22 Jan 2024';
  const day = String(d.getDate()).padStart(2, '0');
  const month = INDONESIAN_MONTHS_SHORT[d.getMonth()];
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}

export function formatDateLong(isoString: string): string {
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return '22 Januari 2024';
  const day = String(d.getDate()).padStart(2, '0');
  const month = INDONESIAN_MONTHS_LONG[d.getMonth()];
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}
