import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const topology = readFileSync("node_modules/world-atlas/countries-110m.json", "utf8");

test("countries are drawn when the Earth image and unpkg can't be reached", async ({ page }) => {
  const loaded: string[] = [];
  // The test server has its own copy of both files under /vendor/.
  await page.route(/earth_atmos_2048|unpkg|vendor\/lib\/topojson/, (route) => {
    loaded.push(route.request().url());
    return route.abort();
  });
  // Borders as TopoJSON, which have to be converted first.
  await page.route("**/tests/fixtures/countries.json", (route) =>
    route.fulfill({ contentType: "application/json", body: topology }),
  );
  await page.goto("/tests/fixtures/combined.html");
  const result = await page.evaluate(async () => {
    const { globe, integrationReady } = window as any;
    await integrationReady;
    globe.setStatistic({
      definition: {
        id: "example",
        name: "Example",
        unit: "",
        description: "",
        colorScale: ["#ff0000", "#ff0000", "#ff0000"],
        domain: [0, 1],
      },
      values: { FR: 1 },
    });
    return { places: globe.choropleth.countries.length, missing: globe.getUnmatchedKeys() };
  });
  expect(result.places).toBeGreaterThan(170);
  expect(result.missing).toEqual([]);
  await expect(page.locator(".globe-error.visible")).toHaveCount(0);
  // Only the image was asked for, not the program that converts the borders.
  expect(loaded).toHaveLength(1);
  expect(loaded[0]).toContain("earth_atmos_2048");
});
