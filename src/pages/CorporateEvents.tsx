import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Briefcase, Users, Heart, Camera, Mic, Wifi, Lock, PlayCircle, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ServiceIntro, NextStep } from "@/components/studio/Series";
import { Director } from "@/components/studio/Director";
import { ProofReel } from "@/components/ProofReel";
import clipsImg from "@/assets/corporate/same-day-clips.webp";

// New offer: "Pricing on request" only. No dollar amounts anywhere on this page, its meta or JSON-LD.
const TITLE = "Corporate and Community Event Livestreaming | Dream Streams";
const DESCRIPTION =
  "Private livestreaming for nonprofit, co-op, union and condo AGMs, conferences, galas and fundraisers in Toronto, the GTA and Durham. Recordings included.";
const URL = "https://dreamstreams.ca/corporate-events";

const audiences = [
  {
    icon: Users,
    title: "Nonprofit, co-op, union and condo AGMs",
    text: "Bring members into your annual general meeting from wherever they are, with clear audio, presentations and a recording to refer back to.",
  },
  {
    icon: Briefcase,
    title: "Conferences",
    text: "Bring your program to the people who could not travel, with clear audio, slides, switched cameras and a recording of every session.",
  },
  {
    icon: Heart,
    title: "Galas and fundraisers",
    text: "Share speeches, awards and meaningful moments with supporters watching remotely. We plan the room, lighting and venue audio with you.",
  },
];

const whatYouGet = [
  {
    icon: Camera,
    title: "1 to 4 cameras, switched live",
    text: "A director switches cameras as it happens, with slides and presentation video where needed.",
  },
  {
    icon: Mic,
    title: "Clean, clear audio",
    text: "A feed from your sound system where there is one, wireless mics where there is not.",
  },
  {
    icon: Wifi,
    title: "Our own backup internet",
    text: "So the stream does not depend on venue Wi-Fi alone.",
  },
  {
    icon: Lock,
    title: "Private, unlisted or public",
    text: "Your choice of link for each event.",
  },
  {
    icon: PlayCircle,
    title: "Full recording and replay link",
    text: "Delivered after the event, ready to share.",
  },
];

const fourThings = [
  {
    title: "Livestream + full recording",
    body: "Planned with you before the day, tested, run by a director, with the recording delivered after.",
  },
  {
    title: "Same-day highlight clips, reels and stories",
    body: "Edited on site the same day through our in-house editing workflow, within the scope agreed beforehand. Exact turnaround and the mix of clips, reels and stories are confirmed in your quote.",
  },
  {
    title: "Speaker clip pack",
    body: "For each speaker, a short set of clips cut from their session. Each clip is sent to the speaker for approval before it is released. Nothing is published on anyone's behalf.",
  },
  {
    title: "Optional virtual tickets and paid replays on your own tools",
    body: "We set the stream up to work with the tools you already use, for example Eventbrite for registration and ticketing, or a Vimeo paywall for replays. Ticketing and payments stay in your account. Dream Streams does not collect, hold or process ticket money.",
  },
];

const steps = [
  { n: "1", title: "Brief", text: "Date, venue, run of show, speakers, and who needs to watch." },
  { n: "2", title: "Plan", text: "A short walkthrough of the room, audio, slides and stream." },
  { n: "3", title: "Event day", text: "Set up, test, stream, record, and edit highlights on site." },
  { n: "4", title: "After", text: "Recording, replay link, same-day clips and the speaker clip pack." },
];

const faqs = [
  {
    q: "Do you handle ticketing?",
    a: "No. We work with your own Eventbrite or Vimeo account. Dream Streams never holds ticket money.",
  },
  {
    q: "Can speakers approve their clips?",
    a: "Yes, always. Each clip goes to the speaker for approval before it is released.",
  },
  {
    q: "Do you need our Wi-Fi?",
    a: "We bring our own backup internet, so the stream does not rely on venue Wi-Fi alone.",
  },
  { q: "Can the stream be private?", a: "Yes. Each event can be private, unlisted or public." },
  {
    q: "Do you promise attendance or revenue?",
    a: "No. We promise careful planning, clear audio and a stream tested before your doors open.",
  },
  { q: "What does it cost?", a: "Pricing on request. All quotes are plus HST." },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Corporate and Community Event Livestreaming",
  serviceType: "Corporate and Community Event Livestreaming",
  url: URL,
  description: DESCRIPTION,
  provider: {
    "@type": "LocalBusiness",
    name: "Dream Streams",
    url: "https://dreamstreams.ca/home",
    email: "info@dreamstreams.ca",
    telephone: "+16478329775",
  },
  areaServed: [
    { "@type": "City", name: "Toronto" },
    { "@type": "Place", name: "Greater Toronto Area" },
    { "@type": "Place", name: "Durham Region" },
  ],
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const CorporateEvents = () => {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={URL} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(serviceLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main>
          <ServiceIntro service="corporate" headline="Your event," accent="beyond the room.">
            From the first speaker to the closing remarks, we direct your livestream and deliver a full recording.
            Pricing on request, plus HST.
          </ServiceIntro>
          <section className="wrap section" id="coverage">
            <div className="kicker">
              <i className="dash" />
              Community events
            </div>
            <h2 className="display">
              Built for <em>your audience.</em>
            </h2>
            <div className="audiences">
              {audiences.map((row) => (
                <article key={row.title}>
                  <row.icon />
                  <h3>{row.title}</h3>
                  <p>{row.text}</p>
                </article>
              ))}
            </div>
            <div className="options" id="included">
              <h3 className="display">In every stream</h3>
              <div>
                {whatYouGet.map((x) => (
                  <details key={x.title}>
                    <summary>
                      <x.icon size={20} />
                      {x.title}
                    </summary>
                    <p>{x.text}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
          <Director />
          <section className="wrap section production">
            <div className="editorial">
              <div className="kicker">
                <i className="dash" />
                Beyond the broadcast
              </div>
              <h2 className="display">
                Make every talk <em>last.</em>
              </h2>
              <p>
                Give attendees a replay and speakers something to share. We agree on optional edits with you
                before the event.
              </p>
            </div>
            <img src={clipsImg} alt="Video editor at a conference" loading="lazy" />
            <div className="options">
              <h3 className="display">Your production</h3>
              <div>
                {fourThings.map((x) => (
                  <details key={x.title}>
                    <summary>{x.title}</summary>
                    <p>{x.body}</p>
                  </details>
                ))}
                <details>
                  <summary>Sponsor recognition</summary>
                  <p>
                    Offer a sponsor title card, a mention from the host and a logo on the replay. You choose the
                    sponsor and fee. We never contact sponsors.
                  </p>
                </details>
              </div>
            </div>
            <Link className="pill dark" to="/plan?service=corporate">
              Build an event plan <ArrowUpRight size={17} />
            </Link>
          </section>
          <section className="showcase section">
            <div className="wrap">
              <div className="kicker">
                <i className="dash" />
                How we work
              </div>
              <h2 className="display">
                From brief to <em>replay.</em>
              </h2>
              <div className="audiences process">
                {steps.map((x) => (
                  <article key={x.n}>
                    0{x.n}
                    <h3>{x.title}</h3>
                    <p>{x.text}</p>
                  </article>
                ))}
              </div>
              <div className="sample">
                <ProofReel />
              </div>
            </div>
          </section>
          <section className="wrap section">
            <div className="options">
              <h2 className="display">Event FAQs</h2>
              <div>
                {faqs.map((x) => (
                  <details key={x.q}>
                    <summary>{x.q}</summary>
                    <p>{x.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
          <NextStep service="corporate" />
        </main>
        <Footer />
      </div>
    </>
  );
};
export default CorporateEvents;
