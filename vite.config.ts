import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { writeStaticHeads } from "./scripts/prerender-head";
import { checkBlogContent, writeBlogPages } from "./scripts/prerender-blog";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    {
      // Fails the build on invalid blog frontmatter or broken internal links in posts.
      name: "blog-content-check",
      apply: "build" as const,
      buildStart() {
        checkBlogContent(__dirname);
      },
    },
    {
      name: "static-route-head-metadata",
      closeBundle: async () => {
        const dist = path.resolve(__dirname, "dist");
        // Blog pages read the untouched index.html shell, so they run before the route heads.
        await writeBlogPages(dist, __dirname);
        await writeStaticHeads(dist);
      },
    },
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
