import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

test("switch internet growth units, focus a runner-up and restore its flat-map link", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/examples/divide/");
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true", { timeout: 15000 });
  const reading = page.locator("#reading");
  await expect(reading).toHaveText("India · 197.9M → 866.5M");
  await page.getByRole("button", { name: "Share online" }).click();
  await expect(reading).toHaveText("Cambodia · 6.4% → 68.9%");
  await page.getByRole("button", { name: /Focus Mongolia/ }).click();
  await page.locator('[data-shortcut="G"]').click();
  await expect(page).toHaveURL(/from=2015&metric=share&country=496&view=flat/);
  await page.locator("#prompt").click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain("flat map with Mongolia selected");
  await page.reload();
  await expect(page.getByRole("button", { name: /Focus Mongolia/ })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(reading).toContainText("Mongolia");
  await expect(page.getByRole("button", { name: "View as Globe (G)" })).toBeVisible();
  await page.getByRole("slider", { name: "Start year" }).fill("2000");
  await expect(reading).toContainText("Saudi Arabia");
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await expect(page.locator(".divide-years")).toHaveText("2005 → 2023");
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await expect(page.getByRole("button", { name: "Play", exact: true })).toBeVisible();
  // Long names used to wrap and shift the slider during playback.
  await page.setViewportSize({ width: 320, height: 680 });
  await page.getByRole("slider", { name: "Start year" }).fill("2005");
  expect(
    await page
      .locator(".podium span")
      .evaluateAll((tags) => tags.map((tag) => tag.getClientRects().length)),
  ).toEqual([1, 1, 1]);
});

test("320px embedded comparison keeps the controls on screen and the host URL stable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto("/examples/divide/?embed=1&metric=share&from=2015&view=flat");
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true", { timeout: 15000 });
  const link = page.url();
  const projection = page.locator('[data-shortcut="G"]');
  await expect(projection).toBeInViewport({ ratio: 1 });
  await projection.click();
  await expect(projection).toHaveAccessibleName("View as Flat Map (G)");
  await page.getByRole("button", { name: /Focus Kyrgyzstan/ }).click();
  await expect(page.locator("#reading")).toContainText("Kyrgyzstan");
  await page.getByRole("button", { name: "People" }).click();
  await expect(page.locator("#reading")).toContainText("India");
  await expect(page.locator("#note")).toBeInViewport({ ratio: 1 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  expect(page.url()).toBe(link);
});
