import { readFileSync } from "node:fs";
import { feature } from "topojson-client";
import { expect, test } from "vitest";
import { MAP_FILES, mapFileModule } from "../../scripts/map-files";
import { TEXTURE_SOURCES } from "./textures";

const contentOf = async (name: string) =>
  (
    await import(
      /* @vite-ignore */ `data:text/javascript,${encodeURIComponent(mapFileModule(name))}`
    )
  ).default;

test("every Earth image is one of the files in the package", async () => {
  for (const source of Object.values(TEXTURE_SOURCES)) {
    const file = (await source.load()).default.replace("/vendor/", "");
    expect(Object.values(MAP_FILES)).toContain(file);
  }
});

test("the package holds the images unchanged", async () => {
  for (const [name, file] of Object.entries(MAP_FILES)) {
    if (name === "borders") continue;
    const url: string = await contentOf(name);
    const [head, data] = [url.slice(0, url.indexOf(",")), url.slice(url.indexOf(",") + 1)];
    const bytes = head.endsWith("base64")
      ? Buffer.from(data, "base64")
      : Buffer.from(decodeURIComponent(data));
    expect(bytes.equals(readFileSync(`public/vendor/${file}`)), name).toBe(true);
  }
});

test("the package holds the borders of all countries", async () => {
  const borders = await contentOf("borders");
  expect((feature(borders, borders.objects.countries) as any).features).toHaveLength(177);
});
