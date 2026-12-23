import { expect, test } from "@playwright/test";

test("the keyboard finder reaches collapsed maps, resets, and respects input focus", async ({
  page,
}) => {
  await page.goto("/examples/");
  const field = page.getByRole("combobox", { name: "Find an example" });
  await page.locator(".story-link").first().waitFor();
  await page.keyboard.press("/");
  await expect(field).toBeFocused();
  const options = page.locator('#find-results [role="option"]');
  await expect(options).toHaveCount(36);
  await field.fill("CO₂");
  await expect(options).toHaveCount(3);
  await field.press("ArrowDown");
  await expect(field).toHaveAttribute("aria-activedescendant", "result-carbon");
  await field.press("ArrowDown");
  await expect(options.nth(1)).toHaveAttribute("aria-selected", "true");
  await field.press("ArrowUp");
  await expect(field).toHaveAttribute("aria-activedescendant", "result-carbon");
  await field.press("Escape");
  await expect(field).toHaveAttribute("aria-expanded", "false");
  await field.fill("unmatched words");
  await expect(options).toHaveCount(0);
  await expect(page.locator('.finder [role="status"]')).toContainText("No matches");
  await field.fill("election");
  await field.press("/");
  await expect(field).toHaveValue("election/");
  await field.press("Enter");
  await expect(page).toHaveURL(/\/examples\/#globe-us-election$/);
  await expect(field).toBeEmpty();
  await expect(page.locator("#globe-us-election .globe-loader")).toHaveClass(/hidden/, {
    timeout: 15000,
  });
  await expect(page.locator("#globe-us-election canvas").first()).toBeInViewport();
  await page.keyboard.press("/");
  await expect(field).toBeFocused();
  await expect(field).toBeInViewport();
  await page.getByRole("heading", { name: "Examples." }).click();
  await expect(field).toHaveAttribute("aria-expanded", "false");
});

test.describe("touch finder", () => {
  test.use({ viewport: { width: 320, height: 680 }, hasTouch: true, isMobile: true });
  test("opens a matching story, keeps suggested results inside the screen and dismisses on selection", async ({
    page,
  }) => {
    await page.goto("/examples/");
    const field = page.getByRole("combobox", { name: "Find an example" });
    await field.tap();
    await field.fill("internet access");
    const result = page.getByRole("option", { name: /The digital divide/ });
    await expect(result).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await result.tap();
    await expect(page).toHaveURL(/\/examples\/divide\/(\?|$)/);
    await expect(page.locator("#viewer")).toHaveAttribute("data-ready", "true", { timeout: 15000 });
    await page.goBack();
    await expect(field).toHaveAttribute("aria-expanded", "false");
  });
});
