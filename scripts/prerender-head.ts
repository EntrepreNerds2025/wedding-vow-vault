import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { applyHeadMetadata, routeHeads } from "./static-head";

export async function writeStaticHeads(distDir = path.resolve("dist")): Promise<void> {
  const shell = await readFile(path.join(distDir, "index.html"), "utf8");

  for (const route of Object.keys(routeHeads)) {
    const outputPath = route === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, route.slice(1), "index.html");

    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, applyHeadMetadata(shell, route));
  }

  console.log(`Static search metadata written for ${Object.keys(routeHeads).length} routes.`);
}
