import { Play } from "lucide-react";
import { useState } from "react";

export function Film({ id, title, poster }: { id: string; title: string; poster: string }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="film">
      {play ? (
        <iframe
          title={title}
          src={"https://player.vimeo.com/video/" + id + "?autoplay=1&dnt=1&title=0&byline=0&portrait=0"}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" aria-label={"Play " + title} onClick={() => setPlay(true)}>
          <img alt="" loading="lazy" src={poster} />
          <span className="disc">
            <Play fill="currentColor" />
          </span>
        </button>
      )}
    </div>
  );
}
