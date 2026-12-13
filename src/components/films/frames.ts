export type Cut = "ad" | "opener" | "keepsake" | "story";
export type Script = { title: string; detail: string; story: string; closing: string };
export type Photo = HTMLImageElement | HTMLCanvasElement;
export type Reel = { cut: Cut; photos: Photo[]; script: Script; sample: boolean };
export const seconds = 12;
export const size = (cut: Cut) => (cut === "ad" ? [720, 1280] : [1280, 720]);

type Brush = CanvasRenderingContext2D;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => 1 - (1 - clamp(x)) ** 3;

// Wrap words, then shrink the whole block to fit the safe area. Keep names and URLs intact.
function caption(
  ctx: Brush,
  text: string,
  x: number,
  y: number,
  width: number,
  height: number,
  max: number,
  serif = false,
) {
  if (!text.trim()) return;
  const words = text.trim().split(/\s+/);
  let lines: string[] = [];
  let px = max;
  for (; px >= 12; px -= 2) {
    ctx.font = serif
      ? "italic 400 " + px + 'px "Instrument Serif",serif'
      : "750 " + px + 'px "DM Sans",sans-serif';
    lines = [words[0]];
    for (const word of words.slice(1)) {
      const last = lines.length - 1;
      const next = lines[last] + " " + word;
      if (ctx.measureText(next).width <= width) lines[last] = next;
      else lines.push(word);
    }
    if (lines.length * px * 1.05 <= height && lines.every((line) => ctx.measureText(line).width <= width))
      break;
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  lines.forEach((line, i) => ctx.fillText(line, x, y + (i - (lines.length - 1) / 2) * px * 1.05, width));
}

function label(ctx: Brush, text: string, x: number, y: number) {
  ctx.font = '650 22px "DM Sans", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.letterSpacing = "4px";
  ctx.fillText(text.toUpperCase(), x, y);
  ctx.letterSpacing = "0px";
}

function stage(ctx: Brush, photo: Photo, reel: Reel, shot: number, t: number) {
  const { width: w, height: h } = ctx.canvas;
  const { script, cut } = reel;
  const tall = cut === "ad";
  const lime = "#e0ff78";
  const scale = Math.max(w / photo.width, h / photo.height) * (1.03 + 0.025 * t);
  const pw = scale * photo.width,
    ph = scale * photo.height;
  const focalPoint = reel.sample && tall && shot === 1 ? 0.72 : 0.5;
  ctx.drawImage(photo, (w - pw) * focalPoint, (h - ph) * 0.38, pw, ph);
  const shade = ctx.createLinearGradient(0, 0, 0, h);
  shade.addColorStop(0, "#03081c45");
  shade.addColorStop(0.45, "#0b154251");
  shade.addColorStop(1, "#020b22fc");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, w, h);
  const x = w / 2;
  const y = h * (tall ? 0.54 : 0.51);
  const beat = Math.exp(-((t * 2) % 1) * 6);
  // Two moving banks of fine light rays sweep the stage, timed to the score.
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(x + side * w * 0.42, -60);
    ctx.rotate(side * (0.3 + 0.27 * Math.sin(t * 1.55 + shot)));
    for (let i = 0; i < 8; i++) {
      ctx.rotate(0.048 * side);
      const beam = ctx.createLinearGradient(0, 0, 0, h * 0.86);
      beam.addColorStop(0, side === 1 ? "#a5f7ff" : "#ffb4ee");
      beam.addColorStop(1, "transparent");
      ctx.fillStyle = beam;
      ctx.globalAlpha = 0.18 + 0.09 * beat;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-22, h);
      ctx.lineTo(22, h);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
  ctx.fillStyle = lime;
  const rise = shot ? 40 * (1 - ease(t * 1.8)) : 0;
  ctx.translate(0, rise);
  ctx.shadowColor = "#02051eaa";
  ctx.shadowBlur = 18;
  label(
    ctx,
    shot === 0
      ? tall
        ? "Live online"
        : "Welcome to"
      : shot === 1
        ? "Our story"
        : tall
          ? "Join us live"
          : "On air shortly",
    x,
    y - (tall ? 230 : 176),
  );
  ctx.fillStyle = "white";
  const headline = [script.title, script.story, script.closing][shot];
  caption(ctx, headline, x, y - 5, w * 0.84, tall ? 350 : 262, shot === 1 ? 108 : 134, shot === 1);
  ctx.shadowBlur = 0;
  ctx.fillStyle = lime;
  caption(
    ctx,
    shot === 0 ? script.detail : script.title,
    x,
    y + (tall ? 223 : 168),
    w * 0.82,
    80,
    tall ? 36 : 39,
  );
  const bars = tall ? 43 : 63;
  for (let i = 0; i < bars; i++) {
    const amplitude = Math.sin(i * 9.91 + t * 5) * Math.cos(i * 1.3 - t * 4);
    const height = 4 + (44 + beat * 18) * Math.abs(amplitude) * Math.sin((i / (bars - 1)) * Math.PI) ** 2;
    ctx.fillRect(x + (i - (bars - 1) / 2) * 8 - 2, y + (tall ? 325 : 264) - height * 0.5, 4, height);
  }
}

function album(ctx: Brush, photo: Photo, reel: Reel, shot: number, t: number) {
  const { script } = reel;
  // Keep the full photograph in its mount, including the edges of portrait and group shots.
  ctx.fillStyle = "#f6f0df";
  ctx.fillRect(0, 0, 1280, 720);
  const light = ctx.createLinearGradient(-180 + 70 * t, 680, 970 + 55 * t, 160);
  for (const [i, colour] of [
    "#b5a28590",
    "#fffdf4aa",
    "#ac855033",
    "#fffdfa80",
    "#e2c99e44",
    "#fffbf200",
  ].entries())
    light.addColorStop(i / 5, colour);
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 1280, 720);
  const reverse = shot === 1;
  const cx = reverse ? 933 : 347;
  const x = reverse ? 325 : 955;
  ctx.save();
  ctx.translate(cx, 360);
  ctx.rotate((reverse ? 1 : -1) * (0.064 - 0.009 * t));
  const scale = Math.min(540 / photo.width, 520 / photo.height) * (1 + t * 0.013);
  const w = scale * photo.width,
    h = scale * photo.height;
  ctx.shadowColor = "#53351844";
  ctx.shadowOffsetY = 24;
  ctx.shadowBlur = 42;
  ctx.fillStyle = "#fffefa";
  ctx.fillRect(-w / 2 - 17, -h / 2 - 17, w + 34, h + 51);
  ctx.shadowColor = "transparent";
  ctx.drawImage(photo, -w / 2, -h / 2, w, h);
  ctx.restore();
  for (let i = 0; i < 36; i++) {
    const dx = (89 * i + 8 * t) % 1280,
      dy = (75 * i + 720 - 13 * t) % 720;
    const halo = ctx.createRadialGradient(dx, dy, 0, dx, dy, 8 + (i % 9) * 3);
    halo.addColorStop(0, "#fffefa70");
    halo.addColorStop(1, "#fffefa00");
    ctx.fillStyle = halo;
    ctx.fillRect(dx - 34, dy - 34, 68, 68);
  }
  ctx.strokeStyle = "#947846";
  ctx.lineWidth = 1.7;
  ctx.save();
  ctx.translate(x, 141);
  ctx.rotate(t * 0.065);
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.beginPath();
    ctx.ellipse(0, -16, 8, 18, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = "#70562f";
  label(ctx, ["In loving memory", "We remember", "With love"][shot], x, 221);
  ctx.fillStyle = "#313d32";
  caption(
    ctx,
    [script.title, script.story, script.closing][shot],
    x,
    371,
    525,
    231,
    shot === 0 ? 115 : 78,
    true,
  );
  ctx.fillStyle = "#70562f";
  ctx.fillRect(x - 43, 521, 86, 2);
  caption(ctx, shot === 0 ? script.detail : script.title, x, 582, 515, 78, 29);
}

// The wedding storyboard uses three panels from one contact sheet. For a personal
// draft, give the couple's own photographs the entire right side without cropping.
function wedding(ctx: Brush, photo: Photo, reel: Reel, shot: number, t: number) {
  const { script, sample } = reel;
  const gold = "#ffcf98";
  ctx.fillStyle = "#18121a";
  ctx.fillRect(0, 0, 1280, 720);
  if (sample) {
    const [top, bottom] = [
      [0, 555],
      [558, 1147],
      [1151, 1671],
    ][shot];
    const h = (photo.width * 9) / 16;
    const scale = Math.max(1, h / (bottom - top));
    const height = h / scale;
    const y = top + (bottom - top - height) * (shot === 1 ? 0.75 : 0.34);
    ctx.drawImage(photo, 0, y, photo.width, height, 0, 0, 1280, 720);
  } else {
    const scale = Math.min(672 / photo.width, 612 / photo.height);
    const w = photo.width * scale,
      h = photo.height * scale;
    ctx.fillStyle = "#f5e3c6";
    ctx.fillRect(881 - w / 2 - 6, 360 - h / 2 - 6, w + 12, h + 12);
    ctx.drawImage(photo, 881 - w / 2, 360 - h / 2, w, h);
  }

  const shade = ctx.createLinearGradient(0, 0, 760, 0);
  shade.addColorStop(0, "#0a0815e8");
  shade.addColorStop(0.56, "#0e0c16a1");
  shade.addColorStop(1, "#160f1500");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 1280, 720);

  // Atmospheric layers move independently of the stills, with rain on the first
  // frame and a soft pool of light that travels across the skyline and dance floor.
  if (sample && shot === 0) {
    ctx.strokeStyle = "#e9f8ff66";
    for (let i = 1; i < 115; i++) {
      const depth = (i % 7) / 7;
      const y = ((i * 97 + t * (260 + depth * 400)) % 780) - 40;
      const x = (i * 173 + 1280 - 27 * t) % 1280;
      if (x > 545 && x < 1190 && y < 540) continue;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 1, y + 7 + depth * 17);
      ctx.lineWidth = 0.55 + depth;
      ctx.stroke();
    }
  } else {
    const x = 815 + Math.sin(0.6 * t) * 132;
    const glow = ctx.createRadialGradient(x, shot === 1 ? 355 : 77, 0, x, shot === 1 ? 355 : 77, 380);
    glow.addColorStop(0, "#ffc07b38");
    glow.addColorStop(1, "#f7bc6d00");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1280, 720);
    for (let i = 0; i < 30; i++) {
      ctx.beginPath();
      ctx.fillStyle = "rgba(255,220,160," + (0.13 + 0.12 * Math.sin(t + i)) + ")";
      ctx.arc((83 * i + 15 * t) % 1280, (157 * i + 720 - 16 * t) % 720, 1 + (i % 5), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const x = 286;
  ctx.fillStyle = gold;
  label(ctx, ["How we met", "When we knew", "Our wedding"][shot], x, 146);
  ctx.lineWidth = 1.7;
  ctx.strokeStyle = gold;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(x + side * 9, 210, 15, 0, Math.PI * 2 * ease(0.38 + t * 0.62));
    ctx.stroke();
  }
  ctx.fillStyle = "#fff9f1";
  const first = shot === 0;
  const words = [script.detail, script.story, script.closing][shot];
  const rise = 15 * (1 - ease(t / 0.95));
  caption(ctx, first ? script.title : words, x, 346 + rise, 454, 185, first ? 100 : 72, true);
  const half = 28 + 44 * ease(t * 0.68);
  ctx.fillStyle = gold;
  ctx.fillRect(x - half, 473, half * 2, 1.3);
  ctx.fillStyle = "#fff4e4";
  caption(ctx, first ? words : script.title, x, 556 + rise, 428, 114, first ? 36 : 47, !first);
}

// Playback, scrubbing and downloaded frames share one clock and composition.
export function drawFrame(ctx: Brush, reel: Reel, elapsed: number) {
  const shot = Math.min(2, Math.floor(elapsed / 4));
  const time = elapsed - 4 * shot;
  const family = reel.cut === "keepsake";
  function draw(index: number, t: number) {
    const photo = reel.photos[index % reel.photos.length];
    ctx.save();
    if (reel.cut === "story") wedding(ctx, photo, reel, index, t);
    else if (family) album(ctx, photo, reel, index, t);
    else stage(ctx, photo, reel, index, t);
    ctx.restore();
  }
  const duration = family || reel.cut === "story" ? 0.85 : 0.38;
  if (shot && time < duration) {
    draw(shot - 1, time + 4);
    ctx.save();
    if (family || reel.cut === "story") ctx.globalAlpha = (1 - Math.cos((time / duration) * Math.PI)) / 2;
    else {
      const { width: w, height: h } = ctx.canvas;
      const edge = ease(time / duration) * (w + h * 0.22);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(edge, 0);
      ctx.lineTo(edge - h * 0.22, h);
      ctx.lineTo(0, h);
      ctx.clip();
    }
    draw(shot, time);
    ctx.restore();
  } else draw(shot, time);
}
