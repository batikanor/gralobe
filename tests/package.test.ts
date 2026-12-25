import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test } from "@playwright/test";
import { build, loadConfigFromFile, type Plugin } from "vite";

const site = "http://localhost:4999";
const html = `<!doctype html>
<div id="globe" style="height: 400px"></div>
<script type="importmap">
  { "imports": { "three": "/three/build/three.module.js", "three/": "/three/" } }
</script>
<script type="module">
  import { GlobeViz } from "/package/gralobe.js";
  window.globe = new GlobeViz("#globe");
</script>`;

test("the built package shows every Earth image without other websites", async ({
  page,
}, testInfo) => {
  test.slow();
  const built = testInfo.outputPath("package");
  const { config } = (await loadConfigFromFile({ command: "build", mode: "lib" }))!;
  await build({
    ...config,
    configFile: false,
    mode: "lib",
    logLevel: "warn",
    // The type declarations always go to dist, and this test doesn't need them
    plugins: (config.plugins as Plugin[]).filter((plugin) => plugin.name === "map-files"),
    build: { ...config.build, outDir: built },
  });
  const folders = { "/package/": built, "/three/": resolve("node_modules/three") };

  const outside: string[] = [];
  const loaded: string[] = [];
  await page.context().route(/^https?:/, (route) => {
    const url = route.request().url();
    if (!url.startsWith(site)) {
      outside.push(url);
      return route.abort();
    }
    const { pathname } = new URL(url);
    if (pathname === "/") return route.fulfill({ contentType: "text/html", body: html });
    for (const [prefix, folder] of Object.entries(folders)) {
      const file = resolve(folder, pathname.slice(prefix.length));
      if (!pathname.startsWith(prefix) || !existsSync(file)) continue;
      loaded.push(pathname);
      return route.fulfill({ contentType: "text/javascript", body: readFileSync(file) });
    }
    return route.fulfill({ status: 404 });
  });

  await page.goto(site);
  await page.waitForFunction(() => (window as any).globe);
  await page.evaluate(() => (window as any).globe.ready);
  expect(await page.evaluate(() => (window as any).globe.choropleth.countries.length)).toBe(177);
  // Visitors only get the files their globe shows
  expect(loaded.filter((path) => path.includes("/files/")).sort()).toEqual([
    "/package/files/borders.js",
    "/package/files/satellite.js",
  ]);

  const sizes = {
    natural: 4096,
    dark: 2048,
    light: 4096,
    night: 2048,
    topographic: 2048,
    day: 4096,
    bathymetry: 1600,
    atlas: 8192,
    satellite: 2048,
  };
  for (const [name, width] of Object.entries(sizes)) {
    const shown = await page.evaluate(async (texture) => {
      const { globe } = window as any;
      const before = globe.material.uniforms.uTexture.value;
      await globe.setTexture(texture);
      const after = globe.material.uniforms.uTexture.value;
      return after !== before && after.image.width;
    }, name);
    expect(shown, name).toBe(width);
  }
  expect(outside).toEqual([]);
});
