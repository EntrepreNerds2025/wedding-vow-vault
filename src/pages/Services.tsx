import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Series } from "@/components/studio/Series";
const Services = () => (
  <>
    <Helmet>
      <title>Livestreaming Services | Dream Streams</title>
      <meta
        name="description"
        content="Event, memorial and wedding livestreaming from Dream Streams in Toronto, across the GTA and Durham Region."
      />
      <link rel="canonical" href="https://dreamstreams.ca/services" />
      <meta property="og:title" content="Livestreaming Services | Dream Streams" />
      <meta
        property="og:description"
        content="Event, memorial and wedding livestreaming from Dream Streams in Toronto, across the GTA and Durham Region."
      />
      <meta property="og:url" content="https://dreamstreams.ca/services" />
    </Helmet>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="wrap tool">
        <div className="tool-heading">
          <div className="kicker">
            <i className="dash" />
            Toronto, the GTA &amp; Durham Region
          </div>
          <h1 className="display">
            Livestreaming <em>services.</em>
          </h1>
          <p className="lead">
            Explore coverage for your gathering or{" "}
            <Link to="/contact" className="underline">
              contact the team
            </Link>{" "}
            for advice.
          </p>
        </div>
        <Series />
        <Link className="quiet mt-8" to="/services/additional">
          More occasions <ArrowRight size={17} />
        </Link>
      </main>
      <Footer />
    </div>
  </>
);
export default Services;
