/**
 * Blog posts for the SPA. Markdown files in content/blog/ are bundled at build time;
 * a post shows on the site once it is not a draft and its date has arrived in Toronto,
 * so scheduled posts appear on their date without a new deploy.
 */
import {
  type BlogPost,
  loadPosts,
  publishedPosts,
  isPublished,
  postsByTag,
  relatedPosts,
  allTags,
  todayInToronto,
} from "./blog-core";

const files = import.meta.glob("/content/blog/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

const ALL_POSTS: BlogPost[] = loadPosts(
  Object.entries(files).map(([path, raw]) => ({ file: path.split("/").pop() as string, raw })),
);

/** Every non-template post, including drafts and scheduled posts. For tests and tooling. */
export function getAllPosts(): BlogPost[] {
  return ALL_POSTS;
}

export function getPublishedPosts(now: Date = new Date()): BlogPost[] {
  return publishedPosts(ALL_POSTS, todayInToronto(now));
}

/** Undefined for unknown, draft or not-yet-live slugs, so those routes render the 404 page. */
export function getPostBySlug(slug: string, now: Date = new Date()): BlogPost | undefined {
  const post = ALL_POSTS.find((p) => p.slug === slug);
  return post && isPublished(post, todayInToronto(now)) ? post : undefined;
}

export function getPostsByTag(tag: string, now: Date = new Date()): BlogPost[] {
  return postsByTag(getPublishedPosts(now), tag);
}

export function getRelatedPosts(post: BlogPost, now: Date = new Date(), limit = 3): BlogPost[] {
  return relatedPosts(post, getPublishedPosts(now), limit);
}

export function getAllTags(now: Date = new Date()): string[] {
  return allTags(getPublishedPosts(now));
}

export type { BlogPost };
