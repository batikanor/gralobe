import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";
import { mapFiles } from "./scripts/map-files";
import { regionalData } from "./scripts/regions";
import { carbonSeries } from "./src/demo/stories/carbon-data";
import { divideSeries } from "./src/demo/stories/divide-model";

export default defineConfig(({ mode }) => {
  // Library build configuration
  if (mode === "lib") {
    return {
      plugins: [
        mapFiles({ inPackage: true }),
        dts({
          include: [
            "src/index.ts",
            "src/lib/**/*.ts",
            "src/components/**/*.ts",
            "src/data/**/*.ts",
          ],
          outDir: "dist",
          rollupTypes: true,
        }),
      ],
      build: {
        copyPublicDir: false,
        lib: {
          entry: resolve(__dirname, "src/index.ts"),
          name: "Gralobe",
          fileName: "gralobe",
          formats: ["es", "umd"],
        },
        rollupOptions: {
          external: ["three", /^three\/.*/],
          output: {
            globals: {
              three: "THREE",
            },
          },
        },
        target: "esnext",
        minify: "esbuild",
        sourcemap: true,
      },
    };
  }

  // Development configuration
  // The website serves the files its examples name by their source address itself.
  const manifest = JSON.parse(
    readFileSync(resolve(__dirname, "public/vendor/manifest.json"), "utf8"),
  ) as { files: { replacementUrl?: string; publicUrl?: string }[] };
  const replacements = manifest.files.filter(
    (file): file is { replacementUrl: string; publicUrl: string } =>
      Boolean(file.replacementUrl && file.publicUrl),
  );

  // Embed just the data each scene needs. The full history stays in the gallery.
  const topology: Topology = JSON.parse(
    readFileSync(resolve(__dirname, "public/vendor/data/countries-110m.json"), "utf8"),
  );
  const atlas = feature(topology, topology.objects.countries);
  if (atlas.type !== "FeatureCollection") throw Error("Missing world boundaries");
  const history = JSON.parse(
    readFileSync(resolve(__dirname, "src/demo/data/worldbank-history.json"), "utf8"),
  );
  const series = [1990, 1995, 2000, 2005, 2010, 2015, 2020, 2023].map((year) => [
    year,
    history.internetUsers[year]["356"],
  ]);
  return {
    define: {
      ...regionalData,
      __DIVIDE__: JSON.stringify(divideSeries(history, atlas.features)),
      __CARBON__: JSON.stringify(carbonSeries(atlas.features, history)),
      __FOREST_COVER__: JSON.stringify(history.forestArea[2020]),
      __INDIA_INTERNET__: JSON.stringify(series),
    },
    plugins:
      mode === "test"
        ? [mapFiles()]
        : [
            mapFiles(),
            {
              name: "link-previews",
              transformIndexHtml(html: string) {
                // Serve metadata in the initial response, even for crawlers without WebGL or JS.
                const url = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
                if (!url) return;
                const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
                const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
                const card = new URL(url).pathname.split("/").filter(Boolean).pop() || "home";
                const image = new URL(`/share/${card}.jpg`, url).href;
                if (!title || !description) throw Error(`Incomplete link preview for ${url}`);
                const tags = {
                  "og:type": "website",
                  "og:site_name": "Gralobe",
                  "og:url": url,
                  "og:title": title,
                  "og:description": description,
                  "og:image": image,
                  "og:image:alt": title,
                  "og:image:width": "1200",
                  "og:image:height": "630",
                  "twitter:card": "summary_large_image",
                  "twitter:image": image,
                };
                return Object.entries(tags).map(([key, content]) => ({
                  tag: "meta",
                  attrs: { [key.startsWith("og:") ? "property" : "name"]: key, content },
                }));
              },
            },
            {
              name: "self-hosted-demo-assets",
              enforce: "pre" as const,
              transform(source: string, id: string) {
                if (!id.includes("/src/") || !/\.[jt]s(?:\?|$)/.test(id)) return;
                let code = source;
                for (const { replacementUrl, publicUrl } of replacements) {
                  code = code.replaceAll(replacementUrl, publicUrl);
                }
                return code === source ? undefined : { code, map: null };
              },
            },
          ],
    assetsInclude: ["**/*.glsl"],

    build: {
      rollupOptions: {
        input: {
          home: resolve(__dirname, "index.html"),
          examples: resolve(__dirname, "examples/index.html"),
          flight: resolve(__dirname, "examples/flight/index.html"),
          daylight: resolve(__dirname, "examples/daylight/index.html"),
          capitals: resolve(__dirname, "examples/capitals/index.html"),
          network: resolve(__dirname, "examples/network/index.html"),
          waves: resolve(__dirname, "examples/waves/index.html"),
          divide: resolve(__dirname, "examples/divide/index.html"),
          carbon: resolve(__dirname, "examples/carbon/index.html"),
          shipping: resolve(__dirname, "examples/shipping/index.html"),
          constellation: resolve(__dirname, "examples/constellation/index.html"),
        },
      },
      target: "esnext",
      minify: "esbuild",
      sourcemap: true,
    },

    server: {
      port: 5173,
      open: true,
    },

    resolve: {
      alias: {
        // Allow importing 'gralobe' in examples to resolve to local source
        gralobe: resolve(__dirname, "src/index.ts"),
      },
    },

    optimizeDeps: {
      include: ["three", "gsap", "lil-gui"],
    },
  };
});
