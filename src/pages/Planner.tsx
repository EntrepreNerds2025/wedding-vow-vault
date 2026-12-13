import { useEffect, useRef, useState } from "react";
import { Link, useHref, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, Check, Link2, Printer } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  checklist,
  labels,
  services,
  money,
  angles,
  tiers,
  rates,
  formats,
  durations,
  access,
  wifi,
  extras,
  filmExtras,
  Plan,
  planQuery,
  readPlan,
  toggleExtra,
  summarize,
  routes,
} from "@/lib/coverage";
import { scenes } from "@/components/studio/scenes";

function Choice<T extends string>({
  title,
  options,
  selected,
  choose,
  render,
}: {
  title: string;
  options: readonly T[];
  selected: T;
  choose: (v: T) => void;
  render?: (v: T) => React.ReactNode;
}) {
  return (
    <fieldset>
      <legend>{title}</legend>
      <div className="choices">
        {options.map((x) => (
          <button type="button" key={x} aria-pressed={selected === x} onClick={() => choose(x)}>
            {render ? render(x) : x}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Planner() {
  const [params, setParams] = useSearchParams();
  const plan = readPlan(params);
  const { service, items } = plan;
  const { selected, total, base, tier, scope, note, quoted, estimate } = summarize(plan);
  const feature = service !== "weddings" ? filmExtras[service] : null;
  const search = planQuery(plan);
  const url = useHref("/plan" + search);
  const [share, setShare] = useState("");
  const card = useRef<HTMLElement>(null);
  const [jump, setJump] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setJump(!entry.isIntersecting && entry.boundingClientRect.top > 0);
    });
    observer.observe(card.current);
    return () => observer.disconnect();
  }, []);
  function update(patch: Partial<Plan>) {
    setShare("");
    setParams(planQuery({ ...plan, ...patch }), { replace: true, preventScrollReset: true });
  }
  async function copy() {
    const link = new URL(url, window.location.href).href;
    try {
      await navigator.clipboard.writeText(link);
      setShare("Copied");
    } catch {
      setShare(link);
    }
  }
  return (
    <>
      <Helmet>
        <title>Livestream Planner | Dream Streams</title>
        <link rel="canonical" href="https://dreamstreams.ca/plan" />
        <meta
          name="description"
          content="Compare Ontario livestream packages, plan camera coverage and prepare a quote request for your event, memorial or wedding."
        />
      </Helmet>
      <Header channel={service} />
      <main className="tool wrap planner">
        <div className="tool-heading">
          <div className="kicker">
            <i className="dash" />
            Stream planner
          </div>
          <h1 className="display">
            Plan your <em>stream.</em>
          </h1>
          <p className="lead">
            Build a brief you can share with your team or family before requesting a quote.
          </p>
        </div>
        <div className="workbench">
          <div className="settings">
            <Choice
              title="What are you planning?"
              options={services}
              selected={service}
              choose={(s) => {
                if (s !== service) update(readPlan(new URLSearchParams({ service: s })));
              }}
              render={(s) => labels[s]}
            />
            {service === "corporate" ? (
              <>
                <Choice
                  title="Event format"
                  options={formats}
                  selected={plan.format}
                  choose={(format) => update({ format })}
                />
                <Choice
                  title="Time on air"
                  options={durations}
                  selected={plan.duration}
                  choose={(duration) => update({ duration })}
                />
                <Choice
                  title="Who can watch?"
                  options={access}
                  selected={plan.access}
                  choose={(access) =>
                    update({
                      access,
                      items: access === "Private" ? items : items.filter((x) => x !== "tickets"),
                    })
                  }
                />
                <p className="hint">
                  {items.includes("tickets")
                    ? "Only ticket holders can watch. Changing access removes paid live tickets."
                    : {
                        Private: "Access is restricted to invited guests.",
                        Unlisted: "Anyone with the link can watch and forward it.",
                        Public: "Make your stream open to everyone.",
                      }[plan.access]}
                </p>
              </>
            ) : (
              <>
                <Choice
                  title="Preferred camera coverage"
                  options={tiers}
                  selected={plan.tier}
                  choose={(tier) => update({ tier })}
                  render={(x) => (
                    <>
                      {angles[x]}
                      <small>
                        {x} · {money(rates[service][x])}
                      </small>
                    </>
                  )}
                />
                <Choice
                  title="Internet at the venue"
                  options={wifi}
                  selected={plan.wifi}
                  choose={(wifi) => update({ wifi })}
                />
                <p className="hint" role="status">
                  {note}
                </p>
              </>
            )}
            <fieldset>
              <legend>Optional extras</legend>
              {extras[service].map((x) => (
                <button
                  key={x.id}
                  className="extra"
                  type="button"
                  aria-pressed={items.includes(x.id)}
                  onClick={() => update(toggleExtra(plan, x))}
                >
                  <i>{items.includes(x.id) && <Check size={15} />}</i>
                  <span>
                    {x.title}
                    <small>{x.note}</small>
                  </span>
                  {x.price !== undefined ? <b>+{money(x.price)}</b> : feature?.id === x.id && <b>By quote</b>}
                </button>
              ))}
            </fieldset>
            {feature && (
              <p style={{ marginBottom: 20 }}>
                <Link className="quiet" to={"/films" + search}>
                  Preview the {feature.title} <ArrowUpRight size={16} />
                </Link>
              </p>
            )}
            {service === "corporate" && (
              <p style={{ marginBottom: 20 }}>
                <Link className="quiet" to={"/event-revenue" + search}>
                  Estimate event revenue <ArrowUpRight size={16} />
                </Link>
              </p>
            )}
            <Link
              className="quiet"
              to={routes[service] + (service === "corporate" ? "#coverage" : "#packages")}
            >
              See everything included <ArrowUpRight size={16} />
            </Link>
          </div>
          <aside ref={card} className="brief" id="brief">
            <div className="brief-head">
              <img alt="" src={scenes[service].image} />
              <div className="kicker">Dream Streams · Your brief</div>
              <h2>{labels[service]}</h2>
            </div>
            <div className="brief-body">
              <div aria-live="polite">
                <ul>
                  {scope.map((line, i) => (
                    <li key={line}>
                      {line}
                      {!i && base !== null ? <b>{money(base)}</b> : null}
                    </li>
                  ))}
                  {selected.map((x) => (
                    <li key={x.id}>
                      + {x.title}
                      {x.price !== undefined ? (
                        <b>{money(x.price)}</b>
                      ) : (
                        service !== "corporate" && <b>By quote</b>
                      )}
                    </li>
                  ))}
                </ul>
                <strong>{estimate}</strong>
                <p>{note}</p>
                {total !== null && (
                  <p>
                    Estimated subtotal for {tier} and priced extras.{" "}
                    {quoted.length > 0 && "The remembrance film is quoted separately. "}Travel and final terms
                    are confirmed in your quote.
                  </p>
                )}
              </div>
              <Link className="pill" to={"/contact/" + service + search}>
                Get a quote <ArrowUpRight size={18} />
              </Link>
              <div className="brief-actions">
                <button onClick={copy}>
                  <Link2 size={16} />
                  {share === "Copied" ? "Link copied" : "Copy plan link"}
                </button>
                <button onClick={() => window.print()}>
                  <Printer size={16} />
                  Print / PDF
                </button>
              </div>
              {share && share !== "Copied" && (
                <input
                  aria-label="Select plan link to copy"
                  readOnly
                  value={share}
                  onFocus={(e) => e.target.select()}
                />
              )}
            </div>
          </aside>
        </div>
        <section className="checklist" aria-labelledby="check-title">
          <div>
            <div className="kicker">
              <i className="dash" />
              Preparation
            </div>
            <h2 className="display" id="check-title">
              Venue checklist
            </h2>
            <p>Included in your printout. Checkmarks stay in this tab.</p>
          </div>
          <div>
            {checklist(plan).map((task) => (
              <label key={task}>
                <input type="checkbox" />
                <span>{task}</span>
              </label>
            ))}
          </div>
        </section>
        {jump && (
          <a href="#brief" className="jump">
            Review plan <span>{estimate} ↓</span>
          </a>
        )}
      </main>
      <Footer />
    </>
  );
}
