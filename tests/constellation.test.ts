import { expect, test } from "@playwright/test";

test("the fleet moves, pauses, and keeps its clock when unfolding", async ({ page }) => {
  await page.goto("/examples/constellation/");
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true", { timeout: 15000 });
  const clock = page.locator(".orbit-clock");
  const start = await clock.textContent();
  await expect(clock).not.toHaveText(start!);
  await page.getByRole("button", { name: "Pause" }).click();
  const frozen = await clock.textContent();
  const stage = page.locator("#overlay");
  const sphere = await stage.screenshot();
  await page.getByRole("button", { name: "View as Flat Map (G)" }).click();
  await expect.poll(async () => !(await stage.screenshot()).equals(sphere)).toBe(true);
  await expect(clock).toHaveText(frozen!);
  await page.getByRole("button", { name: "Play" }).click();
  await expect(clock).not.toHaveText(frozen!);
});

test("mobile reduced-motion embed recalculates coverage and predicts a pass", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto("/examples/constellation/?embed=1");
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true", { timeout: 15000 });
  await expect(page.getByRole("button", { name: "Play" })).toBeVisible();
  const reading = page.locator("#reading");
  await expect(reading).toHaveText("5 / 15 cities in view");
  await page.getByLabel("Altitude").fill("400");
  await expect(reading).not.toHaveText("5 / 15 cities in view");
  await page.getByLabel("Altitude").fill("1600");
  await page.getByLabel("Satellites").fill("24");
  await page.getByLabel("Track city").selectOption("Tokyo");
  await page.getByRole("button", { name: "Best pass" }).click();
  await expect(page.locator(".orbit-signal")).toContainText("Tokyo · In view");
  const clock = page.locator(".orbit-clock");
  await expect(clock).toContainText("Best pass");
  const time = await clock.textContent();
  await page.getByRole("button", { name: "View as Flat Map (G)" }).click();
  await page.getByRole("button", { name: "View as Globe (G)" }).click();
  await expect(clock).toHaveText(time!);
  expect(
    await page.evaluate(() => [
      document.documentElement.scrollWidth,
      document.documentElement.scrollHeight,
    ]),
  ).toEqual([320, 680]);
});

test("city, fleet, altitude and projection survive reload with validated values", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/examples/constellation/?city=Atlantis&fleet=23&altitude=9999&view=space");
  const city = page.getByLabel("Track city");
  const fleet = page.getByLabel("Satellites");
  const altitude = page.getByLabel("Altitude");
  await expect(city).toHaveValue("Mumbai", { timeout: 15000 });
  await expect(fleet).toHaveValue("12");
  await expect(altitude).toHaveValue("1100");
  await city.selectOption("New York");
  await fleet.fill("18");
  await altitude.fill("950");
  await page.getByRole("button", { name: "View as Flat Map (G)" }).click();
  await expect(page).toHaveURL(/view=flat/);
  await page.reload();
  await expect(city).toHaveValue("New York", { timeout: 15000 });
  await expect(fleet).toHaveValue("18");
  await expect(altitude).toHaveValue("950");
  await expect(page.getByRole("button", { name: "View as Globe (G)" })).toBeVisible();
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy embed" }).click();
  const embed = await page.evaluate(() => navigator.clipboard.readText());
  expect(embed).toContain("?embed=1&amp;city=New+York&amp;altitude=950&amp;fleet=18&amp;view=flat");
});
