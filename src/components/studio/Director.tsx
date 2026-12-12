import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { scenes } from "./scenes";

const cuts = [
  { label: "Room", image: scenes.corporate.still, note: "Establish the space as attendees settle in." },
  { label: "Speaker", image: scenes.corporate.image, note: "Cut to a close-up when the keynote starts." },
  { label: "Slides", image: null, note: "Keep the presenter in view while the audience reads the slide." },
];

export function Director() {
  const [cut, setCut] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setCut((c) => (c + 1) % cuts.length), 3800);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlaying(false);
    });
    observer.observe(ref.current);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [playing]);
  return (
    <section id="demo" className="director section" ref={ref}>
      <div className="wrap">
        <div className="editorial">
          <div className="kicker">
            <i className="dash" />
            Interactive demo
          </div>
          <h2 className="display">
            Take the
            <br />
            <em>director’s seat.</em>
          </h2>
          <p>
            Choose a shot to see what your audience sees. On the day, our director makes each cut live, following
            the speaker, the room and the slides.
          </p>
          <Link className="quiet" to="/corporate-events">
            Explore event production <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="desk">
          <div className="monitor">
            {cuts[cut].image ? (
              <img key={cut} alt={cuts[cut].label + " view"} src={cuts[cut].image} loading="lazy" />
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
            )}
            <span className="screen-cap">
              <i /> Preview
            </span>
            <div className="screen-note" aria-live="polite">
              {cuts[cut].note}
            </div>
          </div>
          <div className="mixer">
            <button
              className="disc"
              aria-label={playing ? "Pause demo" : "Play demo"}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? <Pause /> : <Play />}
            </button>
            {cuts.map(({ label }, i) => (
              <button
                key={label}
                aria-pressed={cut === i}
                onClick={() => {
                  setPlaying(false);
                  setCut(i);
                }}
              >
                <span>0{i + 1}</span>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap">
        <small>Illustrative stills · Ask us for an event reel.</small>
      </div>
    </section>
  );
}
