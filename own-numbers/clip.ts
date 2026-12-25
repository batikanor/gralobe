import { download } from "./download";
import { drawWords } from "./frame";
import { createGlobe, type MapContent, type View } from "./map";
import { eachYear } from "./timeline";

const width = 1280;
const height = 720;
const formats = [
  "video/mp4;codecs=avc1.640028",
  "video/mp4",
  "video/webm;codecs=vp9",
  "video/webm",
];

/**
 * Play through all years on a second map of the clip's size, record it and save it.
 * Browsers without a video recorder save a GIF.
 */
export async function saveClip(
  borders: string,
  content: MapContent,
  view: View,
  name: string,
  onYear: (year: string) => void,
) {
  const box = document.createElement("div");
  box.inert = true;
  // It stays inside the window, because browsers stop drawing what is outside.
  box.style.cssText = `position:fixed;top:0;left:0;width:${width}px;height:${height}px;opacity:0;pointer-events:none;z-index:-1`;
  document.body.append(box);
  const map = createGlobe(box, borders, content, view);
  try {
    if (!map) throw Error("The globe cannot be drawn");
    const years = Object.keys(content.years ?? {});
    let year = years[0];
    map.show(content, year);
    await map.ready;
    // The colors fade in at first. Wait until they no longer change.
    const strength = () => map.globe["material"]?.uniforms.uDataOpacity.value ?? 0;
    for (let before = -1; before !== strength() || before === 0; ) {
      before = strength();
      await new Promise((done) => setTimeout(done, 300));
    }
    const play = () =>
      eachYear(years, (next) => {
        year = next;
        map.showYear(next);
        onYear(next);
      });

    const mimeType =
      typeof MediaRecorder === "undefined"
        ? undefined
        : formats.find((format) => MediaRecorder.isTypeSupported(format));
    if (!mimeType) {
      const exporter = map.globe["exporter"]!;
      exporter.startGifCapture({ width: 640, height: 360 });
      let playing = true;
      const played = play().then(() => {
        playing = false;
      });
      while (playing) {
        exporter.captureGifFrame();
        await new Promise((done) => setTimeout(done, 125));
      }
      await played;
      await exporter.stopGifCapture({ filename: `${name}.gif` });
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const pen = canvas.getContext("2d")!;
    const renderer = map.globe["renderer"];
    const render = renderer.render.bind(renderer);
    // The browser empties the globe's canvas after each frame, so copy it right away.
    const drawn = new Promise<void>((done) => {
      renderer.render = (scene, camera) => {
        render(scene, camera);
        pen.drawImage(renderer.domElement, 0, 0, width, height);
        drawWords(pen, width, height, content, year);
        done();
      };
    });
    await drawn;

    const recorder = new MediaRecorder(canvas.captureStream(30), {
      mimeType,
      videoBitsPerSecond: 8_000_000,
    });
    const parts: Blob[] = [];
    recorder.ondataavailable = ({ data }) => parts.push(data);
    const stopped = new Promise((done) => {
      recorder.onstop = done;
    });
    recorder.start();
    await play();
    recorder.stop();
    await stopped;
    const type = mimeType.split(";")[0];
    download(new Blob(parts, { type }), `${name}.${type.split("/")[1]}`);
  } finally {
    map?.globe.destroy();
    box.remove();
  }
}
