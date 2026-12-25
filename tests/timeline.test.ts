import { expect, test } from "@playwright/test";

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
  await page.goto("/tests/fixtures/combined.html");
  await page.evaluate(() => (window as any).integrationReady);
});

const definition = {
  id: "example",
  name: "Example",
  unit: "",
  description: "",
  colorScale: ["#0000ff", "#0000ff", "#ff0000"],
  domain: [0, 1],
};

test("countries keep their colors in every frame while the timeline plays", async ({ page }) => {
  const { frames, blank, steps } = await page.evaluate(async (definition) => {
    const { globe } = window as any;
    const years = { "2000": { FR: 0 }, "2001": { FR: 1 }, "2002": { FR: 0 }, "2003": { FR: 1 } };
    globe.setTimeSeries({ definition, frames: years });
    const canvas = globe.choropleth.getCanvas();
    const pen = canvas.getContext("2d");
    const [west, south, east, north] = globe.choropleth.getFeatureBounds("250");
    const x = (((west + east) / 2 + 180) / 360) * canvas.width;
    const y = ((90 - (south + north) / 2) / 180) * canvas.height;
    const steps: string[] = [];
    globe.playTimeline({ fps: 2, loop: false, onStep: (step: string) => steps.push(step) });
    let frames = 0;
    let blank = 0;
    while (globe.getTimelineState().playing) {
      // Look after the browser has run everything that belongs to the frame.
      await new Promise((done) => requestAnimationFrame(() => setTimeout(done)));
      const [red, , blue] = pen.getImageData(x, y, 1, 1).data;
      frames++;
      if (red + blue < 200) blank++;
    }
    return { frames, blank, steps };
  }, definition);
  expect(steps).toEqual(["2001", "2002", "2003"]);
  expect(frames).toBeGreaterThan(3);
  expect(blank).toBe(0);
});

test("a country without a value in the next step loses its color at once", async ({ page }) => {
  const [before, during] = await page.evaluate(async (definition) => {
    const { globe } = window as any;
    globe.setTimeSeries({ definition, frames: { "2000": { FR: 1, DE: 0 }, "2001": { DE: 1 } } });
    const canvas = globe.choropleth.getCanvas();
    const [west, south, east, north] = globe.choropleth.getFeatureBounds("250");
    const x = (((west + east) / 2 + 180) / 360) * canvas.width;
    const y = ((90 - (south + north) / 2) / 180) * canvas.height;
    const red = () => canvas.getContext("2d").getImageData(x, y, 1, 1).data[0];
    const before = red();
    globe.playTimeline({ fps: 0.2, transitionMs: 4000, loop: false });
    await new Promise((done) => setTimeout(done, 500));
    return [before, red()];
  }, definition);
  expect(before).toBeGreaterThan(200);
  expect(during).toBeLessThan(100);
});
