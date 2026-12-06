import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { WeddingPackages } from "@/components/pricing/WeddingPackages";

import hero1 from "@/assets/pricing/bronze.webp";
import hero2 from "@/assets/pricing/silver.webp";
import hero3 from "@/assets/pricing/gold.webp";
import hero4 from "@/assets/pricing/hero-4.webp";
const Pricing = () => {
  return (
    <>
      <Helmet>
        <title>Wedding Live Stream Pricing | Toronto, Ontario</title>
        <meta
          name="description"
          content="Explore Dream Streams wedding livestreaming packages — Gold, Silver, and Bronze tiers with add-ons to fit your needs."
        />
        <link rel="canonical" href="https://dreamstreams.ca/pricing" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero - 4 photos side by side with accent blobs */}
          <section className="relative bg-secondary overflow-hidden">
            {/* Decorative blob top-left */}
            <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-accent/30 z-0" />
            {/* Decorative blob top-right */}
            <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-accent/20 z-0" />

            <div className="container mx-auto px-4 py-12 relative z-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="overflow-hidden rounded-lg shadow-lg">
                  <img src={hero1} alt="Wedding couple" className="w-full h-64 md:h-80 object-cover" />
                </div>
                <div className="overflow-hidden rounded-lg shadow-lg">
                  <img src={hero2} alt="Wedding couple" className="w-full h-64 md:h-80 object-cover" />
                </div>
                <div className="overflow-hidden rounded-lg shadow-lg">
                  <img src={hero3} alt="Wedding couple" className="w-full h-64 md:h-80 object-cover" />
                </div>
                <div className="overflow-hidden rounded-lg shadow-lg">
                  <img src={hero4} alt="Wedding celebration" className="w-full h-64 md:h-80 object-cover" />
                </div>
              </div>
            </div>
          </section>

          {/* Intro */}
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h1 className="font-display text-3xl md:text-4xl text-primary mb-4">
                  our pricing.
                </h1>
                <p className="font-body text-muted-foreground leading-relaxed">
                  We offer tiered packages with several add-ons to fit your needs best.
                  This has quickly become one of the most cost-effective ways to have all your
                  favourite people in one space. Couples are choosing to marry and invite guests
                  to witness their union from the comfort of their own homes via live video streams.
                  The potential savings have become such a valued service in the wedding industry and
                  we look forward to playing a role in one of the most memorable days of your life.
                  Having the raw footage allows you to replay your special day for years to come.
                </p>
                <p className="font-body text-sm text-muted-foreground mt-4">
                  New to Dream Streams? See{" "}
                  <Link to="/weddings" className="text-accent hover:underline">
                    how our wedding livestreaming works
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>

          <WeddingPackages />

          {/* CTA */}
          <section className="py-20 bg-primary">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="font-display text-3xl md:text-4xl text-primary-foreground mb-4">
                  Ready to Book Your Package?
                </h2>
                <p className="font-body text-primary-foreground/80 leading-relaxed mb-8">
                  Let us help you share your special day with everyone you love. Contact us today
                  to learn more about our packages and how we can make your celebration accessible
                  to all your guests.
                </p>
                <Button
                  asChild
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-body px-8"
                >
                  <Link to="/contact/weddings">Let's Chat!</Link>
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

export default Pricing;
