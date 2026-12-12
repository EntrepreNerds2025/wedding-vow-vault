import { useState } from "react";
import { Film } from "@/components/studio/Film";
import poster from "@/assets/pricing/bronze.webp";

const weddingClips = [
  "https://player.vimeo.com/video/925504493",
  "https://player.vimeo.com/video/787014238",
  "https://player.vimeo.com/video/925499861",
  "https://player.vimeo.com/video/787013891",
  "https://player.vimeo.com/video/925496463",
  "https://player.vimeo.com/video/787013844",
  "https://player.vimeo.com/video/925498784",
];

const featuredClip = "https://player.vimeo.com/video/925499418";

interface WeddingPortfolioProps {
  heading?: string;
  headingLevel?: "h1" | "h2";
}

export const WeddingPortfolio = ({
  heading = "Wedding Portfolio",
  headingLevel = "h2",
}: WeddingPortfolioProps) => {
  const Heading = headingLevel;

  const films = [
    { id: "776013593", title: "Portfolio reel" },
    { id: "924622427", title: "Gold package" },
    { id: featuredClip.split("/").pop(), title: "Featured wedding" },
    ...weddingClips.map((url, i) => ({ id: url.split("/").pop(), title: "Clip " + (i + 1) })),
  ];
  const [active, setActive] = useState(0);
  const current = films[active];
  return (
    <section className="showcase section" id="portfolio">
      <div className="wrap">
        <div className="kicker">
          <i className="dash" />
          Wedding films
        </div>
        <Heading className="display">{heading}</Heading>
        <div className="library">
          <Film key={current.id} id={current.id} title={current.title} poster={poster} />
          <div className="film-picker">
            {films.map(({ id, title }, i) => (
              <button type="button" key={id} aria-pressed={active === i} onClick={() => setActive(i)}>
                {title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
