import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPostDate, tagSlug, type BlogPost } from "@/lib/blog-core";
import { getBlogCta } from "@/lib/blogCta";

/** Cover image; falls back to a quiet brand panel if the file is missing. */
export const BlogCover = ({
  post,
  className = "",
  eager = false,
}: {
  post: BlogPost;
  className?: string;
  eager?: boolean;
}) => {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-primary ${className}`}>
      {!failed && (
        <img
          src={post.cover}
          alt={post.coverAlt}
          width={1920}
          height={1080}
          loading={eager ? "eager" : "lazy"}
          className="absolute inset-0 w-full h-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
      {failed && (
        <div className="absolute inset-0 flex items-center justify-center p-6" aria-hidden="true">
          <span className="font-display italic text-primary-foreground/80 text-lg">Dream Streams</span>
        </div>
      )}
    </div>
  );
};

export const TagLink = ({ tag, active = false }: { tag: string; active?: boolean }) => (
  <Link
    to={`/blog?tag=${tagSlug(tag)}`}
    className={`inline-block rounded-full border px-3 py-1 font-body text-xs transition-colors ${
      active
        ? "bg-primary text-primary-foreground border-primary"
        : "border-border text-muted-foreground hover:border-accent hover:text-accent"
    }`}
  >
    {tag}
  </Link>
);

export const BlogCard = ({ post }: { post: BlogPost }) => (
  <article className="group flex flex-col bg-background rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
    <Link to={`/blog/${post.slug}`} className="block" tabIndex={-1} aria-hidden="true">
      <BlogCover post={post} className="aspect-[16/9]" />
    </Link>
    <div className="flex-1 flex flex-col p-6">
      <p className="font-body text-xs tracking-[0.15em] uppercase text-accent mb-2">
        <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readingMinutes} min read
      </p>
      <h2 className="font-display text-xl md:text-2xl text-primary mb-3 leading-snug">
        <Link to={`/blog/${post.slug}`} className="hover:text-accent transition-colors">
          {post.title}
        </Link>
      </h2>
      <p className="font-body text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{post.description}</p>
      <Link
        to={`/blog/${post.slug}`}
        className="font-body text-sm text-accent inline-flex items-center gap-1"
        aria-label={`Read: ${post.title}`}
      >
        Read the post <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
      </Link>
    </div>
  </article>
);

export const BlogCtaBox = () => {
  const cta = getBlogCta();
  return (
    <aside className="rounded-xl bg-primary text-primary-foreground p-8 md:p-10" aria-labelledby="blog-cta-heading">
      <h2 id="blog-cta-heading" className="font-display text-2xl md:text-3xl mb-3">
        {cta.heading}
      </h2>
      <p className="font-body text-primary-foreground/85 leading-relaxed mb-6">{cta.body}</p>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-body">
          <Link to={cta.primary.href}>{cta.primary.label}</Link>
        </Button>
        {cta.secondary && (
          <Button
            asChild
            size="lg"
            variant="outline"
            className="bg-transparent border-primary-foreground/70 text-primary-foreground hover:bg-primary-foreground hover:text-primary font-body"
          >
            <Link to={cta.secondary.href}>{cta.secondary.label}</Link>
          </Button>
        )}
      </div>
      <p className="font-body text-sm text-primary-foreground/80 inline-flex items-center gap-2">
        <Mail className="w-4 h-4" aria-hidden="true" />
        Or email{" "}
        <a href={`mailto:${cta.email}`} className="underline underline-offset-4 hover:text-accent-foreground">
          {cta.email}
        </a>
      </p>
    </aside>
  );
};
