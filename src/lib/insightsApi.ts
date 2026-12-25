// TechSteps MediaHub Insights API Client
const API_BASE_URL =
  (typeof import.meta !== "undefined" && import.meta.env?.PUBLIC_MEDIAHUB_API_URL) ||
  process.env.PUBLIC_MEDIAHUB_API_URL ||
  "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net";

const COMPANY_ID =
  (typeof import.meta !== "undefined" && import.meta.env?.PUBLIC_COMPANY_ID) ||
  process.env.PUBLIC_COMPANY_ID ||
  "TS-381008";

const API_PREFIX = "/api";

export interface PostBlock {
  type: string;
  data: {
    value?: string;
    items?: string[];
    alt?: string;
    caption?: string;
    file_id?: string;
    url?: string;
    title?: string;
  };
}

export interface TransformedPost {
  id: string;
  slug: string;
  seoSlug: string;
  title: string;
  subtitle: string;
  section: {
    name: string;
    slug: string;
  };
  category: {
    name: string;
    slug: string;
  };
  excerpt: string;
  image: string | null;
  content: string;
  date: string;
  author: string;
  readTime: number;
  tags: string[];
  views: number;
  likes: number;
  comments: number;
  featured: boolean;
  rawBlocks?: PostBlock[];
}

export type Post = TransformedPost;

export function slugify(text: string): string {
  if (!text) return "";
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function extractPostId(param: string): string {
  if (!param) return param;
  if (param.includes("-")) {
    const parts = param.split("-");
    const last = parts[parts.length - 1];
    if (/^[a-f0-9]{24}$/i.test(last)) {
      return last;
    }
  }
  return param;
}

export function getPostSlug(post: any): string {
  if (!post) return "";
  const titleSlugRaw = slugify(post.title || "");
  const catSlug = post.category?.slug || "";
  const maxTitleLen = Math.max(15, 45 - (catSlug ? catSlug.length : 15));
  let titleSlug = titleSlugRaw;
  if (titleSlugRaw.length > maxTitleLen) {
    titleSlug = titleSlugRaw.substring(0, maxTitleLen);
    const lastHyphen = titleSlug.lastIndexOf("-");
    if (lastHyphen > 8) {
      titleSlug = titleSlug.substring(0, lastHyphen);
    }
  }
  return titleSlug ? `${titleSlug}-${post.id}` : post.id;
}

export function isPublishedPost(item: any): boolean {
  if (!item) return false;
  const status = (item.status || "published").toLowerCase();
  if (status !== "published") return false;
  if (item.is_deleted === true || status === "deleted" || status === "archived" || status === "draft") {
    return false;
  }
  return true;
}

// Global Cache & In-Flight Deduplication Store
// Attached to globalThis to survive SSR reloads, HMR, and concurrent user requests
const g = (typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : {}) as any;
if (!g.__TECHSTEPS_INSIGHTS_CACHE__) {
  g.__TECHSTEPS_INSIGHTS_CACHE__ = new Map<string, { data: any; timestamp: number }>();
}
if (!g.__TECHSTEPS_INSIGHTS_PENDING__) {
  g.__TECHSTEPS_INSIGHTS_PENDING__ = new Map<string, Promise<any>>();
}

const globalServerCache: Map<string, { data: any; timestamp: number }> = g.__TECHSTEPS_INSIGHTS_CACHE__;
const globalPendingRequests: Map<string, Promise<any>> = g.__TECHSTEPS_INSIGHTS_PENDING__;

// Cache Strategy:
// - FRESH_TTL (15 min): Data is 100% fresh, served instantly in 0ms without hitting network.
// - STALE_TTL (24 hours): Served instantly in 0ms, while refreshing in the background via SWR.
// - REQUEST_TIMEOUT_MS (7 seconds): Protects against hanging Azure latency spikes.
const FRESH_TTL = 15 * 60 * 1000;
const STALE_TTL = 24 * 60 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 7000;

class InsightsApiService {
  private baseUrl: string;
  private companyId: string;
  private cache: Map<string, { data: any; timestamp: number }>;
  private pendingRequests: Map<string, Promise<any>>;

  constructor() {
    this.baseUrl = API_BASE_URL.replace(/\/$/, "");
    this.companyId = COMPANY_ID;
    this.cache = globalServerCache;
    this.pendingRequests = globalPendingRequests;
  }

  isPublishedPost(item: any): boolean {
    return isPublishedPost(item);
  }

  getImageUrl(fileId?: string): string {
    if (!fileId) return "";
    return `${this.baseUrl}${API_PREFIX}/images/${fileId}`;
  }

  getDocumentUrl(fileId?: string, fallbackUrl?: string, isDownload = true, filename = 'document.pdf'): string {
    if (fileId) {
      const cleanName = filename.toLowerCase().endsWith('.pdf') ? filename : `${filename}.pdf`;
      return `/api/documents/${encodeURIComponent(cleanName)}?file=${encodeURIComponent(fileId)}&download=${isDownload}`;
    }
    return fallbackUrl || "";
  }

  /**
   * High-Performance API fetcher with:
   * 1. 0ms instant response on cache hit
   * 2. Stale-While-Revalidate (SWR) background refresh
   * 3. Request deduplication (single flight per endpoint under high concurrency)
   * 4. Automatic timeout and stale fallback on network degradation
   */
  async fetchApi(endpoint: string, options: any = {}) {
    const url = `${this.baseUrl}${API_PREFIX}${endpoint}`;
    const method = (options.method || "GET").toUpperCase();
    const isGet = method === "GET";
    const cacheKey = `${url}:${method}:${JSON.stringify(options.body || "")}`;

    if (isGet) {
      const now = Date.now();
      const cached = globalServerCache.get(cacheKey) || this.cache.get(cacheKey);

      if (cached) {
        const age = now - cached.timestamp;

        // 1. FRESH HIT: Return immediately in 0ms
        if (age < FRESH_TTL) {
          return cached.data;
        }

        // 2. STALE-WHILE-REVALIDATE: Return stale data in 0ms & refresh silently in background
        if (age < STALE_TTL) {
          this.revalidateInBackground(url, options, cacheKey);
          return cached.data;
        }
      }

      // 3. IN-FLIGHT DEDUPLICATION: Multiple concurrent users share the exact same single promise
      if (globalPendingRequests.has(cacheKey)) {
        return globalPendingRequests.get(cacheKey);
      }
      if (this.pendingRequests.has(cacheKey)) {
        return this.pendingRequests.get(cacheKey);
      }
    }

    return this.executeFetch(url, options, cacheKey, isGet);
  }

  /**
   * Background revalidation worker (fire-and-forget without blocking user response)
   */
  private revalidateInBackground(url: string, options: any, cacheKey: string) {
    if (globalPendingRequests.has(cacheKey) || this.pendingRequests.has(cacheKey)) {
      return;
    }
    this.executeFetch(url, options, cacheKey, true).catch(() => {
      // Silent error handling in background - preserves existing stale cache
    });
  }

  /**
   * Executes network fetch with timeout protection and concurrency tracking
   */
  private async executeFetch(url: string, options: any, cacheKey: string, isGet: boolean) {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    let timer: any = null;
    if (controller) {
      timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    }

    const requestPromise = fetch(url, {
      ...options,
      ...(controller ? { signal: options.signal || controller.signal } : {}),
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    })
      .then(async (response) => {
        if (timer) clearTimeout(timer);
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.detail || `API error: ${response.status}`);
        }

        const data = await response.json();
        if (isGet) {
          const entry = { data, timestamp: Date.now() };
          globalServerCache.set(cacheKey, entry);
          this.cache.set(cacheKey, entry);
          globalPendingRequests.delete(cacheKey);
          this.pendingRequests.delete(cacheKey);
        }

        return data;
      })
      .catch((err) => {
        if (timer) clearTimeout(timer);
        if (isGet) {
          globalPendingRequests.delete(cacheKey);
          this.pendingRequests.delete(cacheKey);

          // Graceful degradation: return stale cache if available
          const stale = globalServerCache.get(cacheKey) || this.cache.get(cacheKey);
          if (stale) {
            console.warn(`[InsightsAPI] Served stale fallback cache for ${url} (${err.message})`);
            return stale.data;
          }
        }
        if (options.throwError) throw err;
        return null;
      });

    if (isGet) {
      globalPendingRequests.set(cacheKey, requestPromise);
      this.pendingRequests.set(cacheKey, requestPromise);
    }
    return requestPromise;
  }

  async getSections() {
    return this.fetchApi(`/public/${this.companyId}/sections`);
  }

  async getCategories(sectionSlug: string) {
    return this.fetchApi(
      `/public/${this.companyId}/categories?section_slug=${sectionSlug}`
    );
  }

  async getContent(params: any = {}) {
    const rawLimit = Number(params.limit) || 20;
    // Azure MediaHub strictly enforces limit <= 50 (422 Unprocessable Entity if > 50)
    const safeLimit = Math.min(Math.max(1, rawLimit), 50);

    const queryParams = new URLSearchParams({
      skip: (params.skip || 0).toString(),
      limit: safeLimit.toString(),
      ...(params.section_slug && { section_slug: params.section_slug }),
      ...(params.category_slug && { category_slug: params.category_slug }),
    }).toString();

    return this.fetchApi(`/public/${this.companyId}/content?${queryParams}`);
  }

  async getContentById(contentId: string) {
    return this.fetchApi(`/public/content/${contentId}`);
  }

  async subscribe(email: string, sections: string[] = [], categories: string[] = []) {
    return this.fetchApi(`/public/subscribe`, {
      method: "POST",
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        company_id: this.companyId,
        sections,
        categories,
      }),
      throwError: true,
    });
  }

  async getSubscriberPreferences(email: string) {
    return this.fetchApi(
      `/public/subscriber-preferences?email=${encodeURIComponent(email.trim().toLowerCase())}&company_id=${this.companyId}`,
    );
  }

  async registerLike(postId: string): Promise<{ success: boolean; liked?: boolean; likes?: number }> {
    const url = `${this.baseUrl}${API_PREFIX}/public/content/${postId}/like`;
    try {
      const res = await fetch(url, { method: "POST" });
      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        return {
          success: true,
          liked: data.liked,
          likes: typeof data.likes === "number" ? data.likes : undefined,
        };
      }
      return { success: false };
    } catch {
      return { success: false };
    }
  }

  async getPostById(contentId: string): Promise<TransformedPost | null> {
    const cleanId = extractPostId(contentId);
    if (!cleanId) return null;
    try {
      const res = await this.getContentById(cleanId);
      if (!res) return null;
      const item = res.item || res;
      if (!item || !item.id) return null;
      return this.transformContent(item, item.section, item.category);
    } catch (err) {
      console.error(`Error fetching post by ID ${cleanId}:`, err);
      return null;
    }
  }

  /**
   * Fetches published content across pages of size <= 50 (MediaHub API cap).
   * When limit is omitted, null, <= 0, or Infinity, fetches all available posts.
   */
  /**
   * getContent with retries. A failed page returns null and is not cached, so
   * retrying avoids silently dropping up to 50 posts when one request times out
   * (e.g. during a production build).
   */
  private async getContentWithRetry(params: any, attempts = 3): Promise<any> {
    for (let attempt = 1; attempt <= attempts; attempt++) {
      const res = await this.getContent(params);
      if (res && Array.isArray(res.items)) return res;
      if (attempt < attempts) {
        await new Promise((resolve) => setTimeout(resolve, 500 * attempt));
      }
    }
    console.error(`[insightsApi] MediaHub content page failed after ${attempts} attempts (skip=${params.skip ?? 0})`);
    return null;
  }

  private async fetchPaginatedContent(
    params: { section_slug?: string; category_slug?: string; limit?: number | null } = {}
  ): Promise<any[]> {
    const pageSize = 50; // Azure backend strictly enforces limit <= 50
    const { limit, section_slug, category_slug } = params;
    const hasExplicitLimit = typeof limit === "number" && Number.isFinite(limit) && limit > 0;
    const firstPageLimit = hasExplicitLimit ? Math.min(limit, pageSize) : pageSize;

    const firstRes = await this.getContentWithRetry({
      skip: 0,
      limit: firstPageLimit,
      ...(section_slug && { section_slug }),
      ...(category_slug && { category_slug }),
    });
    if (!firstRes) return [];

    const firstItems = Array.isArray(firstRes.items) ? firstRes.items : [];
    const totalFromApi =
      typeof firstRes.total === "number" && firstRes.total >= firstItems.length
        ? firstRes.total
        : firstItems.length;
    const targetTotal = hasExplicitLimit ? Math.min(limit, totalFromApi) : totalFromApi;

    const rawItems: any[] = [...firstItems];

    if (targetTotal > firstPageLimit) {
      const pagesToFetch = Math.ceil(targetTotal / pageSize);
      const pagePromises = [];
      for (let i = 1; i < pagesToFetch; i++) {
        pagePromises.push(
          this.getContentWithRetry({
            skip: i * pageSize,
            limit: pageSize,
            ...(section_slug && { section_slug }),
            ...(category_slug && { category_slug }),
          })
        );
      }
      const results = await Promise.all(pagePromises);
      for (const res of results) {
        if (Array.isArray(res?.items)) {
          rawItems.push(...res.items);
        }
      }
    }

    const seenIds = new Set<string>();
    const uniquePublished: any[] = [];
    for (const item of rawItems) {
      if (!isPublishedPost(item)) continue;
      const itemId = item.id ? String(item.id) : "";
      if (itemId) {
        if (seenIds.has(itemId)) continue;
        seenIds.add(itemId);
      }
      uniquePublished.push(item);
    }

    uniquePublished.sort((a, b) => {
      const timeA = new Date(a.published_at || a.created_at || 0).getTime() || 0;
      const timeB = new Date(b.published_at || b.created_at || 0).getTime() || 0;
      return timeB - timeA;
    });

    return hasExplicitLimit ? uniquePublished.slice(0, limit) : uniquePublished;
  }

  async getAllPosts(
    limit?: number | null,
    options: { includeDetails?: boolean } = {}
  ): Promise<TransformedPost[]> {
    try {
      const allItems = await this.fetchPaginatedContent({ limit });
      const sortedPosts = allItems.map((item: any) => this.transformContent(item));

      if (options.includeDetails) {
        // Concurrency-controlled details fetch (batches of 10)
        const batchSize = 10;
        const detailed: TransformedPost[] = [];
        for (let i = 0; i < sortedPosts.length; i += batchSize) {
          const chunk = sortedPosts.slice(i, i + batchSize);
          const chunkResults = await Promise.all(
            chunk.map(async (p) => {
              const full = await this.getPostById(p.id);
              return full || p;
            })
          );
          detailed.push(...chunkResults);
        }
        return detailed;
      }

      return sortedPosts;
    } catch (err) {
      console.error("Error fetching all posts for TechSteps:", err);
      return [];
    }
  }

  async getSectionPosts(sectionSlug: string, limit?: number | null): Promise<TransformedPost[]> {
    try {
      const validItems = await this.fetchPaginatedContent({ section_slug: sectionSlug, limit });
      return validItems.map((item: any) => this.transformContent(item, { slug: sectionSlug }));
    } catch (err) {
      console.error(`Error fetching section posts for ${sectionSlug}:`, err);
      return [];
    }
  }

  /**
   * Ultra-fast site structure fetcher.
   * By default (includePosts=false), returns sections & categories in 2-3 parallel calls
   * without firing 20+ wasteful content requests for posts that pages do not use.
   */
  async getFullSiteStructure(options: { includePosts?: boolean } = {}) {
    const { includePosts = false } = options;
    try {
      const sectionsRes = await this.getSections();
      if (!sectionsRes || !sectionsRes.sections) return [];
      const sections = sectionsRes.sections || [];

      const result = await Promise.all(
        sections.map(async (section: any) => {
          try {
            const categoriesRes = await this.getCategories(section.slug);
            const categories = categoriesRes?.categories || [];

            if (!includePosts) {
              return {
                ...section,
                categories: categories.map((cat: any) => ({
                  ...cat,
                  section_slug: section.slug,
                  posts: [],
                })),
              };
            }

            // Only fetch category posts if explicitly requested
            const categoryData = await Promise.all(
              categories.map(async (category: any) => {
                try {
                  const contentRes = await this.getContent({
                    section_slug: section.slug,
                    category_slug: category.slug,
                    limit: 10,
                  });

                  const validItems = (contentRes?.items || []).filter(isPublishedPost);
                  const posts = validItems.map((item: any) =>
                    this.transformContent(item, section, category)
                  );

                  return {
                    ...category,
                    section_slug: section.slug,
                    posts,
                  };
                } catch {
                  return { ...category, section_slug: section.slug, posts: [] };
                }
              })
            );

            return { ...section, categories: categoryData };
          } catch {
            return { ...section, categories: [] };
          }
        })
      );

      return result;
    } catch (err) {
      console.error("Error fetching site structure for TechSteps:", err);
      return [];
    }
  }

  transformContent(backendContent: any, section: any = null, category: any = null): TransformedPost {
    const renderedContent = this.renderBlocks(backendContent.blocks);
    const words = (renderedContent || "").trim().split(/\s+/).filter(Boolean).length;

    let computedReadTime = 4;
    if (
      backendContent.stats?.read_time &&
      typeof backendContent.stats.read_time === "number" &&
      backendContent.stats.read_time > 0
    ) {
      computedReadTime = backendContent.stats.read_time;
    } else if (words > 0) {
      computedReadTime = Math.max(1, Math.ceil(words / 200));
    } else if (backendContent.subtitle) {
      const subWords = backendContent.subtitle.trim().split(/\s+/).filter(Boolean).length;
      computedReadTime = Math.max(2, Math.ceil(subWords / 25));
    }

    let formattedDate = "";
    try {
      const dateVal = backendContent.published_at || backendContent.created_at;
      const d = new Date(dateVal);
      if (dateVal && !isNaN(d.getTime())) {
        formattedDate = d.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });
      } else {
        formattedDate = new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });
      }
    } catch {
      formattedDate = new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    }

    const sectionName =
      section?.name || backendContent.section?.name || backendContent.section_name || "Insights";
    const sectionSlug =
      section?.slug || backendContent.section?.slug || backendContent.section_slug || "insights-knowledge";

    const categoryName =
      category?.name || backendContent.category?.name || backendContent.category_name || "Blogs";
    const categorySlug =
      category?.slug || backendContent.category?.slug || backendContent.category_slug || "blogs";

    const postObj = {
      id: backendContent.id,
      title: backendContent.title,
      category: { slug: categorySlug },
    };
    const seoSlug = getPostSlug(postObj);

    return {
      id: backendContent.id,
      slug: backendContent.slug || seoSlug,
      seoSlug,
      title: backendContent.title,
      subtitle: backendContent.subtitle || "",
      section: {
        name: sectionName,
        slug: sectionSlug,
      },
      category: {
        name: categoryName,
        slug: categorySlug,
      },
      excerpt: backendContent.subtitle || this.extractExcerpt(backendContent.blocks),
      image: backendContent.cover_image_id
        ? this.getImageUrl(backendContent.cover_image_id)
        : null,
      content: renderedContent,
      date: formattedDate,
      author: backendContent.author?.name || "TechSteps Compliance Desk",
      readTime: computedReadTime,
      tags: backendContent.tags || [],
      views: backendContent.stats?.views || 0,
      likes: backendContent.like_count ?? backendContent.stats?.likes ?? 0,
      comments: backendContent.stats?.comments || 0,
      featured: backendContent.settings?.is_featured || false,
      rawBlocks: backendContent.blocks || [],
    };
  }

  extractExcerpt(blocks: any[]): string {
    if (!blocks || blocks.length === 0) return "";
    const textBlock = blocks.find((b: any) =>
      b && ["text", "paragraph", "heading", "subheading"].includes(b.type) && b.data?.value
    );

    if (textBlock?.data?.value) {
      const text = textBlock.data.value.replace(/[#*`>]/g, "").trim();
      return text.length > 150 ? text.substring(0, 150) + "..." : text;
    }

    return "Explore our latest technical guidance and regulatory frameworks...";
  }

  renderBlocks(blocks: any[]): string {
    if (!blocks || blocks.length === 0) return "";

    return blocks
      .map((block: any) => {
        if (!block || !block.type) return "";
        const data = block.data || {};
        const val = typeof data.value === "string" ? data.value.trim() : "";

        switch (block.type) {
          case "heading":
            return val ? `## ${val}` : "";
          case "subheading":
            return val ? `### ${val}` : "";
          case "text":
          case "paragraph":
            return val;
          case "quote": {
            if (!val) return "";
            const author = typeof data.author === "string" && data.author.trim() ? ` — ${data.author.trim()}` : "";
            return `> ${val}${author}`;
          }
          case "pull-quote":
            return val ? `>> ${val}` : "";
          case "callout": {
            if (!val) return "";
            const tone = String(data.tone || data.variant || "info").toLowerCase();
            const label = tone === "warning" ? "Warning" : tone === "tip" ? "Tip" : tone === "success" ? "Success" : "Note";
            return `${label}: ${val}`;
          }
          case "code":
            return val ? `\`\`\`${data.language || ""}\n${val}\n\`\`\`` : "";
          case "cta": {
            const label = val || data.label || "Learn more";
            return data.url ? `[CTA: ${label}](${data.url})` : label;
          }
          case "divider":
            return "---";
          case "list":
          case "bullet-list":
            return (data.items || [])
              .map((item: string) => `- ${(item || "").trim()}`)
              .filter(Boolean)
              .join("\n");
          case "numbered-list":
            return (data.items || [])
              .map((item: string, i: number) => `${i + 1}. ${(item || "").trim()}`)
              .filter(Boolean)
              .join("\n");
          case "image": {
            const imgUrl = data.file_id ? this.getImageUrl(data.file_id) : (data.url || "");
            return imgUrl ? `![${data.alt || "image"}](${imgUrl})` : "";
          }
          case "video":
          case "embed":
            return data.url || "";
          case "document": {
            // Suppress duplicate raw text link in article body since the official DocumentReaderCard is rendered in the attachments section
            return "";
          }
          default:
            return val;
        }
      })
      .filter(Boolean)
      .join("\n\n");
  }
}

export const insightsApi = new InsightsApiService();
export default insightsApi;
