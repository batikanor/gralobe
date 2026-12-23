import { expect, test } from "@playwright/test";

test("the simulated election keeps county detail usable while dragging and zooming", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/examples/#globe-us-election");
  const map = page.locator("#globe-us-election");
  const canvas = map.locator("canvas").first();
  const tooltip = map.locator(".gralobe-hover-tooltip");
  const labels = map.locator(".custom-label:visible");
  await expect(map.locator(".globe-loader")).toHaveClass(/hidden/, { timeout: 15_000 });
  await canvas.scrollIntoViewIfNeeded();

  // Bound DOM work directly instead of imposing a hardware-specific FPS target.
  await expect.poll(() => labels.count()).toBeGreaterThan(10);
  expect(await labels.count()).toBeLessThan(150);
  const names = await labels.allTextContents();
  await canvas.hover();
  await expect(tooltip).toBeVisible();
  await expect(tooltip.locator("strong")).not.toBeEmpty();
  const rect = (await canvas.boundingBox())!;
  const x = rect.x + rect.width / 2;
  const y = rect.y + rect.height / 2;
  await page.mouse.down();
  await page.mouse.move(x + 24, y, { steps: 6 });
  await expect(tooltip).toBeHidden();
  await page.mouse.up();
  await expect.poll(() => labels.allTextContents()).not.toEqual(names);
  await page.mouse.move(x + 10, y);
  await expect(tooltip).toBeVisible();
  await map.locator("[data-shortcut=G]").click();
  await expect.poll(() => labels.count()).toBeLessThan(20);
  await expect.poll(() => labels.allTextContents()).toContain("North Slope");
  await canvas.hover();
  await page.mouse.wheel(0, -1800);
  await expect.poll(() => labels.count()).toBeGreaterThan(25);
  expect(await labels.count()).toBeLessThan(200);
  expect(errors).toEqual([]);
});

test("the election canvas stops drawing offscreen and resumes on return", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 720 });
  await page.goto("/examples/#globe-us-election");
  const map = page.locator("#globe-us-election");
  await expect(map.locator(".globe-loader")).toHaveClass(/hidden/, { timeout: 15_000 });
  const canvas = map.locator("canvas").first();
  // Count frames with WebGL work rather than draw calls per mesh.
  const draws = () =>
    canvas.evaluate(async (el: HTMLCanvasElement) => {
      const gl = el.getContext("webgl2")!;
      const draw = gl.drawElements;
      const painted = new Set<number>();
      let frame = 0;
      gl.drawElements = (...args) => {
        painted.add(frame);
        draw.apply(gl, args);
      };
      const start = performance.now();
      try {
        do {
          await new Promise(requestAnimationFrame);
          frame++;
        } while (performance.now() - start < 550);
        return { count: painted.size, duration: performance.now() - start };
      } finally {
        gl.drawElements = draw;
      }
    });
  await expect
    .poll(async () => {
      const { count, duration } = await draws();
      return count > 0 && count <= Math.ceil((duration * 6) / 1000);
    })
    .toBe(true);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(canvas).not.toBeInViewport();
  await expect.poll(async () => (await draws()).count).toBe(0);
  await canvas.scrollIntoViewIfNeeded();
  await expect.poll(async () => (await draws()).count).toBeGreaterThan(0);
  await expect(map.locator(".custom-label:visible").first()).toBeVisible();
});

test("a short finger drag keeps the US in view on a regional globe", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/examples/#globe-us-election");
  const map = page.locator("#globe-us-election");
  await expect(map.locator(".globe-loader")).toHaveClass(/hidden/, { timeout: 15000 });
  const canvas = map.locator("canvas").first();
  await canvas.scrollIntoViewIfNeeded();
  const labels = map.locator(".custom-label:visible");
  await expect.poll(() => labels.count()).toBeGreaterThan(10);
  const before = await labels.allTextContents();
  const bounds = (await canvas.boundingBox())!;
  const client = await page.context().newCDPSession(page);
  for (let i = 0; i <= 12; i++) {
    await client.send("Input.dispatchTouchEvent", {
      type: i === 0 ? "touchStart" : "touchMove",
      touchPoints: [
        { x: bounds.x + bounds.width * (0.68 - (0.18 * i) / 12), y: bounds.y + bounds.height / 2 },
      ],
    });
  }
  await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  // Let inertia settle. In the previous close-up view a 63px swipe
  // would spin the entire country away from the viewer.
  await page.evaluate(async () => {
    for (let i = 0; i < 20; i++) await new Promise(requestAnimationFrame);
  });
  const after = await labels.allTextContents();
  expect(after).not.toEqual(before);
  expect(after.filter((name) => before.includes(name)).length).toBeGreaterThan(5);
});
