import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

import bannerImg from "@/assets/additional/banner.webp";
import corporateImg from "@/assets/additional/corporate.webp";
import funeralImg from "@/assets/additional/funeral.webp";
import graduationImg from "@/assets/additional/graduation.webp";

const services = [
  {
    title: "Conferences, AGMs and galas",
    description: "Livestream and record the sessions, presentations and speeches so people who cannot be in the room can still take part.",
    image: corporateImg,
    alt: "Corporate event livestream setup",
    link: "/corporate-events",
    linkText: "See corporate and community events",
  },
  {
    title: "Memorial services",
    description: "Private funeral and celebration of life livestreaming for relatives and friends who cannot attend, planned with the family's permission.",
    image: funeralImg,
    alt: "Memorial service setting",
    link: "/funerallivestreaming",
    linkText: "Learn about memorial services",
  },
  {
    title: "Graduations and community days",
    description: "Share graduations, church gatherings and community events with people watching from home, and keep a recording after the day.",
    image: graduationImg,
    alt: "Graduation ceremony",
    link: "/corporate-events",
    linkText: "Plan an event livestream",
  },
];

const AdditionalServices = () => (
  <>
    <Helmet>
      <title>Additional Services | Dream Streams</title>
      <meta name="description" content="Livestreaming for conferences, AGMs, galas, church and community events, graduations and memorials in Toronto and the GTA." />
      <link rel="canonical" href="https://dreamstreams.ca/services/additional" />
      <meta property="og:title" content="Additional Services | Dream Streams" />
      <meta property="og:description" content="Livestreaming for conferences, AGMs, galas, church and community events, graduations and memorials in Toronto and the GTA." />
      <meta property="og:url" content="https://dreamstreams.ca/services/additional" />
    </Helmet>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <section className="relative h-[50vh] md:h-[60vh] min-h-[420px] overflow-hidden">
          <img src={bannerImg} alt="Speaker presenting at a live event" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-primary/10" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
            <div className="container mx-auto max-w-6xl text-primary-foreground">
              <p className="font-body text-sm tracking-[0.25em] uppercase text-accent-foreground mb-3">Additional Services</p>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4">More ways to bring people together</h1>
              <p className="font-body max-w-xl text-primary-foreground/85 leading-relaxed">
                Livestreaming and recording for events across Toronto, the GTA and Durham Region.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl text-primary mb-4">Events we can stream</h2>
              <p className="font-body text-muted-foreground max-w-2xl mx-auto">
                Tell us about the room, the audience and what you want viewers to take away from the event.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service) => (
                <article key={service.title} className="bg-secondary rounded-xl overflow-hidden flex flex-col">
                  <img src={service.image} alt={service.alt} className="w-full aspect-[4/3] object-cover" loading="lazy" />
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-display text-2xl text-primary mb-3">{service.title}</h3>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 flex-1">{service.description}</p>
                    <Link to={service.link} className="font-body text-sm text-accent hover:text-accent/80 inline-flex items-center gap-2">
                      {service.linkText} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-secondary">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <h2 className="font-display text-3xl md:text-4xl text-primary mb-4">Planning something else?</h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Choose the event inquiry and tell us what you have in mind. We will reply with the next steps.
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-body px-8">
              <Link to="/contact">Let&apos;s chat</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  </>
);

export default AdditionalServices;
