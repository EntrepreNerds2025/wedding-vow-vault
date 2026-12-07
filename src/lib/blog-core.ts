/**
 * Dream Streams blog core.
 *
 * Pure functions shared by the app (src/lib/blog.ts) and the build steps
 * (scripts/prerender-blog.ts, scripts/build-rss.ts). No browser or Node APIs here,
 * so the same rules decide what is published in the SPA, the prerendered HTML,
 * the RSS feed and the sitemap.
 */
import yaml from "js-yaml";
import { marked } from "marked";

export const SITE_ORIGIN = "https://dreamstreams.ca";
export const BLOG_TIME_ZONE = "America/Toronto";
export const TEMPLATE_FILE = "_template.md";
export const POSTS_PER_PAGE = 12;

export interface BlogPost {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD, publish date in America/Toronto
  description: string;
  author: string;
  tags: string[];
  cover: string;
  coverAlt: string;
  cta: "events";
  draft: boolean;
  category?: string;
  /** Markdown body with HTML comments removed. */
  body: string;
  /** Rendered HTML of the body. Content is authored in the repo and reviewed by PR. */
  html: string;
  readingMinutes: number;
}

export interface SourceFile {
  /** File name only, e.g. "my-post.md". */
  file: string;
  raw: string;
}

export class BlogValidationError extends Error {
  constructor(public readonly problems: string[]) {
    super(`Blog content is invalid:\n- ${problems.join("\n- ")}`);
    this.name = "BlogValidationError";
  }
}

const REQUIRED_FIELDS = ["title", "slug", "date", "description", "author", "tags", "cover", "coverAlt", "draft"] as const;

/** Wedding and funeral topics are not part of the events-only blog. */
const OFF_TOPIC_TAG = /wedding|bride|groom|funeral|memorial|celebration of life|obituar/i;
/** Any dollar amount, e.g. "$600" or "$ 1,300". Posts say "pricing on request" instead. */
const PRICE_PATTERN = /\$\s?\d/;

export function stripHtmlComments(markdown: string): string {
  return markdown.replace(/<!--[\s\S]*?-->\s*/g, "");
}

export function splitFrontmatter(raw: string, file: string): { data: Record<string, unknown>; body: string } {
  const normalized = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const match = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(normalized);
  if (!match) throw new BlogValidationError([`${file}: missing frontmatter block (--- ... ---) at the top of the file`]);
  let data: unknown;
  try {
    data = yaml.load(match[1], { schema: yaml.JSON_SCHEMA });
  } catch (error) {
    throw new BlogValidationError([`${file}: frontmatter is not valid YAML (${(error as Error).message})`]);
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new BlogValidationError([`${file}: frontmatter must be a set of key: value lines`]);
  }
  return { data: data as Record<string, unknown>, body: match[2] };
}

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

/** Returns a list of problems; empty when the post is valid. */
export function validateFrontmatter(data: Record<string, unknown>, body: string, file: string): string[] {
  const problems: string[] = [];
  const expectedSlug = file.replace(/\.md$/, "");

  for (const field of REQUIRED_FIELDS) {
    const value = data[field];
    if (value === undefined || value === null || (typeof value === "string" && value.trim() === "")) {
      problems.push(`${file}: missing required frontmatter "${field}"`);
    }
  }
  const str = (key: string) => (typeof data[key] === "string" ? (data[key] as string) : undefined);

  if (data.slug !== undefined && str("slug") !== expectedSlug) {
    problems.push(`${file}: slug "${String(data.slug)}" must match the file name "${expectedSlug}"`);
  }
  const date = str("date");
  if (data.date !== undefined && (!date || !isValidDate(date))) {
    problems.push(`${file}: date must be a quoted YYYY-MM-DD value`);
  }
  const description = str("description");
  if (description && description.length > 160) {
    problems.push(`${file}: description is ${description.length} characters; the limit is 160`);
  }
  if (data.tags !== undefined && (!Array.isArray(data.tags) || data.tags.some((t) => typeof t !== "string" || !t.trim()))) {
    problems.push(`${file}: tags must be a list of words, e.g. ["conferences", "GTA"]`);
  }
  if (Array.isArray(data.tags) && data.tags.length === 0) {
    problems.push(`${file}: add at least one event-focused tag`);
  }
  const offTopic = [...(Array.isArray(data.tags) ? data.tags : []), data.category].filter(
    (t): t is string => typeof t === "string" && OFF_TOPIC_TAG.test(t),
  );
  if (offTopic.length) {
    problems.push(`${file}: the blog is events-only; remove wedding or funeral tags/category (${offTopic.join(", ")})`);
  }
  if (data.draft !== undefined && typeof data.draft !== "boolean") {
    problems.push(`${file}: draft must be true or false`);
  }
  if (data.cta !== undefined && data.cta !== "events") {
    problems.push(`${file}: cta must be "events"`);
  }
  const cover = str("cover");
  if (cover && !cover.startsWith("/")) problems.push(`${file}: cover must be a path under public/, e.g. /blog/covers/${expectedSlug}.jpg`);
  for (const key of ["title", "description"]) {
    const value = str(key);
    if (value && PRICE_PATTERN.test(value)) problems.push(`${file}: no prices in ${key}; say "pricing on request"`);
  }
  if (PRICE_PATTERN.test(stripHtmlComments(body))) {
    problems.push(`${file}: the post contains a dollar amount; the blog says "pricing on request" only`);
  }
  if (/\u2014/.test(body) || /\u2014/.test(String(data.title ?? "")) || /\u2014/.test(description ?? "")) {
    problems.push(`${file}: replace em dashes with commas, colons or full stops`);
  }
  return problems;
}

function addLinkAttributes(html: string): string {
  // External links open in a new tab; internal links stay in the SPA.
  return html.replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
}

export function renderMarkdown(markdown: string): string {
  const html = marked.parse(stripHtmlComments(markdown), { async: false, gfm: true }) as string;
  return addLinkAttributes(html);
}

function readingMinutes(markdown: string): number {
  const words = stripHtmlComments(markdown).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Parses and validates every post. Throws one error listing all problems. The template is skipped. */
export function loadPosts(sources: SourceFile[]): BlogPost[] {
  const problems: string[] = [];
  const posts: BlogPost[] = [];
  const seen = new Set<string>();

  for (const { file, raw } of sources) {
    if (file === TEMPLATE_FILE) continue;
    if (!file.endsWith(".md")) continue;
    let parsed: { data: Record<string, unknown>; body: string };
    try {
      parsed = splitFrontmatter(raw, file);
    } catch (error) {
      problems.push(...((error as BlogValidationError).problems ?? [String(error)]));
      continue;
    }
    const fileProblems = validateFrontmatter(parsed.data, parsed.body, file);
    if (fileProblems.length) {
      problems.push(...fileProblems);
      continue;
    }
    const d = parsed.data as Record<string, any>;
    if (seen.has(d.slug)) {
      problems.push(`${file}: duplicate slug "${d.slug}"`);
      continue;
    }
    seen.add(d.slug);
    const body = stripHtmlComments(parsed.body).trim();
    posts.push({
      slug: d.slug,
      title: d.title.trim(),
      date: d.date,
      description: d.description.trim(),
      author: d.author.trim(),
      tags: (d.tags as string[]).map((t) => t.trim()),
      cover: d.cover,
      coverAlt: d.coverAlt.trim(),
      cta: "events",
      draft: d.draft,
      category: typeof d.category === "string" ? d.category : undefined,
      body,
      html: renderMarkdown(body),
      readingMinutes: readingMinutes(body),
    });
  }

  if (problems.length) throw new BlogValidationError(problems);
  return sortNewestFirst(posts);
}

export function sortNewestFirst(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => (a.date === b.date ? a.title.localeCompare(b.title) : a.date < b.date ? 1 : -1));
}

/** Today's date (YYYY-MM-DD) in Toronto. Posts go live at midnight Toronto time on their date. */
export function todayInToronto(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: BLOG_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** A post is live when it is not a draft and its date has arrived. */
export function isPublished(post: BlogPost, today: string): boolean {
  return post.draft !== true && post.date <= today;
}

export function publishedPosts(posts: BlogPost[], today: string): BlogPost[] {
  return sortNewestFirst(posts.filter((p) => isPublished(p, today)));
}

/** Not drafts, but dated in the future: they appear on their date without a code change. */
export function scheduledPosts(posts: BlogPost[], today: string): BlogPost[] {
  return [...posts.filter((p) => !p.draft && p.date > today)].sort((a, b) => (a.date < b.date ? -1 : 1));
}

export function tagSlug(tag: string): string {
  return tag.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function allTags(posts: BlogPost[]): string[] {
  const tags = new Map<string, string>();
  for (const p of posts) for (const t of p.tags) if (!tags.has(tagSlug(t))) tags.set(tagSlug(t), t);
  return [...tags.values()].sort((a, b) => a.localeCompare(b));
}

export function postsByTag(posts: BlogPost[], tag: string): BlogPost[] {
  const wanted = tagSlug(tag);
  return posts.filter((p) => p.tags.some((t) => tagSlug(t) === wanted));
}

/** Up to `limit` other posts, most shared tags first, then newest. */
export function relatedPosts(post: BlogPost, candidates: BlogPost[], limit = 3): BlogPost[] {
  const mine = new Set(post.tags.map(tagSlug));
  return candidates
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, shared: p.tags.filter((t) => mine.has(tagSlug(t))).length }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared || (a.p.date < b.p.date ? 1 : -1))
    .slice(0, limit)
    .map(({ p }) => p);
}

export function postUrl(slug: string): string {
  return `${SITE_ORIGIN}/blog/${slug}`;
}

export function absoluteUrl(pathOrUrl: string): string {
  return /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : `${SITE_ORIGIN}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

export function formatPostDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d, 12)),
  );
}

export function articleJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: post.author, url: `${SITE_ORIGIN}/about` },
    publisher: { "@type": "Organization", name: "Dream Streams", url: `${SITE_ORIGIN}/home` },
    image: absoluteUrl(post.cover),
    url: postUrl(post.slug),
    mainEntityOfPage: postUrl(post.slug),
    keywords: post.tags.join(", "),
  };
}

/** Internal links ("/path") found in a post body, without query or hash. */
export function internalLinks(markdown: string): string[] {
  const links = new Set<string>();
  const pattern = /\]\((\/[^)\s]*)(?:\s+"[^"]*")?\)|href="(\/[^"]*)"/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(markdown))) {
    const href = (match[1] ?? match[2]).split(/[?#]/)[0];
    links.add(href.length > 1 ? href.replace(/\/$/, "") : href);
  }
  return [...links];
}

/** Turns React Router paths such as "/contact/:serviceType" into matchers. */
export function routeMatchers(routePaths: string[]): RegExp[] {
  return routePaths
    .filter((p) => p !== "*")
    .map((p) => new RegExp(`^${p.split("/").map((seg) => (seg.startsWith(":") ? "[^/]+" : seg.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))).join("/")}$`));
}

export interface LinkCheckOptions {
  /** Paths declared in src/App.tsx. */
  routePaths: string[];
  /** Files that exist under public/, as site paths, e.g. "/blog/covers/x.jpg". */
  publicFiles: Set<string>;
}

/**
 * Checks internal links in every non-draft post (live and scheduled).
 * A post may link to another post only if that post is live on or before its own date.
 */
export function findBrokenLinks(posts: BlogPost[], options: LinkCheckOptions): string[] {
  const matchers = routeMatchers(options.routePaths);
  const bySlug = new Map(posts.filter((p) => !p.draft).map((p) => [p.slug, p]));
  const problems: string[] = [];

  for (const post of posts.filter((p) => !p.draft)) {
    for (const href of internalLinks(post.body)) {
      if (href === "/blog") continue;
      const blogMatch = /^\/blog\/([^/]+)$/.exec(href);
      if (blogMatch && !href.startsWith("/blog/covers") && !href.startsWith("/blog/inline")) {
        const target = bySlug.get(blogMatch[1]);
        if (!target) problems.push(`${post.slug}: links to ${href}, which is not a published post`);
        else if (target.date > post.date) problems.push(`${post.slug}: links to ${href}, which goes live later (${target.date})`);
        continue;
      }
      if (options.publicFiles.has(href)) continue;
      if (matchers.some((m) => m.test(href))) continue;
      problems.push(`${post.slug}: broken internal link ${href}`);
    }
    if (!options.publicFiles.has(post.cover)) problems.push(`${post.slug}: cover file public${post.cover} is missing`);
  }
  return problems;
}

/** Route paths declared as <Route path="..."> in src/App.tsx. */
export function routePathsFromAppSource(appSource: string): string[] {
  return [...appSource.matchAll(/<Route\s+path="([^"]+)"/g)].map((m) => m[1]);
}
