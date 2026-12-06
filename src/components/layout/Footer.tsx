import { Link, useLocation } from "react-router-dom";
import { Facebook, Mail, Phone } from "lucide-react";
import { getContactPath } from "@/lib/contact-cta";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center md:text-left">
            <Link to="/home" className="inline-block">
              <span className="font-display text-2xl italic text-primary-foreground">Dream Streams</span>
            </Link>
            <p className="mt-3 text-primary-foreground/80 font-body text-sm">Wherever. Whenever. Together.</p>
          </div>

          <div className="text-center">
            <h3 className="font-display text-lg mb-4">Quick Links</h3>
            <nav className="flex flex-col gap-2" aria-label="Footer navigation">
              <Link to="/corporate-events" className="font-body text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                Corporate &amp; Community Events
              </Link>
              <Link to="/funerallivestreaming" className="font-body text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                Memorial Services
              </Link>
              <Link to="/weddings" className="font-body text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                Weddings
              </Link>
              <Link to="/services" className="font-body text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                All Services
              </Link>
              <Link to="/services/additional" className="font-body text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                Additional Services
              </Link>
              <Link to="/about" className="font-body text-sm text-primary-foreground/80 hover:text-accent transition-colors">About Us</Link>
              <Link to="/pricing" className="font-body text-sm text-primary-foreground/80 hover:text-accent transition-colors">Pricing</Link>
              <Link to="/faq" className="font-body text-sm text-primary-foreground/80 hover:text-accent transition-colors">FAQ</Link>
              <Link to={getContactPath(pathname)} className="font-body text-sm text-primary-foreground/80 hover:text-accent transition-colors">Contact</Link>
            </nav>
          </div>

          <div className="text-center md:text-right">
            <h3 className="font-display text-lg mb-4">Connect With Us</h3>
            <div className="flex justify-center md:justify-end gap-4 mb-4">
              <a href="https://www.facebook.com/dreamstreams.ca" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/80 hover:text-accent transition-colors" aria-label="Facebook">
                <Facebook className="w-6 h-6" />
              </a>
            </div>
            <div className="flex flex-col gap-2">
              <a href="tel:+16478329775" className="font-body text-sm text-primary-foreground/80 hover:text-accent transition-colors inline-flex items-center justify-center md:justify-end gap-2">
                <Phone className="w-4 h-4" />
                647-832-9775
              </a>
              <a href="mailto:info@dreamstreams.ca" className="font-body text-sm text-primary-foreground/80 hover:text-accent transition-colors inline-flex items-center justify-center md:justify-end gap-2">
                <Mail className="w-4 h-4" />
                info@dreamstreams.ca
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-primary-foreground/20 text-center">
          <p className="font-body text-sm text-primary-foreground/60">
            © {currentYear} Dream Streams. All rights reserved. Toronto, Ontario.
          </p>
        </div>
      </div>
    </footer>
  );
};
