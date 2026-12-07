import { type BlogPost, SITE_ORIGIN, absoluteUrl, postUrl } from "../src/lib/blog-core";

function xmlEscape(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

/** RFC 822 date at noon UTC on the post's date (morning in Toronto). */
function rssDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toUTCString();
}

/** RSS 2.0 feed of published posts only (pass the already-filtered list). */
export function buildRss(published: BlogPost[], buildDate: Date = new Date()): string {
  const items = published
    .map(
      (p) => `    <item>
      <title>${xmlEscape(p.title)}</title>
      <link>${postUrl(p.slug)}</link>
      <guid isPermaLink="true">${postUrl(p.slug)}</guid>
      <pubDate>${rssDate(p.date)}</pubDate>
      <description>${xmlEscape(p.description)}</description>
      <author>info@dreamstreams.ca (${xmlEscape(p.author)})</author>
${p.tags.map((t) => `      <category>${xmlEscape(t)}</category>`).join("\n")}
      <enclosure url="${xmlEscape(absoluteUrl(p.cover))}" type="image/jpeg" length="0" />
    </item>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Dream Streams blog</title>
    <link>${SITE_ORIGIN}/blog</link>
    <atom:link href="${SITE_ORIGIN}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Planning guides for livestreaming conferences, AGMs, galas and community events in Toronto, the GTA and Durham Region.</description>
    <language>en-ca</language>
    <lastBuildDate>${buildDate.toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}

/**
 * Appends blog URLs to an existing sitemap. Every original entry is kept exactly;
 * a loc that is already present is never added twice.
 */
export function appendToSitemap(sitemapXml: string, entries: { loc: string; lastmod?: string; priority?: string }[]): string {
  if (!sitemapXml.includes("</urlset>")) throw new Error("public/sitemap.xml has no closing </urlset> tag");
  const fresh = entries.filter((e) => !sitemapXml.includes(`<loc>${e.loc}</loc>`));
  if (!fresh.length) return sitemapXml;
  const xml = fresh
    .map(
      (e) =>
        `  <url>\n    <loc>${e.loc}</loc>\n${e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>\n` : ""}${
          e.priority ? `    <priority>${e.priority}</priority>\n` : ""
        }  </url>\n`,
    )
    .join("");
  return sitemapXml.replace("</urlset>", `${xml}</urlset>`);
}
