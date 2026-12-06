import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { HeroSection } from "@/components/home/HeroSection";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { CommitmentSection } from "@/components/home/CommitmentSection";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { UniqueSection } from "@/components/home/UniqueSection";
import { VideoShowcaseSection } from "@/components/home/VideoShowcaseSection";
import { CTASection } from "@/components/home/CTASection";
import { WeddingPackages } from "@/components/pricing/WeddingPackages";
import { WeddingPortfolio } from "@/components/weddings/WeddingPortfolio";
import { WeddingTestimonials } from "@/components/weddings/WeddingTestimonials";
import { WeddingFaq } from "@/components/weddings/WeddingFaq";

const TITLE = "Wedding Live Streaming | Dream Streams | Toronto, Ontario";
const DESCRIPTION =
  "Dream Streams offers professional wedding live streaming in Toronto, Ontario. Share your day with loved ones anywhere, with Bronze, Silver and Gold packages.";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Wedding Live Streaming",
  serviceType: "Wedding Live Streaming",
  url: "https://dreamstreams.ca/weddings",
  description: DESCRIPTION,
  provider: {
    "@type": "LocalBusiness",
    name: "Dream Streams",
    url: "https://dreamstreams.ca/home",
    email: "info@dreamstreams.ca",
    telephone: "+16478329775",
  },
  areaServed: [
    { "@type": "Place", name: "Greater Toronto Area" },
    { "@type": "Place", name: "Durham Region" },
  ],
};

const Weddings = () => {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://dreamstreams.ca/weddings" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content="https://dreamstreams.ca/weddings" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <HeroSection />
          <WelcomeSection title="Wedding Livestreaming in Toronto" asH1 />
          <CommitmentSection />
          <BenefitsSection />
          <UniqueSection />
          <VideoShowcaseSection />

          {/* Public wedding packages and add-ons (same component and numbers as /pricing) */}
          <section className="pt-20 pb-4 bg-background" id="packages">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="font-display text-3xl md:text-4xl text-primary mb-4">
                  Wedding Livestream Packages
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Three tiered packages, with add-ons to fit your day. You can also see the{" "}
                  <Link to="/pricing" className="text-accent hover:underline">
                    full wedding pricing page
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>
          <WeddingPackages />

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4 text-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 font-body px-8">
                <Link to="/contact/weddings">Ask about your date</Link>
              </Button>
            </div>
          </section>

          <WeddingPortfolio />
          <WeddingTestimonials />
          <WeddingFaq />

          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Weddings;
