import { expect, type Page, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

const toMap = "View as Flat Map (G)";
const toGlobe = "View as Globe (G)";

async function openStory(page: Page, path: string) {
  await page.goto(`/examples/${path}`);
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true", { timeout: 15000 });
  const projection = page.locator('.gralobe-toolbar [data-shortcut="G"]');
  const fullscreen = page.locator('.gralobe-toolbar [data-shortcut="F"]');
  await expect(projection).toBeVisible();
  await expect(fullscreen).toBeVisible();
  return { projection, fullscreen };
}

test("carbon keeps its selection and year through G, F and Escape", async ({ page }) => {
  const { projection, fullscreen } = await openStory(
    page,
    "carbon/?country=356&year=2024&metric=total&view=flat",
  );
  await expect(projection).toHaveAttribute("title", toGlobe);
  const year = page.getByLabel("Emissions year");
  await year.fill("2005");
  await year.focus();
  await page.keyboard.press("g");
  await expect(projection).toHaveAttribute("title", toMap);
  await expect(page).toHaveURL(/view=globe/);

  const expanded = page.locator("#viewer:fullscreen");
  await fullscreen.click();
  await expect(expanded).toBeVisible();
  await expect(year).toBeInViewport();
  await projection.click();
  await expect(projection).toHaveAttribute("title", toGlobe);
  await page.keyboard.press("Escape");
  await expect(expanded).toHaveCount(0);
  await projection.focus();
  await page.keyboard.press("f");
  await expect(expanded).toBeVisible();
  await page.keyboard.press("f");
  await expect(expanded).toHaveCount(0);
  await expect(page.getByLabel("Follow country")).toHaveValue("356");
  await expect(year).toHaveValue("2005");
  await expect(page).toHaveURL(/view=flat/);
});

test("mobile flight and capitals embeds switch projection without resetting the story", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 580 });
  for (const [story, choice] of [
    ["flight", "Nairobi"],
    ["capitals", "New Delhi"],
  ]) {
    const { projection, fullscreen } = await openStory(page, `${story}/?embed=1`);
    await expect(projection).toHaveAttribute("title", toMap);
    await expect(fullscreen).toBeInViewport({ ratio: 1 });
    await page.getByRole("button", { name: choice, exact: true }).click();
    const reading = page.locator("#reading");
    await expect(reading).toContainText(choice);
    if (story === "flight") await expect(reading).toContainText("6,463 km");
    const result = await reading.innerText();
    const globe = await page.locator("#overlay").screenshot();
    await projection.click();
    await expect(projection).toHaveAttribute("title", toGlobe);
    expect((await page.locator("#overlay").screenshot()).equals(globe)).toBe(false);
    await projection.click();
    await expect(projection).toHaveAttribute("title", toMap);
    await expect(reading).toHaveText(result);
    if (story === "capitals") {
      await expect(page.getByRole("button", { name: "Next country" })).toBeEnabled();
    }
  }
});

test("daylight, shipping and constellation embeds default to both controls", async ({ page }) => {
  for (const story of ["daylight", "shipping", "constellation"]) {
    const { projection } = await openStory(page, `${story}/?embed=1`);
    await expect(projection).toHaveAttribute("title", toMap);
    await projection.click();
    await expect(projection).toHaveAttribute("title", toGlobe);
  }
});

test("copied embeds allow fullscreen and the toolbar can be explicitly hidden", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const { projection } = await openStory(page, "carbon/");
  // A text field in a host page must retain its own keyboard input.
  await page.evaluate(() => document.body.append(document.createElement("textarea")));
  const input = page.locator("textarea");
  await input.pressSequentially("gf");
  await expect(input).toHaveValue("gf");
  await expect(projection).toHaveAttribute("title", toGlobe);
  await expect(page.locator("#viewer:fullscreen")).toHaveCount(0);

  await page.getByRole("button", { name: "Copy prompt" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "G switches between flat map and globe",
  );
  await page.getByRole("button", { name: "Copy embed" }).click();
  const html = await page.evaluate(() => navigator.clipboard.readText());
  expect(html).toMatch(/\ballowfullscreen\b/i);
  const host = await context.newPage();
  await host.setContent(html);
  const frame = host.frameLocator("iframe");
  await frame.locator('[data-shortcut="F"]').click();
  await expect(frame.locator("#viewer:fullscreen")).toBeVisible();
  await frame.locator('[data-shortcut="G"]').click();
  await expect(frame.locator('[data-shortcut="G"]')).toHaveAttribute("title", toMap);
  await frame.locator('[data-shortcut="F"]').click();
  await expect(frame.locator("#viewer:fullscreen")).toHaveCount(0);
  await host.close();
  const url = new URL(html.match(/src="([^"]+)"/)![1].replaceAll("&amp;", "&"));
  expect(url.searchParams.get("embed")).toBe("1");
  expect(url.searchParams.get("toolbar")).not.toBe("0");
  url.searchParams.set("toolbar", "0");
  await page.goto(url.href);
  await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true", { timeout: 15000 });
  await expect(page.locator(".gralobe-toolbar")).toBeHidden();
  await expect(page.getByLabel("Emissions year")).toBeVisible();
  await page.keyboard.press("g");
  await page.keyboard.press("f");
  await expect(page.locator("#viewer:fullscreen")).toHaveCount(0);
});

test("a host blocking native fullscreen can still expand and exit the map", async ({
  page,
  baseURL,
}) => {
  const src = new URL("/examples/carbon/", baseURL).href;
  await page.setContent(
    `<iframe allow="fullscreen 'none'" src="${src}" width="750" height="680"></iframe>`,
  );
  const frame = page.frameLocator("iframe");
  await frame.locator('[data-shortcut="F"]').click();
  await expect(frame.locator("#viewer[data-gralobe-expanded]")).toBeInViewport();
  await page.keyboard.press("Escape");
  await expect(frame.locator("#viewer[data-gralobe-expanded]")).toHaveCount(0);
});
