import {
  BufferSource,
  BufferTarget,
  CanvasSource,
  EncodedAudioPacketSource,
  EncodedPacketSink,
  Input,
  MP4,
  Mp4OutputFormat,
  Output,
} from "mediabunny";
import { drawFrame, Reel, seconds, size } from "./frames";

// Copy the original AAC score without depending on the browser having an AAC encoder.
async function addScore(audio: EncodedAudioPacketSource, url: string, signal: AbortSignal) {
  const bytes = url.startsWith("data:")
    ? Uint8Array.from(atob(url.split(",")[1]), (char) => char.charCodeAt(0))
    : new Uint8Array(await (await fetch(url, { signal })).arrayBuffer());
  const input = new Input({ formats: [MP4], source: new BufferSource(bytes) });
  try {
    const track = await input.getPrimaryAudioTrack();
    const decoderConfig = await track.getDecoderConfig();
    for await (const packet of new EncodedPacketSink(track).packets()) {
      signal.throwIfAborted();
      if (packet.timestamp >= 0 && packet.timestamp < seconds) await audio.add(packet, { decoderConfig });
    }
    audio.close();
  } finally {
    input.dispose();
  }
}

export async function makeMovie(
  reel: Reel,
  score: string,
  signal: AbortSignal,
  progress: (n: number) => void,
) {
  const canvas = document.createElement("canvas");
  [canvas.width, canvas.height] = size(reel.cut);
  const context = canvas.getContext("2d", { alpha: false });
  const fps = 24;
  const output = new Output({
    format: new Mp4OutputFormat({ fastStart: "in-memory" }),
    target: new BufferTarget(),
  });
  const video = new CanvasSource(canvas, { codec: "avc", bitrate: 4_000_000 });
  output.addVideoTrack(video, { frameRate: fps });
  const audio = score ? new EncodedAudioPacketSource("aac") : null;
  if (audio) output.addAudioTrack(audio);
  try {
    await output.start();
    if (audio) await addScore(audio, score, signal);
    for (let i = 0; i < seconds * fps; i++) {
      signal.throwIfAborted();
      drawFrame(context, reel, i / fps);
      await video.add(i / fps, 1 / fps);
      if (i % 6 === 0) progress(Math.round((i * 100) / (seconds * fps)));
    }
    await output.finalize();
    return new Blob([output.target.buffer], { type: "video/mp4" });
  } finally {
    if (output.state === "started") await output.cancel();
    canvas.width = 0;
  }
}
