import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  Briefcase,
  Building2,
  CalendarSync,
  Church,
  GraduationCap,
  Drum,
  Trophy,
  Camera,
  Mic,
  Wifi,
  Lock,
  PlayCircle,
  Check,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ProofReel } from "@/components/ProofReel";

import heroImg from "@/assets/corporate/corporate-hero.webp";
import communityImg from "@/assets/corporate/community-hall.webp";
import clipsImg from "@/assets/corporate/same-day-clips.webp";

// New offer: "Pricing on request" only. No dollar amounts anywhere on this page, its meta or JSON-LD.
const TITLE = "Corporate and Community Event Livestreaming | Dream Streams";
const DESCRIPTION =
  "Livestream and record your conference, AGM, gala or training day in Durham and the GTA, with same-day clips, speaker clip packs and paid replays on your own tools.";
const URL = "https://dreamstreams.ca/corporate-events";

const audiences = [
  {
    icon: Briefcase,
    title: "Professional associations",
    text: "Let members who could not travel attend, and keep the recording for the ones who missed it.",
  },
  {
    icon: Building2,
    title: "Business groups and chambers",
    text: "Open your breakfasts, panels and awards to members across the region, live or on replay.",
  },
  {
    icon: CalendarSync,
    title: "Recurring conferences",
    text: "Build a library of sessions and clips that keeps next year's event in front of people.",
  },
  {
    icon: Church,
    title: "Churches and faith communities",
    text: "Include members at home, in hospital or away, for conferences, special services and community days.",
  },
  {
    icon: Drum,
    title: "Cultural organizations",
    text: "Share festivals, heritage celebrations and performances with community members near and far.",
  },
  {
    icon: Trophy,
    title: "Sports leagues and clubs",
    text: "Let families, alumni and fans follow the game, and keep the footage for highlights.",
  },
  {
    icon: GraduationCap,
    title: "Training teams",
    text: "Run one session for every location, and keep a clean recording for onboarding later.",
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
  { q: "Can speakers approve their clips?", a: "Yes, always. Each clip goes to the speaker for approval before it is released." },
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
        <main className="flex-1">
          {/* 1. Hero */}
          <section className="relative min-h-[620px] md:min-h-[78vh] overflow-hidden flex items-end">
            <img
              src={heroImg}
              alt="Livestream production desk at the back of a conference ballroom, with a speaker on stage"
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/70 to-primary/20" />
            <div className="relative z-10 container mx-auto px-4 pb-14 md:pb-20 pt-32">
              <div className="max-w-3xl text-primary-foreground">
                <p className="font-body text-sm tracking-[0.25em] uppercase text-accent-foreground/90 mb-4">
                  Corporate &amp; Community Events
                </p>
                <h1 className="font-display text-3xl md:text-5xl leading-tight mb-6">
                  Get more out of every event: a bigger audience on the day, paid replays, and clips that keep
                  promoting it for months.
                </h1>
                <p className="font-body text-base md:text-lg text-primary-foreground/85 leading-relaxed mb-8">
                  We stream and record conferences, AGMs, galas, awards nights, town halls, training sessions,
                  cultural celebrations, sports events and community events, so the people who could not be in the room can take part and the people who
                  were there can watch again.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-body px-8">
                    <Link to="/contact/corporate">Request a quote</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="bg-transparent border-primary-foreground/70 text-primary-foreground hover:bg-primary-foreground hover:text-primary font-body px-8"
                  >
                    <a href="#included">See what is included</a>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Who it is for */}
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl md:text-4xl text-primary mb-4">Who it is for</h2>
                <p className="font-body text-muted-foreground max-w-2xl mx-auto">
                  Organizers in Toronto, the GTA and Durham Region who want more people to take part.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {audiences.map((a) => (
                  <div key={a.title} className="bg-secondary rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent mb-4">
                      <a.icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg text-primary mb-2">{a.title}</h3>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{a.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3. What you get */}
          <section id="included" className="py-20 bg-secondary scroll-mt-24">
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                <div className="relative order-2 lg:order-1">
                  <div
                    className="absolute -bottom-6 -right-6 w-40 h-40 bg-accent/20 hidden md:block"
                    style={{ borderRadius: "60% 40% 30% 70% / 50% 60% 40% 50%" }}
                  />
                  <img
                    src={communityImg}
                    alt="Camera operator filming a speaker at a community hall event"
                    className="relative rounded-lg shadow-lg w-full h-auto object-cover aspect-[4/3]"
                    loading="lazy"
                  />
                </div>
                <div className="order-1 lg:order-2">
                  <h2 className="font-display text-3xl md:text-4xl text-primary mb-8">What you get</h2>
                  <ul className="space-y-5">
                    {whatYouGet.map((item) => (
                      <li key={item.title} className="flex gap-4">
                        <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-accent text-accent-foreground flex-shrink-0">
                          <item.icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-display text-lg text-primary">{item.title}</span>
                          <span className="block font-body text-sm text-muted-foreground">{item.text}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* 4. The four things we do */}
          <section className="py-20 bg-primary text-primary-foreground">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl md:text-4xl mb-4">The four things we do</h2>
                <p className="font-body text-primary-foreground/80 max-w-2xl mx-auto">
                  Pick what your event needs. Each piece is scoped and confirmed in your quote.
                </p>
              </div>
              <div className="grid lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
                <div className="grid sm:grid-cols-2 gap-5">
                  {fourThings.map((t, i) => (
                    <div key={t.title} className="bg-primary-foreground/10 rounded-lg p-6">
                      <span className="font-display text-3xl text-accent block mb-2">0{i + 1}</span>
                      <h3 className="font-display text-lg mb-2">{t.title}</h3>
                      <p className="font-body text-sm text-primary-foreground/75 leading-relaxed">{t.body}</p>
                    </div>
                  ))}
                </div>
                <img
                  src={clipsImg}
                  alt="Editor cutting a vertical speaker clip on a laptop at the side of a conference room"
                  className="rounded-lg shadow-2xl w-full h-auto object-cover aspect-[4/3]"
                  loading="lazy"
                />
              </div>
            </div>
          </section>

          {/* 5. Sponsor line */}
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto bg-accent/10 border-l-4 border-accent rounded-r-xl p-8 md:p-10">
                <h2 className="font-display text-2xl md:text-3xl text-primary mb-4">Offer the stream as a sponsor line</h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  Organizers can offer the livestream as a sponsored line item: a sponsor title card at the start, a
                  mention from the host, and a logo with the replay.
                </p>
                <ul className="space-y-2">
                  {["You decide who sponsors and what you charge.", "We never contact your sponsors."].map((line) => (
                    <li key={line} className="flex items-start gap-2 font-body text-sm text-primary">
                      <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 6. Proof reel */}
          <section className="py-20 bg-secondary">
            <div className="container mx-auto px-4">
              <div className="text-center mb-10">
                <h2 className="font-display text-3xl md:text-4xl text-primary mb-4">A look at the work</h2>
              </div>
              <ProofReel />
            </div>
          </section>

          {/* 7. How it works */}
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl md:text-4xl text-primary">How it works</h2>
              </div>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {steps.map((s) => (
                  <li key={s.n} className="relative bg-secondary rounded-lg p-6 pt-10">
                    <span className="absolute -top-5 left-6 inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent text-accent-foreground font-display text-lg">
                      {s.n}
                    </span>
                    <h3 className="font-display text-xl text-primary mb-2">{s.title}</h3>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* 8. Where and how to start */}
          <section className="py-20 bg-primary text-primary-foreground">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="font-display text-3xl md:text-4xl mb-4">Where and how to start</h2>
                <p className="font-body text-primary-foreground/85 mb-2">Toronto, the GTA and Durham Region.</p>
                <p className="font-body text-primary-foreground/85 mb-2">Pricing on request. All quotes are plus HST.</p>
                <p className="font-body text-primary-foreground/85 mb-8">
                  Email{" "}
                  <a href="mailto:info@dreamstreams.ca" className="text-accent-foreground underline underline-offset-4">
                    info@dreamstreams.ca
                  </a>
                </p>
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-body px-8">
                  <Link to="/contact/corporate">Request a quote</Link>
                </Button>
              </div>
            </div>
          </section>

          {/* 9. FAQ */}
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto">
                <h2 className="font-display text-3xl md:text-4xl text-primary text-center mb-10">Questions organizers ask</h2>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((f, i) => (
                    <AccordionItem key={f.q} value={`faq-${i}`}>
                      <AccordionTrigger className="font-display text-lg text-primary text-left">{f.q}</AccordionTrigger>
                      <AccordionContent className="font-body text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default CorporateEvents;
