import { readFileSync } from "node:fs";
import { expect, type Page, test } from "@playwright/test";
import { feature } from "topojson-client";

const topology = JSON.parse(readFileSync("node_modules/world-atlas/countries-110m.json", "utf8"));
const world = JSON.stringify(feature(topology, topology.objects.countries));

const russia = "rgb(255,255,255)";
const antarctica = "rgb(0,0,255)";
const fiji = "rgb(255,0,0)";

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
    route.fulfill({ contentType: "application/json", body: world }),
  );
  await page.goto("/tests/fixtures/combined.html");
  await page.evaluate(() => (window as any).integrationReady);
});

/** Colors of the painted world map at the given places. */
function paint(page: Page, places: [lon: number, lat: number][]): Promise<string[]> {
  return page.evaluate(async (points) => {
    const { choropleth } = (window as any).globe;
    // Low, middle and high value on a scale from red over blue to white.
    const canvas: HTMLCanvasElement = choropleth.renderCustomTexture(
      { "242": 0, "010": 1, "643": 2 },
      ["#ff0000", "#0000ff", "#ffffff"],
      [0, 2],
    );
    for (let frame = 0; frame < 5; frame++) await new Promise(requestAnimationFrame);
    const pen = canvas.getContext("2d")!;
    return points.map(([lon, lat]) => {
      const x = Math.min(canvas.width - 1, Math.floor(((lon + 180) / 360) * canvas.width));
      const y = Math.min(canvas.height - 1, Math.floor(((90 - lat) / 180) * canvas.height));
      return `rgb(${pen.getImageData(x, y, 1, 1).data.slice(0, 3).join()})`;
    });
  }, places);
}

test("Russia is filled up to both edges of the map, without a border there", async ({ page }) => {
  const land: [number, number][] = [
    [37.6, 55.8],
    [160, 56],
    [177, 66],
    [180, 67],
    [-180, 67],
    [-177, 66.5],
  ];
  expect(await paint(page, land)).toEqual(land.map(() => russia));
});

test("no stripe crosses the sea next to Russia", async ({ page }) => {
  const sea: [number, number][] = [
    [150, 57],
    [148, 51.5],
    [152, 53.5],
    [172, 57],
    [175, 72.5],
    [-178, 60],
    [0, 67],
  ];
  const [water] = await paint(page, [[-140, 0]]);
  expect(await paint(page, sea)).toEqual(sea.map(() => water));
});

test("Fiji and Antarctica are complete", async ({ page }) => {
  expect(await paint(page, [[178, -17.8]])).toEqual([fiji]);
  const ice: [number, number][] = [-180, -120, -60, 0, 60, 120, 180].flatMap((lon) => [
    [lon, -86.5],
    [lon, -89],
    [lon, -90],
  ]);
  expect(await paint(page, ice)).toEqual(ice.map(() => antarctica));
});

test("hover and click find the right country next to the date line", async ({ page }) => {
  await page.evaluate(() => {
    const { globe } = window as any;
    globe.config.hover = { enabled: true };
    globe.toFlat();
  });
  await page.waitForFunction(
    () => {
      const state = window as any;
      const view = state.globe.camera.position.toArray().join();
      const settled = state.globe.morph === 0 && view === state.lastView;
      state.lastView = view;
      return settled;
    },
    null,
    { polling: 500 },
  );

  const position = (lon: number, lat: number) =>
    page.evaluate(
      ([x, y]) => {
        const { camera } = (window as any).globe;
        // The flat map is as wide as the equator of the globe, whose radius is 50.
        const at = camera.position.clone().set(x, y, 0);
        at.multiplyScalar((50 * Math.PI) / 180).project(camera);
        return { x: ((at.x + 1) / 2) * 720, y: ((1 - at.y) / 2) * 500 };
      },
      [lon, lat],
    );
  const tooltip = page.locator(".gralobe-hover-tooltip");
  const chukotka = await position(-177, 66.5);
  await page.mouse.move(chukotka.x, chukotka.y);
  await expect(tooltip).toContainText("Russia");
  await page.mouse.click(chukotka.x, chukotka.y);
  expect(await page.evaluate(() => (window as any).countryClicks[0].slice(0, 2))).toEqual([
    "643",
    "Russia",
  ]);

  // The Atlantic Ocean lies on the same parallel as Fiji.
  const ocean = await position(0, -16.6);
  await page.mouse.move(ocean.x, ocean.y);
  await expect
    .poll(() => page.evaluate(() => (window as any).globe.currentHoveredFeature))
    .toBeNull();
});
