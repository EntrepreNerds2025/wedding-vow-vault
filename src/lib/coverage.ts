export const services = ["corporate", "funerals", "weddings"] as const;
export type Service = (typeof services)[number];
export type FamilyService = Exclude<Service, "corporate">;
export const labels = { corporate: "Community Events", funerals: "Memorial Services", weddings: "Weddings" };
export const routes = {
  corporate: "/corporate-events",
  funerals: "/funerallivestreaming",
  weddings: "/weddings",
};
export const money = (amount: number) => "$" + amount.toLocaleString("en-CA");

export const tiers = ["Bronze", "Silver", "Gold"] as const;
export type Tier = (typeof tiers)[number];
export const rates = {
  funerals: { Bronze: 600, Silver: 900, Gold: 1300 },
  weddings: { Bronze: 850, Silver: 1250, Gold: 1650 },
};
export const angles = { Bronze: "1 fixed camera", Silver: "2 camera angles", Gold: "3–4 camera angles" };
const mobile = ["Live switching with mobile cameras", "Internet provided if needed"];
const top = ["Custom Dream Page for guests to watch online", "USB keepsake", "30-minute planning session"];
const memorial = ["We create an event flyer", "Pre-recorded slideshow", "Playback of a thank-you video supplied by your family", "Wireless microphones and professional audio from the venue sound system"];
const wedding = ["Pre-ceremony slideshow"];
export const features = {
  funerals: {
    Bronze: ["Venue Wi-Fi required", "YouTube only", "Professional audio from the venue sound system"],
    Silver: [...mobile, "YouTube or Zoom", ...memorial],
    Gold: [...mobile, ...top, ...memorial, "Dream Story video edited by us"],
  },
  weddings: {
    Bronze: ["Venue Wi-Fi required", "Stationary at the end of the aisle"],
    Silver: [...mobile, ...wedding, "30-minute planning session"],
    Gold: [...mobile, ...top, ...wedding, "On-site testing report"],
  },
};

export type Extra = { id: string; title: string; note: string; price?: number; group?: string };
export const filmExtras = {
  corporate: {
    id: "trailer",
    title: "Event Story Trailer",
    note: "AI-generated scenes introduce your event in a vertical ad and a widescreen film before the stream.",
  },
  funerals: {
    id: "remembrance",
    title: "Family Remembrance Film",
    note: "A private keepsake combining family photos and memories with AI-generated scenes your family approves.",
  },
  weddings: {
    id: "story",
    title: "Dream Story",
    note: "An AI-generated film about how you met and fell in love, edited for guests to watch before your ceremony.",
    price: 550,
  },
} as const satisfies Record<Service, Extra>;

const hour = {
  id: "hour",
  title: "One additional hour",
  note: "Extra coverage if you need more time.",
  price: 150,
};
export const extras: Record<Service, Extra[]> = {
  corporate: [
    filmExtras.corporate,
    {
      id: "clips",
      title: "Same-day clips, reels and stories",
      note: "Choose moments to edit on site. We confirm scope and timing in your quote.",
    },
    { id: "speakers", title: "Speaker clip pack", note: "Each speaker reviews their clips before release." },
    {
      id: "tickets",
      title: "Paid virtual tickets",
      note: "Sell online admission through your own account. Live access is restricted to ticket holders.",
    },
    {
      id: "replay",
      title: "Paid replay access",
      note: "Offer a separate on-demand pass through your video platform. You control pricing and payouts.",
    },
    {
      id: "sponsor",
      title: "Sponsor recognition",
      note: "A title card, a host mention and a logo on the replay. You manage your sponsors.",
    },
  ],
  funerals: [
    filmExtras.funerals,
    {
      id: "burial",
      title: "Burial livestream",
      note: "Outdoor coverage can run without power for shorter services. Confirm the duration with us.",
      price: 300,
    },
    {
      id: "tribute",
      title: "Highlight film",
      note: "An edited film of the service for the family to keep.",
      price: 400,
    },
    hour,
  ],
  weddings: [
    {
      id: "reception",
      title: "Reception livestream",
      note: "Up to 90 minutes between ceremony and reception.",
      price: 750,
    },
    {
      id: "social",
      title: "Social media highlight",
      note: "A short film of the ceremony to share with friends.",
      price: 350,
    },
    {
      id: "film",
      group: "film",
      title: "Highlight film · ceremony",
      note: "Includes both partners getting ready, ceremony, cocktail hour footage and drone coverage.",
      price: 1100,
    },
    {
      id: "fullfilm",
      group: "film",
      title: "Highlight film · ceremony + reception",
      note: "An edited film of both celebrations. Reception streaming is separate.",
      price: 1400,
    },
    filmExtras.weddings,
    {
      id: "invite",
      title: "Dream Invite + Dream Thank You",
      note: "A personal video invitation and a pre-recorded thank-you.",
      price: 450,
    },
    hour,
  ],
};

export const wifi = ["Not sure", "Venue Wi-Fi available", "Need internet provided"] as const;
export const formats = ["Conference", "AGM", "Gala or fundraiser", "Other event"] as const;
export const access = ["Private", "Unlisted", "Public"] as const;
export const durations = ["To confirm", "Up to 2 hours", "Half day", "Full day", "Multiple days"] as const;

export type Plan = {
  service: Service;
  tier: Tier;
  wifi: (typeof wifi)[number];
  format: (typeof formats)[number];
  access: (typeof access)[number];
  duration: (typeof durations)[number];
  items: string[];
};

export function toggleExtra(plan: Plan, item: Extra) {
  const options = extras[plan.service];
  const selected = plan.items.includes(item.id);
  const items = plan.items.filter(
    (id) => id !== item.id && (!item.group || options.find((x) => x.id === id)?.group !== item.group),
  );
  return {
    ...plan,
    access: !selected && item.id === "tickets" ? "Private" : plan.access,
    items: selected ? items : [...items, item.id],
  };
}

function choice<T extends string>(options: readonly T[], value: string | null, fallback: T = options[0]) {
  return options.find((x) => x === value) ?? fallback;
}

// Only known options make the trip from the URL to a quote. Never serialize contact details.
export function readPlan(query: URLSearchParams): Plan {
  const service = choice(services, query.get("service"));
  let plan: Plan = {
    service,
    tier: choice(tiers, query.get("tier")),
    wifi: choice(wifi, query.get("wifi")),
    format: choice(formats, query.get("format")),
    duration: choice(durations, query.get("duration")),
    access: choice(access, query.get("access")),
    items: [],
  };
  const ids = new Set(query.getAll("add"));
  for (const item of extras[service]) if (ids.has(item.id)) plan = toggleExtra(plan, item);
  return plan;
}

export function planQuery(p: Plan) {
  const q = new URLSearchParams({ service: p.service });
  if (p.service === "corporate") {
    q.set("format", p.format);
    q.set("duration", p.duration);
    q.set("access", p.access);
  } else {
    q.set("tier", p.tier);
    q.set("wifi", p.wifi);
  }
  extras[p.service].forEach(({ id }) => {
    if (p.items.includes(id)) q.append("add", id);
  });
  return "?" + q.toString();
}

export function summarize(p: Plan) {
  const { service, wifi: connection } = p;
  const selected = extras[service].filter((x) => p.items.includes(x.id));
  const upgrade = service !== "corporate" && p.tier === "Bronze" && connection === wifi[2];
  const tier = upgrade ? "Silver" : p.tier;
  const base = service === "corporate" ? null : rates[service][tier];
  const total = base === null ? null : base + selected.reduce((sum, x) => sum + (x.price ?? 0), 0);
  const quoted = selected.filter((x) => x.price === undefined);
  const estimate =
    total === null ? "Custom quote" : money(total) + " CAD" + (quoted.length ? " + quote" : "");
  const scope =
    service === "corporate"
      ? [p.format, p.duration, p.access + " stream", "Live direction and full recording"]
      : [
          tier + " package",
          angles[tier],
          "Venue internet · " + connection,
          tier === "Bronze" ? "Venue Wi-Fi required" : "Internet provided if needed",
        ];
  const note =
    service === "corporate"
      ? "Pricing on request. Quotes are plus HST."
      : upgrade
        ? "Your estimate uses Silver because you need internet provided. Bronze requires venue Wi-Fi."
        : tier === "Bronze"
          ? "Confirm reliable Wi-Fi with the venue before booking Bronze."
          : "We can supply internet if the venue needs it.";
  const summary = [
    labels[service],
    ...scope,
    ...selected.map((x) => x.title + (quoted.includes(x) ? " · By quote" : "")),
    total !== null ? "Estimated subtotal · " + money(total) + " CAD" : "Quote requested",
    ...(total !== null && quoted.length ? ["Subtotal excludes add-ons priced by quote."] : []),
  ].join("\n");
  return { selected, base, total, tier, scope, note, summary, quoted, estimate };
}

// The checklist is generated locally. No attendee names or credentials are requested.
export function checklist(p: Plan): string[] {
  const { tier } = summarize(p);
  const tasks = [
    "Confirm the venue address, access time and on-site contact.",
    "Mark camera positions, available power and any areas to keep off camera.",
  ];
  if (p.items.includes(filmExtras[p.service].id))
    tasks.push(
      "Agree on which scenes may use AI video generation and who approves the final film before sharing.",
    );
  if (p.service === "corporate") {
    tasks.push(
      "Share the run of show, speaker list, slides and audio contact.",
      p.access === "Private"
        ? "Confirm who can join and how access will be checked."
        : p.access === "Unlisted"
          ? "Agree on who receives the unlisted link. Anyone with it can watch."
          : "Confirm permission to show presenters and attendees publicly.",
    );
    if (p.format === "AGM")
      tasks.push("Agree how remote members will ask questions and how your organization will handle votes.");
    if (p.items.includes(filmExtras.corporate.id))
      tasks.push(
        "Share approved photos, your story and a registration link. Set dates to review the ad and test the opener before going live.",
      );
    if (p.items.includes("tickets"))
      tasks.push(
        "Test paid registration, confirmation emails and ticket-holder access using your own account.",
      );
    if (p.items.includes("replay"))
      tasks.push(
        "Clear speaker and music rights for paid replay. Confirm the viewing window, price and access test.",
      );
    if (p.items.includes("replay") && p.items.includes("tickets"))
      tasks.push("Decide if live ticket holders also receive the replay and explain it at checkout.");
    if (p.items.includes("sponsor")) tasks.push("Gather approved sponsor logos and host wording.");
    if (p.items.includes("speakers")) tasks.push("Identify who will approve each speaker’s clips.");
    if (p.items.includes("clips"))
      tasks.push("Agree which moments to edit on site and when to deliver them.");
  } else {
    tasks.push(
      tier === "Bronze"
        ? "Ask the venue to test Wi-Fi at the camera position before booking."
        : "Confirm whether the team should bring internet and arrange a connection test.",
    );
    if (p.service === "weddings") {
      tasks.push("Agree on microphone placement with your officiant and venue.");
      if (p.items.includes(filmExtras.weddings.id))
        tasks.push(
          "Choose three memories together, approve your Dream Story and test playback before the ceremony.",
        );
      if (p.items.includes("reception"))
        tasks.push("Check the ceremony-to-reception gap is no more than 90 minutes.");
    } else {
      tasks.push(
        "Confirm recording consent, replay recipients and access duration with the family and funeral director.",
      );
      if (p.items.includes(filmExtras.funerals.id))
        tasks.push(
          "When ready, choose family photos and memories, who will review the film and who may receive a copy.",
        );
      if (p.items.includes("burial"))
        tasks.push("Check burial-site permission, power and timing with the funeral director.");
    }
    if (tier !== "Bronze") tasks.push("Choose photos for the slideshow and agree when to send them.");
  }
  tasks.push("Test the viewing link on another device and confirm the start time with guests.");
  return tasks;
}
