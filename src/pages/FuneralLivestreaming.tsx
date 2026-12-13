import { FilmOffers } from "@/components/films/FilmOffers";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Radio, Lock, FileText, BookOpen } from "lucide-react";
import { ServiceIntro, NextStep } from "@/components/studio/Series";
import { Packages } from "@/components/studio/Packages";
import { Film } from "@/components/studio/Film";
import { rates, tiers } from "@/lib/coverage";
import preachingImg from "@/assets/funeral/preachingatfuneral.webp";

const DESCRIPTION =
  "Quiet, private funeral and celebration of life livestreaming in Toronto and the GTA, with a private replay, a digital order of service and a condolence book.";

const provisions = [
  {
    icon: Radio,
    title: "A live stream of the service",
    text: "Planned together with the funeral director so it stays discreet in the room.",
  },
  {
    icon: Lock,
    title: "A private replay link",
    text: "The family and the funeral home decide who receives it and for how long it stays available.",
  },
  {
    icon: FileText,
    title: "A digital order of service",
    text: "Shared online so relatives who are far away can follow along with those in the room.",
  },
  {
    icon: BookOpen,
    title: "An online condolence book",
    text: "A private page where friends and relatives can leave a few words for the family.",
  },
];

// Offers must match the prices shown on this page.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Funeral and Celebration of Life Livestreaming",
  serviceType: "Funeral and Celebration of Life Livestreaming",
  url: "https://dreamstreams.ca/funerallivestreaming",
  description: DESCRIPTION,
  provider: {
    "@type": "LocalBusiness",
    name: "Dream Streams",
    url: "https://dreamstreams.ca/home",
    email: "info@dreamstreams.ca",
    telephone: "+16478329775",
  },
  areaServed: [
    { "@type": "City", name: "Toronto" },
    { "@type": "Place", name: "Greater Toronto Area" },
  ],
  offers: tiers.map((t) => ({
    "@type": "Offer",
    name: t + " Package",
    price: String(rates.funerals[t]),
    priceCurrency: "CAD",
  })),
};

const FuneralLivestreaming = () => {
  return (
    <>
      <Helmet>
        <title>Toronto Funeral and Celebration of Life Livestreaming</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href="https://dreamstreams.ca/funerallivestreaming" />
        <meta property="og:title" content="Toronto Funeral and Celebration of Life Livestreaming" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content="https://dreamstreams.ca/funerallivestreaming" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main>
          <ServiceIntro service="funerals" headline="A private way" accent="to say goodbye.">
            Funeral and celebration of life livestreaming from $600. We work quietly with your family and funeral
            director so loved ones can join from home.
          </ServiceIntro>
          <section className="wrap section">
            <div className="kicker">
              <i className="dash" />
              With your permission
            </div>
            <h2 className="display">
              Your family <em>decides.</em>
            </h2>
            <div className="audiences process">
              {provisions.map((x) => (
                <article key={x.title}>
                  <x.icon />
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </article>
              ))}
            </div>
            <p className="lead">
              We only record or share with your family’s agreement. You choose which of these options feel right.
            </p>
          </section>
          <section className="showcase section">
            <div className="wrap production">
              <div className="editorial">
                <div className="kicker">
                  <i className="dash" />
                  Memorial example
                </div>
                <h2 className="display">
                  The view <em>from home.</em>
                </h2>
                <p>
                  See how a service appears to guests watching remotely. If you’re a funeral director, celebrant
                  or faith leader, we’ll follow your lead on arrangements.
                </p>
              </div>
              <Film id="1169120409" title="Memorial livestream example" poster={preachingImg} />
            </div>
          </section>
          <FilmOffers only="funerals"/>
          <Packages service="funerals" />
          <NextStep service="funerals" />
        </main>
        <Footer />
      </div>
    </>
  );
};
export default FuneralLivestreaming;
