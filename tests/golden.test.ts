import { expect, test } from "@playwright/test";

const screens = {
  desktop: { width: 1366, height: 850 },
  tablet: { width: 820, height: 1180 },
  phone: { width: 320, height: 680 },
};

const cases = {
  carbon: "carbon/?country=356&year=2024&metric=total&view=flat",
  network: "network/?hub=Denver&radius=1600&view=globe",
  waves: "waves/?view=flat",
  election: "#globe-us-election",
};

for (const [device, viewport] of Object.entries(screens)) {
  test.describe(device, () => {
    const touch = device !== "desktop";
    test.use({ viewport, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 });
    for (const [name, path] of Object.entries(cases)) {
      test(`visual baseline for ${name}`, async ({ page }) => {
        test.setTimeout(60_000);
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.goto("/examples/" + path);
        const election = name === "election";
        const map = page.locator(election ? "#globe-us-election" : "#viewer");
        if (election) {
          await expect(map.locator(".globe-loader")).toHaveClass(/hidden/, { timeout: 20000 });
          // County textures paint in batches of 500 followed by a WebGL draw.
          await map.evaluate(async () => {
            for (let frame = 0; frame < 10; frame++) await new Promise(requestAnimationFrame);
          });
        } else {
          await expect(map).toHaveAttribute("data-ready", "true", { timeout: 20000 });
        }
        await page.evaluate(() => document.fonts.ready);
        if (election) {
          const nav = (await page.locator("nav").boundingBox())!;
          expect((await map.boundingBox())!.y).toBeGreaterThanOrEqual(nav.y + nav.height);
        }
        await expect(map.locator('[data-shortcut="G"]')).toBeVisible();
        await expect(map.locator('[data-shortcut="F"]')).toBeVisible();
        await expect(map).toHaveScreenshot(`${name}-${device}.png`, {
          animations: "disabled",
          scale: "css",
          threshold: 0.18,
          // Tolerate star-field noise and minor rasterization differences.
          maxDiffPixelRatio: 0.005,
          timeout: 15000,
        });
      });
    }
  });
}
