import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";

const root = resolve(import.meta.dirname, "..");
const files = {
  "earth_atmos_2048.jpg": "public/vendor/textures/earth_atmos_2048.jpg",
  "earth_lights_2048.png": "public/vendor/textures/earth_lights_2048.png",
  "countries-110m.json": "public/vendor/data/countries-110m.json",
  "topojson-client.min.js": "public/lib/topojson-client.min.js",
  "font-license.txt": "public/fonts/OFL.txt",
};

/**
 * Builds a folder of plain files that works in any subfolder, loads nothing
 * from other websites and runs under a policy of default-src 'self'.
 */
export default defineConfig({
  root: import.meta.dirname,
  base: "./",
  publicDir: false,
  plugins: [
    {
      name: "local-files",
      enforce: "pre",
      transform(source, id) {
        if (!id.includes("/src/")) return;
        let code = source;
        for (const name of Object.keys(files))
          code = code.replace(
            new RegExp(`https://[^"\`\\s]*/${name.replaceAll(".", "\\.")}`, "g"),
            `./assets/${name}`,
          );
        // A strict page policy refuses workers made from a Blob.
        if (id.endsWith("/ChoroplethRenderer.ts"))
          code = code.replace("URL.createObjectURL(blob)", '"./assets/boundaries-worker.js"');
        return code === source ? undefined : { code, map: null };
      },
      writeBundle({ dir }) {
        const assets = resolve(dir!, "assets");
        mkdirSync(assets, { recursive: true });
        for (const [name, path] of Object.entries(files))
          copyFileSync(resolve(root, path), resolve(assets, name));
        const renderer = readFileSync(
          resolve(root, "src/components/ChoroplethRenderer.ts"),
          "utf8",
        );
        const worker = renderer.match(/const WORKER_CODE = `([\s\S]*?)`;/)?.[1];
        if (!worker) throw Error("Missing the boundaries worker");
        writeFileSync(resolve(assets, "boundaries-worker.js"), worker);
      },
    },
  ],
  build: { outDir: resolve(root, "dist-try"), emptyOutDir: true, target: "esnext" },
});
