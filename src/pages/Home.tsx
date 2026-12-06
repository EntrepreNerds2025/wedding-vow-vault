import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Monitor, Shield, Heart, Video, Mic, Wifi, PlayCircle } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { VideoShowcaseSection } from "@/components/home/VideoShowcaseSection";

import weddingImg from "@/assets/pricing/hero-4.webp";
import weddingSideImg from "@/assets/pricing/gold.webp";
import memorialImg from "@/assets/funeral/grandma-names-we-love-jpg.webp";
import corporateImg from "@/assets/corporate/corporate-hero.webp";

// Keep "wedding livestreaming" + Toronto in title, description and H1 during the transition
// (see build plan, SEO preservation). Canonical stays /home, the URL already in the sitemap.
const TITLE = "Dream Streams | Wedding, Funeral and Event Livestreaming | Toronto";
const DESCRIPTION =
  "Wedding livestreaming in Toronto, plus funeral, celebration of life and corporate event livestreaming across the GTA and Durham Region. Wherever. Whenever. Together.";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Dream Streams",
  description:
    "Professional wedding, funeral and celebration of life, and corporate and community event livestreaming in Toronto, the GTA and Durham Region.",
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
    "Wedding Live Streaming",
    "Funeral and Celebration of Life Livestreaming",
    "Corporate and Community Event Livestreaming",
  ],
};

const weddingHighlights = [
  { icon: Users, title: "Come one, come all", text: "Unlimited viewers, wherever they are in the world." },
  { icon: Monitor, title: "High quality streaming", text: "Clear HD video and audio, so guests feel close to the moment." },
  { icon: Shield, title: "Worry free", text: "We handle the technical details so you can enjoy your day." },
  { icon: Heart, title: "Above and beyond", text: "We go the extra mile on every stream, big or small." },
];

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
          {/* Hero: existing wedding banner video with the hub headline on top */}
          <section className="relative w-full h-[80vh] min-h-[560px] overflow-hidden">
            <div className="absolute inset-0 w-full h-full" aria-hidden="true">
              <iframe
                src="https://player.vimeo.com/video/776013593?background=1&autoplay=1&loop=1&muted=1&title=0&byline=0&portrait=0"
                className="absolute top-1/2 left-1/2 w-[177.77vh] min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{ border: "none" }}
                allow="autoplay; fullscreen"
                tabIndex={-1}
                title="Dream Streams livestream banner"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/55 to-primary/25" />
            <div className="relative z-10 h-full container mx-auto px-4 flex items-end pb-16 md:pb-24">
              <div className="max-w-3xl text-primary-foreground">
                <h1 className="font-display text-4xl md:text-6xl leading-tight mb-4">
                  Wedding, funeral and event livestreaming in Toronto.
                </h1>
                <p className="font-display italic text-2xl md:text-3xl text-accent-foreground/95 mb-4">
                  Everyone who matters can be there.
                </p>
                <p className="font-body text-base md:text-lg text-primary-foreground/85 leading-relaxed mb-8 max-w-2xl">
                  Dream Streams livestreams and records weddings, memorial services, conferences, cultural
                  celebrations, sports and community events from Toronto, across the GTA and Durham Region. Wherever. Whenever. Together.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-body px-8">
                    <Link to="/weddings">See wedding livestreaming</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="bg-transparent border-primary-foreground/70 text-primary-foreground hover:bg-primary-foreground hover:text-primary font-body px-8"
                  >
                    <Link to="/contact">Request a quote</Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Three doors: weddings first and widest */}
          <section className="py-16 md:py-20 bg-secondary" aria-labelledby="doors-heading">
            <div className="container mx-auto px-4">
              <div className="text-center mb-10">
                <p className="font-body text-sm tracking-[0.25em] uppercase text-accent mb-3">What we stream</p>
                <h2 id="doors-heading" className="font-display text-3xl md:text-4xl text-primary">
                  Three ways we bring people together
                </h2>
              </div>

              <div className="grid gap-6 lg:grid-cols-4">
                {/* Weddings */}
                <article className="lg:col-span-2 bg-background rounded-xl overflow-hidden shadow-lg ring-2 ring-accent flex flex-col">
                  <Link to="/weddings" className="block aspect-[16/9] overflow-hidden">
                    <img
                      src={weddingImg}
                      alt="Wedding celebration livestreamed for guests at home"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-6 md:p-8 flex-1 flex flex-col">
                    <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-2">Weddings</p>
                    <h3 className="font-display text-2xl md:text-3xl text-primary mb-3">Wedding livestreaming</h3>
                    <p className="font-body text-muted-foreground mb-6 flex-1">
                      Share the day with everyone who cannot travel. Gold, Silver and Bronze packages, with add-ons.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Button asChild className="bg-primary hover:bg-primary/90 font-body">
                        <Link to="/weddings">Wedding livestreaming</Link>
                      </Button>
                      <Button asChild variant="outline" className="font-body border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                        <Link to="/contact/weddings">Check your date</Link>
                      </Button>
                    </div>
                  </div>
                </article>

                {/* Memorial services */}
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
                    <h3 className="font-display text-2xl text-primary mb-3">Funeral and celebration of life</h3>
                    <p className="font-body text-muted-foreground mb-6 flex-1">Everyone who loves them can be there.</p>
                    <Link
                      to="/funerallivestreaming"
                      className="font-body text-sm text-accent hover:text-accent/80 inline-flex items-center gap-1"
                    >
                      Memorial services <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>

                {/* Corporate and community */}
                <article className="bg-background rounded-xl overflow-hidden shadow-lg flex flex-col">
                  <Link to="/corporate-events" className="block aspect-[16/9] overflow-hidden">
                    <img
                      src={corporateImg}
                      alt="Conference livestream production desk at the back of a ballroom"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-2">
                      Corporate &amp; Community
                    </p>
                    <h3 className="font-display text-2xl text-primary mb-3">Corporate, cultural and sports events</h3>
                    <p className="font-body text-muted-foreground mb-6 flex-1">
                      Get more out of every event: a bigger audience on the day, paid replays, and clips that keep
                      promoting it for months.
                    </p>
                    <Link
                      to="/corporate-events"
                      className="font-body text-sm text-accent hover:text-accent/80 inline-flex items-center gap-1"
                    >
                      Corporate &amp; community events <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* Wedding section near the top, so the wedding story stays on the homepage */}
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                <div className="relative">
                  <div
                    className="absolute -bottom-6 -left-6 w-40 h-40 bg-accent/20 hidden md:block"
                    style={{ borderRadius: "60% 40% 30% 70% / 50% 60% 40% 50%" }}
                  />
                  <img
                    src={weddingSideImg}
                    alt="Couple on their wedding day"
                    className="relative rounded-lg shadow-lg w-full h-auto object-cover aspect-[4/5]"
                    loading="lazy"
                  />
                </div>
                <div>
                  <p className="font-display text-xl text-accent italic mb-2">Wherever. Whenever. Together.</p>
                  <h2 className="font-display text-3xl md:text-4xl text-primary mb-6">
                    Wedding livestreaming, from the people who streamed their own
                  </h2>
                  <p className="font-body text-muted-foreground leading-relaxed mb-8">
                    Every moment of your wedding day deserves to be shared with the people who matter most. Our
                    wedding livestreaming lets loved ones watch your ceremony in real time, wherever they are,
                    from intimate ceremonies to grand celebrations.
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-5 mb-8">
                    {weddingHighlights.map((item) => (
                      <li key={item.title} className="flex gap-3">
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent/10 text-accent flex-shrink-0">
                          <item.icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-display text-lg text-primary">{item.title}</span>
                          <span className="block font-body text-sm text-muted-foreground">{item.text}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-body">
                      <Link to="/weddings">See wedding livestreaming</Link>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="font-body">
                      <Link to="/pricing">Wedding pricing</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <VideoShowcaseSection />

          {/* What every stream includes */}
          <section className="py-20 bg-primary text-primary-foreground">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl md:text-4xl mb-4">What goes into every livestream</h2>
                <p className="font-body text-primary-foreground/80 max-w-2xl mx-auto">
                  Weddings, memorials or a full conference: the same care goes into each one. Package details vary.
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

          {/* Closing */}
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="font-display text-3xl md:text-4xl text-primary mb-4">Tell us about your day</h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-8">
                  Choose the inquiry that fits, or email{" "}
                  <a href="mailto:info@dreamstreams.ca" className="text-accent hover:underline">
                    info@dreamstreams.ca
                  </a>
                  .
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-3">
                  <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-body">
                    <Link to="/contact/weddings">Wedding inquiry</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="font-body">
                    <Link to="/contact/funerals">Memorial inquiry</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="font-body">
                    <Link to="/contact/corporate">Corporate or community event</Link>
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
