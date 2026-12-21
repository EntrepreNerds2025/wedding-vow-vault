import { Film } from "@/components/studio/Film";

const films = [
  {
    id: "776013593",
    title: "Wedding reel",
    poster: "https://i.vimeocdn.com/video/1557163553-22d19223e301cd3ad3041ae9959a4b10593808e838e5590ef08f7a340d9b5f59-d_1280?region=us",
  },
  {
    id: "924622427",
    title: "Breanne and Michael wedding livestream",
    poster: "https://i.vimeocdn.com/video/1817656932-ef061e755ad17639e2da7f8b1ce6a47ff902ac26c5326d26553510cd8bb5adc3-d_1280?region=us",
  },
  {
    id: "925499418",
    title: "Tanis wedding clip",
    poster: "https://i.vimeocdn.com/video/1819228424-6e459203ec1cb69970be2f61bb5215746fab0bd204e888f627fc9960289bd45e-d_1280?region=us",
  },
  {
    id: "925504493",
    title: "Erik and Laura dancing",
    poster: "https://i.vimeocdn.com/video/1819214482-30f38e06e4c9ab2f088cb22bc15328b452365cfe85b4271358f52c19662201eb-d_1280?region=us",
  },
  {
    id: "787014238",
    title: "Zion speaking to remote guests",
    poster: "https://i.vimeocdn.com/video/1582205090-99ff1fcab03bba6dd4a8baa906b8cdc9eb3422f8a6182d88ada1cde9ae33cbf9-d_1280?region=us",
  },
  {
    id: "925499861",
    title: "Octavia wedding clip",
    poster: "https://i.vimeocdn.com/video/1819194517-41f8b00fb650f4f8fbe949e84d6beb3113907a76ff3100501577bcd179451159-d_1280?region=us",
  },
  {
    id: "787013891",
    title: "Edna and James dancing",
    poster: "https://i.vimeocdn.com/video/1582204419-3b5155c5698cc472aa45b7bded818788a86a83d2fdbf795f9c2ae6243094e40f-d_1280?region=us",
  },
  {
    id: "925496463",
    title: "Stephanie and Amit wedding clip",
    poster: "https://i.vimeocdn.com/video/1819223343-14e1ba93e8f764c9cc02df4682c31b28094e99353692e2adf4d5a69d552d8ec0-d_1280?region=us",
  },
  {
    id: "787013844",
    title: "Beth's parents",
    poster: "https://i.vimeocdn.com/video/1582204089-b5e44afddae5dcb6fdeb45c1a1b0feadebeefd43e0300af81a8895b022e7600e-d_1280?region=us",
  },
  {
    id: "925498784",
    title: "Raha wedding clip",
    poster: "https://i.vimeocdn.com/video/1819192437-f35b0f30f83e4bfc0a9db3f73e4f2b2c9b704d2ad7110b7d4dd02cd3492fe905-d_1280?region=us",
  },
];

interface WeddingPortfolioProps {
  heading?: string;
  headingLevel?: "h1" | "h2";
}

export const WeddingPortfolio = ({
  heading = "Wedding Portfolio",
  headingLevel = "h2",
}: WeddingPortfolioProps) => {
  const Heading = headingLevel;

  return (
    <section className="showcase section" id="portfolio">
      <div className="wrap">
        <div className="kicker">
          <i className="dash" />
          Wedding films
        </div>
        <Heading className="display">{heading}</Heading>
        <div className="film-masonry">
          {films.map(({ id, title, poster }, index) => (
            <div className={`film-masonry-item shape-${index % 4}`} key={id}>
              <Film id={id} title={title} poster={poster} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
