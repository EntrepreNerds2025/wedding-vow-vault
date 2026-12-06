import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Video, Mic, Wifi, PlayCircle } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

import memorialImg from "@/assets/funeral/grandma-names-we-love-jpg.webp";
import corporateImg from "@/assets/corporate/corporate-hero.webp";
import communityImg from "@/assets/corporate/community-hall.webp";
import weddingImg from "@/assets/faq/couple-kiss.webp";

const TITLE = "Dream Streams | Event and Funeral Livestreaming | Toronto";
const DESCRIPTION =
  "Livestream conferences, AGMs, galas and community events in Toronto and the GTA. Memorial services and private replays also available.";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Dream Streams",
  description:
    "Professional corporate and community event, funeral and celebration of life livestreaming in Toronto, the GTA and Durham Region.",
  url: "https://dreamstreams.ca",
  telephone: "+16478329775",
  email: "info@dreamstreams.ca",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Toronto",
    addressRegion: "Ontario",
    addressCountry: "CA",
  },
  areaServed: [
    { "@type": "Place", name: "Greater Toronto Area" },
    { "@type": "Place", name: "Durham Region" },
  ],
  priceRange: "$$",
  serviceType: [
    "Corporate and Community Event Livestreaming",
    "Funeral and Celebration of Life Livestreaming",
    "Wedding Live Streaming",
  ],
};

const everyStream = [
  { icon: Video, title: "Planned with you", text: "We plan before the day, and switch between cameras live on multi-camera setups." },
  { icon: Mic, title: "Audio people can hear", text: "A feed from the sound system where there is one, wireless mics where there is not." },
  { icon: Wifi, title: "Internet you can count on", text: "Where needed, we can bring our own connection so the stream does not rely on venue Wi-Fi alone." },
  { icon: PlayCircle, title: "Recording and replay", text: "The full footage delivered after the day, with replay links you control." },
];

const Home = () => {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://dreamstreams.ca/home" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content="https://dreamstreams.ca/home" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <section className="relative w-full min-h-[620px] md:min-h-[80vh] overflow-hidden flex items-end">
            <img
              src={corporateImg}
              alt="Livestream production desk at a conference"
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/70 to-primary/25" />
            <div className="relative z-10 w-full container mx-auto px-4 pb-16 md:pb-24 pt-32">
              <div className="max-w-3xl text-primary-foreground">
                <p className="font-body text-sm tracking-[0.25em] uppercase text-accent-foreground/90 mb-4">
                  Corporate &amp; Community Events
                </p>
                <h1 className="font-display text-4xl md:text-6xl leading-tight mb-4">
                  Event livestreaming for conferences, AGMs, galas and community days.
                </h1>
                <p className="font-display italic text-2xl md:text-3xl text-accent-foreground/95 mb-4">
                  A bigger audience on the day, and clips that keep working after.
                </p>
                <p className="font-body text-base md:text-lg text-primary-foreground/85 leading-relaxed mb-8 max-w-2xl">
                  Dream Streams livestreams and records conferences, AGMs, galas, church and community events,
                  and graduations from Toronto, across the GTA and Durham Region. Memorial services too.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-body px-8">
                    <Link to="/corporate-events">See corporate and community events</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="bg-transparent border-primary-foreground/70 text-primary-foreground hover:bg-primary-foreground hover:text-primary font-body px-8"
                  >
                    <Link to="/contact/corporate">Request a quote</Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 md:py-20 bg-secondary" aria-labelledby="services-heading">
            <div className="container mx-auto px-4">
              <div className="text-center mb-10">
                <p className="font-body text-sm tracking-[0.25em] uppercase text-accent mb-3">Wherever. Whenever. Together.</p>
                <h2 id="services-heading" className="font-display text-3xl md:text-4xl text-primary">
                  Livestreaming for the gatherings that matter
                </h2>
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                <article className="lg:col-span-2 bg-background rounded-xl overflow-hidden shadow-lg ring-2 ring-accent flex flex-col">
                  <Link to="/corporate-events" className="block aspect-[16/9] overflow-hidden">
                    <img
                      src={communityImg}
                      alt="Camera operator filming a speaker at a community event"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-6 md:p-8 flex-1 flex flex-col">
                    <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-2">Community Events</p>
                    <h3 className="font-display text-2xl md:text-3xl text-primary mb-3">Make the event last beyond the room</h3>
                    <p className="font-body text-muted-foreground mb-6 flex-1">
                      Get more out of every event: a bigger audience on the day, paid replays, and clips that keep
                      promoting it for months. Conferences, AGMs, galas, church and community events, and graduations.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Button asChild className="bg-primary hover:bg-primary/90 font-body">
                        <Link to="/corporate-events">Explore event livestreaming</Link>
                      </Button>
                      <Button asChild variant="outline" className="font-body border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                        <Link to="/contact/corporate">Request a quote</Link>
                      </Button>
                    </div>
                  </div>
                </article>

                <div className="lg:col-span-1 flex flex-col gap-6">
                  <article className="bg-background rounded-xl overflow-hidden shadow-lg flex flex-col">
                    <Link to="/funerallivestreaming" className="block aspect-[16/9] overflow-hidden">
                      <img
                        src={memorialImg}
                        alt="Grandmother embracing a grandchild"
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="p-6 flex-1 flex flex-col">
                      <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-2">Memorial Services</p>
                      <h3 className="font-display text-2xl text-primary mb-3">Everyone who loves them can be there.</h3>
                      <p className="font-body text-muted-foreground mb-6 flex-1">
                        Quiet, private funeral and celebration of life livestreaming, planned with the family and funeral home.
                      </p>
                      <Link
                        to="/funerallivestreaming"
                        className="font-body text-sm text-accent hover:text-accent/80 inline-flex items-center gap-1"
                      >
                        Memorial services <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>

                  <article className="bg-background rounded-xl overflow-hidden shadow-lg flex flex-col">
                    <Link to="/weddings" className="block aspect-[16/9] overflow-hidden">
                      <img
                        src={weddingImg}
                        alt="Couple kissing at their wedding ceremony"
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="p-6 flex-1 flex flex-col">
                      <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-2">Weddings</p>
                      <h3 className="font-display text-2xl text-primary mb-3">Everyone you love, at the same moment.</h3>
                      <p className="font-body text-muted-foreground mb-6 flex-1">
                        Ceremony and reception livestreaming, planned with you and your venue, with a recording you keep.
                      </p>
                      <Link
                        to="/weddings"
                        className="font-body text-sm text-accent hover:text-accent/80 inline-flex items-center gap-1"
                      >
                        Weddings <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </section>

          <section className="py-20 bg-primary text-primary-foreground">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl md:text-4xl mb-4">What goes into every livestream</h2>
                <p className="font-body text-primary-foreground/80 max-w-2xl mx-auto">
                  From a full conference to a memorial service, the same care goes into each one. Package details vary.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {everyStream.map((item) => (
                  <div key={item.title} className="bg-primary-foreground/10 rounded-lg p-6 text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent text-accent-foreground mb-4">
                      <item.icon className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg mb-2">{item.title}</h3>
                    <p className="font-body text-sm text-primary-foreground/75">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 bg-secondary">
            <div className="container mx-auto px-4 text-center">
              <h2 className="font-display text-3xl md:text-4xl text-primary mb-4">A look at the work</h2>
              <p className="font-body text-muted-foreground max-w-2xl mx-auto mb-6">
                Event and memorial samples are available on request. We only share work we have permission to show.
              </p>
              <Button asChild variant="outline" className="font-body border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                <Link to="/contact">Ask for samples</Link>
              </Button>
            </div>
          </section>

          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="font-display text-3xl md:text-4xl text-primary mb-4">Tell us about your event</h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-8">
                  Start with the inquiry that fits, call{" "}
                  <a href="tel:+16478329775" className="text-accent hover:underline">647-832-9775</a>, or email{" "}
                  <a href="mailto:info@dreamstreams.ca" className="text-accent hover:underline">info@dreamstreams.ca</a>.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-3">
                  <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-body">
                    <Link to="/contact/corporate">Corporate or community event</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="font-body">
                    <Link to="/contact/funerals">Memorial inquiry</Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Home;
