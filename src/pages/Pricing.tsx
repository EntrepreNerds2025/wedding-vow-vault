import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { NextStep } from "@/components/studio/Series";
import { WeddingPackages } from "@/components/pricing/WeddingPackages";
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
          <section className="showcase section">
            <div className="wrap">
              <div className="kicker">
                <i className="dash" />
                Toronto &amp; Ontario
              </div>
              <h1 className="display">
                Wedding livestream <em>pricing.</em>
              </h1>
            </div>
          </section>
          <WeddingPackages />
          <NextStep service="weddings" />
        </main>
        <Footer />
      </div>
    </>
  );
};
export default Pricing;
