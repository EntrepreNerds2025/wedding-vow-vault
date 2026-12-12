import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowUp,
  Check,
  Pause,
  Play,
  Radio,
  Ticket,
  LockKeyhole,
  BadgeCheck,
  Video,
  Mic,
  Wifi,
  Film,
  ChevronRight,
} from "lucide-react";
import { scenes } from "./scenes";
import "./tour.css";

const stages = [
  {
    label: "Plan",
    heading: "Map out",
    accent: "the room.",
    text: "You bring the agenda. We walk through the venue together, choose camera positions and test the sound and connection before guests arrive.",
  },
  {
    label: "Tickets",
    heading: "Open the",
    accent: "virtual doors.",
    text: "Choose a price and sell virtual tickets in your own account. We help connect registration to the private stream. Open this sample pass to see the guest experience.",
  },
  {
    label: "Live",
    heading: "Direct the",
    accent: "broadcast.",
    text: "Switch shots to see what guests see. Our director follows the speaker, cuts to slides and mixes the sound live. An optional sponsor credit gives a partner visibility beyond the room.",
  },
  {
    label: "Replay",
    heading: "Sell the",
    accent: "replay.",
    text: "We deliver a recording and replay link. With speaker permissions in place, you can offer on-demand access through your own paywall for guests who missed the event.",
  },
];
const shots = [
  { label: "Room", image: scenes.corporate.still, caption: "Welcome", start: 0 },
  { label: "Speaker", image: scenes.corporate.image, caption: "Keynote", start: 500 },
  { label: "Slides", image: null, caption: "Presentation", start: 1450 },
];

const planning = [
  { label: "Cameras", icon: Video, note: "A wide view and a close-up cover the room and speaker." },
  { label: "Audio", icon: Mic, note: "We check the venue feed and wireless mics." },
  { label: "Internet", icon: Wifi, note: "We test the upload and bring a backup connection." },
];

function Room({ view }: { view: number }) {
  return (
    <div className="tour-map">
      <svg viewBox="0 0 680 382" fill="none" aria-label="Illustrated venue setup" role="img">
        <defs>
          <linearGradient id="view-cone" x1="0" x2="0" y1="1" y2="0">
            <stop stopColor="#ff956d" stopOpacity=".6" />
            <stop offset="1" stopColor="#ff956d" stopOpacity=".04" />
          </linearGradient>
          <pattern id="chair-grid" width="35" height="28" patternUnits="userSpaceOnUse">
            <rect x="5" y="2" width="25" height="16" rx="5" fill="#273c52" stroke="#53667d" />
            <rect x="4" y="15" width="27" height="6" rx="3" fill="#536a83" />
          </pattern>
        </defs>
        <rect
          x="80"
          y="40"
          width="520"
          height="266"
          rx="20"
          stroke="#7a9abd"
          strokeDasharray="6 6"
          opacity=".5"
        />
        <rect x="208" y="24" width="264" height="65" rx="10" fill="#1b354c" stroke="#7c9dbd" />
        <rect x="248" y="18" width="184" height="10" rx="5" fill="#b1cde8" />
        <text x="340" y="64" fill="#dceeff" letterSpacing="4" fontSize="15" textAnchor="middle">
          STAGE
        </text>
        <path fill="url(#chair-grid)" d="M140 112h175v140H140zM350 112h175v140H350z" />
        <g key={view} className="map-lines">
          {view === 0 ? (
            <>
              <path d="M105 216 L249 65 L408 65 Z" fill="url(#view-cone)" />
              <path d="M391 295 L186 75 L512 75Z" fill="url(#view-cone)" />
              <path d="M255 65L105 216 408 65M186 75L391 295 512 75" stroke="#ff996f" strokeWidth="1.5" />
            </>
          ) : view === 1 ? (
            <>
              <path
                className="route-signal"
                d="M425 60H554Q570 60 570 76V282H330"
                stroke="#ff956d"
                strokeWidth="4"
              />
              {Array.from({ length: 21 }, (_, i) => (
                <rect
                  key={i}
                  className="tour-sound"
                  x={305 + i * 9}
                  y="136"
                  width="5"
                  height="87"
                  rx="2"
                  fill="#ffe2ca"
                  style={{ animationDelay: -i * 0.16 + "s" }}
                />
              ))}
            </>
          ) : (
            <>
              <path
                className="route-signal"
                d="M337 295H110V170 M337 295H564V170"
                stroke="#ff956d"
                strokeWidth="4"
              />
              {[110, 564].map((x) => (
                <g key={x}>
                  {[30, 48, 66].map((r) => (
                    <circle
                      key={r}
                      cx={x}
                      cy="170"
                      r={r}
                      stroke="#ffb08d"
                      className="map-ping"
                      style={{ animationDelay: r * 0.009 + "s" }}
                    />
                  ))}
                </g>
              ))}
            </>
          )}
        </g>
      </svg>
      {[
        [
          [15.5, 56],
          [57.5, 77],
        ],
        [
          [62.5, 15.6],
          [48.5, 74],
        ],
        [
          [16.2, 44.5],
          [83, 44.5],
        ],
      ][view].map(([x, y], i) => {
        const Icon = [Video, Mic, Wifi][view];
        return (
          <span className="room-node" key={view + "-" + i} style={{ left: x + "%", top: y + "%" }}>
            {view === 1 && i === 1 ? <Radio /> : <Icon />}
          </span>
        );
      })}
      <div className="screen-note">{planning[view].note}</div>
    </div>
  );
}

function Pass({ open, change }: { open: boolean; change: (v: number) => void }) {
  return (
    <div className={"tour-pass" + (open ? " scanned" : "")}>
      <img src={scenes.corporate.still} loading="lazy" alt="" />
      <button
        className="admission"
        onClick={() => change(open ? 0 : 1)}
        aria-label={open ? "Close sample ticket" : "Open sample ticket"}
        aria-expanded={open}
      >
        <span className="stub">
          <Ticket />
          <span>Admit one</span>
        </span>
        <span className="ticket-body">
          <span className="pass-code">Toronto · Sample pass</span>
          <b>
            Community
            <br />
            <em>Summit</em>
          </b>
          <span className="pass-type">
            Virtual admission <ChevronRight size={18} />
          </span>
        </span>
        <span className="ticket-barcode" />
      </button>
      {open && (
        <div className="pass-reveal">
          <span>
            <Check />
          </span>
          <b>Access confirmed</b>
          <small>Community Summit · Virtual ticket</small>
          <span className="pass-preview">Example guest view</span>
        </div>
      )}
    </div>
  );
}

function Shot({ index }: { index: number }) {
  const shot = shots[index];
  return shot.image ? (
    <img className="shot-image" alt={shot.label + " view"} src={shot.image} loading="lazy" />
  ) : (
    <div className="slide">
      <div>
        <small>01 / KEYNOTE</small>
        <strong>
          Designing for
          <br />
          <em>connection.</em>
        </strong>
      </div>
      <img src={scenes.corporate.image} alt="Speaker beside presentation" />
    </div>
  );
}

const timeLabel = (seconds: number) =>
  [Math.floor(seconds / 60), seconds % 60].map((n) => String(n).padStart(2, "0")).join(":");

function ReplayOffer({ open }: { open: () => void }) {
  return (
    <button className="replay-offer" type="button" onClick={open}>
      <img src={scenes.corporate.image} alt="" loading="lazy" />
      <span>
        <LockKeyhole size={14} /> On demand · Sample
      </span>
      <b>
        Community
        <br />
        <em>Summit</em>
      </b>
      <span className="play-seal">
        <Play fill="currentColor" />
      </span>
    </button>
  );
}

// The tour uses timed stills. Any interaction with a scene gives control back to the visitor.
const sequence = [
  [0, 0],
  [0, 1],
  [0, 2],
  [1, 0],
  [1, 1],
  [2, 0],
  [2, 1],
  [2, 2],
  [3, -1],
  [3, 0],
  [3, 1],
  [3, 2],
];
export function Director() {
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [sponsor, setSponsor] = useState(true);
  const [scrub, setScrub] = useState<number | null>(null);
  const [step, view] = sequence[frame];
  const stage = stages[step];
  const ref = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const onSales = pathname === "/event-revenue";

  const gated = step === 3 && view === -1;
  const elapsed = scrub ?? shots[view]?.start ?? 0;

  function select(s: number, v = s === 3 ? -1 : 0, seconds: number | null = null) {
    setScrub(seconds);
    setPlaying(false);
    setFrame(sequence.findIndex(([chapter, index]) => chapter === s && index === v));
  }
  function play() {
    setScrub(null);
    if (!playing && frame === sequence.length - 1) setFrame(0);
    setPlaying(!playing);
  }
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => {
        if (frame === sequence.length - 1) setPlaying(false);
        else setFrame(frame + 1);
      },
      step === 1 || gated ? 3400 : 2700,
    );
    return () => clearTimeout(timer);
  }, [playing, frame, step, gated]);

  useEffect(() => {
    if (!playing) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlaying(false);
    });
    observer.observe(ref.current);
    function pauseOffscreen() {
      if (document.hidden) setPlaying(false);
    }
    document.addEventListener("visibilitychange", pauseOffscreen);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pauseOffscreen);
    };
  }, [playing]);

  return (
    <section id="demo" className="director production-tour" ref={ref} aria-label="Interactive event walkthrough">
      <div className="wrap tour-content">
        <div className="tour-heading">
          <div className="kicker">
            <i className="dash" />
            How we work
          </div>
          <button className="tour-play" onClick={play}>
            {playing ? <Pause size={15} /> : <Play size={14} fill="currentColor" />}
            {playing ? "Pause tour" : frame === sequence.length - 1 ? "Replay tour" : "Play tour"}
          </button>
        </div>
        <div className="cue-list" role="group" aria-label="Tour stages">
          {stages.map((s, i) => (
            <button key={s.label} aria-pressed={i === step} onClick={() => select(i)}>
              <span>0{i + 1}</span>
              {s.label}
              <i
                style={{
                  transform:
                    "scaleX(" +
                    (step > i
                      ? 1
                      : i === step
                        ? i === 3
                          ? (view + 2) / 4
                          : (view + 1) / (i === 1 ? 2 : 3)
                        : 0) +
                    ")",
                }}
              />
            </button>
          ))}
        </div>
        <div className="tour-copy editorial">
          <div key={step} aria-live={playing ? "off" : "polite"}>
            <h2 className="display">
              {stage.heading}
              <br />
              <em>{stage.accent}</em>
            </h2>
            <p>{stage.text}</p>
          </div>
          {onSales ? (
            <a className="quiet" href="#calculator">
              Run your numbers <ArrowUp size={17} />
            </a>
          ) : (
            <Link className="quiet" to="/event-revenue">
              Estimate event revenue <ArrowUpRight size={17} />
            </Link>
          )}
        </div>
        <div className="tour-desk">
          <div className="desk">
            <div className="monitor" key={step}>
              {step === 0 && <Room view={view} />}
              {step === 1 && <Pass open={view === 1} change={(v) => select(step, v)} />}
              {gated && <ReplayOffer open={() => select(3, 0)} />}
              {step >= 2 && !gated && (
                <>
                  <Shot index={view} key={view} />
                  <span className="screen-cap">
                    <i />
                    {step === 2 ? "Live preview" : "Replay preview"}
                  </span>
                  {sponsor && (
                    <div className="sponsor-bug">
                      <span>Presented by</span>
                      <b>YOUR BRAND</b>
                    </div>
                  )}
                  {step === 2 && view < 2 && (
                    <div key={view + "-lt"} className="tour-lower">
                      <b>Community Summit</b>
                      <span>{view === 0 ? "Opening session" : "Designing for connection"}</span>
                    </div>
                  )}
                  {step === 3 && (
                    <div className="replay-timeline">
                      <div>
                        <Film size={15} /> {timeLabel(elapsed)} <b>{shots[view].caption}</b>
                        <span>38:00</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="2280"
                        step="1"
                        value={elapsed}
                        onChange={(e) => {
                          const seconds = Number(e.target.value);
                          const idx = shots.filter((s) => s.start <= seconds).length - 1;
                          select(3, idx, seconds);
                        }}
                        aria-label="Sample replay timeline"
                        aria-valuetext={shots[view].caption + " " + timeLabel(elapsed)}
                        style={{ backgroundSize: (elapsed / 2280) * 100 + "% 4px,100% 4px" }}
                      />
                    </div>
                  )}
                </>
              )}
            </div>
            <div className="mixer tour-controls" role="group" aria-label={stage.label + " controls"}>
              {step === 0 ? (
                planning.map(({ label, icon: Icon }, i) => (
                  <button key={label} aria-pressed={view === i} onClick={() => select(0, i)}>
                    <Icon size={17} />
                    {label}
                  </button>
                ))
              ) : step === 1 ? (
                <>
                  <button onClick={() => select(1, view === 0 ? 1 : 0)} aria-pressed={view === 1}>
                    <BadgeCheck />
                    {view === 0 ? "Open pass" : "View ticket"}
                  </button>
                  <button onClick={() => select(2)}>
                    <Radio />
                    Enter stream
                  </button>
                </>
              ) : gated ? (
                <button className="gate-open" onClick={() => select(3, 0)}>
                  <Play size={15} />
                  Open sample replay
                </button>
              ) : (
                shots.map(({ label, caption }, i) => (
                  <button key={label} onClick={() => select(step, i)} aria-pressed={view === i}>
                    <span>0{i + 1}</span>
                    {step === 2 ? label : caption}
                  </button>
                ))
              )}
            </div>
          </div>
          <div className="tour-meta">
            <span>{step === 3 ? "Illustrated replay" : "Illustrated tour · Sample event"}</span>
            {step === 3 && !gated && <button onClick={() => select(3)}>Replay offer</button>}
            {step >= 2 && !gated && (
              <button
                aria-pressed={sponsor}
                onClick={() => {
                  setPlaying(false);
                  setSponsor(!sponsor);
                }}
              >
                {sponsor ? "Hide sponsor" : "Show sponsor"}
              </button>
            )}
          </div>
        </div>
        <div className="tour-end">
          <div>
            <span>Virtual tickets</span>
            <span>Paid replays</span>
            <span>Sponsorship</span>
          </div>
          <button onClick={() => select((step + 1) % stages.length)}>
            {step === 3 ? "Back to planning" : "Next · " + stages[step + 1].label}
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
