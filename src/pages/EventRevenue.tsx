import { CSSProperties, useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  Printer,
  RotateCcw,
  Ticket,
  TvMinimalPlay,
  Handshake,
} from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { OfferDrawer } from "@/components/studio/OfferDrawer";
import { Director } from "@/components/studio/Director";
import { dollars, example, model, planWithSales, Scenario, Source, sources, sourceNames } from "@/lib/revenue";
import { planQuery, readPlan } from "@/lib/coverage";
import "./event-revenue.css";

const channels = {
  live: {
    icon: Ticket,
    max: 500,
    price: "Price per live ticket",
    label: "Live tickets sold",
    description: "Guests who attend online.",
  },
  replay: {
    icon: TvMinimalPlay,
    max: 300,
    price: "Price per replay",
    label: "Replay passes sold",
    description: "Count separate sales only. Exclude replays bundled with a ticket.",
  },
  sponsor: {
    icon: Handshake,
    max: 10,
    price: "Amount per sponsor",
    label: "Number of sponsors",
    description: "Only count sponsorships sold for the broadcast or replay.",
  },
};

function NumberField({
  value,
  label,
  change,
  max,
  unit,
}: {
  value: number;
  label: string;
  change: (next: number) => void;
  max: number;
  unit?: "$" | "%";
}) {
  const [editing, setEditing] = useState<string | null>(null);
  const [error, setError] = useState("");

  // Slider changes and resets are reflected immediately. While typing, preserve decimal points and blank fields.
  const display = editing !== null && Number(editing || 0) === value ? editing : String(value);
  return (
    <label className="amount-field">
      {unit === "$" && <span>$</span>}
      <input
        type="text"
        inputMode={unit ? "decimal" : "numeric"}
        autoComplete="off"
        aria-label={label}
        value={display}
        onFocus={(e) => e.target.select()}
        onBlur={() => {
          setEditing(null);
          setError("");
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.currentTarget.blur();
        }}
        onChange={(e) => {
          const text = e.target.value.replace(",", ".");
          setError("");
          if (!(unit ? /^\d*(\.\d{0,2})?$/ : /^\d*$/).test(text)) {
            setError(unit ? "Use up to two decimals." : "Use a whole number.");
            return;
          }
          const next = text === "." ? "0." : text;
          if (Number(next) > max) {
            setError("Maximum " + max);
            return;
          }
          setEditing(next);
          change(Number(next));
        }}
      />
      {unit === "%" && <span>%</span>}
      {error && (
        <small className="field-note" role="alert">
          {error}
        </small>
      )}
    </label>
  );
}

function Meter({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  const last = useRef(value);
  useEffect(() => {
    const start = performance.now();
    const from = last.current;
    if (from === value) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      last.current = value;
      setShown(value);
      return;
    }
    let id: number;
    function draw(now: number) {
      const p = Math.min(1, (now - start) / 420);
      last.current = p === 1 ? value : Math.round((from + (value - from) * (1 - (1 - p) ** 3)) / 100) * 100;
      setShown(last.current);
      if (p < 1) id = requestAnimationFrame(draw);
    }
    id = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(id);
  }, [value]);
  return (
    <strong style={{ fontSize: Math.min(13.5, 124 / Math.max(1, dollars(value).length)) + "cqw" }}>
      {dollars(shown)}
    </strong>
  );
}

function SalesRing({ result }: { result: ReturnType<typeof model> }) {
  const { gross, values } = result;
  let offset = 0;
  const count = sources.filter((s) => values[s] > 0).length;
  return (
    <div className="sales-ring" aria-hidden="true">
      <svg viewBox="0 0 320 320" fill="none">
        <circle
          cx="160"
          cy="160"
          r="150"
          pathLength="360"
          stroke="#72839a"
          strokeDasharray=".34 2.66"
          strokeWidth="5"
        />
        <circle cx="160" cy="160" r="128" stroke="#ffffff0b" strokeWidth="24" />
        {sources.map((s) => {
          const portion = gross ? (values[s] / gross) * 360 : 0;
          const begin = offset;
          offset += portion;
          return (
            <circle
              key={s}
              data-source={s}
              pathLength="360"
              cx="160"
              cy="160"
              r="128"
              strokeWidth="24"
              stroke="var(--signal)"
              style={{
                strokeDasharray: Math.max(0, portion - (count > 1 ? Math.min(2, portion / 2) : 0)) + " 360",
                strokeDashoffset: -begin,
                transform: "rotate(-90deg)",
                transformOrigin: "center",
              }}
            />
          );
        })}
      </svg>
      <div>
        <span>Gross revenue</span>
        <Meter value={gross} />
        <small>CAD</small>
      </div>
    </div>
  );
}

function SourceRow({
  source,
  scenario,
  update,
}: {
  source: Source;
  scenario: Scenario;
  update: (s: Scenario) => void;
}) {
  const channel = channels[source];
  const { quantity, price, on } = scenario[source];
  const limit = source === "sponsor" ? 100 : 10000;
  const cap = Math.max(channel.max, quantity);
  const set = (delta: Partial<Scenario[Source]>) =>
    update({ ...scenario, [source]: { ...scenario[source], ...delta } });
  return (
    <section className="income" data-source={source} data-active={on}>
      <div className="income-heading">
        <span>
          <channel.icon size={19} />
        </span>
        <h2>{sourceNames[source]}</h2>
        <button
          role="switch"
          aria-checked={on}
          aria-label={"Include " + sourceNames[source].toLowerCase()}
          onClick={() => set({ on: !on })}
        >
          <span />
        </button>
      </div>
      <div className={"income-controls" + (on ? " is-open" : "")} aria-hidden={!on}>
        <div>
          <fieldset disabled={!on}>
            <div className="sales-line">
              <NumberField
                label={channel.label}
                value={quantity}
                change={(quantity) => set({ quantity })}
                max={limit}
              />
              <input
                type="range"
                aria-label={"Adjust " + channel.label.toLowerCase()}
                min={0}
                max={cap}
                step="1"
                value={quantity}
                style={{ "--fill": (quantity / cap) * 100 + "%" } as CSSProperties}
                onChange={(e) => set({ quantity: Number(e.target.value) })}
              />
              <span>×</span>
              <NumberField
                label={channel.price}
                unit="$"
                value={price}
                max={99999.99}
                change={(price) => set({ price })}
              />
            </div>
            <p>{channel.description}</p>
          </fieldset>
        </div>
      </div>
    </section>
  );
}

export default function EventRevenue() {
  const [query] = useSearchParams();
  const plan = readPlan(query);
  const [scenario, setScenario] = useState<Scenario>(() => {
    if (plan.service !== "corporate" || !plan.items.some((x) => ["sponsor", "tickets", "replay"].includes(x)))
      return example;
    return {
      ...example,
      ...Object.fromEntries(
        sources.map((s) => [s, { ...example[s], on: plan.items.includes(s === "live" ? "tickets" : s) }]),
      ),
    };
  });
  const [expenses, setExpenses] = useState(false);
  const result = model(scenario);
  const next = planWithSales(plan, scenario);
  const hasCosts = Boolean(scenario.costs || scenario.fee);
  const reset = () => {
    setScenario(example);
    setExpenses(false);
  };
  return (
    <>
      <Helmet>
        <title>Event Revenue Calculator | Dream Streams</title>
        <meta
          name="description"
          content="Estimate virtual ticket, paid replay and sponsorship revenue in Canadian dollars. Compare sales, fees and event costs, then plan your livestream."
        />
        <link rel="canonical" href="https://dreamstreams.ca/event-revenue" />
      </Helmet>
      <Header channel="corporate" />
      <main className="revenue-page">
        <section className="wrap sales-studio" id="calculator">
          <div className="income-sheet">
            <div className="kicker">
              <i className="dash" />
              Event revenue calculator · CAD
            </div>
            <h1 className="display">
              What could your <br />
              event <em>earn?</em>
            </h1>
            <p className="lead">
              Edit the example counts and prices, or switch a source off to see how much it adds.
            </p>
            <div className="income-inputs">
              {sources.map((key) => (
                <SourceRow key={key} source={key} scenario={scenario} update={setScenario} />
              ))}
              <button
                className="cost-toggle"
                aria-expanded={expenses}
                aria-controls="expense-controls"
                onClick={() => setExpenses(!expenses)}
              >
                {hasCosts ? "Edit" : "Add"} fees and costs {hasCosts && <Check size={16} />}{" "}
                <ChevronDown size={19} />
              </button>
              <div id="expense-controls" hidden={!expenses}>
                <div>
                  Platform &amp; payment fees{" "}
                  <NumberField
                    label="Platform and payment fee percentage"
                    value={scenario.fee}
                    unit="%"
                    max={100}
                    change={(fee) => setScenario({ ...scenario, fee })}
                  />
                </div>
                <div>
                  Production &amp; other costs{" "}
                  <NumberField
                    label="Production and other fixed costs"
                    value={scenario.costs}
                    unit="$"
                    max={9999999.99}
                    change={(costs) => setScenario({ ...scenario, costs })}
                  />
                </div>
                <p>
                  Fees apply to live and replay sales. Enter any flat fees, production quote or sponsor costs in
                  the second field.
                </p>
              </div>
            </div>
            <div className="sales-tools">
              <button onClick={reset}>
                <RotateCcw size={15} />
                Reset example
              </button>
              <OfferDrawer scenario={scenario} />
              <button onClick={() => window.print()}>
                <Printer size={16} />
                Print / PDF
              </button>
            </div>
            <a href="#projection" className="sales-shortcut">
              Gross estimate{" "}
              <span>
                {dollars(result.gross)} <ArrowDown size={16} />
              </span>
            </a>
          </div>
          <aside className="sales-receipt" id="projection">
            <div className="receipt-heading">
              <span className="kicker">
                <i className="beacon" />
                Illustrative estimate
              </span>
              <span>CAD</span>
            </div>
            <SalesRing result={result} />
            <div className="receipt-rows">
              <div className="sr-only" role="status">
                Gross revenue {dollars(result.gross)} Canadian. After entered costs {dollars(result.net)}.
              </div>
              {sources.map((s) => (
                <div key={s} data-source={s}>
                  <i />
                  {sourceNames[s]}
                  <b>{dollars(result.values[s])}</b>
                </div>
              ))}
              <div className="receipt-gross">
                Gross sales<b>{dollars(result.gross)}</b>
              </div>
              {hasCosts && (
                <>
                  <div>
                    Platform &amp; payment fees<b>−{dollars(result.fees)}</b>
                  </div>
                  <div>
                    Fixed costs<b>−{dollars(Math.round(scenario.costs * 100))}</b>
                  </div>
                  <div className="remaining">
                    After entered costs <b>{dollars(result.net)}</b>
                  </div>
                </>
              )}
            </div>
            <div className="receipt-takeaway">
              {result.needed !== null ? (
                <p>
                  <b>
                    {result.needed.toLocaleString("en-CA")} more live {result.needed === 1 ? "ticket" : "tickets"}
                  </b>{" "}
                  would cover the gap at this price and fee rate if other sales hold.
                </p>
              ) : result.net < 0 ? (
                <p>Your costs exceed the sales shown. Try a different price or sponsorship amount.</p>
              ) : result.values.replay > 0 ? (
                <p>
                  Separate replay sales add <b>{dollars(result.values.replay)}</b> to your gross, even after the
                  room closes.
                </p>
              ) : (
                <p>Test a separate replay pass to reach people who missed the live event.</p>
              )}
            </div>
            <Link to={"/plan" + planQuery(next)} className="pill">
              Use in stream planner <ArrowUpRight size={18} />
            </Link>
            <p className="receipt-note">
              Only the selected services carry over. Your sales and cost assumptions stay here.
            </p>
          </aside>
          <div className="sales-print">
            <h2>Scenario details · CAD</h2>
            {sources.map((s) => (
              <p key={s}>
                {sourceNames[s]}{" "}
                <span>
                  {scenario[s].on
                    ? scenario[s].quantity + " × " + dollars(Math.round(scenario[s].price * 100))
                    : "Off"}
                </span>
              </p>
            ))}
            <p>
              Fee rate on live and replay sales <span>{scenario.fee}%</span>
            </p>
            <p>Dream Streams · dreamstreams.ca · 647-832-9775</p>
          </div>
          <Link className="quiet ad-link" to={"/films" + planQuery(next) + "&cut=ad"}>
            Create a video ad for your event <ArrowUpRight size={17} />
          </Link>
          <p className="sales-terms">
            Examples are for planning only. Actual sales vary. Estimates exclude tax, refunds and any costs you
            haven’t entered. Dream Streams quotes production separately. You collect payments in your own
            accounts.
          </p>
        </section>
        <Director />
      </main>
      <Footer />
    </>
  );
}
