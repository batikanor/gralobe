import { expect, test } from "@playwright/test";

test("small numbers keep their decimal points", async ({ page }) => {
  await page.goto("/tests/fixtures/combined.html");
  await page.evaluate(() => (window as any).integrationReady);
  await page.evaluate(() => (window as any).globe.showChart());
  // Without this setting Chrome squeezes the narrow point of the font Geist to nothing.
  for (const panel of ["legend", "chart-panel", "trend", "hover-tooltip"])
    await expect(page.locator(`.gralobe-${panel}`).first()).toHaveCSS(
      "text-rendering",
      "geometricprecision",
    );
});
