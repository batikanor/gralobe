import { expect, test } from "@playwright/test";

test("the new gallery uses the real map and its controls", async ({ page }) => {
  test.setTimeout(60_000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/examples/#motion");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(16, 14, 12)");
  await expect(page.locator(".intro h1 span")).toHaveCSS("color", "rgb(255, 148, 87)");
  await expect(page.locator("#globe-tour")).toHaveCSS("background-color", "rgb(16, 14, 12)");
  const tour = page.getByRole("group", { name: "Across Asia" });
  const country = page.locator("#globe-tour .country-label:not(.hidden)");
  await expect(country).toHaveText("India", { timeout: 15_000 });
  await tour.getByRole("button", { name: "Thailand" }).click();
  await expect(country).toHaveText("Thailand");
  await tour.getByRole("button", { name: "Play tour" }).click();
  await expect(country).toHaveText("Japan", { timeout: 10_000 });
  await expect(tour.getByRole("button", { name: "Play tour" })).toBeVisible();

  const markers = page.getByRole("group", { name: "Cities after dark" });
  await markers.getByRole("button", { name: "Spikes" }).click();
  await expect(markers.getByRole("button", { name: "Spikes" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  const projection = page.locator('#globe-markers [data-shortcut="G"]');
  await expect(projection).toHaveAttribute("title", "View as Flat Map (G)");
  await projection.click();
  await expect(projection).toHaveAttribute("title", "View as Globe (G)");

  const quiz = page.getByRole("group", { name: "Name the country" });
  await page.locator("#globe-quiz").scrollIntoViewIfNeeded();
  await quiz.getByRole("button", { name: "Brazil" }).click();
  await expect(quiz.locator("output")).toHaveText("Correct! Brazil");
  await quiz.getByRole("button", { name: "Next country" }).click();
  await quiz.getByRole("button", { name: "Sudan" }).click();
  await expect(quiz.locator("output")).toHaveText("It’s Egypt.");
  await quiz.getByRole("button", { name: "Next country" }).click();
  await quiz.getByRole("button", { name: "Australia" }).click();
  await quiz.getByRole("button", { name: "Play again" }).click();
  await expect(quiz.locator("output")).toHaveText("Round 1 of 3");

  const timeline = page.getByRole("group", { name: "A world online" });
  await expect(timeline.locator("output")).toHaveText("India · 0.5% online");
  await timeline.getByRole("button", { name: "2023" }).click();
  await expect(timeline.locator("output")).toHaveText("India · 60.3% online");
  await expect(page.locator("#globe-internet-history .gralobe-legend.visible")).toBeVisible();
  await expect(page.locator("#globe-internet-history .gralobe-legend-title")).toHaveCSS(
    "color",
    "rgb(255, 148, 87)",
  );
  expect(errors).toEqual([]);
});

test("mobile deep links open old and new examples and allow returning home", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/examples/#globe-quiz");
  await expect(page.locator("#globe-quiz canvas").first()).toBeVisible({ timeout: 15_000 });
  const category = page.getByRole("combobox", { name: "Jump to example category" });
  await category.selectOption("country-level");
  await expect(page).toHaveURL(/\/examples\/#country-level$/);
  await expect(page.locator("#globe-stat-life .gralobe-legend.visible")).toBeVisible({
    timeout: 15_000,
  });
  const map = page.locator("#globe-stat-life");
  await expect(map.locator(".gralobe-gui-toggle")).toHaveCSS(
    "background-color",
    "rgba(25, 21, 18, 0.94)",
  );
  await map.getByTestId("toolbar-chart").click();
  await expect(map.getByTestId("chart-panel")).toHaveCSS("background-color", "rgb(16, 14, 12)");
  await expect(map.locator(".gralobe-chart-type.active")).toHaveCSS(
    "border-top-color",
    "rgb(255, 148, 87)",
  );
  await map.getByRole("button", { name: "Back to globe view" }).click();
  await expect(page.locator("#country-level .section-header")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await category.selectOption("motion");
  await page.getByRole("link", { name: "Watch Across Asia on the homepage" }).click();
  await expect(page).toHaveURL(/\/#tour$/);
});
