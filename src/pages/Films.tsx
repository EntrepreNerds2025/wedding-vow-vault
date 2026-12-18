import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowUpRight,
  Check,
  Clapperboard,
  Flower2,
  Heart,
  FileText,
  ImagePlus,
  PencilLine,
  Plus,
  X,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { filmExtras, money, Plan, planQuery, readPlan, toggleExtra } from "@/lib/coverage";
import Player from "@/components/films/Player";
import { Cut, Photo, Script } from "@/components/films/frames";
import { localPhotos, samplePhotos } from "@/components/films/photos";
import { stories, storyBrief } from "@/components/films/stories";
import "./films.css";

const filmTabs = [
  { service: "corporate", icon: Clapperboard },
  { service: "weddings", icon: Heart },
  { service: "funerals", icon: Flower2 },
] as const;

type Occasion = keyof typeof filmExtras;

function Studio({ service, plan, ad }: { service: Occasion; plan: Plan; ad: boolean }) {
  const wedding = service === "weddings";
  const [showFilm, setShowFilm] = useState(service === "funerals");
  const product = stories[service];
  const extra = filmExtras[service];
  const added = plan.items.includes(extra.id);
  const sample = product.sample;
  const [fields, setFields] = useState<Script & { welcome: string }>(sample);
  const [cut, setCut] = useState<Cut>(
    wedding ? "story" : service === "funerals" ? "keepsake" : ad ? "ad" : "opener",
  );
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
    ["title", product.fields[0], 0, 44],
    ["detail", product.fields[1], 0, wedding ? 60 : 42],
    ["story", product.fields[2], 5, 76],
    [opener ? "welcome" : "closing", opener ? "Welcome message" : product.fields[3], 9, wedding ? 64 : 50],
  ] as const;
  function downloadBrief() {
    const url = URL.createObjectURL(
      new Blob([storyBrief(service, cut, script)], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "dream-streams-" + cut + "-brief.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  useEffect(() => {
    if (showFilm) return;
    let alive = true;
    Promise.all([
      samplePhotos(service),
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
  }, [service, showFilm]);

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
            {product.kicker}
          </div>
          <h1 className="display">
            {product.headline[0]} <em>{product.headline[1]}</em>
          </h1>
        </div>
        <div className="cut-view">
          {showFilm ? (
            <figure className="cut-player">
              <video
                className="cut-screen"
                aria-label="Just One Song, a Dream Streams remembrance film"
                controls
                playsInline
                preload="none"
                poster="/films/just-one-song.webp"
                src="/films/just-one-song.mp4"
              >
                <track kind="captions" src="/films/just-one-song.vtt" srcLang="en" label="English" />
              </video>
              <figcaption className="cut-output min-h-14">
                <strong>Just One Song</strong>
                <span>Sample film · 1 min</span>
              </figcaption>
            </figure>
          ) : (
            <Player
              name={
                {
                  story: "dream-story",
                  keepsake: "family-remembrance",
                  opener: "event-opener",
                  ad: "event-ad",
                }[cut]
              }
              reel={reel}
              seek={seek}
            />
          )}
          {service === "funerals" && !showFilm && !edit && (
            <button className="quiet mt-4" type="button" onClick={() => setShowFilm(true)}>
              Watch Just One Song
            </button>
          )}
          {wedding && (
            <div className="cut-chapters" role="group" aria-label="Story chapters">
              {["How we met", "When we knew", "Our wedding"].map((label, index) => (
                <button key={label} onClick={() => setSeek({ time: [0, 5, 9][index] })}>
                  <span>0{index + 1}</span>
                  {label}
                </button>
              ))}
            </div>
          )}
          {service === "corporate" && (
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
              <p>{product.intro}</p>
              <div className="actions">
                {planAction}
                <button
                  className="quiet"
                  onClick={() => {
                    setShowFilm(false);
                    setEdit(true);
                  }}
                >
                  <PencilLine size={17} />
                  Personalize
                </button>
              </div>
              <p className="cut-fine">
                Optional add-on · {"price" in extra ? money(extra.price) + " CAD" : "Priced by quote"}
              </p>
            </>
          ) : (
            <div className="cut-editor">
              <div>
                <b>Personalize the storyboard</b>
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
          {showFilm ? (
            <p className="cut-fine">
              A daughter remembers dancing with her mother in the kitchen. This sample uses an AI-generated
              family and voices. Personalize a 12-second storyboard with your own memories.
            </p>
          ) : (
            <>
              <div className="draft-note">
                <p>
                  {wedding && !photos.length ? "Fictional couple · AI illustrations. " : ""}The 12-second MP4 is
                  an animated storyboard. Dream Streams generates the full video after you approve the scenes.
                </p>
                <button className="quiet" type="button" onClick={downloadBrief}>
                  <FileText size={16} />
                  Save story brief
                </button>
              </div>
              {error && (
                <p className="cut-notice" role="alert">
                  {error}
                </p>
              )}
            </>
          )}
        </div>
      </div>
      <section className="cut-about">
        <div className="wrap">
          <div className="section-title">
            <div>
              <div className="kicker">
                <i className="dash" />
                AI video production
              </div>
              <h2 className="display">
                {product.process[0]} <em>{product.process[1]}</em>
              </h2>
            </div>
            <p>
              We agree on the story, references and timing with you first. Your draft stays on your device.
              Only the film selection goes into your plan.
            </p>
          </div>
          <div className="audiences">
            {product.steps.map(([title, description], index) => (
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
              to={
                service === "corporate"
                  ? "/event-revenue" + planQuery(plan)
                  : wedding
                    ? "/weddings#packages"
                    : "/funerallivestreaming#packages"
              }
            >
              {service === "corporate"
                ? "Estimate event revenue"
                : wedding
                  ? "See wedding packages"
                  : "See memorial packages"}{" "}
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <p className="cut-fine">{product.footnote}</p>
        </div>
      </section>
    </>
  );
}

export default function Films() {
  const [query] = useSearchParams();
  const plan = readPlan(query);
  const { service } = plan;
  return (
    <>
      <Helmet>
        <title>AI Wedding Stories, Event Trailers &amp; Remembrance Films | Dream Streams</title>
        <link rel="canonical" href="https://dreamstreams.ca/films" />
        <meta
          name="description"
          content="Explore AI-generated wedding stories, event trailers and family remembrance films. Personalize a short storyboard and add a film to your livestream package."
        />
      </Helmet>
      <Header channel={service} />
      <main className="cut-studio">
        <div className="wrap cut-nav">
          <nav aria-label="Film add-ons">
            {filmTabs.map(({ service: tab, icon: Icon }) => (
              <Link
                key={tab}
                aria-current={service === tab ? "page" : undefined}
                to={service === tab ? "/films" + planQuery(plan) : "/films?service=" + tab}
              >
                <Icon size={18} />
                {stories[tab].label}
              </Link>
            ))}
          </nav>
          <span className="kicker">AI film add-ons</span>
        </div>
        <Studio key={service} service={service} plan={plan} ad={query.get("cut") === "ad"} />
      </main>
      <Footer />
    </>
  );
}
