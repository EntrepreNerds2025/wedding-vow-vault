/**
 * Blog build steps, run by Vite (see vite.config.ts) so Lovable's build runs them too.
 *
 * Before the build: validate every post and check internal links. A bad post fails the build.
 * After the build: write static HTML for /blog and each live post, write /rss.xml, and
 * append the blog URLs to /sitemap.xml in dist (public/sitemap.xml itself is never edited).
 *
 * Posts dated in the future are bundled into the app and appear on their date. Their static
 * HTML, RSS item and sitemap entry are added by the next build and publish on or after that date.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  type BlogPost,
  BlogValidationError,
  SITE_ORIGIN,
  absoluteUrl,
  articleJsonLd,
  findBrokenLinks,
  formatPostDate,
  loadPosts,
  postUrl,
  publishedPosts,
  relatedPosts,
  routePathsFromAppSource,
  todayInToronto,
} from "../src/lib/blog-core";
import { getBlogCta } from "../src/lib/blogCta";
import { appendToSitemap, buildRss } from "./build-rss";

export const BLOG_INDEX_TITLE = "Event Livestreaming Blog | Dream Streams";
export const BLOG_INDEX_DESCRIPTION =
  "Planning guides for livestreaming conferences, AGMs, galas and community events in Toronto, the GTA and Durham Region, from the Dream Streams team.";

export function readPostSources(rootDir: string) {
  const dir = path.join(rootDir, "content", "blog");
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((file) => ({ file, raw: readFileSync(path.join(dir, file), "utf8") }));
}

function listPublicFiles(rootDir: string): Set<string> {
  const base = path.join(rootDir, "public");
  const out = new Set<string>();
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = path.join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else out.add("/" + path.relative(base, full).split(path.sep).join("/"));
    }
  };
  if (existsSync(base)) walk(base);
  return out;
}

/** Validates content and links. Throws with every problem listed. */
export function checkBlogContent(rootDir: string): BlogPost[] {
  const posts = loadPosts(readPostSources(rootDir));
  const appSource = readFileSync(path.join(rootDir, "src", "App.tsx"), "utf8");
  const problems = findBrokenLinks(posts, {
    routePaths: routePathsFromAppSource(appSource),
    publicFiles: listPublicFiles(rootDir),
  });
  if (problems.length) throw new BlogValidationError(problems);
  return posts;
}

const esc = (v: string) =>
  v.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** Replaces a tag if present, otherwise adds it before </head>. */
function setTag(html: string, pattern: RegExp, tag: string): string {
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace("</head>", `    ${tag}\n  </head>`);
}

interface PageHead {
  title: string;
  description: string;
  canonical: string;
  ogType: "website" | "article";
  image?: string;
  imageAlt?: string;
  jsonLd?: object;
  publishedTime?: string;
}

export function applyBlogHead(shell: string, head: PageHead): string {
  const t = esc(head.title);
  const d = esc(head.description);
  const c = esc(head.canonical);
  let html = shell;
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${t}</title>`);
  html = setTag(html, /<meta(?=[^>]*\bname="description")[^>]*>/, `<meta data-rh="true" name="description" content="${d}">`);
  html = setTag(html, /<link(?=[^>]*\brel="canonical")[^>]*>/, `<link data-rh="true" rel="canonical" href="${c}" />`);
  html = setTag(html, /<meta(?=[^>]*\bproperty="og:type")[^>]*>/, `<meta data-rh="true" property="og:type" content="${head.ogType}" />`);
  html = setTag(html, /<meta(?=[^>]*\bproperty="og:url")[^>]*>/, `<meta data-rh="true" property="og:url" content="${c}" />`);
  html = setTag(html, /<meta(?=[^>]*\bproperty="og:title")[^>]*>/, `<meta data-rh="true" property="og:title" content="${t}">`);
  html = setTag(html, /<meta(?=[^>]*\bproperty="og:description")[^>]*>/, `<meta data-rh="true" property="og:description" content="${d}">`);
  html = setTag(html, /<meta(?=[^>]*\bname="twitter:title")[^>]*>/, `<meta data-rh="true" name="twitter:title" content="${t}">`);
  html = setTag(html, /<meta(?=[^>]*\bname="twitter:description")[^>]*>/, `<meta data-rh="true" name="twitter:description" content="${d}">`);
  if (head.image) {
    const img = esc(head.image);
    html = setTag(html, /<meta(?=[^>]*\bproperty="og:image")[^>]*>/, `<meta data-rh="true" property="og:image" content="${img}">`);
    html = setTag(html, /<meta(?=[^>]*\bname="twitter:image")[^>]*>/, `<meta data-rh="true" name="twitter:image" content="${img}">`);
  }
  const extra = [
    head.imageAlt ? `<meta data-rh="true" property="og:image:alt" content="${esc(head.imageAlt)}">` : "",
    head.publishedTime ? `<meta data-rh="true" property="article:published_time" content="${esc(head.publishedTime)}">` : "",
    `<link rel="alternate" type="application/rss+xml" title="Dream Streams blog" href="${SITE_ORIGIN}/rss.xml">`,
    head.jsonLd ? `<script data-rh="true" type="application/ld+json">${JSON.stringify(head.jsonLd).replaceAll("<", "\\u003c")}</script>` : "",
  ]
    .filter(Boolean)
    .join("\n    ");
  return html.replace("</head>", `    ${extra}\n  </head>`);
}

function withRootContent(shell: string, markup: string): string {
  if (!shell.includes('<div id="root"></div>')) throw new Error('index.html is missing <div id="root"></div>');
  return shell.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
}

const siteNav = `<header class="container mx-auto px-4 py-4"><a href="/home">Dream Streams</a> · <a href="/corporate-events">Events</a> · <a href="/blog">Blog</a> · <a href="/contact">Contact us</a></header>`;

function ctaMarkup(): string {
  const cta = getBlogCta();
  return `<aside><h2>${esc(cta.heading)}</h2><p>${esc(cta.body)}</p><p><a href="${cta.primary.href}">${esc(cta.primary.label)}</a>${
    cta.secondary ? ` · <a href="${cta.secondary.href}">${esc(cta.secondary.label)}</a>` : ""
  }</p><p>Or email <a href="mailto:${cta.email}">${cta.email}</a></p></aside>`;
}

export function postPageHtml(shell: string, post: BlogPost, live: BlogPost[]): string {
  const related = relatedPosts(post, live);
  const markup = `${siteNav}<main class="container mx-auto px-4 py-12"><article class="prose prose-lg max-w-3xl mx-auto">
<p><a href="/blog">All posts</a></p>
<h1>${esc(post.title)}</h1>
<p>By ${esc(post.author)} · <time datetime="${post.date}">${formatPostDate(post.date)}</time></p>
<img src="${esc(post.cover)}" alt="${esc(post.coverAlt)}" width="1920" height="1080">
${post.html}
${ctaMarkup()}
</article>${
    related.length
      ? `<section class="max-w-3xl mx-auto"><h2>Related posts</h2><ul>${related
          .map((r) => `<li><a href="/blog/${r.slug}">${esc(r.title)}</a></li>`)
          .join("")}</ul></section>`
      : ""
  }</main>`;
  return withRootContent(
    applyBlogHead(shell, {
      title: `${post.title} | Dream Streams`,
      description: post.description,
      canonical: postUrl(post.slug),
      ogType: "article",
      image: absoluteUrl(post.cover),
      imageAlt: post.coverAlt,
      publishedTime: post.date,
      jsonLd: articleJsonLd(post),
    }),
    markup,
  );
}

export function indexPageHtml(shell: string, live: BlogPost[]): string {
  const list = live
    .map(
      (p) =>
        `<li><h2><a href="/blog/${p.slug}">${esc(p.title)}</a></h2><p><time datetime="${p.date}">${formatPostDate(p.date)}</time></p><p>${esc(p.description)}</p></li>`,
    )
    .join("");
  const markup = `${siteNav}<main class="container mx-auto px-4 py-12"><h1>Event livestreaming, planned well</h1><p>Practical guides for organizers of conferences, AGMs, galas and community events in Toronto, the GTA and Durham Region.</p><ul>${list}</ul></main>`;
  return withRootContent(
    applyBlogHead(shell, {
      title: BLOG_INDEX_TITLE,
      description: BLOG_INDEX_DESCRIPTION,
      canonical: `${SITE_ORIGIN}/blog`,
      ogType: "website",
      image: live[0] ? absoluteUrl(live[0].cover) : undefined,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Dream Streams blog",
        url: `${SITE_ORIGIN}/blog`,
        blogPost: live.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: postUrl(p.slug), datePublished: p.date })),
      },
    }),
    markup,
  );
}

/** Writes dist/blog, dist/rss.xml and the extended dist/sitemap.xml. Reads the untouched dist/index.html shell. */
export async function writeBlogPages(distDir: string, rootDir: string, now: Date = new Date()): Promise<string[]> {
  const posts = loadPosts(readPostSources(rootDir));
  const today = todayInToronto(now);
  const live = publishedPosts(posts, today);
  const shell = await readFile(path.join(distDir, "index.html"), "utf8");
  const written: string[] = [];

  const write = async (rel: string, content: string) => {
    const full = path.join(distDir, rel);
    await mkdir(path.dirname(full), { recursive: true });
    await writeFile(full, content);
    written.push(rel);
  };

  await write("blog/index.html", indexPageHtml(shell, live));
  for (const post of live) await write(`blog/${post.slug}/index.html`, postPageHtml(shell, post, live));
  await write("rss.xml", buildRss(live, now));

  const sitemapPath = path.join(distDir, "sitemap.xml");
  if (existsSync(sitemapPath)) {
    const original = await readFile(sitemapPath, "utf8");
    await write(
      "sitemap.xml",
      appendToSitemap(original, [
        { loc: `${SITE_ORIGIN}/blog`, lastmod: live[0]?.date, priority: "0.7" },
        ...live.map((p) => ({ loc: postUrl(p.slug), lastmod: p.date, priority: "0.6" })),
      ]),
    );
  }

  console.log(`Blog: ${live.length} live post(s) prerendered for ${today}; RSS and sitemap updated.`);
  return written;
}
