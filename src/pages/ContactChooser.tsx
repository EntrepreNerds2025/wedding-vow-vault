import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Series } from "@/components/studio/Series";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const ContactChooser = () => (
  <>
    <Helmet>
      <title>Contact Us | Dream Streams</title>
      <meta
        name="description"
        content="Choose an event, memorial or wedding inquiry and contact Dream Streams in Toronto, the GTA and Durham Region."
      />
      <link rel="canonical" href="https://dreamstreams.ca/contact" />
      <meta property="og:title" content="Contact Us | Dream Streams" />
      <meta
        property="og:description"
        content="Choose an event, memorial or wedding inquiry and contact Dream Streams in Toronto, the GTA and Durham Region."
      />
      <meta property="og:url" content="https://dreamstreams.ca/contact" />
    </Helmet>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="tool wrap chooser">
        <div className="tool-heading">
          <div className="kicker">
            <i className="dash" />
            Contact Dream Streams
          </div>
          <h1 className="display">
            What’s the <em>occasion?</em>
          </h1>
          <p className="lead">
            Choose a service to request a quote, or{" "}
            <Link to="/contact/other" className="underline">
              ask about something else
            </Link>
            .
          </p>
          <div className="actions">
            <a href="tel:+16478329775">647-832-9775</a>
            <a href="mailto:info@dreamstreams.ca">info@dreamstreams.ca</a>
          </div>
        </div>
        <Series inquiry />
      </main>
      <Footer />
    </div>
  </>
);
export default ContactChooser;
