import { expect, type Page, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

function button(page: Page, name: string) {
  return page.getByRole("button", { name, exact: true });
}

async function expectMap(page: Page) {
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true", { timeout: 15_000 });
  const globe = page.locator("#stage canvas:not(#overlay)");
  await expect(globe).toBeVisible();
  await expect(page.locator("#overlay")).toBeVisible();
  const webgl = await globe.evaluate((el: HTMLCanvasElement) => el.getContext("webgl2") !== null);
  expect(webgl).toBe(true);
}

async function expectMapChange(page: Page, action: () => Promise<void>) {
  // One full-size capture can take over five seconds with software WebGL on a
  // CI runner. Allow for several, then still require a visible change.
  test.setTimeout(120_000);
  // Capture the composited map and its route overlay, excluding the readout and controls.
  const map = page.locator("#overlay");
  const before = await map.screenshot();
  await action();
  await expect
    .poll(async () => !(await map.screenshot()).equals(before), { timeout: 45_000 })
    .toBe(true);
}

test("gallery links open a flight map with new routes, a prompt and an embed", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/examples/");
  for (const story of ["flight", "daylight", "capitals"]) {
    const link = page.locator(`.story-link[href$="${story}/"]`);
    await expect(link).toBeVisible();
    const path = await link.evaluate((a: HTMLAnchorElement) => a.pathname);
    expect(path).toBe(`/examples/${story}/`);
  }
  await page.locator('.story-link[href$="flight/"]').click();
  await expectMap(page);
  const reading = page.locator("#reading");
  await expect(reading).toContainText("New York");
  await expect(reading).toContainText(/\d\s*km/);
  await expectMapChange(page, () => button(page, "Nairobi").click());
  await expect(reading).toContainText("Nairobi");
  await expect(reading).toContainText(/\d\s*km/);
  await button(page, "São Paulo").click();
  await expect(reading).toContainText("São Paulo");
  await button(page, "New York").click();
  await expect(reading).toContainText("New York");

  const clipboard = () => page.evaluate(() => navigator.clipboard.readText());
  await button(page, "Copy prompt").click();
  await expect.poll(clipboard).toContain("Lisbon");
  expect(await clipboard()).toContain("/examples/flight/");
  await button(page, "Copy embed").click();
  await expect.poll(clipboard).toContain("/examples/flight/?embed=1");
  expect(await clipboard()).toContain("<iframe");
});

test("mobile daylight follows UTC and unfolds into a flat map", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/examples/daylight/");
  await expectMap(page);
  const time = page.locator('input[type="range"]');
  await expect(time).toHaveAttribute("min", "0");
  await expect(time).toHaveAttribute("max", "1440");
  await expect(page.locator("#reading")).toContainText("12:00 UTC");
  await expect(page.locator("#clocks")).toContainText(/Mumbai.*17:30/s);
  await expectMapChange(page, () => time.fill("1080"));
  await expect(page.locator("#reading")).toContainText("18:00 UTC");
  await expect(page.locator("#clocks")).toContainText(/Mumbai.*23:30/s);
  await expectMapChange(page, () => button(page, "View as Flat Map (G)").click());
  await button(page, "View as Globe (G)").click();
  await expect(button(page, "View as Flat Map (G)")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("the capitals game allows retries, advances through three countries and replays", async ({
  page,
}) => {
  await page.goto("/examples/capitals/");
  await expectMap(page);
  await button(page, "Mumbai").click();
  await expect(page.locator("#reading")).toContainText(/try again|retry/i);
  await expect(button(page, "Next country")).toBeHidden();
  for (const answer of ["New Delhi", "Bangkok"]) {
    await button(page, answer).click();
    await button(page, "Next country").click();
  }
  await button(page, "Tokyo").click();
  await expect(page.locator("#reading")).toContainText("2 / 3");
  await button(page, "Play again").click();
  await expect(button(page, "New Delhi")).toBeEnabled();

  await page.goto("/examples/capitals/?embed=1");
  await expectMap(page);
  await expect(button(page, "Copy prompt")).toBeHidden();
  await expect(button(page, "Copy embed")).toBeHidden();
  await button(page, "New Delhi").click();
  await expect(button(page, "Next country")).toBeEnabled();
});

test("viewers can redirect a flight midair and pause a day before unfolding", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/examples/flight/?embed=1");
  await expectMap(page);
  const reading = page.locator("#reading");
  await button(page, "São Paulo").click();
  await expect(reading).toHaveText(/São Paulo · [1-9][\d,]* km/, { timeout: 15_000 });
  await button(page, "New York").click();
  await page.keyboard.press("g");
  await expect(button(page, "View as Globe (G)")).toBeVisible();
  await expect(reading).toHaveText("Lisbon → New York · 5,422 km", { timeout: 9000 });
  await page.goto("/examples/daylight/?embed=1");
  await expectMap(page);
  await button(page, "Play day").click();
  await expect(reading).not.toContainText("12:00 UTC");
  await button(page, "Pause").click();
  const paused = await reading.innerText();
  await expectMapChange(page, () => button(page, "View as Flat Map (G)").click());
  await expect(reading).toHaveText(paused);
});
