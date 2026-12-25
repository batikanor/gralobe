import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { extname, resolve } from "node:path";
import type { Plugin } from "vite";

const vendor = resolve(import.meta.dirname, "../public/vendor");

/** Every file the globe can load on its own, by the name it is imported with. */
export const MAP_FILES: Record<string, string> = {
  borders: "data/countries-110m.json",
  satellite: "textures/earth_atmos_2048.jpg",
  natural: "textures/earth-blue-marble.jpg",
  lights: "textures/earth_lights_2048.png",
  light: "textures/2_no_clouds_4k.jpg",
  topographic: "textures/earth-topology.png",
  day: "textures/earth_day_4096.jpg",
  bathymetry: "textures/earth-water.png",
  atlas: "textures/BlankMap-World-Sovereign_Nations.svg",
};

/** A JavaScript module holding the unchanged file, so that every bundler can load it. */
export function mapFileModule(name: string): string {
  const path = resolve(vendor, MAP_FILES[name]);
  const type = extname(path).slice(1);
  if (type === "json") {
    return `export default JSON.parse(${JSON.stringify(readFileSync(path, "utf8"))});\n`;
  }
  if (type === "svg") {
    const svg = readFileSync(path, "utf8").replaceAll("%", "%25").replaceAll("#", "%23");
    return `export default ${JSON.stringify(`data:image/svg+xml,${svg}`)};\n`;
  }
  const mime = type === "jpg" ? "image/jpeg" : `image/${type}`;
  return `export default "data:${mime};base64,${readFileSync(path, "base64")}";\n`;
}

/**
 * Resolves `map-files/<name>`. The package gets the files next to its code in
 * dist/files. The website keeps serving the same files from public/vendor.
 */
export function mapFiles({ inPackage = false } = {}): Plugin {
  const prefix = "map-files/";
  let outDir = "";
  return {
    name: "map-files",
    enforce: "pre",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    resolveId(id) {
      if (!id.startsWith(prefix)) return;
      const name = id.slice(prefix.length);
      if (!MAP_FILES[name]) throw Error(`Unknown map file: ${name}`);
      return inPackage ? { id: `./files/${name}.js`, external: true } : `\0${id}`;
    },
    load(id) {
      if (!id.startsWith(`\0${prefix}`)) return;
      const file = MAP_FILES[id.slice(prefix.length + 1)];
      return `export default ${JSON.stringify(`/vendor/${file}`)};`;
    },
    closeBundle() {
      if (!inPackage) return;
      mkdirSync(resolve(outDir, "files"), { recursive: true });
      for (const name of Object.keys(MAP_FILES)) {
        writeFileSync(resolve(outDir, `files/${name}.js`), mapFileModule(name));
      }
      copyFileSync(resolve(vendor, "NOTICE.md"), resolve(outDir, "files/NOTICE.md"));
    },
  };
}
