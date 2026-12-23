import { expect, type Page, test } from "@playwright/test";

test.beforeEach(async ({ context, page }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.emulateMedia({ reducedMotion: "reduce" });
});

async function copy(page: Page, id = "link") {
  const button = page.locator(`#${id}`);
  await button.click();
  await expect(button).toHaveText("Copied ✓");
  return page.evaluate(() => navigator.clipboard.readText());
}

async function reopen(page: Page, link: URL) {
  await page.goto(link.href);
  await page.reload();
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true", { timeout: 15000 });
}

test("the carbon link restores the current country, year, units and projection", async ({
  page,
}) => {
  await page.goto("/examples/carbon/?country=356&year=2024&metric=total&view=flat&tracker=test");
  await page.getByLabel("Emissions year").fill("2005");
  await page.getByRole("button", { name: "Per person" }).click();
  await page.getByRole("button", { name: "View as Globe (G)" }).click();
  const link = new URL(await copy(page));
  expect(Object.fromEntries(link.searchParams)).toEqual({
    country: "356",
    year: "2005",
    metric: "person",
    view: "globe",
  });
  await reopen(page, link);
  await expect(page.getByLabel("Emissions year")).toHaveValue("2005");
  await expect(page.getByRole("button", { name: "Per person" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByRole("button", { name: "View as Flat Map (G)" })).toBeVisible();
});

test("mobile flight actions fit one row and agree on the route, including in an embed", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.goto("/examples/flight/?destination=invalid&toolbar=0&view=flat&x=private");
  await expect(page.locator("#reading")).toContainText("New York");
  await page.getByRole("button", { name: "São Paulo" }).click();
  const tops = await page
    .locator(".actions button")
    .evaluateAll((buttons) => buttons.map((b) => b.getBoundingClientRect().top));
  expect(new Set(tops).size).toBe(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const link = new URL(await copy(page));
  expect(Object.fromEntries(link.searchParams)).toEqual({
    destination: "São Paulo",
    view: "flat",
    toolbar: "0",
  });
  expect(await copy(page, "prompt")).toContain(link.href);
  const embed = await copy(page, "embed");
  const src = await page.evaluate(
    (html) => new DOMParser().parseFromString(html, "text/html").querySelector("iframe")!.src,
    embed,
  );
  expect(src).toEqual(link.href.replace("?", "?embed=1&"));
  await reopen(page, new URL(src));
  await expect(page.locator("#reading")).toContainText("São Paulo");
  await expect(page.locator(".actions, .gralobe-toolbar")).toHaveCount(0);
});

test("a blocked clipboard leaves one selectable field for manual copying", async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await page.goto("/examples/flight/?destination=Nairobi");
  await page.locator("#link").click();
  const field = page.locator(".actions + textarea");
  await expect(field).toHaveAccessibleName("Copy link");
  await expect(field).toHaveValue(/destination=Nairobi/);
  expect(
    await field.evaluate(
      (el: HTMLTextAreaElement) => el.selectionEnd - el.selectionStart === el.value.length,
    ),
  ).toBe(true);
  await page.locator("#embed").click();
  await expect(page.locator("textarea")).toHaveCount(1);
  await expect(field).toHaveAccessibleName("Copy embed");
  await expect(field).toHaveValue(/^<iframe/);
});

test("daylight restores the scrubbed UTC minute and validates incoming time", async ({ page }) => {
  await page.goto("/examples/daylight/?minutes=9999");
  await expect(page.locator("#reading")).toHaveText("12:00 UTC");
  await page.getByRole("button", { name: "View as Flat Map (G)" }).click();
  await page.getByLabel("Time in UTC").fill("1080");
  const link = new URL(await copy(page));
  expect(Object.fromEntries(link.searchParams)).toEqual({ minutes: "1080", view: "flat" });
  await reopen(page, link);
  await expect(page.locator("#reading")).toHaveText("18:00 UTC");
  await expect(page.getByRole("button", { name: "View as Globe (G)" })).toBeVisible();
});

test("sharing a revealed answer starts a fresh three-round quiz on that country", async ({
  page,
}) => {
  await page.goto("/examples/capitals/?country=invalid&answer=Tokyo&score=3");
  const click = (name: string) => page.getByRole("button", { name, exact: true }).click();
  await click("Mumbai");
  await click("New Delhi");
  await click("Next country");
  await click("Bangkok");
  const link = new URL(await copy(page));
  expect(Object.fromEntries(link.searchParams)).toEqual({ country: "Thailand", view: "globe" });
  await reopen(page, link);
  await expect(page.locator("#reading")).toHaveText("1 / 3 · Capital of Thailand?");
  await click("Bangkok");
  await click("Next country");
  await click("Tokyo");
  await click("Next country");
  await click("New Delhi");
  await expect(page.locator("#reading")).toContainText("3 / 3 on the first try");
});
