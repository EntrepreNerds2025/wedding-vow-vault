import { lazy, Suspense, useLayoutEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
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
import NotFound from "./pages/NotFound";

import Planner from "./pages/Planner";
import EventRevenue from "./pages/EventRevenue";
import GuestKit from "./pages/GuestKit";
import { trackAction } from "./lib/track";

const Films = lazy(() => import("./pages/Films"));

function RouteEffects() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  useLayoutEffect(() => {
    const click = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('a[href^="tel:"]'))
        trackAction("phone_tap");
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  return null;
}

const App = () => (
  <HelmetProvider>
    <BrowserRouter>
      <RouteEffects />
      <Routes>
        <Route
          path="/films"
          element={
            <Suspense fallback={<p role="status">Loading films…</p>}>
              <Films />
            </Suspense>
          }
        />
        <Route path="/plan" element={<Planner />} />
        <Route path="/event-revenue" element={<EventRevenue />} />
        <Route path="/guest-kit" element={<GuestKit />} />
        {/* Redirect root to /home to match existing URL structure */}
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/weddings" element={<Weddings />} />
        <Route path="/corporate-events" element={<CorporateEvents />} />

        <Route path="/about" element={<About />} />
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
  </HelmetProvider>
);

export default App;
