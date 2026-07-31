import { defineConfig } from "vite";
import fs from "node:fs";
import path from "path";

const port = Number(process.env.PORT ?? "25739");
const basePath = process.env.BASE_PATH ?? "/";
const legacyScriptPath = path.resolve(import.meta.dirname, "script.js");

export default defineConfig({
  base: basePath,
  root: path.resolve(import.meta.dirname),
  plugins: [
    {
      name: "copy-legacy-script",
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "script.js",
          source: fs.readFileSync(legacyScriptPath, "utf8"),
        });
      },
    },
  ],
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    port,
    strictPort: true,
    host: "0.0.0.0",
    allowedHosts: true,
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
