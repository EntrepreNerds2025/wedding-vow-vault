import type { Service } from "@/lib/coverage";
import umbrella from "@/assets/films/umbrella.webp";
import concert from "@/assets/additional/concerts.webp";
import speaker from "@/assets/additional/banner.webp";
import grandma from "@/assets/funeral/grandma-names-we-love-jpg.webp";
import lights from "@/assets/funeral/download.webp";

async function load(url: string) {
  const image = new Image();
  image.src = url;
  await image.decode();
  return image;
}

export async function samplePhotos(service: Service) {
  if (service === "weddings") return [await load(umbrella)];
  const [first, second] = await Promise.all(
    (service === "funerals" ? [grandma, lights] : [concert, speaker]).map(load),
  );
  return [first, second, first];
}

// Discard the original file and metadata once we've drawn a bounded copy into memory.
export async function localPhotos(files: File[]) {
  if (files.length > 3) throw Error("Choose up to three photos.");
  const photos: HTMLCanvasElement[] = [];
  for (const file of files) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 12 * 1024 * 1024)
      throw Error("Use JPG, PNG or WebP photos up to 12 MB each.");
    const url = URL.createObjectURL(file);
    try {
      const image = await load(url);
      const scale = Math.min(1, 1800 / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      photos.push(canvas);
    } catch {
      throw Error("We couldn’t open that photo. Try another JPG, PNG or WebP.");
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  return photos;
}
