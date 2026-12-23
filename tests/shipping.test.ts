import { expect, test } from "@playwright/test";

test("Suez crossing estimates respond to speed and canal delay", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/examples/shipping/?speed=2&delay=none&view=broken");
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true", { timeout: 15000 });
  const reading = page.locator("#reading");
  await expect(reading).toHaveText("Suez wins by 5.46 days");
  await expect(page.locator("#race-day")).toContainText("Suez wait");
  await page.getByLabel("Canal wait in days").fill("12");
  await expect(reading).toHaveText("Cape wins by 2.54 days");
  await page.getByRole("button", { name: "Find tie" }).click();
  await expect(reading).toHaveText("Tie at 9.46 days of waiting");
  await expect(page.locator(".voyage-times b")).toHaveText([
    "8,416 nm · 31.38 d",
    "12,050 nm · 31.38 d",
  ]);
  await page.getByLabel("Ship speed in knots").fill("10");
  await expect(reading).toContainText("Suez wins");
  await page.getByLabel("Canal wait in days").fill("14");
  await page.getByRole("button", { name: "View as Flat Map (G)" }).click();
  await expect(page).toHaveURL(/view=flat/);
  await page.reload();
  await expect(page.getByLabel("Ship speed in knots")).toHaveValue("10");
  await expect(page.getByLabel("Canal wait in days")).toHaveValue("14");
  await expect(page.getByRole("button", { name: "View as Globe (G)" })).toBeVisible();
  await expect(reading).toHaveText("Suez wins by 1.14 days");
});

test("race and projection controls work on a narrow embed", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto("/examples/shipping/?embed=1");
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true", { timeout: 15000 });
  await expect(page.locator("#note")).toBeInViewport({ ratio: 1 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  const day = page.locator("#race-day");
  await page.getByRole("button", { name: "Race", exact: true }).click();
  await expect(day).toHaveText(/Day [0-9]\.[1-9] · At sea/);
  await page.getByRole("button", { name: "Pause" }).click();
  const elapsed = await day.textContent();
  const overlay = page.locator("#overlay");
  const globe = await overlay.screenshot();
  await page.getByRole("button", { name: "View as Flat Map (G)" }).click();
  await expect.poll(async () => !(await overlay.screenshot()).equals(globe)).toBe(true);
  await expect(day).toHaveText(elapsed!);
  await page.getByRole("button", { name: "View as Globe (G)" }).click();
  await page.getByRole("button", { name: "Resume" }).click();
  await expect(day).not.toHaveText(elapsed!);
});
