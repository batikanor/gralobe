import { expect, test } from "@playwright/test";

test("the best location responds to radius and the link restores it on the flat map", async ({
  page,
}) => {
  await page.goto("/examples/network/?radius=-1&hub=Unknown");
  const reading = page.locator("#reading");
  const hub = page.getByLabel("Second hub");
  const range = page.getByRole("slider");
  const find = page.locator("#actions button");
  await expect(reading).toHaveText("538 of 664 orders · 81% coverage", { timeout: 15000 });
  await expect(hub).toHaveValue("San Francisco");
  await find.click();
  await expect(reading).toHaveText("570 of 664 orders · 86% coverage");
  await expect(hub).toHaveValue("Denver");
  await expect(find).toBeDisabled();
  for (let i = 0; i < 4; i++) await range.press("ArrowLeft");
  await expect(range).toHaveValue("1200");
  await page.keyboard.press("g");
  await find.click();
  await expect(hub).toHaveValue("San Francisco");
  await expect(page).toHaveURL(
    ({ searchParams: params }) =>
      params.get("radius") === "1200" &&
      params.get("hub") === "San Francisco" &&
      params.get("view") === "flat",
  );
  await page.reload();
  await expect(reading).toHaveText("465 of 664 orders · 70% coverage", { timeout: 15000 });
  await expect(hub).toHaveValue("San Francisco");
  await expect(range).toHaveValue("1200");
  await expect(page.locator('[data-shortcut="G"]')).toHaveAttribute("title", "View as Globe (G)");
  await hub.selectOption("Montréal");
  await expect(page.locator(".hub-key")).toContainText("Added +0");
});

test("the prompt and embed carry the current delivery plan", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/examples/network/?toolbar=0");
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true", { timeout: 15000 });
  await page.getByLabel("Second hub").selectOption("Montréal");
  await page.getByRole("slider").press("End");
  const clipboard = () => page.evaluate(() => navigator.clipboard.readText());
  await page.locator("#prompt").click();
  await expect.poll(clipboard).toContain("Montréal and a 2,000 km radius");
  expect(await clipboard()).toContain("Hide the bottom-right toolbar");
  await page.locator("#embed").click();
  await expect
    .poll(clipboard)
    .toContain("embed=1&amp;hub=Montr%C3%A9al&amp;radius=2000&amp;view=globe&amp;toolbar=0");
});

test("a narrow touch embed keeps the selected hub when switching views", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 320, height: 680 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  await page.goto("/examples/network/?embed=1&view=flat");
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true", { timeout: 15000 });
  await expect(page.locator("#note")).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  // Denver is near the middle of the visible US in the 320px flat embed.
  await page.locator("#overlay").tap({ position: { x: 134, y: 221 } });
  await expect(page.getByLabel("Second hub")).toHaveValue("Denver");
  const toggle = page.locator('[data-shortcut="G"]');
  await toggle.tap();
  await expect(toggle).toHaveAttribute("title", "View as Flat Map (G)");
  await expect(page.locator('[data-shortcut="F"]')).toBeInViewport();
  await expect(page.locator("#reading")).toHaveText("570 of 664 orders · 86% coverage");
  await expect(page).toHaveURL(/\?embed=1&view=flat$/);
  await page.close();
});
