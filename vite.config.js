import { resolve } from "node:path";
import { defineConfig } from "vite";

// Same setup as tommarler-site: plain HTML pages, styles in src/style.css, static output in dist/.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        capabilityStatement: resolve(__dirname, "capability-statement.html"),
      },
    },
  },
});
