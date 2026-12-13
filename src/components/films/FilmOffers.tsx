import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import concert from "@/assets/additional/concerts.webp";
import lights from "@/assets/funeral/download.webp";
import umbrella from "@/assets/films/umbrella.webp";
import { filmExtras, money, Service } from "@/lib/coverage";
import "./offers.css";

const posters = {
  corporate: { image: concert, timing: "Before you go live" },
  weddings: { image: umbrella, timing: "Before the vows" },
  funerals: { image: lights, timing: "After the service" },
};
const lineup: Service[] = ["corporate", "weddings", "funerals"];

export function FilmOffers({ only }: { only?: Service }) {
  return (
    <section className="wrap film-offers" aria-label="Optional AI film add-ons">
      {(only ? [only] : lineup).map((service) => {
        const product = filmExtras[service];
        const { image, timing } = posters[service];
        return (
          <Link className={"film-offer film-" + service} key={service} to={"/films?service=" + service}>
            <img src={image} alt="" loading="lazy" />
            <div className="kicker">
              {timing} · {"price" in product ? money(product.price) + " CAD" : "By quote"}
            </div>
            <div>
              <h2 className="display">{product.title}</h2>
              <p>{product.note}</p>
              <span className="quiet">
                <span className="disc">
                  <Play size={14} fill="currentColor" />
                </span>
                Preview the story
              </span>
            </div>
          </Link>
        );
      })}
    </section>
  );
}
