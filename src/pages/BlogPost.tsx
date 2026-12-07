import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BlogCard, BlogCover, BlogCtaBox, TagLink } from "@/components/blog/BlogParts";
import { getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { absoluteUrl, articleJsonLd, formatPostDate, postUrl } from "@/lib/blog-core";
import NotFound from "./NotFound";

const BlogPost = () => {
  const { slug = "" } = useParams();
  const post = getPostBySlug(slug);
  if (!post) return <NotFound />;

  const related = getRelatedPosts(post);
  const title = `${post.title} | Dream Streams`;
  const url = postUrl(post.slug);

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={absoluteUrl(post.cover)} />
        <meta property="og:image:alt" content={post.coverAlt} />
        <meta property="article:published_time" content={post.date} />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content={absoluteUrl(post.cover)} />
        <script type="application/ld+json">{JSON.stringify(articleJsonLd(post))}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 bg-background">
          <article>
            <header className="bg-secondary pt-12 pb-10 md:pt-16">
              <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto">
                  <Link
                    to="/blog"
                    className="font-body text-sm text-muted-foreground hover:text-accent inline-flex items-center gap-1 mb-6"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" /> All posts
                  </Link>
                  <h1 className="font-display text-3xl md:text-5xl text-primary leading-tight mb-5">{post.title}</h1>
                  <p className="font-body text-sm text-muted-foreground mb-5">
                    By {post.author} · <time dateTime={post.date}>{formatPostDate(post.date)}</time> ·{" "}
                    {post.readingMinutes} min read
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((t) => (
                      <TagLink key={t} tag={t} />
                    ))}
                  </div>
                </div>
              </div>
            </header>

            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto -mt-2 md:mt-0 pt-8">
                <BlogCover post={post} className="aspect-[16/9] rounded-xl shadow-lg" eager />
              </div>
              <div
                className="blog-prose prose prose-lg max-w-3xl mx-auto py-12 font-body prose-headings:font-display prose-headings:text-primary prose-a:text-accent prose-strong:text-primary prose-img:rounded-lg"
                dangerouslySetInnerHTML={{ __html: post.html }}
              />
              <div className="max-w-3xl mx-auto pb-16">
                <BlogCtaBox />
              </div>
            </div>
          </article>

          {related.length > 0 && (
            <section className="bg-secondary py-16" aria-labelledby="related-heading">
              <div className="container mx-auto px-4">
                <h2 id="related-heading" className="font-display text-2xl md:text-3xl text-primary mb-8">
                  Related posts
                </h2>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {related.map((p) => (
                    <BlogCard key={p.slug} post={p} />
                  ))}
                </div>
              </div>
            </section>
          )}
        </main>
        <Footer />
      </div>
    </>
  );
};

export default BlogPost;
