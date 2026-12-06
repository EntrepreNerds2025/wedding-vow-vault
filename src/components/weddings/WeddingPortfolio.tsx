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

export const WeddingPortfolio = ({ heading = "Wedding Portfolio", headingLevel = "h2" }: WeddingPortfolioProps) => {
  const Heading = headingLevel;

  return (
    <>
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <Heading className="font-display text-3xl md:text-4xl text-primary text-center mb-8">{heading}</Heading>
          <div className="max-w-5xl mx-auto">
            <div className="aspect-video rounded-lg overflow-hidden shadow-xl">
              <iframe
                src="https://player.vimeo.com/video/776013593?badge=0&autopause=0&player_id=0"
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                loading="lazy"
                title="Dream Streams Wedding Portfolio Reel"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              Below are just a few examples of our live stream weddings.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              We strive to capture the moments from your wedding day that you will remember and cherish for a lifetime.
            </p>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mt-6">
              Event and memorial samples available on request.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <h3 className="font-display text-2xl md:text-3xl text-accent text-center italic mb-10">Livestream Wedding Clips</h3>
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
              <iframe
                src={`${weddingClips[0]}?badge=0&autopause=0&player_id=0`}
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                loading="lazy"
                title="Wedding Clip 1"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {weddingClips.slice(1).map((url, i) => (
                <div key={url} className="aspect-video rounded-lg overflow-hidden shadow-lg">
                  <iframe
                    src={`${url}?badge=0&autopause=0&player_id=0`}
                    className="w-full h-full"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    title={`Wedding Clip ${i + 2}`}
                  />
                </div>
              ))}
            </div>
            <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
              <iframe
                src={`${featuredClip}?badge=0&autopause=0&player_id=0`}
                className="w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                loading="lazy"
                title="Featured Wedding Clip"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
