import { Plan } from "./coverage";

export const sources = ["live", "replay", "sponsor"] as const;
export type Source = (typeof sources)[number];
type Offer = { on: boolean; quantity: number; price: number };
export type Scenario = Record<Source, Offer> & { fee: number; costs: number };

export const example: Scenario = {
  live: { on: true, quantity: 120, price: 25 },
  replay: { on: true, quantity: 60, price: 15 },
  sponsor: { on: true, quantity: 1, price: 750 },
  fee: 0,
  costs: 0,
};
export const sourceNames = {
  live: "Virtual tickets",
  replay: "Paid replays",
  sponsor: "Stream sponsors",
};

// Dollar inputs are converted once. Round the percentage fee once on combined pass sales.
function cents(value: number) {
  return Math.round(value * 100);
}
export function model(scenario: Scenario) {
  const { live, replay, sponsor, fee, costs } = scenario;
  const subtotal = (offer: Offer) => (offer.on ? offer.quantity * cents(offer.price) : 0);
  const tickets = subtotal(live);
  const replays = subtotal(replay);
  const sponsors = subtotal(sponsor);
  const gross = tickets + replays + sponsors;
  const basisPoints = cents(fee);
  const fees = Math.round(((tickets + replays) * basisPoints) / 10000);
  const net = gross - fees - cents(costs);
  // Compare additional live sales against the remaining gap, holding all other sales fixed.
  // Recompute fees on the combined total so rounding cannot overstate break-even by one sale.
  let needed: number | null = null;
  const ticket = cents(live.price);
  if (net < 0 && live.on && ticket > 0 && basisPoints < 10000) {
    // Sales after rounding the fee must reach the target in cents.
    const target = cents(costs) - sponsors;
    const passTarget = Math.floor((target * 10000 - 5000) / (10000 - basisPoints)) + 1;
    needed = Math.ceil((passTarget - tickets - replays) / ticket);
  }
  return { values: { live: tickets, replay: replays, sponsor: sponsors }, gross, fees, net, needed };
}

const dollarsOnly = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 0,
});
const withCents = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" });
export const dollars = (value: number) => (value % 100 === 0 ? dollarsOnly : withCents).format(value / 100);

export function planWithSales(plan: Plan, scenario: Scenario): Plan {
  const keep = plan.items.filter((id) => !["tickets", "replay", "sponsor"].includes(id));
  if (scenario.live.on) keep.push("tickets");
  if (scenario.replay.on) keep.push("replay");
  if (scenario.sponsor.on) keep.push("sponsor");
  return { ...plan, service: "corporate", access: scenario.live.on ? "Private" : plan.access, items: keep };
}

// The organizer can reuse one offer without exporting their projections or costs.
export function offerCopy(scenario: Scenario, source: Source, title: string) {
  const event = title.trim() || "Community Summit";
  const price = scenario[source].price;
  const amount = dollars(cents(price)) + " CAD";
  const pass = price ? amount : "free";
  switch (source) {
    case "live":
      return (
        "Join " +
        event +
        " live from wherever you are. Watch the speakers and follow their presentations in real time. Reserve your virtual ticket " +
        (price ? "for " + pass : "for free") +
        " to get your viewing link."
      );
    case "replay":
      return (
        "Missed " +
        event +
        "? Watch the recording on your own schedule. " +
        (price ? "Get a replay pass for " + pass + "." : "Get free access to the replay.")
      );
    case "sponsor": {
      const benefits = ["a sponsor title card", "a mention from our host"];
      if (scenario.replay.on) benefits.push("your logo alongside the replay");
      const last = benefits.pop();
      return (
        "Would you like to sponsor the livestream of " +
        event +
        "? " +
        (price ? "For " + amount + ", we" : "We") +
        " can offer " +
        benefits.join(", ") +
        " and " +
        last +
        ". Let’s talk about how you’d like your brand to appear."
      );
    }
  }
}
