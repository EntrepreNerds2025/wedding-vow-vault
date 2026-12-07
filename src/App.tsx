import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Pricing from "./pages/Pricing";
import FuneralLivestreaming from "./pages/FuneralLivestreaming";
import FAQ from "./pages/FAQ";
import AdditionalServices from "./pages/AdditionalServices";
import Contact from "./pages/Contact";
import ContactChooser from "./pages/ContactChooser";
import Testimonials from "./pages/Testimonials";
import Portfolio from "./pages/Portfolio";
import Weddings from "./pages/Weddings";
import CorporateEvents from "./pages/CorporateEvents";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Redirect root to /home to match existing URL structure */}
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/weddings" element={<Weddings />} />
            <Route path="/corporate-events" element={<CorporateEvents />} />

            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/weddings" element={<Services />} />
            <Route path="/funerallivestreaming" element={<FuneralLivestreaming />} />
            <Route path="/services/additional" element={<AdditionalServices />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<ContactChooser />} />
            <Route path="/contact/:serviceType" element={<Contact />} />
            
            {/* Legacy Squarespace URL redirects */}
            <Route path="/additional-services" element={<Navigate to="/services/additional" replace />} />
            <Route path="/contact2" element={<Navigate to="/contact/funerals" replace />} />
            <Route path="/graduations-and-award-shows" element={<Navigate to="/services/additional" replace />} />
            
            {/* 404 catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
