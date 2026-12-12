import { useRef, useState } from "react";
import { Copy, FilePenLine, X } from "lucide-react";
import { offerCopy, Scenario, Source, sources } from "@/lib/revenue";
import { scenes } from "./scenes";

const names = { live: "Live ticket", replay: "Replay", sponsor: "Sponsor pitch" };

export function OfferDrawer({ scenario }: { scenario: Scenario }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const preview = useRef<HTMLTextAreaElement>(null);
  const [selected, setSelected] = useState<Source>("live");
  const [title, setTitle] = useState("");
  const [notice, setNotice] = useState("");
  const options = sources.filter((s) => scenario[s].on);
  const active = options.includes(selected) ? selected : options[0];
  if (!active) return null;
  const copy = offerCopy(scenario, active, title);
  async function copyOffer() {
    try {
      await navigator.clipboard.writeText(copy);
      setNotice("Copied to clipboard.");
    } catch {
      preview.current.focus();
      preview.current.select();
      setNotice("Copy the selected text to use it.");
    }
  }
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          setNotice("");
          dialog.current.showModal();
        }}
      >
        <FilePenLine size={16} />
        Draft sales copy
      </button>
      <dialog
        ref={dialog}
        className="offer-drawer"
        aria-labelledby="offer-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="offer-inner">
          <div className="offer-image">
            <img src={scenes.corporate.image} alt="" />
            <button
              type="button"
              className="disc"
              aria-label="Close sales copy"
              onClick={() => dialog.current.close()}
            >
              <X size={20} />
            </button>
            <span className="kicker">Sample offer · CAD</span>
            <h2 className="display" id="offer-title">
              Draft sales <em>copy.</em>
            </h2>
          </div>
          <div className="offer-fields">
            <label>
              Event name
              <input
                autoComplete="off"
                maxLength={90}
                placeholder="Community Summit"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setNotice("");
                }}
              />
            </label>
            <div role="group" aria-label="Offer type">
              {options.map((s) => (
                <button
                  key={s}
                  aria-pressed={s === active}
                  onClick={() => {
                    setSelected(s);
                    setNotice("");
                  }}
                >
                  {names[s]}
                </button>
              ))}
            </div>
            <textarea key={active} ref={preview} rows={7} readOnly aria-label="Draft copy" value={copy} />
            <p>
              Based on the prices you entered. Check the terms, permissions and links before sharing. Nothing is
              posted or sent.
            </p>
            <button className="pill dark" type="button" onClick={copyOffer}>
              Copy draft <Copy size={17} />
            </button>
            <p role="status">{notice}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
