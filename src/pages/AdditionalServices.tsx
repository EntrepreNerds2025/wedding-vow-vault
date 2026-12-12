import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import corporateImg from "@/assets/additional/corporate.webp";
import funeralImg from "@/assets/additional/funeral.webp";
import graduationImg from "@/assets/additional/graduation.webp";

const services = [
  {
    title: "Conferences, AGMs and galas",
    description:
      "Livestream and record the sessions, presentations and speeches so people who cannot be in the room can still take part.",
    image: corporateImg,
    alt: "Corporate event livestream setup",
    link: "/corporate-events",
    linkText: "See corporate and community events",
  },
  {
    title: "Memorial services",
    description:
      "Private funeral and celebration of life livestreaming for relatives and friends who cannot attend, planned with the family's permission.",
    image: funeralImg,
    alt: "Memorial service setting",
    link: "/funerallivestreaming",
    linkText: "Learn about memorial services",
  },
  {
    title: "Graduations and community days",
    description:
      "Share graduations, church gatherings and community events with people watching from home, and keep a recording after the day.",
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
      <meta
        name="description"
        content="Livestreaming for conferences, AGMs, galas, church and community events, graduations and memorials in Toronto and the GTA."
      />
      <link rel="canonical" href="https://dreamstreams.ca/services/additional" />
      <meta property="og:title" content="Additional Services | Dream Streams" />
      <meta
        property="og:description"
        content="Livestreaming for conferences, AGMs, galas, church and community events, graduations and memorials in Toronto and the GTA."
      />
      <meta property="og:url" content="https://dreamstreams.ca/services/additional" />
    </Helmet>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="wrap tool">
        <div className="tool-heading">
          <div className="kicker">
            <i className="dash" />
            Additional services
          </div>
          <h1 className="display">
            More ways to <em>gather.</em>
          </h1>
          <p className="lead">
            Planning something else?{" "}
            <Link to="/contact/other" className="underline">
              Tell us about it.
            </Link>
          </p>
        </div>
        <section className="audiences">
          {services.map((x) => (
            <article key={x.title}>
              <img className="aspect-video object-cover rounded-xl" src={x.image} alt={x.alt} />
              <h2 className="text-2xl tracking-tight font-semibold mt-6 mb-3">{x.title}</h2>
              <p>{x.description}</p>
              <Link className="quiet mt-6" to={x.link}>
                {x.linkText}
                <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  </>
);
export default AdditionalServices;
