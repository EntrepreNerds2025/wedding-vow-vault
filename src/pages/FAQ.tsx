import { weddingFaqItems } from "@/lib/wedding-faq";
import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
const faqSections = [
  {
    title: "Events",
    items: [
      {
        question: "What kinds of events do you stream?",
        answer:
          "We stream conferences, AGMs, galas, church and community events, graduations and memorials. Our corporate and community event page covers recordings, same-day clips, speaker clip packs and replay options.",
      },
      {
        question: "What is included with an event livestream?",
        answer:
          "Depending on your plan, we can provide 1 to 4 cameras switched live, clear audio, backup internet, a private, unlisted or public viewing link, and a full recording with a shareable replay link.",
      },
      {
        question: "Do you handle ticketing?",
        answer:
          "Ticketing and paid replays can run through your own Eventbrite or Vimeo account. Dream Streams does not collect, hold or process ticket money.",
      },
      {
        question: "What does an event livestream cost?",
        answer:
          "Pricing on request. Tell us about your event and we will prepare a quote for the coverage and deliverables you need.",
      },
    ],
  },
  {
    title: "Memorials",
    items: [
      {
        question: "Can the service be private?",
        answer:
          "Yes. A private replay link can be shared only with the people chosen by the family and the funeral home, who also decide how long it remains available.",
      },
      {
        question: "Can relatives follow the order of service online?",
        answer:
          "Yes. A digital order of service can be shared online so relatives who are far away can follow along with those in the room.",
      },
      {
        question: "Is an online condolence book available?",
        answer: "Yes. A private page can give friends and relatives a place to leave a few words for the family.",
      },
      {
        question: "Is anything shared without the family's permission?",
        answer:
          "No. Nothing is shared, recorded or posted without the family's agreement. If a family would rather not have any of these options, that is respected without question.",
      },
    ],
  },
  {
    title: "Weddings",
    items: weddingFaqItems,
  },
];

const FAQ = () => (
  <>
    <Helmet>
      <title>FAQ | Dream Streams</title>
      <meta
        name="description"
        content="Answers about event, memorial and wedding livestreaming, privacy, recordings, travel and booking with Dream Streams."
      />
      <link rel="canonical" href="https://dreamstreams.ca/faq" />
      <meta property="og:title" content="FAQ | Dream Streams" />
      <meta
        property="og:description"
        content="Answers about event, memorial and wedding livestreaming, privacy, recordings, travel and booking with Dream Streams."
      />
      <meta property="og:url" content="https://dreamstreams.ca/faq" />
    </Helmet>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="wrap tool">
        <div className="tool-heading">
          <div className="kicker">
            <i className="dash" />
            Planning and booking
          </div>
          <h1 className="display">
            Frequently asked <em>questions.</em>
          </h1>
        </div>
        {faqSections.map((section) => (
          <section key={section.title} className="options">
            <h2 className="display">{section.title}</h2>
            <div>
              {section.items.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  </>
);
export default FAQ;
