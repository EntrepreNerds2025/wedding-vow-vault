import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

import corporateImg from "@/assets/corporate/community-hall.webp";
import memorialImg from "@/assets/funeral/grandma-names-we-love-jpg.webp";
import weddingImg from "@/assets/pricing/hero-4.webp";

const services = [
  {
    title: "Corporate & Community Events",
    description: "Livestream and record conferences, AGMs, galas, church and community events, training days and graduations, with optional clips and replays.",
    image: corporateImg,
    alt: "Camera operator filming a community event",
    to: "/corporate-events",
    cta: "Explore event livestreaming",
  },
  {
    title: "Memorial Services",
    description: "Quiet, private funeral and celebration of life livestreaming, with replay options planned together with the family and funeral home.",
    image: memorialImg,
    alt: "Grandmother embracing a grandchild",
    to: "/funerallivestreaming",
    cta: "Memorial services",
  },
  {
    title: "Weddings",
    description: "Share your ceremony with loved ones anywhere, with multi-camera livestreaming, clear audio and packages for different days.",
    image: weddingImg,
    alt: "Wedding celebration",
    to: "/weddings",
    cta: "Wedding livestreaming",
  },
];

const Services = () => (
  <>
    <Helmet>
      <title>Livestreaming Services | Dream Streams</title>
      <meta name="description" content="Event, memorial and wedding livestreaming from Dream Streams in Toronto, across the GTA and Durham Region." />
      <link rel="canonical" href="https://dreamstreams.ca/services" />
      <meta property="og:title" content="Livestreaming Services | Dream Streams" />
      <meta property="og:description" content="Event, memorial and wedding livestreaming from Dream Streams in Toronto, across the GTA and Durham Region." />
      <meta property="og:url" content="https://dreamstreams.ca/services" />
    </Helmet>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4 text-center">
            <p className="font-body text-sm tracking-[0.25em] uppercase text-accent mb-4">Wherever. Whenever. Together.</p>
            <h1 className="font-display text-4xl md:text-5xl text-primary mb-5">Livestreaming services</h1>
            <p className="font-body text-muted-foreground max-w-2xl mx-auto">
              Choose your gathering to see how we plan, stream and record it.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-background">
          <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8 max-w-6xl">
            {services.map((service) => (
              <article key={service.to} className="bg-secondary rounded-xl overflow-hidden shadow-sm flex flex-col">
                <img src={service.image} alt={service.alt} className="w-full aspect-[4/3] object-cover" />
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="font-display text-2xl text-primary mb-3">{service.title}</h2>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 flex-1">{service.description}</p>
                  <Link to={service.to} className="font-body text-sm text-accent hover:text-accent/80 inline-flex items-center gap-2">
                    {service.cta} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="py-16 bg-primary text-primary-foreground text-center">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-3xl mb-4">Not sure which inquiry to choose?</h2>
            <p className="font-body text-primary-foreground/80 mb-8">Tell us what you are planning and we will help you find the right starting point.</p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-body px-8">
              <Link to="/contact">Contact us</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  </>
);

export default Services;
