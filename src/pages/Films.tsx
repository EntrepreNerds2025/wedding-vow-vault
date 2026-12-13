import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, Check, Clapperboard, Flower2, ImagePlus, PencilLine, Plus, X } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { filmExtras, Plan, planQuery, readPlan, toggleExtra } from "@/lib/coverage";
import Player from "@/components/films/Player";
import { Cut, Photo, Script } from "@/components/films/frames";
import { localPhotos, samplePhotos } from "@/components/films/photos";
import "./films.css";

const eventSample = {
  title: "City Lights Live",
  detail: "June 14  ·  Toronto",
  story: "One night to keep music in our schools.",
  closing: "Get your virtual pass",
  welcome: "Thank you for being here.",
};
const familySample = {
  title: "Our Nana",
  detail: "With us always",
  story: "You always saved us the first slice.",
  closing: "Your grandchildren",
  welcome: "",
};

const steps = {
  corporate: [
    [
      "Start with the story",
      "Tell us who you want in the room and why this event matters. Share approved photos, clips and the registration link.",
    ],
    [
      "Invite your audience",
      "We edit a vertical video ad that gives people a feel for the event. Review the cut before you post it to stories, reels or a paid campaign.",
    ],
    [
      "Open the stream",
      "As guests join, play a widescreen version that introduces your hosts, the cause and what’s about to happen.",
    ],
  ],
  funerals: [
    [
      "Gather memories",
      "When your family is ready, choose a few photographs, home movies or voice notes. One relative can coordinate contributions.",
    ],
    [
      "Review it together",
      "We edit a portrait of the person you remember. Your family checks the names, music, photographs and words before we finish.",
    ],
    [
      "Keep a family copy",
      "Receive a digital film to keep and share privately with relatives. Even relatives who missed the service can have a copy.",
    ],
  ],
};

type Occasion = keyof typeof filmExtras;

function Studio({ service, plan, ad }: { service: Occasion; plan: Plan; ad: boolean }) {
  const family = service === "funerals";
  const extra = filmExtras[service];
  const added = plan.items.includes(extra.id);
  const sample = family ? familySample : eventSample;
  const [fields, setFields] = useState(sample);
  const [cut, setCut] = useState<Cut>(family ? "keepsake" : ad ? "ad" : "opener");
  const [edit, setEdit] = useState(false);
  const [seek, setSeek] = useState({ time: 0 });
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [stock, setStock] = useState<Photo[]>([]);
  const opener = cut === "opener";
  const script = useMemo<Script>(
    () => ({
      title: fields.title,
      detail: fields.detail,
      story: fields.story,
      closing: opener ? fields.welcome : fields.closing,
    }),
    [fields, opener],
  );
  const reel = useMemo(
    () => ({ cut, photos: photos.length ? photos : stock, script, sample: !photos.length }),
    [cut, photos, stock, script],
  );
  const next = added ? plan : toggleExtra(plan, extra);
  const inputs = [
    ["title", family ? "Name or dedication" : "Event name", 0, 44],
    ["detail", family ? "Dates or short line" : "Date and place", 0, 42],
    ["story", family ? "A favourite memory" : "What brings people together?", 5, 76],
    [
      opener ? "welcome" : "closing",
      family ? "From the family" : opener ? "Welcome message" : "Call to action or short link",
      9,
      50,
    ],
  ] as const;
  useEffect(() => {
    let alive = true;
    Promise.all([
      samplePhotos(family),
      document.fonts.load('italic 400 80px "Instrument Serif"'),
      document.fonts.load('750 80px "DM Sans"'),
    ])
      .then(([images]) => {
        if (alive) setStock(images);
      })
      .catch(() => {
        if (alive) setError("Sample unavailable. Choose your own photos or refresh the page.");
      });
    return () => {
      alive = false;
    };
  }, [family]);

  async function choosePhotos(files: File[]) {
    if (!files.length) return;
    setLoading(true);
    setError("");
    try {
      setPhotos(await localPhotos(files));
      setSeek({ time: 0 });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please choose another photo.");
    } finally {
      setLoading(false);
    }
  }
  const planAction = (
    <Link className="pill" to={"/plan" + planQuery(next)}>
      {added ? "Review my plan" : "Add to my plan"}
      {added ? <ArrowUpRight size={18} /> : <Plus size={18} />}
    </Link>
  );
  return (
    <>
      <div className="cut-layout wrap">
        <div className="cut-heading">
          <div className="kicker">
            <i className="dash" />
            {family ? "After the service" : "Before the stream"}
          </div>
          <h1 className="display">
            {family ? "Family" : "Event Story"} <em>{family ? "Remembrance Film." : "Trailer."}</em>
          </h1>
        </div>
        <div className="cut-view">
          <Player
            name={family ? "family-remembrance" : opener ? "event-opener" : "event-ad"}
            reel={reel}
            seek={seek}
          />
          {!family && (
            <div className="cut-format" role="group" aria-label="Event film format">
              {(["opener", "ad"] as const).map((format) => (
                <button
                  key={format}
                  aria-pressed={cut === format}
                  onClick={() => {
                    setCut(format);
                    setSeek({ time: 0 });
                  }}
                >
                  <i className={format} />
                  {format === "ad" ? "Social ad" : "Stream opener"}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="cut-info">
          {!edit ? (
            <>
              <p>
                {family
                  ? "Keep their laugh, their stories and the little things your family remembers. After the service, we weave photographs, home movies and voice notes into a private film for everyone you choose."
                  : "Give people a feel for the night before they buy a ticket. We turn your story into a vertical video ad and a widescreen opener guests see as they join the livestream."}
              </p>
              <div className="actions">
                {planAction}
                <button className="quiet" onClick={() => setEdit(true)}>
                  <PencilLine size={17} />
                  Personalize
                </button>
              </div>
              <p className="cut-fine">Optional add-on · Priced by quote</p>
            </>
          ) : (
            <div className="cut-editor">
              <div>
                <b>Personalize the sample</b>
                <button
                  aria-label="Finish editing"
                  onClick={() => {
                    setSeek({ time: 0 });
                    setEdit(false);
                  }}
                >
                  <Check size={18} /> Done
                </button>
              </div>
              {inputs.map(([key, label, time, limit]) => (
                <label key={key}>
                  {label}
                  <input
                    type="text"
                    autoComplete="off"
                    maxLength={limit}
                    value={fields[key]}
                    placeholder={sample[key]}
                    onFocus={() => setSeek({ time })}
                    onChange={(event) => {
                      setSeek({ time });
                      setFields({ ...fields, [key]: event.target.value });
                    }}
                  />
                </label>
              ))}
              <div className="cut-photos">
                <label>
                  <ImagePlus size={17} />
                  {loading ? "Opening…" : photos.length ? "Replace photos" : "Choose photos"}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    multiple
                    disabled={loading}
                    onChange={(e) => {
                      choosePhotos(Array.from(e.target.files));
                      e.target.value = "";
                    }}
                  />
                </label>
                {photos.length > 0 && (
                  <button
                    disabled={loading}
                    onClick={() => {
                      setPhotos([]);
                      setError("");
                      setSeek({ time: 0 });
                    }}
                  >
                    {photos.length} selected <X size={16} />
                  </button>
                )}
              </div>
              <p className="cut-fine">
                Choose 1–3 photos you have permission to use. JPG, PNG or WebP, up to 12 MB each. Text and
                photos stay on this device. Save your draft before leaving or switching products.
              </p>
            </div>
          )}
          {error && (
            <p className="cut-notice" role="alert">
              {error}
            </p>
          )}
        </div>
      </div>
      <section className="cut-about">
        <div className="wrap">
          <div className="section-title">
            <div>
              <div className="kicker">
                <i className="dash" />
                Professional edit
              </div>
              <h2 className="display">
                {family ? "A life in" : "From invitation to"}{" "}
                <em>{family ? "little moments." : "opening night."}</em>
              </h2>
            </div>
            <p>
              The 12-second sample is yours to try. For the full film, we agree on length, timing and price
              with you first. Only the add-on name goes into your plan.
            </p>
          </div>
          <div className="audiences">
            {steps[service].map(([title, description], index) => (
              <article key={title}>
                <span className="kicker">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className="actions">
            {planAction}
            <Link
              className="quiet"
              to={family ? "/funerallivestreaming#packages" : "/event-revenue" + planQuery(plan)}
            >
              {family ? "See memorial packages" : "Estimate event revenue"} <ArrowUpRight size={17} />
            </Link>
          </div>
          <p className="cut-fine">
            {family
              ? "This optional life story is separate from the service highlight edit and the Dream Story included with Gold."
              : "You decide when to publish. Ad placement, ad spend and ticket processing stay with your team."}
          </p>
        </div>
      </section>
    </>
  );
}

export default function Films() {
  const [query] = useSearchParams();
  const original = readPlan(query);
  const service = original.service === "funerals" ? "funerals" : "corporate";
  const plan = original.service === service ? original : readPlan(new URLSearchParams({ service }));
  return (
    <>
      <Helmet>
        <title>Event Trailers &amp; Family Remembrance Films | Dream Streams</title>
        <link rel="canonical" href="https://dreamstreams.ca/films" />
        <meta
          name="description"
          content="Personalize a sample video ad, livestream opener or private remembrance film. Add a professionally edited film to your Dream Streams coverage."
        />
      </Helmet>
      <Header channel={service} />
      <main className="cut-studio">
        <div className="wrap cut-nav">
          <nav aria-label="Film add-ons">
            <Link
              aria-current={service === "corporate" ? "page" : undefined}
              to={service === "corporate" ? "/films" + planQuery(plan) : "/films?service=corporate"}
            >
              <Clapperboard size={18} />
              Event trailer
            </Link>
            <Link
              aria-current={service === "funerals" ? "page" : undefined}
              to={service === "funerals" ? "/films" + planQuery(plan) : "/films?service=funerals"}
            >
              <Flower2 size={18} />
              Remembrance film
            </Link>
          </nav>
          <span className="kicker">Film add-ons</span>
        </div>
        <Studio key={service} service={service} plan={plan} ad={query.get("cut") === "ad"} />
      </main>
      <Footer />
    </>
  );
}
