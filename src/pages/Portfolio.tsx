import { Helmet } from "react-helmet-async";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WeddingPortfolio } from "@/components/weddings/WeddingPortfolio";

const Portfolio = () => (
  <>
    <Helmet>
      <title>Portfolio | Dream Streams</title>
      <meta name="description" content="Watch examples of Dream Streams' live stream weddings. We capture the moments from your wedding day that you will remember and cherish for a lifetime." />
      <link rel="canonical" href="https://dreamstreams.ca/portfolio" />
    </Helmet>
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <WeddingPortfolio heading="Portfolio" headingLevel="h1" />
      </main>
      <Footer />
    </div>
  </>
);

export default Portfolio;
