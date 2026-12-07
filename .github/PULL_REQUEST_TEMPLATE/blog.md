## Blog post

- Slug / URL: `/blog/<slug>`
- Author:
- Publish date (Toronto):
- CTA: events (href is set in `src/lib/blogCta.ts`)
- Cover image path:

## Checklist

- [ ] File is `content/blog/<slug>.md` and `slug` matches the filename
- [ ] Required frontmatter is present (title, slug, date, description ≤ 160, author, tags, cover + alt, draft)
- [ ] Event-only: no wedding or funeral post, tags, or CTA
- [ ] No prices in the post; corporate offer is "pricing on request"
- [ ] `draft: false` only after Rovonn approves (a future `date` then publishes the post on that day)
- [ ] Style checklist passed (no guarantees, brands separate, real facts, alt text, Canadian spelling, no em dashes, no phone number)
- [ ] Internal links resolve; CTA uses `/corporate-events` or the configured fallback, never `/contact`
- [ ] `npm run build` and `npm test` pass locally for this change
- [ ] Rovonn is assigned and requested as reviewer (GitHub will email him)
- [ ] After merge: click **Publish → Publish changes** in the Dream Streams Lovable project. Merge alone does not update dreamstreams.ca. A scheduled post appears on its date, but its RSS item and sitemap entry update on the next publish.
