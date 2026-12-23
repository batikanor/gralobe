import { expect, test } from "@playwright/test";

test("waves share the origin, selected arrival and projection", async ({ page }) => {
  await page.goto("/examples/waves/");
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true");
  await expect(page.locator("#reading")).toHaveText("Nairobi · 04:27 apart");
  await page.getByLabel("Elapsed time").press("End");
  await expect(page.getByRole("button", { name: "Replay" })).toBeVisible();
  await expect(page.getByRole("button", { name: /^Singapore,/ })).toHaveClass(/second/);
  await page.getByLabel("Pulse origin").selectOption("Bogotá");
  await page.getByRole("button", { name: /^Lima,/ }).click();
  await expect(page.locator("#wave-clock")).toHaveText("T+03:57");
  await page.keyboard.press("g");
  await expect(page).toHaveURL(/source=Bogot%C3%A1&station=Lima&view=flat/);
  await page.reload();
  await expect(page.locator("#wave-clock")).toHaveText("T+03:57");
  await expect(page.getByLabel("Pulse origin")).toHaveValue("Bogotá");
  await expect(page.getByRole("button", { name: /^Lima,/ })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.locator("[data-shortcut=G]").click();
  await expect(page).toHaveURL(/view=globe/);
});

test("waves play, scrub, replay and switch projection inside a small embed", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/examples/waves/?embed=1&source=Bangkok");
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true");
  await expect(page.locator("#note")).toBeInViewport({ ratio: 1 });
  await expect(page.locator("[data-shortcut=F]")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  const clock = page.locator("#wave-clock");
  await expect(clock).toHaveText("T+06:15");
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await expect(clock).not.toHaveText("T+00:00");
  await page.getByRole("button", { name: "Pause" }).click();
  const slider = page.getByLabel("Elapsed time");
  await slider.press("End");
  await expect(clock).toHaveText("T+15:20");
  await page.keyboard.press("g");
  await expect(clock).toHaveText("T+15:20");
  await page.getByRole("button", { name: "Replay" }).click();
  await page.getByRole("button", { name: /^Singapore,/ }).click();
  await expect(clock).toHaveText("T+02:58");
  await expect(page.getByRole("button", { name: "Resume" })).toBeVisible();
  await page.keyboard.press("g");
  // Tap the Tokyo label on the 320px globe.
  await page.locator("#stage").click({ position: { x: 249, y: 120 } });
  await expect(clock).toHaveText("T+09:35");
});

test("changing the origin on a flat map leaves no old wavefronts or labels", async ({ page }) => {
  await page.goto("/examples/waves/?view=flat");
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true");
  const layer = page.locator("#stage > canvas:last-of-type");
  const pixels = () => layer.evaluate((c: HTMLCanvasElement) => c.toDataURL());
  const dubai = await pixels();
  const source = page.getByLabel("Pulse origin");
  await source.selectOption("Bogotá");
  expect((await pixels()) === dubai).toBe(false);
  await source.selectOption("Dubai");
  expect((await pixels()) === dubai).toBe(true);
});
