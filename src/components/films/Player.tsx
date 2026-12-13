import { useEffect, useRef, useState } from "react";
import { Download, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { drawFrame, Reel, seconds, size } from "./frames";
import keepsake from "@/assets/films/keepsake.m4a";
import weddingScore from "@/assets/films/dream-story.m4a";
import pulse from "@/assets/films/pulse.m4a";

type Props = {
  reel: Reel;
  seek: { time: number };
  name: string;
};

export default function Player({ reel, seek, name }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const music = useRef<HTMLAudioElement>(null);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(true);
  const [notice, setNotice] = useState("");
  const [download, setDownload] = useState("");
  const [percent, setPercent] = useState<number | null>(null);
  const job = useRef<AbortController | null>(null);
  const [width, height] = size(reel.cut);
  const score = reel.cut === "story" ? weddingScore : reel.cut === "keepsake" ? keepsake : pulse;
  const ready = reel.photos.length > 0;
  const clock = useRef(0);
  const [supported, setSupported] = useState<boolean | null>(null);

  function jump(t: number) {
    music.current.pause();
    setPlaying(false);
    setTime(t);
    clock.current = t;
  }

  function startMusic() {
    const el = music.current;
    if (el.readyState > 0) el.currentTime = clock.current;
    el.play().catch(() => {
      if (music.current === el && el.error)
        setNotice("Audio preview unavailable here. You can still play the pictures.");
    });
  }

  function togglePlay() {
    if (playing) return jump(time);
    if (time >= seconds) jump(0);
    if (sound) startMusic();
    setPlaying(true);
  }

  useEffect(() => {
    let alive = true;
    if (!window.VideoEncoder) setSupported(false);
    else
      VideoEncoder.isConfigSupported({
        codec: "avc1.42001f",
        width,
        height,
        bitrate: 4_000_000,
        framerate: 24,
      })
        .then((value) => {
          if (alive) setSupported(Boolean(value.supported));
        })
        .catch(() => {
          if (alive) setSupported(false);
        });
    return () => {
      alive = false;
    };
  }, [width, height]);

  useEffect(() => {
    jump(seek.time);
  }, [seek]);
  useEffect(() => {
    const audio = music.current;
    function pauseHidden() {
      if (document.hidden) jump(clock.current);
    }
    document.addEventListener("visibilitychange", pauseHidden);
    return () => {
      document.removeEventListener("visibilitychange", pauseHidden);
      audio.pause();
    };
  }, []);

  useEffect(() => {
    setPercent(null);
    setDownload("");
    setNotice("");
    return () => {
      job.current?.abort();
    };
  }, [reel, sound]);
  useEffect(
    () => () => {
      if (download) URL.revokeObjectURL(download);
    },
    [download],
  );

  useEffect(() => {
    if (!playing) return;
    let id: number;
    const audio = music.current;
    const start = performance.now() - clock.current * 1000;
    function tick(now: number) {
      const t = Math.max(0, Math.min(seconds, (now - start) / 1000));
      clock.current = t;
      setTime(t);
      if (t < seconds) id = requestAnimationFrame(tick);
      else {
        setPlaying(false);
        audio.pause();
      }
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing]);

  useEffect(() => {
    if (ready) drawFrame(canvas.current.getContext("2d", { alpha: false }), reel, time);
  }, [ready, reel, time]);

  async function createVideo() {
    jump(time);
    const task = new AbortController();
    job.current = task;
    setNotice("");
    setPercent(0);
    try {
      const { makeMovie } = await import("./encode");
      task.signal.throwIfAborted();
      const movie = await makeMovie(reel, sound ? score : "", task.signal, (p) => {
        if (!task.signal.aborted) setPercent(p);
      });
      if (!task.signal.aborted) setDownload(URL.createObjectURL(movie));
    } catch {
      if (!task.signal.aborted)
        setNotice("Couldn’t create this MP4. Try again in a current desktop Chrome browser.");
    } finally {
      if (job.current === task) setPercent(null);
    }
  }

  return (
    <div className="cut-player">
      <audio ref={music} src={score} preload="auto" />
      <button
        className={"cut-screen " + reel.cut}
        onClick={togglePlay}
        aria-label={playing ? "Pause film" : "Play film"}
        disabled={!ready}
      >
        <canvas ref={canvas} width={width} height={height} />
        {!ready && <span>Preparing film…</span>}
      </button>
      <div className="cut-controls">
        <button onClick={togglePlay} disabled={!ready} aria-label={playing ? "Pause" : "Play"}>
          {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
        </button>
        <input
          type="range"
          aria-label="Film timeline"
          min={0}
          max={seconds}
          step={0.05}
          value={time}
          aria-valuetext={time.toFixed(1) + " seconds"}
          onChange={(event) => jump(Number(event.target.value))}
        />
        <span>0:{String(Math.floor(time)).padStart(2, "0")} / 0:12</span>
        <button
          aria-label={sound ? "Mute soundtrack" : "Enable soundtrack"}
          onClick={() => {
            if (sound) music.current.pause();
            else if (playing) startMusic();
            setSound(!sound);
          }}
        >
          {sound ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
      </div>
      <div className="cut-output">
        <span>
          {width} × {height} · {sound ? "With music" : "Silent"}
        </span>
        {supported === false ? (
          <button
            className="quiet"
            disabled={!ready}
            onClick={() => {
              const anchor = document.createElement("a");
              anchor.download = name + ".png";
              anchor.href = canvas.current.toDataURL();
              anchor.click();
            }}
          >
            Save frame <Download size={16} />
          </button>
        ) : percent !== null ? (
          <button className="quiet" onClick={() => job.current?.abort()} aria-label="Cancel export">
            Creating {percent}% <X size={17} />
          </button>
        ) : download ? (
          <a className="quiet" href={download} download={name + ".mp4"}>
            Save MP4 <Download size={16} />
          </a>
        ) : (
          <button className="quiet" onClick={createVideo} disabled={!ready || !supported}>
            Create MP4 <Download size={16} />
          </button>
        )}
      </div>
      <p role="status" className="cut-notice">
        {!ready
          ? ""
          : supported === false
            ? "For MP4 export, use Chrome or Safari with H.264 video encoding. You can save a still here."
            : notice || (download ? "Your video is ready to save. Editing the film clears this export." : "")}
      </p>
      <p className="sr-only">{Object.values(reel.script).join(". ")}</p>
    </div>
  );
}
