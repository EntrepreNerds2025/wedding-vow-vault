import { FilmOffers } from "@/components/films/FilmOffers";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ServiceIntro, NextStep } from "@/components/studio/Series";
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
        <Header channel="weddings" />
        <main className="flex-1">
          <ServiceIntro service="weddings" headline="Wedding vows," accent="shared live.">
            Bring loved ones to your ceremony with a private viewing link, clear audio and an HD recording to
            keep. Packages start at $850.
          </ServiceIntro>
          <FilmOffers only="weddings" />
          <WeddingPackages />
          <WeddingPortfolio heading="Watch the celebrations." />
          <WeddingTestimonials heading="Letters from couples." />
          <WeddingFaq />
          <NextStep service="weddings" />
        </main>
        <Footer />
      </div>
    </>
  );
};
export default Weddings;
