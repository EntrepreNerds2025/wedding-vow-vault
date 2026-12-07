# Contact inquiry email delivery

- [x] Enable Lovable Cloud for direct app email delivery.
- [x] Configure sender domain (notify.dreamstreams.ca).
- [x] Switch all three forms to email info@dreamstreams.ca directly.
- [x] Test funeral inquiry accepted for sending.

# Contact-page connection and contact details

- [x] Improve inquiry request browser compatibility and failure handling.
- [x] Add phone and email above the inquiry selector.
- [x] Verify submissions for all three services and contact links on desktop/mobile.

# Revised events-first restructure (Dec 6 2026)

- [x] Remove all wedding content, media, testimonials and inquiry links from the homepage body; keep only the Weddings navigation tab and footer link.
- [x] Keep the complete wedding experience and existing prices on /weddings and /pricing.
- [x] Make Events, Memorial Services and Weddings visible top-level navigation tabs in that order.
- [x] Turn /contact into the Events / Memorial / Wedding chooser and route quote buttons by page context.
- [x] Update homepage title, description, canonical and static per-route search metadata.
- [x] Apply the revised services, additional-services, proof-page and polish items; leave the blog out per Rovonn's explicit decision.
- [x] Test the revised flows and check desktop/mobile presentation.
- [x] Commit and publish the revised site, then verify the live homepage and /weddings metadata.

# Existing business decisions

- [x] Wedding and funeral prices remain unchanged and visible; no "+ HST" added to those prices.
- [x] Travel terms confirmed current: all of Ontario, first 70 km outside Toronto free, $50 per extra 70 km, 50% retainer.
- [x] Blog (/blog, /blog/<slug>, /rss.xml) built Dec 7 2026. Rovonn changed his mind and approved it (relayed by Camesha on Dec 7 2026), replacing his Dec 6 "leave it out". Events-only, no prices, CTA to /corporate-events (set in src/lib/blogCta.ts).
- [x] Six posts scheduled two weeks apart: Dec 7 2026, Dec 21, Jan 4 2027, Jan 18, Feb 1, Feb 15. A post with draft: false appears on its date by itself; its static HTML, RSS item and sitemap entry update on the next Lovable publish on or after that date.

# Homepage cards (Dec 6 2026)

- [x] Hero top line and the big card's label both say "Community Events".
- [x] Right column stacked: Memorial Services on top, Weddings below.
- [x] Supersedes the earlier "no wedding content in the homepage body" item above.
- [x] Verified desktop and mobile presentation, tests passing, committed.

# Wedding-page consolidation (Dec 6 2026)

- [x] Remove Pricing, FAQ, Portfolio and Testimonials from the header and footer navigation.
- [x] Add the wedding FAQ, portfolio clips and testimonials to /weddings; wedding packages are already there.
- [x] Keep /pricing, /faq, /portfolio and /testimonials routes and sitemap entries working for SEO.
- [x] Verify desktop/mobile navigation and the consolidated wedding page, then commit and publish.

# Later, after launch

- [x] Remove sports leagues and sports-event promotion from the Events and About pages, including search descriptions.
- [x] Refocus the Events page on combined AGMs (nonprofit, co-op, union, condo), conferences and galas and fundraisers; keep sports leagues, church services and community days out as targets.

- [ ] 2-3 months after /weddings is live: check Google Search Console for wedding queries, impressions, clicks and average position on /home vs /weddings.
- [ ] Rovonn: rename "Impact Loop" on the Vimeo account.
- [ ] Rovonn: send funeral or event clips that are okay to show publicly.
