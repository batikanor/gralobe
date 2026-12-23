import { expect, test } from "@playwright/test";

test("ten independently addressable scenes, copyable source, quiz and gallery", async ({
  page,
  context,
}) => {
  test.setTimeout(60_000);
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await expect(page.locator("#orb canvas")).toBeVisible({ timeout: 15000 });
  await expect(page.locator("#play")).toHaveAccessibleName("Play all scenes");
  const buttons = page.locator("[data-scene]");
  await expect(buttons).toHaveCount(10);
  const captions = new Set<string>();
  for (const b of await buttons.all()) {
    await b.click();
    await expect(b).toHaveAttribute("aria-pressed", "true");
    expect(new URL(page.url()).hash).toBe(`#${await b.getAttribute("data-scene")}`);
    const caption = await page.locator("#line").innerText();
    captions.add(caption);
    await page.getByText("View code").click();
    await expect(page.locator("dialog pre code")).toContainText(caption);
    await page.getByRole("button", { name: "Close" }).click();
  }
  expect(captions.size).toBe(10);
  await page.locator("#answer").click();
  await expect(page.locator("#alt")).toHaveText("Australia.");
  await page.locator("[data-scene=timeline]").click();
  await page.locator("#prompt").click();
  await expect(page.locator("#prompt")).toContainText("Copied");
  const prompt = await page.evaluate(() => navigator.clipboard.readText());
  expect(prompt).toContain("2023");
  expect(prompt).toContain("import { GlobeViz");
  await page.getByText("View code").click();
  await page.locator("#copy-embed").click();
  await expect(page.locator("#copy-embed")).toContainText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("/?embed=1#timeline");
  await page.keyboard.press("Escape");
  await page.getByText("Centered layout").click();
  await expect(page.locator("h1:visible")).toHaveText("Your world in motion.");
  await page.getByRole("link", { name: "Examples", exact: true }).click();
  await expect(page).toHaveURL(/\/examples\/$/);
  await expect(page.locator(".variant")).toHaveCount(27);
  expect(errors).toEqual([]);
});

test("autoplay can pause, replay a chapter, and resume the full sequence", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#orb canvas")).toBeVisible({ timeout: 15000 });
  const play = page.locator("#play");
  await expect(play).toHaveAccessibleName("Pause animation");
  await play.click();
  await expect(play).toHaveAccessibleName("Play all scenes");
  await page.locator("[data-scene=unfold]").click();
  await expect(play).toHaveAccessibleName("Play all scenes", { timeout: 12000 });
  await expect(page.locator("#line")).toHaveText("globe.toFlat()");
  await play.click();
  await expect(page.locator("[data-scene=data]")).toHaveAttribute("aria-pressed", "true", {
    timeout: 7000,
  });
});

test("embed shows the named scene on a phone, old sample URLs still navigate", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?embed=1#cities");
  await expect(page.locator("#orb canvas")).toBeVisible({ timeout: 15000 });
  await expect(page.locator("header")).toBeHidden();
  await expect(page.locator("#orb")).toHaveAccessibleName(/North America/);
  await page.goto("/#globe-stat-life");
  await expect(page).toHaveURL(/\/examples\/#globe-stat-life$/);
  await expect(page.locator("#globe-stat-life canvas").first()).toBeVisible({ timeout: 15000 });
});
