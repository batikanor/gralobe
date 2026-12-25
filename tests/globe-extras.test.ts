import { expect, type Page, test } from "@playwright/test";

const image = (color: string) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="32"><rect width="64" height="32" fill="${color}"/></svg>`,
  );
let lightsRequests = 0;

test.beforeEach(async ({ page }) => {
  lightsRequests = 0;
  const headers = { "access-control-allow-origin": "*" };
  for (const name of ["earth_atmos_2048.jpg", "earth_lights_2048.png"]) {
    // The page may ask for the original address or the site's own copy.
    await page.route(`**/${name}`, (route) => {
      const lights = name.includes("lights");
      if (lights) lightsRequests++;
      return route.fulfill({
        contentType: "image/svg+xml",
        headers,
        body: image(lights ? "#fff" : "#000"),
      });
    });
  }
  await page.goto("/tests/fixtures/combined.html");
  await page.evaluate(() => (window as any).integrationReady);
  // The map opens flat and folds into a globe.
  await page.waitForFunction(() => (window as any).globe.morph === 1, null, { timeout: 20_000 });
  await page.evaluate(() => {
    const { globe } = window as any;
    globe.material.uniforms.uDataOpacity.value = 0;
    globe.stars.visible = false;
  });
});

/** Brightness of the drawn map at a distance from the globe's center, in globe radii. */
const brightness = (page: Page, distance: number) =>
  page.evaluate((radii) => {
    const { renderer, scene, camera } = (window as any).globe;
    renderer.render(scene, camera);
    const gl = renderer.getContext();
    const reach = camera.position.length();
    const visible = 50 / Math.sqrt(reach * reach - 50 * 50);
    const halfView = Math.tan((camera.fov * Math.PI) / 360);
    const x = gl.drawingBufferWidth / 2;
    const y = gl.drawingBufferHeight / 2;
    const pixel = new Uint8Array(4);
    const up = y + (radii * visible * y) / halfView;
    gl.readPixels(x, up, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    return pixel[0] + pixel[1] + pixel[2];
  }, distance);

const setEffects = (page: Page, effects: object) =>
  page.evaluate((value) => (window as any).globe.setEffects(value), effects);

const rotation = (page: Page) =>
  page.evaluate(() => ((window as any).globe.globe.rotation.y * 180) / Math.PI);

test("the halo lights the space around the globe and can be switched off", async ({ page }) => {
  const dark = await brightness(page, 1.03);
  await setEffects(page, { halo: true, haloColor: "#ffffff" });
  expect(await brightness(page, 1.03)).toBeGreaterThan(dark + 60);
  // It fades out well before the edge of the view.
  expect(Math.abs((await brightness(page, 1.3)) - dark)).toBeLessThan(12);
  await setEffects(page, { halo: false });
  expect(await brightness(page, 1.03)).toBe(dark);
});

test("city lights load on request and shine on the dark side only", async ({ page }) => {
  expect(lightsRequests).toBe(0);
  const face = (lon: number) =>
    page.evaluate((degrees) => {
      const angle = (degrees * Math.PI) / 180;
      (window as any).globe.camera.position.set(Math.sin(angle) * 150, 0, Math.cos(angle) * 150);
      (window as any).globe.controls.update();
    }, lon);
  await setEffects(page, { cityLights: true });
  await face(-135);
  await expect.poll(() => brightness(page, 0)).toBeGreaterThan(300);
  await face(45);
  expect(await brightness(page, 0)).toBeLessThan(60);
  await face(-135);
  await setEffects(page, { cityLights: false });
  expect(await brightness(page, 0)).toBeLessThan(60);
  await setEffects(page, { cityLights: true });
  expect(await brightness(page, 0)).toBeGreaterThan(300);
  expect(lightsRequests).toBe(1);
});

test("borders draw the edge of a country and survive a highlight", async ({ page }) => {
  const borderInk = () =>
    page.evaluate(() => {
      const { uHighlightTexture, uBorders } = (window as any).globe.material.uniforms;
      const canvas = uHighlightTexture.value?.image as HTMLCanvasElement | undefined;
      if (!canvas) return { shown: uBorders.value, ink: 0 };
      const { data } = canvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height);
      let ink = 0;
      for (let i = 2; i < data.length; i += 4) if (data[i] > 200) ink++;
      return { shown: uBorders.value, ink };
    });
  expect(await borderInk()).toEqual({ shown: 0, ink: 0 });
  await setEffects(page, { borders: true });
  const drawn = await borderInk();
  expect(drawn.shown).toBe(1);
  expect(drawn.ink).toBeGreaterThan(500);
  await page.evaluate(async () => {
    await (window as any).globe.highlight("NO", { focus: false });
    await (window as any).globe.highlight("FR", { focus: false });
  });
  expect(await borderInk()).toEqual(drawn);
  await setEffects(page, { borders: false });
  expect((await borderInk()).shown).toBe(0);
});

test("the globe turns at the chosen speed and holds still for a camera move", async ({ page }) => {
  await page.evaluate(() => {
    const { globe } = window as any;
    globe.setAutoRotate(true, 30);
  });
  const turned = await page.evaluate(async () => {
    const { globe } = window as any;
    // Drive single frames 50 ms apart, whatever the machine's own speed.
    cancelAnimationFrame(globe.animationId);
    const clock = performance.now.bind(performance);
    let now = clock();
    performance.now = () => now;
    globe.lastTurn = now / 1000;
    const start = globe.globe.rotation.y;
    for (let i = 0; i < 20; i++) {
      now += 50;
      globe.animate();
      cancelAnimationFrame(globe.animationId);
    }
    const degrees = ((globe.globe.rotation.y - start) * 180) / Math.PI;
    performance.now = clock;
    globe.lastTurn = clock() / 1000;
    globe.animate();
    return degrees;
  });
  expect(turned).toBeCloseTo(30, 1);

  await page.evaluate(() => {
    void (window as any).globe.focusCountry("FR", { duration: 60_000 });
  });
  const held = await rotation(page);
  await page.waitForTimeout(400);
  expect(await rotation(page)).toBe(held);
  await page.evaluate(() => (window as any).globe.setAutoRotate(false));
});
