import { FilmOffers } from "@/components/films/FilmOffers";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Play, Pause, Mail } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Series } from "@/components/studio/Series";
import { Director } from "@/components/studio/Director";
import { scenes } from "@/components/studio/scenes";
import { services, labels, routes, money, rates, readPlan } from "@/lib/coverage";
import founders from "@/assets/about/326A8122.webp";

const TITLE = "Dream Streams | Event and Funeral Livestreaming | Toronto";
const DESCRIPTION =
  "Livestream conferences, AGMs, galas and community events in Toronto and the GTA. Memorial services and private replays also available.";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Dream Streams",
  description:
    "Professional corporate and community event, funeral and celebration of life livestreaming in Toronto, the GTA and Durham Region.",
  url: "https://dreamstreams.ca",
  telephone: "+16478329775",
  email: "info@dreamstreams.ca",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Toronto",
    addressRegion: "Ontario",
    addressCountry: "CA",
  },
  areaServed: [
    { "@type": "Place", name: "Greater Toronto Area" },
    { "@type": "Place", name: "Durham Region" },
  ],
  priceRange: "$$",
  serviceType: [
    "Corporate and Community Event Livestreaming",
    "Funeral and Celebration of Life Livestreaming",
    "Wedding Live Streaming",
  ],
};

const Home = () => {
  const [query, setQuery] = useSearchParams();
  const { service } = readPlan(query);
  const scene = scenes[service];
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://dreamstreams.ca/home" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content="https://dreamstreams.ca/home" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <Header channel={service} />
      <main>
        <section
          className={"cinema " + service + (paused ? " still" : "")}
          aria-label="Livestreaming services"
        >
          <div className="backplate" key={service}>
            <img src={scene.image} alt="" loading="eager" />
          </div>
          <div className="wrap stage">
            <div className="hero-text" key={service} aria-live="polite">
              <div className="kicker">
                <i className="beacon" />
                {labels[service]} <span />
                Toronto + GTA
              </div>
              <h1 className="display">
                {scene.heading}
                <br />
                <em>{scene.accent}</em>
              </h1>
              <p>{scene.description}</p>
              <div className="actions">
                <Link className="pill" to={"/plan?service=" + service}>
                  Plan your stream <ArrowUpRight size={19} />
                </Link>
                {service === "corporate" ? (
                  <a className="quiet" href="#demo">
                    <span className="disc">
                      <Play size={13} fill="currentColor" />
                    </span>
                    Take the tour
                  </a>
                ) : (
                  <Link className="quiet" to={routes[service]}>
                    From {money(rates[service].Bronze)} · Details
                    <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            </div>
            <div className="monitor-tag">
              <span className="kicker">CAM 0{services.indexOf(service) + 1}</span>
              <div className="meter" aria-hidden="true">
                {Array.from({ length: 25 }, (_, i) => (
                  <i
                    key={i}
                    style={{
                      height: 5 + Math.abs(Math.sin(i * 13) * Math.cos(i / 3)) * 24 + "px",
                      animationDelay: -i * 0.13 + "s",
                    }}
                  />
                ))}
              </div>
              <button
                className="disc"
                aria-label={paused ? "Play motion" : "Pause motion"}
                onClick={() => setPaused(!paused)}
              >
                {paused ? <Play size={14} /> : <Pause size={14} />}
              </button>
            </div>
          </div>
          <div className="wrap channels" role="group" aria-label="Choose your occasion">
            {services.map((s, i) => (
              <button
                key={s}
                aria-pressed={service === s}
                onClick={() => setQuery({ service: s }, { replace: true, preventScrollReset: true })}
              >
                <img src={scenes[s].still} alt="" />
                <span>
                  <small>
                    0{i + 1} <i /> {s === "corporate" ? "Custom quote" : "From " + money(rates[s].Bronze)}
                  </small>
                  <b>{labels[s]}</b>
                </span>
                <ArrowUpRight aria-hidden="true" size={19} />
              </button>
            ))}
          </div>
        </section>
        {service === "corporate" && <Director />}
        <section className="wrap section">
          <div className="section-title">
            <div>
              <div className="kicker">
                <i className="dash" />
                Our services
              </div>
              <h2 className="display">
                Find your <em>coverage.</em>
              </h2>
            </div>
            <p>
              Choose the occasion to explore what’s included, how guests join and how to request your date.
            </p>
          </div>
          <Series />
        </section>
        <div className="home-offers">
          <FilmOffers only={service === "funerals" ? "funerals" : undefined} />
        </div>
        <section className="story section">
          <div className="wrap">
            <img src={founders} alt="Dream Streams founders on their wedding day" loading="lazy" />
            <div className="editorial">
              <div className="kicker">
                <i className="dash" />
                Camesha &amp; Rovonn · Our founders
              </div>
              <h2 className="display">
                Our first stream
                <br />
                <em>was our own.</em>
              </h2>
              <p>
                When our wedding plans changed during the pandemic, we found a way to bring our guests along.
                Today we help families and organizations across Ontario share their biggest moments.
              </p>
              <Link className="quiet" to="/about">
                Meet Dream Streams <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>
        <section className="closing">
          <div className="wrap">
            <div>
              <div className="kicker">
                <Mail size={16} /> Guest invitations
              </div>
              <h2 className="display">Already have a viewing link?</h2>
            </div>
            <Link className="pill dark" to="/guest-kit">
              Create an invitation <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};
export default Home;
