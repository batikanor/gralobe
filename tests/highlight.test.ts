import { expect, type Page, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("https://raw.githubusercontent.com/**/earth_atmos_2048.jpg", (route) =>
    route.fulfill({
      contentType: "image/png",
      headers: { "access-control-allow-origin": "*" },
      body: Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a0ioAAAAASUVORK5CYII=",
        "base64",
      ),
    }),
  );
  await page.goto("/tests/fixtures/combined.html");
  await page.evaluate(() => (window as any).integrationReady);
});

const highlighted = (page: Page) =>
  page.locator("#globe .gralobe-highlight").getAttribute("aria-label");

/** Longitude and latitude at the center of the view. */
const viewCenter = (page: Page) =>
  page.evaluate(() => {
    const { x, y, z } = (window as any).globe.camera.position;
    const degrees = 180 / Math.PI;
    return [Math.atan2(x, z) * degrees, Math.asin(y / Math.hypot(x, y, z)) * degrees];
  });

test("highlight lights up the country, names it and turns the globe to it", async ({ page }) => {
  const redAtCenter = () =>
    page.evaluate(() => {
      const { renderer, scene, camera } = (window as any).globe;
      renderer.render(scene, camera);
      const gl = renderer.getContext();
      const pixel = new Uint8Array(4);
      const [x, y] = [gl.drawingBufferWidth / 2, gl.drawingBufferHeight / 2];
      gl.readPixels(x, y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      return [...pixel];
    });
  await expect(page.locator(".gralobe-highlight")).toHaveCount(0);
  await page.evaluate(() => (window as any).globe.highlight("NO", { color: "#ff0000" }));
  expect(await highlighted(page)).toBe("Norway highlighted");
  // The fixture draws Norway as a square centered on 30° E at the equator.
  const [lon, lat] = await viewCenter(page);
  expect(lon).toBeCloseTo(30, 0);
  expect(lat).toBeCloseTo(0, 0);
  await expect.poll(async () => (await redAtCenter())[0]).toBeGreaterThan(190);
  const [red, green] = await redAtCenter();
  expect(red - green).toBeGreaterThan(80);

  await page.evaluate(() => (window as any).globe.clearHighlight());
  await expect(page.locator(".gralobe-highlight")).toBeHidden();
  const [plainRed, plainGreen] = await redAtCenter();
  expect(plainRed - plainGreen).toBeLessThan(80);
});

test("codes, numbers and names in English or German lead to the same country", async ({ page }) => {
  for (const name of ["NOR", "578", "Norway", "Norwegen", "no"]) {
    await page.evaluate((name) => (window as any).globe.highlight(name, { focus: false }), name);
    expect(await highlighted(page), name).toBe("Norway highlighted");
    await page.evaluate(() => (window as any).globe.clearHighlight());
  }
});

test("the camera travels around the globe instead of through it", async ({ page }) => {
  const nearest = await page.evaluate(async () => {
    const { globe } = window as any;
    globe.camera.position.set(0, 0, -160);
    let closest = Number.POSITIVE_INFINITY;
    const watch = setInterval(() => {
      closest = Math.min(closest, globe.camera.position.length());
    }, 10);
    await globe.focusCountry("NO", { duration: 800 });
    clearInterval(watch);
    return closest;
  });
  expect(nearest).toBeGreaterThan(140);
  await expect(page.locator(".gralobe-highlight")).toHaveCount(0);
});

test("a tour visits every country in order and then resolves", async ({ page }) => {
  const stops = await page.evaluate(async () => {
    const seen: unknown[] = [];
    await (window as any).globe.tour(["FR", "Norway"], {
      duration: 100,
      hold: 50,
      onStop: (name: string, index: number) => seen.push([name, index]),
    });
    return seen;
  });
  expect(stops).toEqual([
    ["France", 0],
    ["Norway", 1],
  ]);
  expect(await highlighted(page)).toBe("Norway highlighted");
});

test("dragging the map takes over from a looping tour", async ({ page }) => {
  await page.evaluate(() => {
    const state = window as any;
    state.stops = 0;
    state.tourEnded = false;
    state.globe
      .tour(["FR", "NO"], { duration: 100, hold: 200, loop: true, onStop: () => state.stops++ })
      .then(() => {
        state.tourEnded = true;
      });
  });
  await expect.poll(() => page.evaluate(() => (window as any).stops)).toBeGreaterThan(2);
  await page.mouse.move(360, 250);
  await page.mouse.down();
  await page.mouse.move(400, 260, { steps: 3 });
  await page.mouse.up();
  await expect.poll(() => page.evaluate(() => (window as any).tourEnded)).toBe(true);
  const stops = await page.evaluate(() => (window as any).stops);
  await page.waitForTimeout(700);
  expect(await page.evaluate(() => (window as any).stops)).toBe(stops);
});

test("a highlight waits for the map to unfold and works on the flat view", async ({ page }) => {
  const result = await page.evaluate(async () => {
    const { globe } = window as any;
    globe.toFlat();
    await globe.highlight("NO");
    return { morph: globe.getMorph(), x: globe.controls.target.x, y: globe.controls.target.y };
  });
  expect(result.morph).toBe(0);
  // 30° E on a flat map with a radius of 50.
  expect(result.x).toBeCloseTo((30 / 180) * Math.PI * 50, 0);
  expect(result.y).toBeCloseTo(0, 0);
});

test("an unknown country is reported before a tour sets off", async ({ page }) => {
  const outcome = await page.evaluate(async () => {
    let stops = 0;
    const message = await (window as any).globe
      .tour(["FR", "Atlantis"], { onStop: () => stops++ })
      .catch((error: Error) => error.message);
    return { message, stops };
  });
  expect(outcome.message).toContain('no "Atlantis"');
  expect(outcome.stops).toBe(0);
});

test("destroying the map during a tour ends it quietly", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.evaluate(async () => {
    const { globe } = window as any;
    const tour = globe.tour(["FR", "NO"], { loop: true, duration: 300 });
    await new Promise((resolve) => setTimeout(resolve, 150));
    globe.destroy();
    await tour;
  });
  await expect(page.locator(".gralobe-highlight")).toHaveCount(0);
  expect(errors).toEqual([]);
});
