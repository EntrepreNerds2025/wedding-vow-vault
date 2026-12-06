import { Link } from "react-router-dom";
import { PROOF_REEL_VIMEO_ID } from "@/lib/site-config";

type ProofReelProps = {
  /** Override for tests; defaults to the value in site-config. */
  vimeoId?: string;
};

export const ProofReel = ({ vimeoId = PROOF_REEL_VIMEO_ID }: ProofReelProps) => {
  const id = vimeoId.trim();

  if (!id) {
    return (
      <div className="max-w-xl mx-auto text-center bg-secondary rounded-xl p-8 shadow-sm">
        <p className="font-display text-xl text-primary mb-3">A sample reel is available on request.</p>
        <Link to="/contact/corporate" className="font-body text-accent hover:underline">
          Ask for the reel
        </Link>
      </div>
    );
  }

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-accent hidden md:block" />
      <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-accent hidden md:block" />
      <div className="aspect-video rounded-lg overflow-hidden shadow-2xl bg-primary/10">
        <iframe
          src={`https://player.vimeo.com/video/${encodeURIComponent(id)}?title=0&byline=0&portrait=0`}
          className="w-full h-full"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title="Dream Streams corporate and community events sample reel"
        />
      </div>
    </div>
  );
};
