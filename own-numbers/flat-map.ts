import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import { containsPlace, mapPaths } from "../src/lib/mapPolygons";
import { countries, nameIn } from "./countries";
import { download } from "./download";
import { allNumbers, drawWords } from "./frame";
import type { MapContent, WorldMap } from "./map";
import { colorAt, colorRange, formatNumber } from "./scale";
import { texts } from "./texts";

type World = Topology<{ countries: GeometryCollection }>;
type Shapes = ReturnType<typeof feature<GeometryCollection>>;

/** A map for browsers that cannot draw the globe because WebGL is missing. */
export function createFlatMap(
  container: HTMLElement,
  borders: string,
  first: MapContent,
): WorldMap {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "display: block; width: 100%; height: 100%";
  const message = document.createElement("p");
  message.className = "no-globe";
  message.setAttribute("role", "status");
  const tip = document.createElement("div");
  tip.className = "flat-tip";
  tip.hidden = true;
  container.replaceChildren(canvas, message, tip);

  let content = first;
  let year: string | undefined;
  let shapes: { id: string; geometry: GeoJSON.Geometry; area: Path2D; border: Path2D }[] = [];
  const values = () => (year && content.years?.[year]) || content.values;

  /** Where the map lies on a picture of this size. */
  function place(width: number, height: number) {
    const scale = Math.min(width / 360, height / 180);
    return { scale, x: (width - 360 * scale) / 2, y: (height - 180 * scale) / 2 };
  }

  function paint(target: HTMLCanvasElement, width: number, height: number, withYear: boolean) {
    const pen = target.getContext("2d")!;
    const { low, high } = colorRange(allNumbers(content));
    const numbers = values();
    pen.fillStyle = "#100e0c";
    pen.fillRect(0, 0, width, height);
    const { scale, x, y } = place(width, height);
    pen.save();
    pen.translate(x, y);
    pen.scale(scale, scale);
    pen.beginPath();
    pen.rect(0, 0, 360, 180);
    pen.clip();
    pen.fillStyle = "#151a22";
    pen.fillRect(0, 0, 360, 180);
    pen.lineWidth = 0.6 / scale;
    pen.strokeStyle = "#100e0c";
    for (const { id, area, border } of shapes) {
      pen.fillStyle =
        id in numbers ? colorAt(content.colors, (numbers[id] - low) / (high - low)) : "#3a332d";
      pen.fill(area, "evenodd");
      pen.stroke(border);
    }
    pen.restore();
    drawWords(pen, width, height, content, withYear ? year : undefined);
  }

  function draw() {
    const sharpness = window.devicePixelRatio || 1;
    canvas.width = container.clientWidth * sharpness;
    canvas.height = container.clientHeight * sharpness;
    message.textContent = texts[content.language].noGlobe;
    paint(canvas, canvas.width, canvas.height, false);
  }

  canvas.onpointermove = (event) => {
    const { scale, x, y } = place(canvas.clientWidth, canvas.clientHeight);
    const longitude = (event.offsetX - x) / scale - 180;
    const latitude = 90 - (event.offsetY - y) / scale;
    const id = shapes.find(({ geometry }) =>
      containsPlace(geometry as never, longitude, latitude),
    )?.id;
    const country = countries.find((country) => country.id === id);
    tip.hidden = !country;
    if (!country || !id) return;
    const value = values()[id];
    const name = nameIn(content.language, country);
    tip.textContent =
      value === undefined
        ? name
        : `${name}: ${formatNumber(value, content.unit, content.language)}`;
    const right = event.offsetX > canvas.clientWidth / 2;
    tip.style.left = `${event.offsetX}px`;
    tip.style.top = `${event.offsetY}px`;
    tip.style.transform = `translate(${right ? "calc(-100% - 14px)" : "14px"}, 14px)`;
  };
  canvas.onpointerleave = () => {
    tip.hidden = true;
  };
  new ResizeObserver(draw).observe(container);

  async function load() {
    const data: World | Shapes = await (await fetch(borders)).json();
    const world = data.type === "Topology" ? feature(data, data.objects.countries) : data;
    shapes = world.features.map(({ id, geometry }) => ({
      id: String(id),
      geometry,
      ...mapPaths(geometry as never, 360, 180),
    }));
    await document.fonts.ready;
    draw();
  }

  return {
    ready: load(),
    show(next, nextYear) {
      content = next;
      year = nextYear;
      draw();
    },
    showYear(next) {
      year = next;
      draw();
    },
    savePicture(filename) {
      const picture = document.createElement("canvas");
      picture.width = 1920;
      picture.height = 1080;
      paint(picture, 1920, 1080, true);
      picture.toBlob((file) => file && download(file, filename));
    },
  };
}
