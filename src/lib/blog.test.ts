import { mkdtempSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  BlogValidationError,
  findBrokenLinks,
  isPublished,
  loadPosts,
  publishedPosts,
  relatedPosts,
  routePathsFromAppSource,
  scheduledPosts,
  todayInToronto,
} from "./blog-core";
import { getAllPosts, getPostBySlug, getPublishedPosts } from "./blog";
import { getBlogCta } from "./blogCta";
import { appendToSitemap, buildRss } from "../../scripts/build-rss";
import { checkBlogContent, readPostSources, writeBlogPages } from "../../scripts/prerender-blog";

const ROOT = path.resolve(__dirname, "../..");

function post(fields: Record<string, unknown>, body = "Hello.\n") {
  const fm = {
    title: "A post",
    slug: "a-post",
    date: "2027-01-04",
    description: "A short description.",
    author: "Dream Streams",
    tags: ["conferences"],
    cover: "/blog/covers/a-post.jpg",
    coverAlt: "An empty room.",
    cta: "events",
    draft: false,
    ...fields,
  };
  const yaml = Object.entries(fm)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
    .join("\n");
  return `---\n${yaml}\n---\n\n${body}`;
}

function expectProblem(fn: () => unknown, text: string) {
  try {
    fn();
  } catch (error) {
    expect(error).toBeInstanceOf(BlogValidationError);
    expect((error as BlogValidationError).problems.join("\n")).toContain(text);
    return;
  }
  throw new Error(`expected a validation problem containing "${text}"`);
}

describe("frontmatter validation (build fails on these)", () => {
  it("rejects a missing required field", () => {
    expectProblem(() => loadPosts([{ file: "a-post.md", raw: post({ coverAlt: undefined }) }]), 'missing required frontmatter "coverAlt"');
  });
  it("rejects a slug that does not match the file name", () => {
    expectProblem(() => loadPosts([{ file: "other-name.md", raw: post({}) }]), "must match the file name");
  });
  it("rejects a description over 160 characters", () => {
    expectProblem(() => loadPosts([{ file: "a-post.md", raw: post({ description: "x".repeat(161) }) }]), "limit is 160");
  });
  it("rejects prices, and wedding or funeral tags", () => {
    expectProblem(() => loadPosts([{ file: "a-post.md", raw: post({}, "Packages from $600.") }]), "dollar amount");
    expectProblem(() => loadPosts([{ file: "a-post.md", raw: post({ tags: ["wedding tips"] }) }]), "events-only");
  });
  it("skips the template", () => {
    expect(loadPosts([{ file: "_template.md", raw: "---\ntitle: \"\"\n---\n" }])).toEqual([]);
  });
});

describe("publishing rules", () => {
  const posts = loadPosts([
    { file: "live.md", raw: post({ slug: "live", date: "2027-01-04" }) },
    { file: "later.md", raw: post({ slug: "later", date: "2027-01-18" }) },
    { file: "held.md", raw: post({ slug: "held", date: "2027-01-01", draft: true }) },
  ]);
  it("shows a post only when it is not a draft and its date has arrived", () => {
    expect(publishedPosts(posts, "2027-01-04").map((p) => p.slug)).toEqual(["live"]);
    expect(publishedPosts(posts, "2027-01-18").map((p) => p.slug)).toEqual(["later", "live"]);
    expect(scheduledPosts(posts, "2027-01-04").map((p) => p.slug)).toEqual(["later"]);
    expect(posts.find((p) => p.slug === "held") && isPublished(posts.find((p) => p.slug === "held")!, "2030-01-01")).toBe(false);
  });
  it("uses the Toronto date, not UTC", () => {
    // 03:00 UTC on 8 Dec is still 7 Dec in Toronto.
    expect(todayInToronto(new Date("2026-12-08T03:00:00Z"))).toBe("2026-12-07");
  });
  it("finds related posts by shared tags, excluding itself", () => {
    const [a, b] = publishedPosts(posts, "2027-01-18");
    expect(relatedPosts(a, [a, b]).map((p) => p.slug)).toEqual([b.slug]);
  });
});

describe("the real posts in content/blog", () => {
  const all = getAllPosts();
  it("loads all six events posts and passes the content and link checks", () => {
    expect(all).toHaveLength(6);
    expect(() => checkBlogContent(ROOT)).not.toThrow();
  });
  it("go live two weeks apart, starting 7 December 2026", () => {
    const dates = [...all].map((p) => p.date).sort();
    expect(dates).toEqual(["2026-12-07", "2026-12-21", "2027-01-04", "2027-01-18", "2027-02-01", "2027-02-15"]);
  });
  it("contain no prices, phone numbers, other brands or em dashes", () => {
    for (const { file, raw } of readPostSources(ROOT)) {
      if (file === "_template.md") continue;
      expect(raw, file).not.toMatch(/\$\s?\d/);
      expect(raw, file).not.toMatch(/647[-. ]?832/);
      expect(raw, file).not.toMatch(/impact loop|unbound/i);
      expect(raw, file).not.toMatch(/—/);
    }
  });
  it("hides drafts and future posts from the site", () => {
    const onDec7 = new Date("2026-12-07T15:00:00Z");
    expect(getPublishedPosts(onDec7).map((p) => p.slug)).toEqual(["how-to-include-remote-attendees-at-a-hybrid-conference-or-agm"]);
    expect(getPostBySlug("same-day-highlight-reels-and-speaker-clip-packs-for-your-event", onDec7)).toBeUndefined();
    expect(getPostBySlug("same-day-highlight-reels-and-speaker-clip-packs-for-your-event", new Date("2026-12-21T15:00:00Z"))).toBeDefined();
  });
});

describe("link checker", () => {
  const routes = routePathsFromAppSource(readFileSync(path.join(ROOT, "src/App.tsx"), "utf8"));
  it("fails on a broken internal link and on links to posts that go live later", () => {
    const posts = loadPosts([
      { file: "a.md", raw: post({ slug: "a", cover: "/x.jpg" }, "[x](/no-such-page) and [b](/blog/b)") },
      { file: "b.md", raw: post({ slug: "b", date: "2027-03-01", cover: "/x.jpg" }) },
    ]);
    const problems = findBrokenLinks(posts, { routePaths: routes, publicFiles: new Set(["/x.jpg"]) });
    expect(problems.join("\n")).toContain("broken internal link /no-such-page");
    expect(problems.join("\n")).toContain("goes live later");
  });
  it("accepts the real routes, including /contact/:serviceType", () => {
    const posts = loadPosts([{ file: "a.md", raw: post({ slug: "a", cover: "/x.jpg" }, "[q](/contact/corporate) [e](/corporate-events)") }]);
    expect(findBrokenLinks(posts, { routePaths: routes, publicFiles: new Set(["/x.jpg"]) })).toEqual([]);
  });
});

describe("events CTA", () => {
  it("points at /corporate-events when it exists", () => {
    expect(getBlogCta().primary.href).toBe("/corporate-events");
    expect(getBlogCta().secondary?.href).toBe("/contact/corporate");
  });
  it("falls back safely and never to /contact (the general chooser)", () => {
    const fallback = getBlogCta({ corporateEvents: false, contactCorporate: false });
    expect(fallback.primary.href).toBe("/contact/other");
    expect(fallback.primary.href).not.toBe("/contact");
    expect(fallback.email).toBe("info@dreamstreams.ca");
  });
});

describe("sitemap, RSS and prerendered pages", () => {
  it("keeps every original sitemap entry, including /home, and adds the blog", () => {
    const original = readFileSync(path.join(ROOT, "public/sitemap.xml"), "utf8");
    const originalLocs = [...original.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(originalLocs).toContain("https://dreamstreams.ca/home");
    const merged = appendToSitemap(original, [{ loc: "https://dreamstreams.ca/blog" }, { loc: "https://dreamstreams.ca/home" }]);
    for (const loc of originalLocs) expect(merged).toContain(`<loc>${loc}</loc>`);
    expect(merged.match(/<loc>https:\/\/dreamstreams.ca\/home<\/loc>/g)).toHaveLength(1);
    expect(merged).toContain("<loc>https://dreamstreams.ca/blog</loc>");
  });

  it("writes static HTML, RSS and sitemap for live posts only", async () => {
    const dist = mkdtempSync(path.join(tmpdir(), "ds-dist-"));
    writeFileSync(path.join(dist, "index.html"), readFileSync(path.join(ROOT, "index.html"), "utf8"));
    writeFileSync(path.join(dist, "sitemap.xml"), readFileSync(path.join(ROOT, "public/sitemap.xml"), "utf8"));
    await writeBlogPages(dist, ROOT, new Date("2026-12-07T15:00:00Z"));

    const slug = "how-to-include-remote-attendees-at-a-hybrid-conference-or-agm";
    const html = readFileSync(path.join(dist, "blog", slug, "index.html"), "utf8");
    expect(html).toContain("<title>How to Include Remote Attendees at a Hybrid Conference or AGM | Dream Streams</title>");
    expect(html).toContain('name="description" content="A GTA planning guide');
    expect(html).toContain(`rel="canonical" href="https://dreamstreams.ca/blog/${slug}"`);
    expect(html).toContain(`property="og:image" content="https://dreamstreams.ca/blog/covers/${slug}.jpg"`);
    expect(html).toContain('"@type":"Article"');
    expect(html).toContain("Be clear about what");
    expect(html.match(/<title>/g)).toHaveLength(1);

    expect(readFileSync(path.join(dist, "blog", "index.html"), "utf8")).toContain(`href="/blog/${slug}"`);
    expect(existsSync(path.join(dist, "blog", "same-day-highlight-reels-and-speaker-clip-packs-for-your-event"))).toBe(false);

    const rss = readFileSync(path.join(dist, "rss.xml"), "utf8");
    expect(rss).toContain(`<link>https://dreamstreams.ca/blog/${slug}</link>`);
    expect(rss).toContain("<language>en-ca</language>");
    expect(rss).not.toContain("same-day-highlight-reels");

    const sitemap = readFileSync(path.join(dist, "sitemap.xml"), "utf8");
    expect(sitemap).toContain("<loc>https://dreamstreams.ca/home</loc>");
    expect(sitemap).toContain(`<loc>https://dreamstreams.ca/blog/${slug}</loc>`);
    expect(sitemap).not.toContain("same-day-highlight-reels");
    expect(sitemap).not.toContain("_template");
  });
});

describe("existing routes", () => {
  it("keep /, /home and /funerallivestreaming, with no redirect away from them", () => {
    const app = readFileSync(path.join(ROOT, "src/App.tsx"), "utf8");
    expect(app).toContain('<Route path="/home" element={<Home />} />');
    expect(app).toContain('<Route path="/funerallivestreaming" element={<FuneralLivestreaming />} />');
    expect(app).toContain('<Route path="/" element={<Navigate to="/home" replace />} />');
    expect(app).toContain('<Route path="/blog/:slug" element={<BlogPost />} />');
  });
});

