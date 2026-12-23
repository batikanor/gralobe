import { expect, type Page, test } from "@playwright/test";

const alternatives = ["blue", "paper", "moss", "plum"];
test.use({ reducedMotion: "reduce" });

async function copiedEmbed(page: Page) {
  await page.locator("#code").click();
  await page.locator("#copy-embed").click();
  await expect(page.locator("#copy-embed")).toContainText("Copied");
  const src = await page.evaluate(async () => {
    const html = await navigator.clipboard.readText();
    return new DOMParser().parseFromString(html, "text/html").querySelector("iframe")!.src;
  });
  await page.keyboard.press("Escape");
  return new URL(src);
}

test("mobile theme links open the requested map and preserve it in feedback", async ({ page }) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 390, height: 844 });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  for (const theme of ["", "unknown", "ember", ...alternatives]) {
    await page.goto(theme ? `/?theme=${theme}#cities` : "/");
    await expect(page.locator("#orb canvas")).toBeVisible({ timeout: 15_000 });
    const active = alternatives.includes(theme) ? theme : "ember";
    await expect(page.locator("html")).toHaveAttribute("data-theme", active);
    await expect(page.locator("#themes [aria-pressed=true]")).toHaveAttribute(
      "data-palette",
      active,
    );
    if (active === "ember") {
      await expect(page.locator("body")).toHaveCSS("background-color", "rgb(16, 14, 12)");
      await expect(page.locator("h1:visible i")).toHaveCSS("color", "rgb(255, 148, 87)");
      await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#100e0c");
    } else if (active === "blue") {
      await expect(page.locator("h1:visible i")).toHaveCSS("color", "rgb(98, 186, 255)");
    }
    const scene = theme ? "cities" : "unfold";
    await expect(page.locator(`[data-scene=${scene}]`)).toHaveAttribute("aria-pressed", "true");
    const mail = new URL((await page.locator("#mail").getAttribute("href")) ?? "");
    const link = new URL(mail.searchParams.get("body")!.split("\n")[0]);
    expect(link.searchParams.get("theme")).toBe(active === "ember" ? null : active);
    expect(link.hash).toBe(`#${scene}`);
  }
  expect(errors).toEqual([]);
});

test("switching palettes recolors the same globe and carries through to the embed", async ({
  page,
  context,
}) => {
  test.setTimeout(60_000);
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/#spotlight");
  await expect(page.locator("#orb canvas")).toBeVisible({ timeout: 15_000 });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "ember");
  await page.locator("#prompt").click();
  await expect(page.locator("#prompt")).toContainText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("#ff9457");
  const emberEmbed = await copiedEmbed(page);
  expect(emberEmbed.search).toBe("?embed=1");
  expect(emberEmbed.hash).toBe("#spotlight");
  const start = await page.evaluate(() => performance.timeOrigin);
  // Sample only the globe interior. The surrounding star field is randomized.
  const patch = async () => {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    const pixels = await page.screenshot({ clip: { x: 875, y: 290, width: 88, height: 82 } });
    return pixels.toString("base64");
  };
  const renders = new Set([await patch()]);
  for (const theme of alternatives) {
    await page.locator(`#themes [data-palette=${theme}]`).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    await expect(page.locator("[data-scene=spotlight]")).toHaveAttribute("aria-pressed", "true");
    expect(new URL(page.url()).searchParams.get("theme")).toBe(theme);
    expect(new URL(page.url()).hash).toBe("#spotlight");
    expect(await page.evaluate(() => performance.timeOrigin)).toBe(start);
    await expect.poll(async () => !renders.has(await patch())).toBe(true);
    renders.add(await patch());
    if (theme === "blue") {
      const blueEmbed = await copiedEmbed(page);
      expect(blueEmbed.searchParams.get("theme")).toBe("blue");
      expect(blueEmbed.hash).toBe("#spotlight");
    }
  }
  await page.locator("#prompt").click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain("plum palette");
  const prompt = await page.evaluate(() => navigator.clipboard.readText());
  expect(prompt).toContain("#f7a4be");
  expect(prompt).toContain("theme=plum#spotlight");
  const url = await copiedEmbed(page);
  expect(url.searchParams.get("embed")).toBe("1");
  expect(url.searchParams.get("theme")).toBe("plum");
  expect(url.hash).toBe("#spotlight");
  for (const [embed, theme] of [
    [url, "plum"],
    [emberEmbed, "ember"],
  ] as const) {
    await page.goto(embed.href);
    await expect(page.locator("#orb canvas")).toBeVisible({ timeout: 15_000 });
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    await expect(page.locator("header")).toBeHidden();
  }
});
