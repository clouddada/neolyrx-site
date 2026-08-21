import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/**
 * GitHub Pages is a static-file host. Keep this configuration separate from
 * Vinext so the existing Node/ECS deployment remains available unchanged.
 */
export default defineConfig({
  root: resolve(__dirname, "static-pages"),
  // Relative URLs keep both the temporary project Pages address and the
  // eventual custom-domain address working without separate deployments.
  base: "./",
  publicDir: resolve(__dirname, "public"),
  plugins: [react()],
  build: {
    outDir: resolve(__dirname, "dist-pages"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "static-pages/index.html"),
        privacy: resolve(__dirname, "static-pages/privacy/index.html"),
      },
    },
  },
});
