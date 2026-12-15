const LABELS: Record<string, [string, string][]> = {
  wedding: [
    ["bride_name", "Contact Name"],
    ["groom_name", "Partner Name"],
    ["email", "Email"],
    ["phone", "Phone"],
    ["wedding_date", "Wedding Date"],
    ["ceremony_time", "Ceremony Time"],
    ["venue_address", "Venue Address"],
    ["package_interest", "Package Interest"],
    ["add_ons", "Add-Ons"],
    ["internet_situation", "Internet Situation"],
    ["how_heard", "How They Heard"],
    ["promo_code", "Promo Code"],
    ["message", "Message"],
  ],
  funeral: [
    ["full_name", "Full Name"],
    ["email", "Email"],
    ["phone", "Phone"],
    ["event_date", "Date"],
    ["start_time", "Start Time"],
    ["location", "Location"],
    ["how_heard", "How They Heard"],
    ["message", "Message"],
  ],
  corporate: [
    ["organization", "Organization"],
    ["full_name", "Contact Name"],
    ["email", "Email"],
    ["phone", "Phone"],
    ["event_name", "Event Name"],
    ["event_date", "Event Date"],
    ["start_time", "Start Time"],
    ["venue", "Venue"],
    ["audience", "Expected Audience (in room / online)"],
    ["needs", "What They Need"],
    ["ticketing_today", "How They Sell Tickets Today"],
    ["how_heard", "How They Heard"],
    ["message", "Message"],
  ],
};
LABELS.other = LABELS.funeral;
import { intake } from "../_shared/intake.ts";
Deno.serve(intake((raw) => {
  const kind = String(raw.inquiry_type);
  if (!Object.hasOwn(LABELS, kind)) throw Error();
  const field = (k: string) => {
    const v = raw[k];
    const s = Array.isArray(v) ? v.join(", ") : typeof v === "string" ? v.trim() : "";
    if (s.length > 6000) throw Error();
    return s;
  };
  const name = kind === "wedding"
    ? [field("bride_name"), field("groom_name")].filter(Boolean).join(" & ")
    : field("full_name");
  if (!field("phone") || !field(kind === "wedding" ? "ceremony_time" : "start_time")) throw Error();
  const message = LABELS[kind].map(([k, label]) => field(k) ? label + ": " + field(k) : "").filter(Boolean)
    .join("\n");
  return {
    name,
    email: field("email").toLowerCase(),
    kind,
    fields: {
      message,
      phone: field("phone"),
      company: field("organization"),
      service: field("package_interest") || kind,
      needs: field("needs") || field("add_ons"),
      date: field("wedding_date") || field("event_date"),
      preferredTime: field("ceremony_time") || field("start_time"),
      location: field("venue") || field("location") || field("venue_address"),
    },
  };
}));
