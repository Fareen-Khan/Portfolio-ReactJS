import { defineMarkdocConfig } from "@astrojs/markdoc/config";
import shiki from "@astrojs/markdoc/shiki";

// Match the syntax highlighting used by the MDX case studies (Astro's default Shiki theme).
export default defineMarkdocConfig({
  extends: [shiki()],
});
