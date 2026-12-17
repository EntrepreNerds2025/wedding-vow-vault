import { useInquiryCheck } from "@/lib/use-inquiry-check";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FormEvent, useState } from "react";
import { ArrowUpRight, Check, Phone, Mail } from "lucide-react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { Plan, planQuery, readPlan, summarize, extras, filmExtras, tiers, wifi } from "@/lib/coverage";
import { submitContactInquiry, CONTACT_SEND_ERROR } from "@/lib/contact-inquiry";
import { trackAction } from "@/lib/track";

type ServiceType = "corporate" | "funerals" | "weddings" | "other";
const purpose = {
  corporate: {
    type: "corporate",
    title: "Plan an event.",
    hint: "Share what you know about your venue and program. We’ll put together a custom quote plus HST.",
  },
  funerals: {
    type: "funeral",
    title: "We’re here to help.",
    hint: "Share only what you feel comfortable sharing. For a service coming up soon, please call us directly.",
  },
  weddings: {
    type: "wedding",
    title: "Tell us about your day.",
    hint: "One partner can inquire for both of you. We’ll check the date and walk you through your options.",
  },
  other: {
    type: "other",
    title: "Tell us your idea.",
    hint: "Let us know what you’d like to share and who will be watching.",
  },
};

const contactMetadata: Record<ServiceType, { title: string; description: string }> = {
  corporate: {
    title: "Corporate and Community Event Inquiry | Dream Streams",
    description:
      "Request a quote for corporate and community event livestreaming in Toronto, the GTA and Durham Region. Pricing on request.",
  },
  funerals: {
    title: "Contact Us | Dream Streams",
    description:
      "Contact Dream Streams about private funeral and celebration of life livestreaming in Toronto and the GTA.",
  },
  weddings: {
    title: "Contact Us | Dream Streams",
    description: "Contact Dream Streams about wedding livestreaming in Toronto, the GTA and Durham Region.",
  },
  other: {
    title: "Contact Us | Dream Streams",
    description:
      "Contact Dream Streams about your livestreaming project in Toronto, the GTA and Durham Region.",
  },
};

function Enquiry({ service, plan }: { service: ServiceType; plan: Plan | null }) {
  const check = useInquiryCheck();
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "sent">("idle");
  const corporate = service === "corporate",
    wedding = service === "weddings";
  const { type, title, hint } = purpose[service];
  const brief = plan && summarize(plan);
  const [remembrance, setRemembrance] = useState(false);
  const filmRequest =
    service === "funerals" && !brief && remembrance ? filmExtras.funerals.title + " · By quote" : "";
  const [film, setFilm] = useState("");
  const [packageName, setPackageName] = useState("Undecided");
  const [connection, setConnection] = useState<(typeof wifi)[number]>(wifi[0]);
  const options = corporate
    ? ["Livestream", "Recording", ...extras.corporate.map((x) => x.title)]
    : [
        ...extras.weddings.filter((x) => !x.group).map((x) => x.title),
        "Dream Thank You",
        "Zoom TV Monitor",
        "Drone operator",
      ];
  const planLink = plan ? "/plan" + planQuery(plan) : "/plan?service=" + service;
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending" || (check.enabled && !check.token)) return;
    const fields = new FormData(e.currentTarget);
    const data: Record<string, unknown> = Object.fromEntries(
      Array.from(fields.entries(), ([k, v]) => [k, String(v).trim()]),
    );
    const timeKey = wedding ? "ceremony_time" : "start_time";
    if (!data[timeKey]) data[timeKey] = "TBD";
    const key = corporate ? "needs" : "add_ons";
    if (brief) {
      data.message = [brief.summary, data.message].filter(Boolean).join("\n\n");
      if (wedding) {
        data.package_interest = brief.tier;
        data.internet_situation = plan.wifi;
      }
      if (wedding || corporate)
        data[key] = [
          ...(corporate ? ["Livestream", "Recording"] : []),
          ...brief.selected.map((x) => x.title),
        ];
    } else if (wedding || corporate) {
      data[key] = [...fields.getAll(key), ...(film ? [film] : [])];
    }
    if (filmRequest) data.message = [filmRequest, data.message].filter(Boolean).join("\n\n");
    setStatus("sending");
    try {
      await submitContactInquiry(type, data, check.token);
    } catch {
      check.reset();
      setStatus("error");
      return;
    }
    setStatus("sent");
    trackAction("inquiry_accepted");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  if (status === "sent")
    return (
      <div className="tool-heading" role="status">
        <div className="kicker">
          <Check />
          Inquiry sent
        </div>
        <h1 className="display">Thank you.</h1>
        <p className="lead">We’ll follow up about your request. Your date hasn’t been reserved yet.</p>
        <Link className="pill dark" to="/home">
          Back to home <ArrowUpRight size={16} />
        </Link>
      </div>
    );

  return (
    <div className="workbench inquiry">
      <div className="tool-heading">
        <Link className="kicker" to="/contact">
          ← All inquiries
        </Link>
        <h1 className="display">{title}</h1>
        <p className="lead">{hint}</p>
        <div className="reach">
          <a href="tel:+16478329775">
            <Phone size={17} />
            647-832-9775
          </a>
          <a href="mailto:info@dreamstreams.ca">
            <Mail size={17} />
            info@dreamstreams.ca
          </a>
        </div>
        {brief ? (
          <div className="carry">
            <b>Included with your inquiry</b>
            <p>{brief.summary}</p>
            <Link className="quiet" to={planLink}>
              Edit plan <ArrowUpRight size={16} />
            </Link>
          </div>
        ) : (
          service !== "other" && (
            <Link className="quiet" to={planLink}>
              Build a plan first <ArrowUpRight size={16} />
            </Link>
          )
        )}
      </div>
      <form onSubmit={send}>
        <fieldset disabled={status === "sending"} className="guest-fields">
          <legend>
            {corporate ? "Event" : wedding ? "Wedding" : service === "other" ? "Project" : "Memorial"} inquiry
          </legend>
          <small>Fields marked * are required.</small>
          {corporate && (
            <label>
              Organization *
              <input
                name="organization"
                pattern=".*\S.*"
                required
                maxLength={150}
                autoComplete="organization"
              />
            </label>
          )}
          <div>
            <label>
              Your name *
              <input
                name={wedding ? "bride_name" : "full_name"}
                required
                pattern=".*\S.*"
                maxLength={100}
                autoComplete="name"
              />
            </label>
            {wedding && (
              <label>
                Partner’s name
                <input name="groom_name" maxLength={100} autoComplete="off" />
              </label>
            )}
            <label>
              Phone *
              <input type="tel" name="phone" required pattern=".*[0-9].*" maxLength={30} autoComplete="tel" />
            </label>
            <label className={!wedding ? "wide" : ""}>
              Email *<input type="email" name="email" required maxLength={255} autoComplete="email" />
            </label>
          </div>
          {corporate && (
            <label>
              Event name
              <input name="event_name" maxLength={200} />
            </label>
          )}
          <div>
            <label>
              Date
              <input type="date" name={wedding ? "wedding_date" : "event_date"} />
            </label>
            <label>
              Start time (Toronto)
              <input type="time" name={wedding ? "ceremony_time" : "start_time"} />
            </label>
          </div>
          <small>Leave the date or time blank if you’re still deciding.</small>
          <label>
            Venue and city
            <input
              name={corporate ? "venue" : wedding ? "venue_address" : "location"}
              maxLength={corporate || wedding ? 300 : 200}
            />
          </label>
          {corporate && (
            <label>
              Expected audience
              <input name="audience" maxLength={300} placeholder="In person and online" />
            </label>
          )}
          {!brief && wedding && (
            <div>
              <label>
                Package
                <select
                  name="package_interest"
                  value={packageName}
                  onChange={(e) => setPackageName(e.target.value)}
                >
                  <option>Undecided</option>
                  {tiers.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label>
                Internet
                <select
                  name="internet_situation"
                  value={connection}
                  onChange={(e) => setConnection(e.target.value as typeof connection)}
                >
                  {wifi.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
            </div>
          )}
          {!brief && wedding && packageName === "Bronze" && (
            <p role="status">
              Bronze requires venue Wi-Fi.{" "}
              {connection === wifi[2] ? "Ask about Silver or Gold if you need internet provided." : ""}
            </p>
          )}
          {!brief && service === "funerals" && (
            <div className="requests">
              <label className="wide">
                <input
                  type="checkbox"
                  checked={remembrance}
                  onChange={(event) => setRemembrance(event.target.checked)}
                />
                Include a quote for a {filmExtras.funerals.title}
              </label>
            </div>
          )}
          {!brief && (corporate || wedding) && (
            <details className="requests">
              <summary>{corporate ? "Production needs" : "Wedding extras"}</summary>
              {options.map((opt) => (
                <label key={opt}>
                  <input type="checkbox" name={corporate ? "needs" : "add_ons"} value={opt} />
                  {opt}
                </label>
              ))}
              {wedding && (
                <select value={film} aria-label="Highlight film" onChange={(e) => setFilm(e.target.value)}>
                  <option value="">No highlight film</option>
                  {extras.weddings
                    .filter((x) => x.group)
                    .map((x) => (
                      <option key={x.id}>{x.title}</option>
                    ))}
                </select>
              )}
            </details>
          )}
          {corporate && (
            <label>
              How do you sell tickets today?
              <input name="ticketing_today" maxLength={300} />
            </label>
          )}
          <label>
            How did you hear about us?
            <select name="how_heard">
              <option value="">Choose if you’d like</option>
              <option>Google Search</option>
              <option>Social Media</option>
              <option>Referral</option>
              {corporate && <option>Attended an event we streamed</option>}
              {service === "funerals" && <option>Funeral Home</option>}
              <option>Church or place of worship</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Anything else we should know?
            <textarea
              name="message"
              maxLength={
                2000 -
                (brief?.summary.length ??
                  (service === "funerals" ? filmExtras.funerals.title.length + " · By quote".length : 0)) -
                2
              }
              rows={4}
            />
          </label>
          <input name="company_fax" type="text" style={{ display: "none" }} aria-hidden="true" autoComplete="off" tabIndex={-1} />
          {check.enabled && <div><div ref={check.ref} />
            {check.failed && <p role="alert">Spam check unavailable. Please email <a href="mailto:info@dreamstreams.ca">info@dreamstreams.ca</a>.
            {check.canRetry && <button type="button" onClick={check.reset}>Retry spam check</button>}</p>}
          </div>}
          {status === "error" && (
            <p className="send-error" role="alert">
              {CONTACT_SEND_ERROR} <a href="mailto:info@dreamstreams.ca">Email us directly</a>
            </p>
          )}
          <button type="submit" disabled={check.enabled && !check.token} className="pill dark">
            {status === "sending" ? "Sending…" : status === "error" ? "Try again" : "Send inquiry"}
            <ArrowUpRight size={18} />
          </button>
        </fieldset>
      </form>
    </div>
  );
}

export default function Contact() {
  const { serviceType } = useParams();
  const [params] = useSearchParams();
  if (!Object.prototype.hasOwnProperty.call(purpose, serviceType)) return <Navigate to="/contact" replace />;
  const service = serviceType as ServiceType;
  const { title, description } = contactMetadata[service];
  const canonical = "https://dreamstreams.ca/contact/" + service;
  const plan = params.get("service") === service && service !== "other" ? readPlan(params) : null;
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:url" content={canonical} />
        <meta property="og:description" content={description} />
      </Helmet>
      <Header />
      <main className="tool wrap">
        <Enquiry key={service} service={service} plan={plan} />
      </main>
      <Footer />
    </>
  );
}
