import { expect, test } from "@playwright/test";

test("a scale with short color codes colors the countries", async ({ page }) => {
  await page.goto("/tests/fixtures/combined.html");
  await page.evaluate(() => (window as any).integrationReady);
  const color = await page.evaluate(async () => {
    const { globe } = window as any;
    globe.setStatistic({
      definition: {
        id: "example",
        name: "Example",
        unit: "",
        description: "",
        colorScale: ["#ff0", "#f80", "#f00"],
        domain: [0, 1],
      },
      values: { FR: 1 },
    });
    await new Promise((done) => setTimeout(done, 500));
    const canvas = globe.choropleth.getCanvas();
    const [west, south, east, north] = globe.choropleth.getFeatureBounds("250");
    const x = (((west + east) / 2 + 180) / 360) * canvas.width;
    const y = ((90 - (south + north) / 2) / 180) * canvas.height;
    return [...canvas.getContext("2d").getImageData(x, y, 1, 1).data];
  });
  expect(color).toEqual([255, 0, 0, 255]);
});
