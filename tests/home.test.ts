import { expect, test } from "@playwright/test";

test("twenty independently addressable scenes, copyable source, quiz and gallery", async ({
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
  await expect(buttons).toHaveCount(20);
  await expect(page.locator("#scenes button:visible")).toHaveCount(20);
  const rows = await buttons.evaluateAll((items) => items.map((b) => b.getBoundingClientRect().y));
  expect(rows[10]).toBeGreaterThan(rows[0]);
  expect(rows).toEqual([...Array(10).fill(rows[0]), ...Array(10).fill(rows[10])]);
  await expect(buttons.first()).toHaveAttribute("data-scene", "unfold");
  await expect(buttons.first()).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".copy p")).toContainText("standard JavaScript, ready for any screen");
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
  expect(captions.size).toBe(20);
  await page.locator("[data-scene=quiz]").click();
  await page.locator("#answer").click();
  await expect(page.locator("#alt")).toHaveText("Australia.");
  await page.locator("[data-scene=timeline]").click();
  await page.locator("#prompt").click();
  await expect(page.locator("#prompt")).toContainText("Copied");
  const prompt = await page.evaluate(() => navigator.clipboard.readText());
  expect(prompt).toContain("2023");
  expect(prompt).toContain("import { GlobeViz");
  expect(prompt).toContain("showToolbar: true");
  expect(prompt).toMatch(/fullscreen/i);
  await page.getByText("View code").click();
  await page.getByRole("button", { name: "Copy scene link" }).click();
  await expect(page.locator("#copy-scene")).toContainText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    new URL("/#timeline", page.url()).href,
  );
  await page.locator("#copy-embed").click();
  await expect(page.locator("#copy-embed")).toContainText("Copied");
  const embed = await page.evaluate(() => navigator.clipboard.readText());
  expect(embed).toContain("/?embed=1#timeline");
  expect(embed).toContain("allowfullscreen");
  await page.keyboard.press("Escape");
  await page.getByText("Centered layout").click();
  await expect(page.locator("h1:visible")).toHaveText("Your world in motion.");
  await page.getByRole("link", { name: "Examples", exact: true }).click();
  await expect(page).toHaveURL(/\/examples\/$/);
  await expect(page.locator(".variant")).toHaveCount(27);
  expect(errors).toEqual([]);
});

test("autoplay can pause, replay a chapter, and resume the full sequence", async ({ page }) => {
  test.setTimeout(120000);
  await page.goto("/");
  await expect(page.locator("#orb canvas")).toBeVisible({ timeout: 15000 });
  const play = page.locator("#play");
  await expect(play).toHaveAccessibleName("Pause animation");
  await play.click();
  await expect(play).toHaveAccessibleName("Play all scenes");
  await page.locator("[data-scene=unfold]").click();
  // The player limits each frame's time step, so slow software rendering
  // plays the same scene over a longer time.
  await expect(play).toHaveAccessibleName("Play all scenes", { timeout: 45000 });
  await expect(page.locator("#line")).toHaveText("globe.toFlat()");
  await play.click();
  await expect(page.locator("[data-scene=spotlight]")).toHaveAttribute("aria-pressed", "true", {
    timeout: 30000,
  });
});

test("new scenes load directly and offer a mobile embed with the selected scene", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#distance");
  await expect(page.locator("#orb canvas")).toBeVisible({ timeout: 15000 });
  await expect(page.locator("[data-scene=distance]")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("[data-scene=distance]")).toBeInViewport({ ratio: 0.99 });
  await page.locator("[data-scene=orbit]").click();
  await page.locator("#prompt").click();
  await expect(page.locator("#prompt")).toContainText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("51.6°");
  await page.locator("#code").click();
  await page.locator("#copy-embed").click();
  await expect(page.locator("#copy-embed")).toContainText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("/?embed=1#orbit");
  await page.goto("/?embed=1#orbit");
  await expect(page.locator("#orb canvas")).toBeVisible({ timeout: 15000 });
  await expect(page.locator("#orb")).toHaveAccessibleName(/satellite/);
  await expect(page.locator("#scenes")).toBeHidden();
});

test("scene embeds switch projection, enter fullscreen and respect the toolbar opt-out", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 480 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/?embed=1#unfold");
  // Exclude the toolbar hover state and the replay button from the map capture.
  const capture = () => page.screenshot({ clip: { x: 0, y: 48, width: 390, height: 360 } });
  const projection = page.locator('[data-shortcut="G"]');
  const fullscreen = page.locator('[data-shortcut="F"]');
  await expect(projection).toHaveAttribute("title", /View as Globe/, { timeout: 15000 });
  await expect(fullscreen).toBeInViewport({ ratio: 1 });
  const flat = await capture();
  await page.keyboard.press("g");
  await expect(projection).toHaveAttribute("title", /View as Flat Map/);
  expect((await capture()).equals(flat)).toBe(false);
  await projection.click();
  await expect(projection).toHaveAttribute("title", /View as Globe/);
  expect((await capture()).equals(flat)).toBe(true);
  await page.keyboard.press("f");
  const expanded = () => page.evaluate(() => document.fullscreenElement !== null);
  await expect.poll(expanded).toBe(true);
  await fullscreen.click();
  await expect.poll(expanded).toBe(false);
  await page.goto("/?embed=1&toolbar=0#unfold");
  await expect(page.locator("#wait")).toBeHidden({ timeout: 15000 });
  await expect(page.locator(".gralobe-toolbar")).toHaveCount(0);
});

test("the mobile scene strip scrolls independently and supports keyboard selection", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#orb canvas")).toBeVisible({ timeout: 15000 });
  const buttons = page.locator("#scenes [data-scene]");
  const first = buttons.first();
  const last = buttons.last();
  await expect(buttons).toHaveCount(20);
  const rows = await buttons.evaluateAll((items) => items.map((b) => b.getBoundingClientRect().y));
  expect(new Set(rows).size).toBe(1);
  await expect(last).not.toBeInViewport();
  const previous = page.getByRole("button", { name: "Show previous scenes" });
  const next = page.getByRole("button", { name: "Show next scenes" });
  await expect(previous).toBeDisabled();
  await next.click();
  await expect(buttons.nth(3)).toBeInViewport({ ratio: 0.99 });
  await expect(first).not.toBeInViewport();
  await expect(first).toHaveAttribute("aria-pressed", "true");
  await previous.click();
  await expect(first).toBeInViewport({ ratio: 0.99 });
  await page.locator("#scenes").hover();
  await page.mouse.wheel(3000, 0);
  await expect(last).toBeInViewport({ ratio: 0.99 });
  await expect(next).toBeDisabled();
  await expect(page.locator("#play")).toBeInViewport({ ratio: 0.99 });
  await expect(first).toHaveAttribute("aria-pressed", "true");
  await last.click();
  await expect(page).toHaveURL(/#orbit$/);
  await last.press("Home");
  await expect(first).toBeFocused();
  await expect(first).toBeInViewport({ ratio: 0.99 });
  await page.keyboard.press("ArrowRight");
  await expect(buttons.nth(1)).toBeFocused();
  await expect(last).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#spotlight$/);
  await page.keyboard.press("End");
  await expect(last).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(buttons.nth(18)).toBeFocused();
  await expect(buttons.nth(18)).toBeInViewport({ ratio: 0.99 });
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
