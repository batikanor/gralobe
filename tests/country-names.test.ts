import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { feature } from "topojson-client";
import countries from "../src/lib/countries.json" with { type: "json" };

const topology = JSON.parse(readFileSync("node_modules/world-atlas/countries-110m.json", "utf8"));
const world = feature(topology, topology.objects.countries);

const definition = {
  id: "example",
  name: "Example",
  unit: "",
  description: "",
  colorScale: ["#ff0000", "#ff0000", "#ff0000"],
  domain: [0, 1],
};

test.beforeEach(async ({ page }) => {
  await page.route("https://raw.githubusercontent.com/**/earth_atmos_2048.jpg", (route) =>
    route.fulfill({
      contentType: "image/png",
      headers: { "access-control-allow-origin": "*" },
      body: Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a0ioAAAAASUVORK5CYII=",
        "base64",
      ),
    }),
  );
  await page.route("**/tests/fixtures/countries.json", (route) =>
    route.fulfill({ contentType: "application/json", body: JSON.stringify(world) }),
  );
  await page.goto("/tests/fixtures/combined.html");
  await page.evaluate(() => (window as any).integrationReady);
});

test("a list with two-letter codes colors every country on the map", async ({ page }) => {
  const values = Object.fromEntries(countries.map(([alpha2]) => [alpha2, 1]));
  const uncolored = await page.evaluate(
    async ([definition, values]) => {
      const { globe } = window as any;
      globe.setStatistic({ definition, values });
      for (let frame = 0; frame < 5; frame++) await new Promise(requestAnimationFrame);
      const pen: CanvasRenderingContext2D = globe.choropleth.getCanvas().getContext("2d");
      const { width, height } = pen.canvas;
      const { data } = pen.getImageData(0, 0, width, height);
      const names: string[] = [];
      for (const { path, geometry, properties } of globe.choropleth.getFeatures()) {
        const corners: number[] = geometry.coordinates.flat(4);
        const lons = corners.filter((_, i) => i % 2 === 0);
        const lats = corners.filter((_, i) => i % 2 === 1);
        let red = 0;
        let all = 0;
        for (let lat = Math.min(...lats); lat <= Math.max(...lats); lat += 0.1)
          for (let lon = Math.min(...lons); lon <= Math.max(...lons); lon += 0.1) {
            const x = Math.floor(((lon + 180) / 360) * width);
            const y = Math.floor(((90 - lat) / 180) * height);
            if (!pen.isPointInPath(path, x, y)) continue;
            const pixel = 4 * (y * width + x);
            all++;
            if (data[pixel] > 150 && data[pixel + 1] < 60) red++;
          }
        // Neighbors blur into each other along the borders.
        if (red < all / 2) names.push(properties.name);
      }
      return names;
    },
    [definition, values] as const,
  );
  // Areas without a code of their own.
  expect(uncolored.sort()).toEqual(["N. Cyprus", "Somaliland"]);
});

test("entries without a place on the map are named once in the console", async ({ page }) => {
  const warnings: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "warning" && message.text().startsWith("Gralobe"))
      warnings.push(message.text());
  });
  const show = (values: Record<string, number>) =>
    page.evaluate(
      ([definition, values]) => {
        const { globe } = window as any;
        globe.setStatistic({ definition, values });
        return globe.getUnmatchedKeys();
      },
      [definition, values] as const,
    );

  const values = { Serbia: 1, Germny: 2, MT: 3 };
  expect(await show(values)).toEqual(["Germny", "MT"]);
  await show(values);
  expect(warnings).toEqual([
    `Gralobe can't show 2 of the places in "Example". Not found: Germny. Not on this map: MT.`,
  ]);
  expect(await show({ Serbia: 1, AFG: 2, "Côte d'Ivoire": 3 })).toEqual([]);
  expect(
    await page.evaluate(
      ([definition]) => {
        const { globe } = window as any;
        const frames = { "2020": { BGR: 1, Atlantis: 2 }, "2021": { BGR: 2, Utopia: 2 } };
        globe.setTimeSeries({ definition, frames });
        globe.setTimelineStep(1);
        return globe.getUnmatchedKeys();
      },
      [definition] as const,
    ),
  ).toEqual(["Atlantis", "Utopia"]);
  expect(warnings).toHaveLength(2);
});

test("the console warns about unknown places, not about islands without a shape", async ({
  page,
}) => {
  const messages: string[] = [];
  page.on("console", (message) => {
    if (message.text().startsWith("Gralobe can't show")) messages.push(message.type());
  });
  const show = (values: Record<string, number>) =>
    page.evaluate(
      ([definition, values]) => (window as any).globe.setStatistic({ definition, values }),
      [definition, values] as const,
    );
  // Micronesia and Tuvalu are too small for this map.
  await show({ FR: 1, 583: 1, TUV: 1 });
  await expect.poll(() => messages).toEqual(["info"]);
  await show({ FR: 1, 583: 1, Atlantis: 1 });
  await expect.poll(() => messages).toEqual(["info", "warning"]);
});
