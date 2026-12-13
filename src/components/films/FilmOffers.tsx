import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import concert from "@/assets/additional/concerts.webp";
import lights from "@/assets/funeral/download.webp";
import { filmExtras } from "@/lib/coverage";
import "./offers.css";

type Occasion = keyof typeof filmExtras;
const products: Occasion[] = ["corporate", "funerals"];

export function FilmOffers({ only }: { only?: Occasion }) {
  return (
    <section className="wrap film-offers" aria-label="Optional film add-ons">
      {(only ? [only] : products).map((service) => {
        const family = service === "funerals";
        const product = filmExtras[service];
        return (
          <Link className="film-offer" key={service} to={"/films?service=" + service}>
            <img src={family ? lights : concert} alt="" loading="lazy" />
            <div className="kicker">{family ? "After the service" : "Before you go live"} · Add-on</div>
            <div>
              <h2 className="display">{product.title}</h2>
              <p>{product.note}</p>
              <span className="quiet">
                <span className="disc">
                  <Play size={14} fill="currentColor" />
                </span>
                Try the sample film
              </span>
            </div>
          </Link>
        );
      })}
    </section>
  );
}
