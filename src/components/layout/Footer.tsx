import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { getContactPath } from "@/lib/contact-cta";
import { labels, routes, services } from "@/lib/coverage";
import { Brand } from "./Brand";

export const Footer = () => {
  const { pathname } = useLocation();
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-links">
          <div>
            <Brand />
            <p>
              Livestream production in Toronto,
              <br />
              the GTA and Durham Region.
            </p>
          </div>
          <div>
            <b>Coverage</b>
            {services.map((s) => (
              <Link key={s} to={routes[s]}>
                {labels[s]}
              </Link>
            ))}
            <Link to="/services/additional">More occasions</Link>
          </div>
          <div>
            <b>Studio</b>
            <Link to="/about">Our story</Link>
            <Link to="/services">Our services</Link>
            <Link to="/plan">Stream planner</Link>
            <Link to="/event-revenue">Event revenue</Link>
            <Link to="/films">Film add-ons</Link>
            <Link to="/guest-kit">Guest invitations</Link>
          </div>
          <div>
            <b>Get in touch</b>
            <a href="tel:+16478329775">647-832-9775</a>
            <a href="mailto:info@dreamstreams.ca">info@dreamstreams.ca</a>
            <Link to={getContactPath(pathname)}>
              Contact us <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="foot-end">
          <span>© {new Date().getFullYear()} Dream Streams</span>
          <a href="https://www.facebook.com/dreamstreams.ca" rel="noopener noreferrer" target="_blank">
            Facebook <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
};
