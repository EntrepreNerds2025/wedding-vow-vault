/**
 * The call to action at the end of every blog post (frontmatter `cta: events`).
 *
 * One place decides where it points, so posts never need editing if routes change.
 * Flip a flag to false if its page is ever removed; the CTA then falls back to the
 * general contact form. It never uses "/contact", which sends visitors to a chooser
 * built for weddings, memorials and events alike.
 */
export const CORPORATE_EVENTS_ENABLED = true; // /corporate-events is live
export const CONTACT_CORPORATE_ENABLED = true; // /contact/corporate is live
export const BLOG_CTA_FALLBACK = "/contact/other";
export const BLOG_CTA_EMAIL = "info@dreamstreams.ca";

export interface BlogCta {
  heading: string;
  body: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
  email: string;
}

export function getBlogCta(
  flags: { corporateEvents: boolean; contactCorporate: boolean } = {
    corporateEvents: CORPORATE_EVENTS_ENABLED,
    contactCorporate: CONTACT_CORPORATE_ENABLED,
  },
): BlogCta {
  const base = {
    heading: "Planning a conference, AGM, gala or community event?",
    body: "Dream Streams livestreams and records events across Toronto, the GTA and Durham Region. Pricing on request.",
    email: BLOG_CTA_EMAIL,
  };
  if (flags.corporateEvents) {
    return {
      ...base,
      primary: { href: "/corporate-events", label: "See corporate and community events" },
      secondary: flags.contactCorporate ? { href: "/contact/corporate", label: "Request a quote" } : undefined,
    };
  }
  return {
    ...base,
    primary: {
      href: flags.contactCorporate ? "/contact/corporate" : BLOG_CTA_FALLBACK,
      label: "Request a quote",
    },
  };
}
