import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Service, services, labels, routes, rates, money } from "@/lib/coverage";
import { scenes } from "./scenes";

export function Series({ inquiry = false }: { inquiry?: boolean }) {
  return (
    <div className="series">
      {services.map((s) => (
        <Link key={s} className={"cover " + s} to={inquiry ? "/contact/" + s : routes[s]}>
          <img src={scenes[s].still} alt="" loading={inquiry ? "eager" : "lazy"} />
          <span className="cover-text">
            <small className="kicker">
              {s === "corporate" ? "Pricing on request" : "From " + money(rates[s].Bronze)}
            </small>
            <strong>{labels[s]}</strong>
          </span>
          <span className="disc">
            <ArrowUpRight />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function ServiceIntro({
  service,
  headline,
  accent,
  children,
}: {
  service: Service;
  headline: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <section className={"intro " + service}>
      <div className="wrap">
        <div>
          <div className="kicker">
            <i className="beacon" />
            {labels[service]} · Toronto + GTA
          </div>
          <h1 className="display">
            {headline}
            <br />
            <em>{accent}</em>
          </h1>
          <p>{children}</p>
          <div className="actions">
            <Link className="pill" to={"/plan?service=" + service}>
              Plan your stream <ArrowUpRight size={18} />
            </Link>
            {service === "funerals" ? (
              <a className="quiet" href="tel:+16478329775">
                Call 647-832-9775
              </a>
            ) : (
              <a className="quiet" href={service === "corporate" ? "#coverage" : "#packages"}>
                {service === "corporate" ? "Explore coverage" : "See packages"} ↓
              </a>
            )}
          </div>
        </div>
        <figure>
          <img src={service === "corporate" ? scenes[service].still : scenes[service].image} alt="" />
        </figure>
      </div>
    </section>
  );
}

export function NextStep({ service }: { service: Service }) {
  return (
    <section className="closing">
      <div className="wrap">
        <div>
          <div className="kicker">Dream Streams · {labels[service]}</div>
          <h2 className="display">
            {service === "funerals" ? "Talk with our team." : "Tell us about your date."}
          </h2>
        </div>
        <Link className="pill dark" to={"/contact/" + service}>
          Get a quote <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
