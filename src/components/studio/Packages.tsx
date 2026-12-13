import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { angles, extras, filmExtras, FamilyService, features, money, rates, tiers } from "@/lib/coverage";

export function Packages({ service }: { service: FamilyService }) {
  return (
    <section className="section wrap" id="packages">
      <div className="section-title">
        <div>
          <div className="kicker">
            <i className="dash" />
            Packages · CAD
          </div>
          <h2 className="display">
            Choose your <em>angles.</em>
          </h2>
        </div>
        <p>
          Every {service === "weddings" ? "ceremony" : "service"} includes unlimited viewers,{" "}
          {service === "weddings"
            ? "wireless lapel microphones (non-amplifying)"
            : "professional audio from the sound system"}
          , live chat capability and HD footage in 7–10 business days.
        </p>
      </div>
      <div className="tier-grid">
        {tiers.map((t) => (
          <article key={t}>
            <div className="kicker">{t}</div>
            <strong>{money(rates[service][t])}</strong>
            <b>{angles[t]}</b>
            <ul>
              {features[service][t].map((f) => (
                <li key={f}>
                  <Check size={16} />
                  {f}
                </li>
              ))}
            </ul>
            <Link to={"/plan?service=" + service + "&tier=" + t} className="pill dark">
              Plan with {t}
              <ArrowUpRight size={17} />
            </Link>
          </article>
        ))}
      </div>
      <div className="options">
        <h3 className="display">Optional extras</h3>
        <div>
          {extras[service].map((x) => (
            <details key={x.id}>
              <summary>
                {x.title}
                <span>{x.price === undefined ? "By quote" : money(x.price)}</span>
              </summary>
              <p>
                {x.note}
                {x.id === filmExtras[service].id && (
                  <>
                    {" "}
                    <Link to={"/films?service=" + service} className="underline">
                      Preview {x.title}
                    </Link>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
