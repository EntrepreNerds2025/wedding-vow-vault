import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WeddingTestimonials } from "@/components/weddings/WeddingTestimonials";

const Testimonials = () => (
  <>
    <Helmet>
      <title>Testimonials | Dream Streams</title>
      <meta name="description" content="Read testimonials from happy couples who used Dream Streams for their wedding livestreaming. Real reviews and experiences." />
      <link rel="canonical" href="https://dreamstreams.ca/testimonials" />
    </Helmet>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <WeddingTestimonials heading="Testimonials" headingLevel="h1" />
      </main>
      <Footer />
    </div>
  </>
);

export default Testimonials;
