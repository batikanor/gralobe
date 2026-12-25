import { expect, test } from "@playwright/test";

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
  await page.evaluate(() => {
    // Wait until the country in the middle has its color, also on a slow computer.
    (window as any).untilColored = async () => {
      const { renderer, scene, camera } = (window as any).globe;
      const pen = new OffscreenCanvas(1, 1).getContext("2d")!;
      for (let red = 0, blue = 0; Math.max(red, blue) < 150; ) {
        await new Promise((done) => setTimeout(done, 100));
        renderer.render(scene, camera);
        const { width, height } = renderer.domElement;
        pen.drawImage(renderer.domElement, width / 2, height / 2, 1, 1, 0, 0, 1, 1);
        [red, , blue] = pen.getImageData(0, 0, 1, 1).data;
      }
    };
  });
});

const definition = {
  id: "example",
  name: "Example",
  unit: "",
  description: "",
  colorScale: ["#0000ff", "#0000ff", "#ff0000"],
  domain: [0, 1],
};

test("a GIF shows the globe and the colors that appear later", async ({ page }) => {
  const result = await page.evaluate(async (definition) => {
    const { globe } = window as any;
    globe.setStatistic({ definition, values: { FR: 0 } });
    await (window as any).untilColored();
    let file: Blob | undefined;
    const createObjectURL = URL.createObjectURL;
    URL.createObjectURL = (blob) => {
      file = blob as Blob;
      return createObjectURL(blob);
    };
    const recording = globe.recordGif({ duration: 2, fps: 5, width: 600, height: 400 });
    // The first picture is taken at once, all others after this change.
    globe.setStatistic({ definition, values: { FR: 1 } });
    await recording;
    const decoder = new (window as any).ImageDecoder({
      type: "image/gif",
      data: await file!.arrayBuffer(),
    });
    await decoder.tracks.ready;
    await decoder.completed;
    const { frameCount } = decoder.tracks.selectedTrack;
    let milliseconds = 0;
    const colors = [];
    for (let frameIndex = 0; frameIndex < frameCount; frameIndex++) {
      const { image } = await decoder.decode({ frameIndex });
      milliseconds += image.duration / 1000;
      const pen = new OffscreenCanvas(600, 400).getContext("2d")!;
      pen.drawImage(image, 0, 0);
      colors.push([...pen.getImageData(300, 200, 1, 1).data]);
    }
    return { milliseconds, first: colors[0], last: colors[frameCount - 1] };
  }, definition);
  const [red, , blue] = result.first;
  expect(blue).toBeGreaterThan(red + 60);
  expect(result.last[0]).toBeGreaterThan(result.last[2] + 60);
  // As long as the recording. One capture of a slow computer can take seconds.
  expect(result.milliseconds).toBeGreaterThan(1700);
  expect(result.milliseconds).toBeLessThan(10_000);
});

test("a video shows the globe and has more than one picture", async ({ page }) => {
  const result = await page.evaluate(async (definition) => {
    const { globe } = window as any;
    globe.setStatistic({ definition, values: { FR: 1 } });
    await (window as any).untilColored();
    const saved = new Promise<Blob>((done) => {
      const createObjectURL = URL.createObjectURL;
      URL.createObjectURL = (blob) => {
        done(blob as Blob);
        return createObjectURL(blob);
      };
    });
    await globe.recordVideo({ duration: 4 });
    const video = document.createElement("video");
    video.muted = true;
    video.src = URL.createObjectURL(await saved);
    await video.play();
    await new Promise((done) => {
      video.onended = done;
    });
    const canvas = new OffscreenCanvas(video.videoWidth, video.videoHeight);
    const pen = canvas.getContext("2d")!;
    pen.drawImage(video, 0, 0);
    const center = pen.getImageData(canvas.width / 2, canvas.height / 2, 1, 1).data;
    return { seconds: video.currentTime, center: [...center] };
  }, definition);
  expect(result.center[0]).toBeGreaterThan(result.center[2] + 60);
  // A single picture has no length. A slow computer records only a few.
  expect(result.seconds).toBeGreaterThan(0.1);
});
