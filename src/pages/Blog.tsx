import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BlogCard, TagLink } from "@/components/blog/BlogParts";
import { getAllTags, getPostsByTag, getPublishedPosts } from "@/lib/blog";
import { POSTS_PER_PAGE, SITE_ORIGIN, tagSlug } from "@/lib/blog-core";

export const BLOG_TITLE = "Event Livestreaming Blog | Dream Streams";
export const BLOG_DESCRIPTION =
  "Planning guides for livestreaming conferences, AGMs, galas and community events in Toronto, the GTA and Durham Region, from the Dream Streams team.";

const Blog = () => {
  const [params] = useSearchParams();
  const activeTag = params.get("tag") ?? "";
  const tags = getAllTags();
  const tagName = tags.find((t) => tagSlug(t) === activeTag);
  const posts = tagName ? getPostsByTag(tagName) : getPublishedPosts();

  const pageCount = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const page = Math.min(Math.max(1, Number(params.get("page")) || 1), pageCount);
  const visible = posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

  const pageHref = (n: number) => {
    const q = new URLSearchParams();
    if (tagName) q.set("tag", activeTag);
    if (n > 1) q.set("page", String(n));
    const s = q.toString();
    return s ? `/blog?${s}` : "/blog";
  };

  return (
    <>
      <Helmet>
        <title>{BLOG_TITLE}</title>
        <meta name="description" content={BLOG_DESCRIPTION} />
        <link rel="canonical" href={`${SITE_ORIGIN}/blog`} />
        <meta property="og:title" content={BLOG_TITLE} />
        <meta property="og:description" content={BLOG_DESCRIPTION} />
        <meta property="og:url" content={`${SITE_ORIGIN}/blog`} />
        <meta property="og:type" content="website" />
        {(tagName || page > 1) && <meta name="robots" content="noindex, follow" />}
        <link rel="alternate" type="application/rss+xml" title="Dream Streams blog" href={`${SITE_ORIGIN}/rss.xml`} />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <section className="bg-secondary py-16 md:py-20">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl">
                <p className="font-body text-sm tracking-[0.25em] uppercase text-accent mb-3">The Dream Streams blog</p>
                <h1 className="font-display text-4xl md:text-5xl text-primary mb-5 leading-tight">
                  Event livestreaming, planned well
                </h1>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Practical guides for organizers of conferences, AGMs, galas and community events in Toronto, the GTA
                  and Durham Region.
                </p>
              </div>
              {tags.length > 0 && (
                <nav aria-label="Filter posts by topic" className="mt-8 flex flex-wrap gap-2">
                  <Link
                    to="/blog"
                    className={`inline-block rounded-full border px-3 py-1 font-body text-xs transition-colors ${
                      tagName ? "border-border text-muted-foreground hover:border-accent hover:text-accent" : "bg-primary text-primary-foreground border-primary"
                    }`}
                  >
                    All posts
                  </Link>
                  {tags.map((t) => (
                    <TagLink key={t} tag={t} active={tagSlug(t) === activeTag} />
                  ))}
                </nav>
              )}
            </div>
          </section>

          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              {tagName && (
                <h2 className="font-display text-2xl text-primary mb-8">
                  Posts about {tagName}
                </h2>
              )}
              {visible.length === 0 ? (
                <p className="font-body text-muted-foreground">New posts are on the way. Please check back soon.</p>
              ) : (
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {visible.map((post) => (
                    <BlogCard key={post.slug} post={post} />
                  ))}
                </div>
              )}

              {pageCount > 1 && (
                <nav aria-label="Blog pages" className="mt-12 flex items-center justify-center gap-2 font-body text-sm">
                  {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
                    <Link
                      key={n}
                      to={pageHref(n)}
                      aria-current={n === page ? "page" : undefined}
                      className={`w-9 h-9 inline-flex items-center justify-center rounded-full border ${
                        n === page ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-accent"
                      }`}
                    >
                      {n}
                    </Link>
                  ))}
                </nav>
              )}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Blog;
