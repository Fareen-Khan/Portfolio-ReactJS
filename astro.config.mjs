// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import markdoc from "@astrojs/markdoc";
import keystatic from "@keystatic/astro";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Everything is prerendered except the Keystatic admin UI and its API route
// (`prerender = false`, injected by the keystatic integration), which the Vercel
// adapter turns into a serverless function. Draft notes/posts are never built in
// production (getStaticPaths skips them), so they can't reach the sitemap.
export default defineConfig({
  site: "https://fareenkhan.vercel.app",
  adapter: vercel(),
  integrations: [
    react(),
    mdx(),
    markdoc(),
    keystatic(),
    sitemap({ filter: (page) => !page.endsWith("/404/") && !page.includes("/keystatic") }),
  ],
  image: { domains: ["i.imgur.com"] },
  // The Keystatic admin bundle (only loaded on /keystatic) is several MB; silence the size warning for it.
  vite: { plugins: [tailwindcss()], build: { chunkSizeWarningLimit: 6000 } },
});
