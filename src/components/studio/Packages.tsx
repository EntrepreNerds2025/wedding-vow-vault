import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { angles, extras, filmExtras, FamilyService, features, money, rates, tiers } from "@/lib/coverage";

export function Packages({ service }: { service: FamilyService }) {
  const wedding = service === "weddings";
  const guidance = wedding ? {
    Bronze: "One steady view from the end of the aisle keeps the ceremony in frame. Choose this if your venue has reliable Wi-Fi.",
    Silver: "Guests can follow the walk down the aisle and see a closer view of your vows. Use the planning session to flag readings and traditions.",
    Gold: "Multiple views cover the couple, officiant and loved ones. Review the venue test report before the day and share your custom viewing page.",
  } : {
    Bronze: "A single, steady view of the lectern or front of the room suits a service in one place with reliable venue Wi-Fi.",
    Silver: "We switch between the room and individual speakers during tributes. The slideshow gives family photos a place in the service.",
    Gold: "Additional views follow readings, music and tributes. Use the planning session to choose moments for the broadcast and discuss what should stay private.",
  };
  return (
    <section className="section wrap" id="packages">
      <div className="section-title">
        <div>
          <div className="kicker">
            <i className="dash" />
            Packages · CAD
          </div>
          <h2 className="display">
            Compare <em>packages.</em>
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
            <p className="tier-guide">{guidance[t]}</p>
            <ul>
              {[
                wedding ? "Live ceremony coverage" : "Live coverage of the funeral or celebration of life",
                ...features[service][t],
                ...(wedding ? ["Wireless lapel microphones for the stream, without room amplification"] : []),
                "Unlimited online viewers and live chat",
                "HD footage delivered in 7–10 business days",
              ].map((f) => (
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
            <Link className="tier-inquiry" to={"/contact/" + service + "?service=" + service + "&tier=" + t}>
              Ask about {t}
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
