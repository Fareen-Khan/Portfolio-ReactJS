// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Draft notes are never built in production (getStaticPaths skips them), so they
// can't reach the sitemap.
export default defineConfig({
  site: "https://fareenkhan.vercel.app",
  integrations: [react(), mdx(), sitemap({ filter: (page) => !page.endsWith("/404/") })],
  image: { domains: ["i.imgur.com"] },
  vite: { plugins: [tailwindcss()] },
});
