import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, Heart, Users } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const choices = [
  {
    title: "Corporate & Community Event",
    description: "Conferences, AGMs, galas, training days, church and community events, and graduations.",
    to: "/contact/corporate",
    icon: Briefcase,
  },
  {
    title: "Memorial Service",
    description: "Funeral and celebration of life livestreaming, planned quietly with the family and funeral home.",
    to: "/contact/funerals",
    icon: Heart,
  },
  {
    title: "Wedding",
    description: "Share your ceremony with loved ones who cannot be there in person.",
    to: "/contact/weddings",
    icon: Users,
  },
];

const ContactChooser = () => (
  <>
    <Helmet>
      <title>Contact Us | Dream Streams</title>
      <meta name="description" content="Choose an event, memorial or wedding inquiry and contact Dream Streams in Toronto, the GTA and Durham Region." />
      <link rel="canonical" href="https://dreamstreams.ca/contact" />
      <meta property="og:title" content="Contact Us | Dream Streams" />
      <meta property="og:description" content="Choose an event, memorial or wedding inquiry and contact Dream Streams in Toronto, the GTA and Durham Region." />
      <meta property="og:url" content="https://dreamstreams.ca/contact" />
    </Helmet>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-20 md:py-28 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="font-body text-sm tracking-[0.25em] uppercase text-accent mb-4">Contact Dream Streams</p>
            <h1 className="font-display text-4xl md:text-6xl text-primary mb-4">What&apos;s your event?</h1>
            <p className="font-body text-muted-foreground">Choose an inquiry so we can start with the details that matter to you.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {choices.map((choice) => (
              <Link
                key={choice.to}
                to={choice.to}
                className="group bg-background rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow flex flex-col"
              >
                <choice.icon className="w-8 h-8 text-accent mb-6" aria-hidden="true" />
                <h2 className="font-display text-2xl text-primary mb-3">{choice.title}</h2>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-8 flex-1">{choice.description}</p>
                <span className="font-body text-sm text-accent inline-flex items-center gap-2">
                  Start inquiry <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
          <p className="font-body text-sm text-muted-foreground text-center mt-10">
            Prefer to reach us directly? Call{" "}
            <a href="tel:+16478329775" className="text-accent hover:underline">647-832-9775</a> or email{" "}
            <a href="mailto:info@dreamstreams.ca" className="text-accent hover:underline">info@dreamstreams.ca</a>.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  </>
);

export default ContactChooser;
