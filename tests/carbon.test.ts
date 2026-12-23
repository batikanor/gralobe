import { expect, test } from "@playwright/test";

test("the carbon map ranks, picks countries on both projections and shares a view", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/examples/");
  const links = page.locator(".story-link");
  await expect(links).toHaveCount(9);
  await links.filter({ hasText: "Carbon in context" }).click();
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true", { timeout: 15000 });
  const amount = page.locator("#reading strong");
  const rank = page.locator("#reading span");
  const select = page.getByLabel("Follow country");
  await expect(amount).toHaveText("3,154 Mt");
  await expect(rank).toHaveText("#3 of 165");
  await page.getByRole("button", { name: "Per person" }).click();
  await expect(rank).toHaveText("#92 of 165");
  await expect(amount).toHaveText("2.17 t/person");
  await expect(page.locator(".leaders button").first()).toContainText("Qatar");
  const overlay = page.locator("#overlay");
  const size = await overlay.boundingBox();
  const { width: w, height: h } = size!;
  const scale = Math.min(w * 0.97, (h - 90) * 2) / 360;
  // Tap the interior of Brazil, then Argentina on the focused globe.
  await overlay.click({ position: { x: w / 2 - 53 * scale, y: h / 2 + 12 * scale } });
  await expect(select).toHaveValue("076");
  await expect(page.getByRole("button", { name: "View as Flat Map (G)" })).toBeVisible();
  const radius = Math.min(Math.min(w, h) * 0.43, (h - 86) * 0.5);
  await overlay.click({ position: { x: w / 2 - radius * 0.18, y: h / 2 + radius * 0.62 } });
  await expect(select).toHaveValue("032");
  await page.getByRole("button", { name: "Total", exact: true }).click();
  await page.getByRole("button", { name: /3 India/ }).click();
  await page.getByLabel("Emissions year").fill("1990");
  await expect(rank).toHaveText("#7 of 165");
  await expect(page.locator(".carbon-trend")).toHaveText("0% since 1990");
  await page.getByRole("button", { name: "Copy prompt" }).click();
  const prompt = await page.evaluate(() => navigator.clipboard.readText());
  expect(prompt).toContain("globe with India selected in 1990");
  expect(prompt).toContain("EN.GHG.CO2.PC.CE.AR5");
  await page.getByRole("button", { name: "Copy embed" }).click();
  const embed = await page.evaluate(() => navigator.clipboard.readText());
  expect(embed).toContain("?embed=1&amp;country=356&amp;year=1990&amp;metric=total&amp;view=globe");
  await page.goto(embed.match(/src="([^"]+)"/)![1].replaceAll("&amp;", "&"));
  await expect(rank).toHaveText("#7 of 165", { timeout: 15000 });
  await expect(page.getByRole("button", { name: "View as Flat Map (G)" })).toBeVisible();
  await expect(page.locator("article")).toHaveCount(0);
});

test("mobile timeline follows the chosen country through playback and unfolding", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto("/examples/carbon/?embed=1&country=xxx&year=2100");
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true", { timeout: 15000 });
  const year = page.getByLabel("Emissions year");
  const country = page.getByLabel("Follow country");
  // A collapsing parent can briefly leave less height than the map labels.
  const stage = page.locator("#stage");
  const tiny = await page.addStyleTag({
    content: "#stage{min-height:0!important;flex:0 0 60px!important}",
  });
  await expect(stage).toHaveCSS("height", "60px");
  await expect(page.locator("#overlay")).toHaveAttribute("height", "60");
  await tiny.evaluate((el) => el.remove());
  await expect(page.locator("#overlay")).not.toHaveAttribute("height", "60");
  await expect(year).toHaveValue("2024");
  await expect(country).toHaveValue("356");
  await page.getByRole("button", { name: "Play years" }).click();
  await expect(year).toHaveValue(/199\d/);
  await country.selectOption("156");
  await expect(page.getByRole("button", { name: "View as Flat Map (G)" })).toBeVisible();
  await page.getByRole("button", { name: "Pause" }).click();
  const paused = await year.inputValue();
  await page.getByRole("button", { name: "View as Flat Map (G)" }).click();
  await expect(page.getByRole("button", { name: "View as Globe (G)" })).toBeVisible();
  await expect(year).toHaveValue(paused);
  await expect(country).toHaveValue("156");
  await year.fill("2023");
  await page.getByRole("button", { name: "Play years" }).click();
  await expect(year).toHaveValue("2024");
  await expect(page.getByRole("button", { name: "Play years" })).toBeVisible();
  await expect(page.locator("#note")).toBeInViewport({ ratio: 1 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  expect(errors).toEqual([]);
});
