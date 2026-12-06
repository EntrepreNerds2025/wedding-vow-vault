import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Check, Phone, Mail, Radio, Lock, FileText, BookOpen } from "lucide-react";

import heroFuneral from "@/assets/funeral/Funeral_New_Banner.webp";
import grandmaImg from "@/assets/funeral/grandma-names-we-love-jpg.webp";
import preachingImg from "@/assets/funeral/preachingatfuneral.webp";
import goldImg from "@/assets/funeral/download.webp";
import silverImg from "@/assets/funeral/raising-a-toast.webp";
import bronzeImg from "@/assets/funeral/celebration-of-life-memorial-venue-las-vegas.webp";
import burialImg from "@/assets/funeral/burial-livestream.webp";
import highlightImg from "@/assets/funeral/highlight-film.webp";
import additionalHourImg from "@/assets/funeral/additional-hour.webp";

const packages = [
  {
    name: "Gold Package",
    price: "$1,300",
    image: goldImg,
    imageFirst: true,
    features: [
      "Celebration of Life/Service Streaming",
      "Event Flyer Creation",
      "Unlimited Viewers",
      "30 minute Planning Session",
      "3-4 Camera Angles with Mobile Capabilities (switching angles, to give a dynamic stream)",
      "Pre-record Slideshow",
      "Include Dream Thank You Video (Provided by you)",
      "Include Dream Story Video (Edited by Us)",
      "Dream Page - Custom Landing Page",
      "USB Stick",
      "Professional Wireless Input microphones, post-amplifying",
      "Live Chat Capability",
      "Internet Provided if Needed",
      "7-10 Business Days HD Footage Delivery",
    ],
  },
  {
    name: "Silver Package",
    price: "$900",
    image: silverImg,
    imageFirst: false,
    features: [
      "Celebration of Life/Service Streaming",
      "Youtube or Zoom",
      "Event Flyer Creation",
      "Unlimited Viewers",
      "2 Camera Angles with Mobile Capabilities (switching angles to give a dynamic stream)",
      "Include Dream Thank You Video (Provided by you)",
      "Pre-record Slideshow",
      "Professional Audio with wireless Lavaliers post-amplifying",
      "Live Chat Capability",
      "Internet Provided if Needed",
      "7-10 Business Days HD Footage Delivery",
    ],
  },
  {
    name: "Bronze Package",
    price: "$600",
    image: bronzeImg,
    imageFirst: true,
    features: [
      "Celebration of Life/Funeral Streaming",
      "Youtube Only",
      "Unlimited Viewers",
      "1 Camera Angle",
      "Professional Audio post-amplifying",
      "Live Chat Capability",
      "Venue Wifi Required",
      "7-10 Business Days HD Footage Delivery",
    ],
  },
];

const DESCRIPTION =
  "Quiet, private funeral and celebration of life livestreaming in Toronto and the GTA, with a private replay, a digital order of service and a condolence book.";

const addons = [
  {
    name: "Burial Livestream",
    price: "$300",
    image: burialImg,
    description:
      "We can livestream outdoors at a burial site without the need for power, depending on the length of the burial.",
  },
  {
    name: "Videography Highlight Film",
    price: "$400",
    image: highlightImg,
    description:
      "The service is livestreamed and also filmed, then edited into a highlight film the family can keep and watch again.",
  },
  {
    name: "Additional Hour",
    price: "$150",
    image: additionalHourImg,
    description: "An additional hour of coverage, if the service or gathering runs longer.",
  },
];

const provisions = [
  {
    icon: Radio,
    title: "A live stream of the service",
    text: "Planned together with the funeral director so it stays discreet in the room.",
  },
  {
    icon: Lock,
    title: "A private replay link",
    text: "The family and the funeral home decide who receives it and for how long it stays available.",
  },
  {
    icon: FileText,
    title: "A digital order of service",
    text: "Shared online so relatives who are far away can follow along with those in the room.",
  },
  {
    icon: BookOpen,
    title: "An online condolence book",
    text: "A private page where friends and relatives can leave a few words for the family.",
  },
];

// Offers must match the prices shown on this page.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Funeral and Celebration of Life Livestreaming",
  serviceType: "Funeral and Celebration of Life Livestreaming",
  url: "https://dreamstreams.ca/funerallivestreaming",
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
  ],
  offers: [
    { "@type": "Offer", name: "Gold Package", price: "1300", priceCurrency: "CAD" },
    { "@type": "Offer", name: "Silver Package", price: "900", priceCurrency: "CAD" },
    { "@type": "Offer", name: "Bronze Package", price: "600", priceCurrency: "CAD" },
  ],
};

const FuneralLivestreaming = () => {
  return (
    <>
      <Helmet>
        <title>Toronto Funeral and Celebration of Life Livestreaming</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://dreamstreams.ca/funerallivestreaming" />
        <meta property="og:title" content="Toronto Funeral and Celebration of Life Livestreaming" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content="https://dreamstreams.ca/funerallivestreaming" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero banner (kept) */}
          <section className="relative w-full h-[70vh] min-h-[440px] overflow-hidden flex items-end">
            <img
              src={heroFuneral}
              alt="Grandpa smiling in a group hug celebration of life"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/40 to-primary/10" />
            <div className="relative z-10 container mx-auto px-4 pb-14 md:pb-20">
              <div className="max-w-2xl text-primary-foreground">
                <p className="font-body text-sm tracking-[0.25em] uppercase text-primary-foreground/85 mb-3">
                  Memorial Services
                </p>
                <h1 className="font-display text-4xl md:text-5xl leading-tight">
                  Everyone who loves them can be there.
                </h1>
              </div>
            </div>
          </section>

          {/* Intro */}
          <section className="py-20 bg-secondary">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
                <div className="relative">
                  <div
                    className="absolute -bottom-6 -right-6 w-40 h-40 bg-accent/20 hidden md:block"
                    style={{ borderRadius: "60% 40% 30% 70% / 50% 60% 40% 50%" }}
                  />
                  <img
                    src={grandmaImg}
                    alt="Grandmother embracing grandchild with love"
                    className="relative rounded-lg shadow-lg w-full h-auto object-cover aspect-[4/3]"
                  />
                </div>
                <div>
                  <h2 className="font-display text-3xl md:text-4xl text-primary mb-6">
                    Funeral and celebration of life livestreaming
                  </h2>
                  <p className="font-body text-muted-foreground leading-relaxed mb-4">
                    Families sometimes have relatives who cannot travel, and others who would find it easier to take
                    part from home. We can support the family and the funeral home in offering that, quietly and with
                    care.
                  </p>
                  <p className="font-body text-muted-foreground leading-relaxed">
                    We work in Toronto and across the GTA, alongside the funeral director, so the service is honoured
                    first and the stream stays in the background.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* What we can provide */}
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center mb-12">
                <h2 className="font-display text-3xl md:text-4xl text-primary mb-4">Why Livestream a Funeral?</h2>
                <p className="font-body text-muted-foreground leading-relaxed">
                  So that the people who cannot be in the room can still be part of the goodbye. What we can provide,
                  all with the family&apos;s permission and private by default:
                </p>
              </div>
              <ul className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {provisions.map((p) => (
                  <li key={p.title} className="flex gap-4 bg-secondary rounded-lg p-6">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-accent/10 text-accent flex-shrink-0">
                      <p.icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-display text-lg text-primary mb-1">{p.title}</span>
                      <span className="block font-body text-sm text-muted-foreground leading-relaxed">{p.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="font-body text-primary text-center max-w-2xl mx-auto mt-10 leading-relaxed">
                Nothing is shared, recorded or posted without the family&apos;s agreement. If a family would rather not
                have any of this, that is respected without question.
              </p>
            </div>
          </section>

          {/* Example */}
          <section className="py-20 bg-secondary">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-10">
                  <h2 className="font-display text-3xl md:text-4xl text-primary mb-4">
                    What a memorial livestream looks like
                  </h2>
                  <p className="font-body text-muted-foreground max-w-2xl mx-auto">
                    A short example of how a service appears to family and friends watching from home.
                  </p>
                </div>
                <div className="aspect-video rounded-lg overflow-hidden shadow-xl bg-primary/10">
                  <iframe
                    src="https://player.vimeo.com/video/1169120409?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    title="Dream Streams funeral livestream example"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 9. Our Packages */}
          <section className="py-20 bg-secondary">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl md:text-4xl text-primary mb-4">
                  Our Packages
                </h2>
                <p className="font-body text-muted-foreground max-w-2xl mx-auto">
                  Each package includes unlimited viewers and delivery of the HD footage to the family.
                </p>
              </div>
              <div className="max-w-5xl mx-auto space-y-0">
                {packages.map((pkg, i) => {
                  const imageBlock = (
                    <div className="relative md:w-1/2 aspect-[4/3] overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={pkg.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-primary/40 flex items-center justify-center">
                        <span className="font-display text-3xl text-primary-foreground drop-shadow-lg">
                          {pkg.name}
                        </span>
                      </div>
                    </div>
                  );

                  const detailsBlock = (
                    <div className="md:w-1/2 p-8 flex flex-col justify-center">
                      <h3 className="font-display text-2xl text-primary mb-1">{pkg.name}</h3>
                      <p className="font-display text-3xl text-accent mb-6">{pkg.price}</p>
                      <ul className="space-y-2">
                        {pkg.features.map((feature, j) => (
                          <li key={j} className="flex items-start gap-2 font-body text-sm text-muted-foreground">
                            <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );

                  return (
                    <div key={i}>
                      <div className={`flex flex-col ${pkg.imageFirst ? 'md:flex-row' : 'md:flex-row-reverse'} bg-background rounded-lg overflow-hidden shadow-lg`}>
                        {imageBlock}
                        {detailsBlock}
                      </div>
                      {i < packages.length - 1 && (
                        <div className="border-b border-border my-8" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 9b. Add-Ons */}
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="font-display text-3xl md:text-4xl text-primary mb-4">
                  Add-Ons
                </h2>
                <p className="font-body text-muted-foreground max-w-2xl mx-auto">
                  Optional additions, if the family would like them.
                </p>
              </div>
              <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {addons.map((addon, i) => (
                  <div key={i} className="bg-secondary rounded-lg overflow-hidden shadow-lg flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={addon.image} alt={addon.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-display text-xl text-primary mb-1">{addon.name}</h3>
                      <p className="font-display text-2xl text-accent mb-3">{addon.price}</p>
                      <p className="font-body text-sm text-muted-foreground">{addon.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 10. Spiritual Leader Section */}
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
                <div>
                  <h2 className="font-display text-3xl md:text-4xl text-primary mb-6">
                    For funeral homes, celebrants and faith leaders
                  </h2>
                  <p className="font-body text-muted-foreground leading-relaxed mb-8">
                    We follow your lead on arrangements. We work alongside you so families have a respectful
                    experience that complements your service.
                  </p>
                  <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-body">
                    <Link to="/contact/funerals">Get in touch</Link>
                  </Button>
                </div>
                <div className="relative">
                  <div
                    className="absolute -bottom-6 -right-6 w-40 h-40 bg-accent/20 hidden md:block"
                    style={{ borderRadius: "60% 40% 30% 70% / 50% 60% 40% 50%" }}
                  />
                  <img
                    src={preachingImg}
                    alt="Spiritual leader preaching at a funeral service"
                    className="relative rounded-lg shadow-lg w-full h-auto object-cover aspect-[4/3]"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Close */}
          <section className="py-20 bg-secondary">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl mx-auto text-center">
                <h2 className="font-display text-3xl md:text-4xl text-primary mb-4">When you are ready</h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-8">
                  Families and funeral homes can reach us by phone, email or the form. We will answer your
                  questions and follow your timing.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-8 font-body text-primary">
                  <a href="tel:+16478329775" className="inline-flex items-center gap-2 hover:text-accent transition-colors">
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    647-832-9775
                  </a>
                  <a href="mailto:info@dreamstreams.ca" className="inline-flex items-center gap-2 hover:text-accent transition-colors">
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    info@dreamstreams.ca
                  </a>
                </div>
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 font-body px-8">
                  <Link to="/contact/funerals">Get in touch</Link>
                </Button>
              </div>
            </div>
          </section>

        </main>
        <Footer />
      </div>
    </>
  );
};

export default FuneralLivestreaming;
