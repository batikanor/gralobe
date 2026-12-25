import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { build, defineConfig, type Plugin } from "vite";
import countries from "./countries.json";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "dist-own-numbers");
const earth = "public/vendor/textures/earth_atmos_2048.jpg";
const files = {
  "earth_atmos_2048.jpg": earth,
  "topojson-client.min.js": "public/lib/topojson-client.min.js",
  "font-license.txt": "public/fonts/OFL.txt",
};

// The detailed borders also have small countries such as Malta and Singapore.
const borders = JSON.parse(
  readFileSync(resolve(root, "node_modules/world-atlas/countries-50m.json"), "utf8"),
);
delete borders.objects.land;
const names = new Map(countries.map(([, , id, english]) => [id, english]));
for (const country of borders.objects.countries.geometries) {
  if (country.properties.name === "Kosovo") country.id = "XKX";
  country.properties.name = names.get(country.id) ?? country.properties.name;
}

const history = JSON.parse(
  readFileSync(resolve(root, "src/demo/data/worldbank-history.json"), "utf8"),
);
const forest: Record<string, number> = history.forestArea[2023];
const rows = countries
  .map(([alpha2, , id, english]) => [english, forest[id] ?? forest[alpha2]] as const)
  .filter(([, value]) => value !== undefined)
  .sort(([a], [b]) => a.localeCompare(b, "en"));
if (rows.length !== Object.keys(forest).length) throw Error("The example lost some countries");

const define = {
  __ON_MAP__: JSON.stringify(
    borders.objects.countries.geometries
      .map((country: { id?: string }) => country.id)
      .filter(Boolean),
  ),
  __EXAMPLE__: JSON.stringify(
    rows.map(([name, value]) => `${name}\t${Number(value.toFixed(1))}`).join("\n"),
  ),
};

/** Replace the addresses of other websites in the library. */
function localFiles(image: string, worker?: string): Plugin {
  return {
    name: "local-files",
    enforce: "pre",
    resolveId: (id) => (id === "virtual:borders" ? id : undefined),
    load: (id) =>
      id === "virtual:borders"
        ? `export default JSON.parse(${JSON.stringify(JSON.stringify(borders))})`
        : undefined,
    transform(source, id) {
      if (!id.startsWith(resolve(root, "src"))) return;
      let code = source
        .replace(/https:\/\/[^"`\s]*\/earth_atmos_2048\.jpg/g, image)
        .replace(
          /https:\/\/[^"`\s]*\/topojson-client\.min\.js/g,
          "./assets/topojson-client.min.js",
        );
      // A strict page policy refuses workers made from a Blob.
      if (worker && id.endsWith("/ChoroplethRenderer.ts"))
        code = code.replace("URL.createObjectURL(blob)", JSON.stringify(worker));
      return code === source ? undefined : { code, map: null };
    },
  };
}

/**
 * Builds a folder of plain files that works in any subfolder and loads nothing
 * from other websites. player.js holds all that a saved page needs.
 */
export default defineConfig({
  root: import.meta.dirname,
  base: "./",
  publicDir: false,
  define,
  plugins: [
    localFiles("./assets/earth_atmos_2048.jpg", "./assets/boundaries-worker.js"),
    {
      name: "extra-files",
      async writeBundle() {
        const assets = resolve(output, "assets");
        mkdirSync(assets, { recursive: true });
        for (const [name, path] of Object.entries(files))
          copyFileSync(resolve(root, path), resolve(assets, name));
        writeFileSync(resolve(assets, "countries-50m.json"), JSON.stringify(borders));
        const renderer = readFileSync(
          resolve(root, "src/components/ChoroplethRenderer.ts"),
          "utf8",
        );
        const worker = renderer.match(/const WORKER_CODE = `([\s\S]*?)`;/)?.[1];
        if (!worker) throw Error("Missing the boundaries worker");
        writeFileSync(resolve(assets, "boundaries-worker.js"), worker);

        const image = readFileSync(resolve(root, earth)).toString("base64");
        await build({
          configFile: false,
          root: import.meta.dirname,
          publicDir: false,
          logLevel: "warn",
          define,
          plugins: [localFiles(`data:image/jpeg;base64,${image}`)],
          build: {
            outDir: assets,
            emptyOutDir: false,
            target: "es2022",
            lib: {
              entry: resolve(import.meta.dirname, "player.ts"),
              name: "SavedMap",
              formats: ["iife"],
              fileName: () => "player.js",
            },
          },
        });
      },
    },
  ],
  build: { outDir: output, emptyOutDir: true, target: "es2022" },
});
