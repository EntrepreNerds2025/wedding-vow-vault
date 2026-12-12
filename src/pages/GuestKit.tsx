/// <reference lib="es2022.intl" />
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { CalendarPlus, Copy } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { guestTime, calendar, viewingLink, torontoInstants } from "@/lib/invitation";
import audience from "@/assets/pricing/hero-4.webp";

const toronto = "America/Toronto";
const zones = Array.from(
  new Set([
    Intl.DateTimeFormat().resolvedOptions().timeZone,
    toronto,
    "America/Vancouver",
    "America/Jamaica",
    "America/New_York",
    "Europe/London",
    "Africa/Accra",
    "Africa/Lagos",
    "Asia/Kolkata",
    "Asia/Manila",
    "Australia/Sydney",
    ...(Intl.supportedValuesOf?.("timeZone") ?? []),
  ]),
);

export default function GuestKit() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState(60);
  const [late, setLate] = useState(false);
  const [zone, setZone] = useState(zones[0]);
  const [link, setLink] = useState("");
  const [result, setResult] = useState("");
  const times = torontoInstants(date, time);
  const start = times[late && times.length === 2 ? 1 : 0];
  const url = viewingLink(link);
  const ready = Boolean(title.trim() && start && url);
  const lines = [
    title.trim() || "Your event",
    start ? guestTime(start, toronto) + " · Toronto" : "Choose a date and time",
    start && zone !== toronto ? guestTime(start, zone) + " · " + zone.split("/").pop().replace(/_/g, " ") : "",
    url ? "Watch online · " + url : "",
    "Please join a few minutes early and keep this link private.",
  ].filter(Boolean);
  async function copy() {
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setResult("Copied invitation");
    } catch {
      setResult("Select and copy the invitation above.");
    }
  }
  function save() {
    const file = new Blob([calendar(title.trim(), start, duration, url)], {
      type: "text/calendar;charset=utf-8",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = "dream-streams.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }
  return (
    <>
      <Helmet>
        <title>Guest Invitations | Dream Streams</title>
        <link rel="canonical" href="https://dreamstreams.ca/guest-kit" />
        <meta
          name="description"
          content="Turn your livestream link into a private invitation with Toronto and guest times and a calendar file."
        />
      </Helmet>
      <Header />
      <main className="tool wrap">
        <div className="tool-heading">
          <div className="kicker">
            <i className="dash" />
            Guest invitations
          </div>
          <h1 className="display">
            Invite your <em>guests.</em>
          </h1>
          <p className="lead">
            Already have a viewing link? Make a private invitation to send yourself. Your details stay in this tab
            until you copy or download them.
          </p>
        </div>
        <div className="workbench" onChange={() => setResult("")}>
          <div className="settings guest-fields">
            <label>
              Event name
              <input
                maxLength={140}
                autoComplete="off"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Opening keynote"
              />
            </label>
            <div>
              <label>
                Date in Toronto
                <input
                  type="date"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setLate(false);
                  }}
                />
              </label>
              <label>
                Toronto time
                <input
                  type="time"
                  value={time}
                  onChange={(e) => {
                    setTime(e.target.value);
                    setLate(false);
                  }}
                />
              </label>
            </div>
            {date && time && !start && (
              <p role="alert">That time falls in the daylight saving gap. Choose another time.</p>
            )}
            {times.length === 2 && (
              <label>
                That hour occurs twice
                <select value={late ? "EST" : "EDT"} onChange={(e) => setLate(e.target.value === "EST")}>
                  <option>EDT</option>
                  <option>EST</option>
                </select>
              </label>
            )}
            <label>
              Calendar duration
              <select value={duration} onChange={(e) => setDuration(+e.target.value)}>
                {[30, 45, 60, 90, 120, 180, 240, 300, 360, 420, 480].map((x) => (
                  <option key={x} value={x}>
                    {x} minutes
                  </option>
                ))}
              </select>
            </label>
            <label>
              Guest time zone
              <select value={zone} onChange={(e) => setZone(e.target.value)}>
                {zones.map((x) => (
                  <option key={x} value={x}>
                    {x.replace(/_/g, " ")}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Viewing link
              <input
                type="url"
                autoComplete="off"
                placeholder="https://"
                value={link}
                onChange={(e) => setLink(e.target.value)}
              />
            </label>
            {link && !url && <p role="alert">Use a complete https link without a username or password.</p>}
          </div>
          <div className="brief invitation">
            <div className="brief-head">
              <img alt="" src={audience} />
              <div className="kicker">Dream Streams · Invitation</div>
            </div>
            <div className="brief-body">
              <h2>{lines[0]}</h2>
              {lines.slice(1).map((x) => (
                <p key={x}>{x}</p>
              ))}
              <button type="button" disabled={!ready} className="pill" onClick={copy}>
                Copy invitation <Copy size={17} />
              </button>
              <button type="button" disabled={!ready} className="quiet" onClick={save}>
                Download calendar file <CalendarPlus size={17} />
              </button>
              <p role="status">{result}</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
