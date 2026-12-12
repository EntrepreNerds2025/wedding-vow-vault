import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArrowUpRight } from "lucide-react";
import { Series } from "@/components/studio/Series";
import heroImg from "@/assets/about/326A8122.webp";
import masksImg from "@/assets/about/326A8139.webp";
import rovonnImg from "@/assets/about/DSC09552.webp";
import cameshaImg from "@/assets/about/Camesha-0018-web.webp";

const About = () => {
  return (
    <>
      <Helmet>
        <title>Live Stream Wedding Videographer | Toronto, Ontario</title>
        <meta
          name="description"
          content="We began by livestreaming our own wedding. Today we livestream weddings, memorials, corporate, cultural and community events in Toronto and the GTA."
        />
        <link rel="canonical" href="https://dreamstreams.ca/about" />
      </Helmet>
      <Header />
      <main>
        <section className="intro">
          <div className="wrap">
            <div>
              <div className="kicker">
                <i className="beacon" />
                Our story
              </div>
              <h1 className="display">
                25 in the room.
                <br />
                <em>350+ online.</em>
              </h1>
              <p>
                We’re Camesha and Rovonn. We started Dream Streams because the people we loved couldn’t all make
                it to our wedding.
              </p>
            </div>
            <figure>
              <img src={heroImg} alt="Camesha and Rovonn on their wedding day" />
            </figure>
          </div>
        </section>
        <section className="wrap section production">
          <img src={masksImg} alt="Camesha and Rovonn in masks during the pandemic" loading="lazy" />
          <div className="editorial">
            <div className="kicker">
              <i className="dash" />
              Toronto, Ontario
            </div>
            <h2 className="display">
              It started with <em>the vows.</em>
            </h2>
            <p>
              Our plans changed from a lakeside wedding with over 150 guests to a ceremony for 25. We wanted our
              friends and family around the world to hear every promise.
            </p>
            <p>
              Rovonn, already a videographer, learned to produce a livestream for our ceremony. More than 350
              loved ones joined us online.
            </p>
            <p>
              Families soon asked us to help with memorials. Then organizers called about conferences and
              community events. We still plan each broadcast around what people at home will see and hear.
            </p>
          </div>
        </section>
        <section className="showcase section">
          <div className="wrap">
            <div className="section-title">
              <h2 className="display">
                Behind the <em>cameras.</em>
              </h2>
              <Link className="pill" to="/contact">
                Talk to us <ArrowUpRight size={18} />
              </Link>
            </div>
            <div className="duo">
              <figure>
                <img src={cameshaImg} loading="lazy" alt="Camesha" />
                <figcaption>
                  <b>Camesha</b>Producer &amp; administrator
                </figcaption>
              </figure>
              <figure>
                <img src={rovonnImg} loading="lazy" alt="Rovonn" />
                <figcaption>
                  <b>Rovonn</b>Director &amp; camera operator
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="wrap section">
          <div className="section-title">
            <h2 className="display">Our services</h2>
          </div>
          <Series />
        </section>
      </main>
      <Footer />
    </>
  );
};
export default About;
