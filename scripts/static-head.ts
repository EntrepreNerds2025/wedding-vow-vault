export interface HeadMetadata {
  title: string;
  description: string;
  canonical: string;
}

const HOME_DESCRIPTION =
  "Livestream conferences, AGMs, galas and community events in Toronto and the GTA. Memorial services and private replays also available.";

export const routeHeads: Record<string, HeadMetadata> = {
  "/": {
    title: "Dream Streams | Event and Funeral Livestreaming | Toronto",
    description: HOME_DESCRIPTION,
    canonical: "https://dreamstreams.ca/home",
  },
  "/home": {
    title: "Dream Streams | Event and Funeral Livestreaming | Toronto",
    description: HOME_DESCRIPTION,
    canonical: "https://dreamstreams.ca/home",
  },
  "/event-revenue": {
    title: "Event Revenue Calculator | Dream Streams",
    description: "Estimate virtual ticket, paid replay and sponsorship revenue in Canadian dollars. Compare sales, fees and event costs, then plan your livestream.",
    canonical: "https://dreamstreams.ca/event-revenue",
  },
  "/films": {
    title: "AI Wedding Stories, Event Trailers & Remembrance Films | Dream Streams",
    description: "Explore AI-generated wedding stories, event trailers and family remembrance films. Personalize a short storyboard and add a film to your livestream package.",
    canonical: "https://dreamstreams.ca/films",
  },
  "/plan": {
    title: "Livestream Planner | Dream Streams",
    description: "Compare Ontario livestream packages, plan camera coverage and prepare a quote request for your event, memorial or wedding.",
    canonical: "https://dreamstreams.ca/plan",
  },
  "/guest-kit": {
    title: "Guest Invitations | Dream Streams",
    description: "Turn your livestream link into a private invitation with Toronto and guest times and a calendar file.",
    canonical: "https://dreamstreams.ca/guest-kit",
  },
  "/weddings": {
    title: "Wedding Live Streaming | Dream Streams | Toronto, Ontario",
    description: "Dream Streams offers professional wedding live streaming in Toronto, Ontario. Share your day with loved ones anywhere, with Bronze, Silver and Gold packages.",
    canonical: "https://dreamstreams.ca/weddings",
  },
  "/corporate-events": {
    title: "Corporate and Community Event Livestreaming | Dream Streams",
    description: "Private livestreaming for nonprofit, co-op, union and condo AGMs, conferences, galas and fundraisers in Toronto, the GTA and Durham. Recordings included.",
    canonical: "https://dreamstreams.ca/corporate-events",
  },
  "/funerallivestreaming": {
    title: "Toronto Funeral and Celebration of Life Livestreaming",
    description: "Quiet, private funeral and celebration of life livestreaming in Toronto and the GTA, with a private replay, a digital order of service and a condolence book.",
    canonical: "https://dreamstreams.ca/funerallivestreaming",
  },
  "/pricing": {
    title: "Wedding Live Stream Pricing | Toronto, Ontario",
    description: "Explore Dream Streams wedding livestreaming packages — Gold, Silver, and Bronze tiers with add-ons to fit your needs.",
    canonical: "https://dreamstreams.ca/pricing",
  },
  "/services": {
    title: "Livestreaming Services | Dream Streams",
    description: "Event, memorial and wedding livestreaming from Dream Streams in Toronto, across the GTA and Durham Region.",
    canonical: "https://dreamstreams.ca/services",
  },
  "/services/weddings": {
    title: "Livestreaming Services | Dream Streams",
    description: "Event, memorial and wedding livestreaming from Dream Streams in Toronto, across the GTA and Durham Region.",
    canonical: "https://dreamstreams.ca/services",
  },
  "/about": {
    title: "Live Stream Wedding Videographer | Toronto, Ontario",
    description: "We began by livestreaming our own wedding. Today we livestream weddings, memorials, corporate, cultural and community events in Toronto and the GTA.",
    canonical: "https://dreamstreams.ca/about",
  },
  "/services/additional": {
    title: "Additional Services | Dream Streams",
    description: "Livestreaming for conferences, AGMs, galas, church and community events, graduations and memorials in Toronto and the GTA.",
    canonical: "https://dreamstreams.ca/services/additional",
  },
  "/faq": {
    title: "FAQ | Dream Streams",
    description: "Answers about event, memorial and wedding livestreaming, privacy, recordings, travel and booking with Dream Streams.",
    canonical: "https://dreamstreams.ca/faq",
  },
  "/portfolio": {
    title: "Portfolio | Dream Streams",
    description: "Watch examples of Dream Streams' live stream weddings. We capture the moments from your wedding day that you will remember and cherish for a lifetime.",
    canonical: "https://dreamstreams.ca/portfolio",
  },
  "/testimonials": {
    title: "Testimonials | Dream Streams",
    description: "Read testimonials from happy couples who used Dream Streams for their wedding livestreaming. Real reviews and experiences.",
    canonical: "https://dreamstreams.ca/testimonials",
  },
  "/contact": {
    title: "Contact Us | Dream Streams",
    description: "Choose an event, memorial or wedding inquiry and contact Dream Streams in Toronto, the GTA and Durham Region.",
    canonical: "https://dreamstreams.ca/contact",
  },
  "/contact/corporate": {
    title: "Corporate and Community Event Inquiry | Dream Streams",
    description: "Request a quote for corporate and community event livestreaming in Toronto, the GTA and Durham Region. Pricing on request.",
    canonical: "https://dreamstreams.ca/contact/corporate",
  },
  "/contact/weddings": {
    title: "Contact Us | Dream Streams",
    description: "Contact Dream Streams about wedding livestreaming in Toronto, the GTA and Durham Region.",
    canonical: "https://dreamstreams.ca/contact/weddings",
  },
  "/contact/funerals": {
    title: "Contact Us | Dream Streams",
    description: "Contact Dream Streams about private funeral and celebration of life livestreaming in Toronto and the GTA.",
    canonical: "https://dreamstreams.ca/contact/funerals",
  },
  "/contact/other": {
    title: "Contact Us | Dream Streams",
    description: "Contact Dream Streams about your livestreaming project in Toronto, the GTA and Durham Region.",
    canonical: "https://dreamstreams.ca/contact/other",
  },
};

function escapeAttribute(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function replaceRequired(html: string, pattern: RegExp, replacement: string, label: string, route: string): string {
  if (!pattern.test(html)) {
    throw new Error(`Missing ${label} in the HTML shell while generating ${route}`);
  }
  return html.replace(pattern, replacement);
}

export function applyHeadMetadata(html: string, route: string): string {
  const metadata = routeHeads[route];
  if (!metadata) throw new Error(`No static head metadata configured for ${route}`);

  const title = escapeAttribute(metadata.title);
  const description = escapeAttribute(metadata.description);
  const canonical = escapeAttribute(metadata.canonical);

  let output = html;
  output = replaceRequired(output, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, "title", route);
  output = replaceRequired(output, /<meta(?=[^>]*\bname="description")[^>]*>/, `<meta data-rh="true" name="description" content="${description}">`, "description", route);
  output = replaceRequired(output, /<link(?=[^>]*\brel="canonical")[^>]*>/, `<link data-rh="true" rel="canonical" href="${canonical}" />`, "canonical", route);
  output = replaceRequired(output, /<meta(?=[^>]*\bproperty="og:title")[^>]*>/, `<meta data-rh="true" property="og:title" content="${title}">`, "Open Graph title", route);
  output = replaceRequired(output, /<meta(?=[^>]*\bproperty="og:description")[^>]*>/, `<meta data-rh="true" property="og:description" content="${description}">`, "Open Graph description", route);
  output = replaceRequired(output, /<meta(?=[^>]*\bproperty="og:url")[^>]*>/, `<meta data-rh="true" property="og:url" content="${canonical}" />`, "Open Graph URL", route);
  output = replaceRequired(output, /<meta(?=[^>]*\bname="twitter:title")[^>]*>/, `<meta data-rh="true" name="twitter:title" content="${title}">`, "Twitter title", route);
  output = replaceRequired(output, /<meta(?=[^>]*\bname="twitter:description")[^>]*>/, `<meta data-rh="true" name="twitter:description" content="${description}">`, "Twitter description", route);
  return output;
}
