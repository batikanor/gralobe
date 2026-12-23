import { SPHERE_RADIUS } from "../lib/shaders";
import { demand } from "./journeys";
import { rad, smooth } from "./scenes";

type Pen = CanvasRenderingContext2D;
type Project = (lon: number, lat: number, elevation?: number) => number[];

// Work in a small fixed raster. Sum the weights before applying the color scale
// so neighboring cities form a single continuous field, independent of order.
const size = 320;
function makeRaster() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const ramp = ctx.createLinearGradient(0, 0, 256, 0);
  ramp.addColorStop(0, "#3e4bde00");
  ramp.addColorStop(0.13, "#3e4bde86");
  ramp.addColorStop(0.35, "#00d9f5bd");
  ramp.addColorStop(0.51, "#9d70efc9");
  ramp.addColorStop(0.65, "#ff5b56da");
  ramp.addColorStop(1, "#ffe38ce5");
  ctx.fillStyle = ramp;
  ctx.fillRect(0, 0, 256, 1);
  const colors = new Uint32Array(ctx.getImageData(0, 0, 256, 1).data.buffer);
  colors[0] = 0;
  const image = ctx.createImageData(size, size);
  const pixels = new Uint32Array(image.data.buffer);
  return { ctx, colors, image, pixels, field: new Float32Array(size * size) };
}
let raster: ReturnType<typeof makeRaster> | undefined;

// Projected east and north are the one-standard-deviation vectors of the kernel.
export function addKernel(
  field: Float32Array,
  [u, v]: [number, number],
  [a, b]: [number, number],
  [c, d]: [number, number],
  weight: number,
) {
  const width = Math.sqrt(field.length);
  const det = a * d - b * c;
  if (Math.abs(det) < 0.1) return;
  const rx = 3.25 * Math.hypot(a, c),
    ry = 3.25 * Math.hypot(b, d);
  for (let j = Math.max(0, Math.floor(v - ry)); j < Math.min(width, v + ry); j++) {
    for (let i = Math.max(0, Math.floor(u - rx)); i < Math.min(width, u + rx); i++) {
      const east = ((i - u) * d - (j - v) * c) / det;
      const north = ((j - v) * a - (i - u) * b) / det;
      field[j * width + i] += weight * Math.exp(-0.5 * (east * east + north * north));
    }
  }
}

function density(pen: Pen, position: Project, radius: number, opacity: number, progress: number) {
  raster ??= makeRaster();
  const { ctx, colors, image, pixels, field } = raster;
  const [cx, cy] = position(0, 0, -SPHERE_RADIUS);
  const scale = size / (2 * radius);
  const spread = (120 + 240 * smooth(progress / 2.3)) / (6371 * rad);
  field.fill(0);
  pen.save();
  pen.beginPath();
  pen.arc(cx, cy, radius, 0, 2 * Math.PI);
  pen.clip();

  for (const [, lon, lat, value] of demand) {
    const [x, y, visible] = position(lon, lat);
    if (!visible) continue;
    // The projected local east and north axes foreshorten each Gaussian
    // toward the limb as the viewer rotates the globe.
    const [eastX, eastY] = position(lon + 1 / Math.cos(lat * rad), lat);
    const [northX, northY] = position(lon, lat + 1);
    addKernel(
      field,
      [(x - cx) * scale + size / 2, (y - cy) * scale + size / 2],
      [(eastX - x) * spread * scale, (eastY - y) * spread * scale],
      [(northX - x) * spread * scale, (northY - y) * spread * scale],
      value * visible,
    );
  }
  for (let i = 0; i < pixels.length; i++)
    pixels[i] = colors[Math.min(255, Math.floor(field[i] * 2.35))];
  ctx.putImageData(image, 0, 0);
  pen.globalAlpha = opacity;
  pen.drawImage(ctx.canvas, cx - radius, cy - radius, 2 * radius, 2 * radius);
  pen.fillStyle = "#fff";
  pen.strokeStyle = "#06163396";
  for (const [, lon, lat] of demand) {
    const [x, y, visible] = position(lon, lat);
    if (!visible) continue;
    pen.globalAlpha = opacity * visible;
    pen.beginPath();
    pen.arc(x, y, Math.max(1.3, radius * 0.008), 0, Math.PI * 2);
    pen.fill();
    pen.stroke();
  }
  pen.restore();
}

function face(pen: Pen, corners: number[][], fill: string | CanvasGradient) {
  const [[x, y], [x1, y1], [x2, y2]] = corners;
  if ((x1 - x) * (y2 - y) >= (x2 - x) * (y1 - y)) return;
  pen.beginPath();
  for (const [px, py] of corners) pen.lineTo(px, py);
  pen.closePath();
  pen.fillStyle = fill;
  pen.fill();
  pen.stroke();
}

function bars(pen: Pen, position: Project, radius: number, opacity: number, progress: number) {
  const [cx, cy] = position(0, 0, -SPHERE_RADIUS);
  const columns = demand.map(([name, lon, lat, value]) => {
    const [x, y, visible] = position(lon, lat);
    return { name, lon, lat, value, x, y, visible, distance: Math.hypot(x - cx, y - cy) };
  });
  // Bases farthest from the center are farthest from the camera.
  columns.sort((a, b) => b.distance - a.distance);
  pen.save();
  pen.lineWidth = Math.max(0.55, radius * 0.0025);
  pen.strokeStyle = "#ffffff61";
  const labels = [];
  for (const { name, lon, lat, value, x, y, visible } of columns) {
    if (!visible) continue;
    const rise = smooth((progress - 0.4 - (lon + 124) * 0.016) / 1.15);
    const height = value * 0.16 * rise;
    if (height < 0.01) continue;
    const [tx, ty] = position(lon, lat, height);
    // Keep the cap as wide as the foot in world space.
    function corners(elevation: number) {
      const dy = (1.05 * SPHERE_RADIUS) / (SPHERE_RADIUS + elevation);
      const dx = dy / Math.cos(lat * rad);
      return [
        position(lon - dx, lat - dy, elevation),
        position(lon + dx, lat - dy, elevation),
        position(lon + dx, lat + dy, elevation),
        position(lon - dx, lat + dy, elevation),
      ];
    }
    const base = corners(0),
      cap = corners(height);
    const warm = value >= 80;
    const tint = warm ? "#ffc165" : "#63ddff";
    pen.globalAlpha = opacity * visible;
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      const side = pen.createLinearGradient(x, y, tx, ty);
      side.addColorStop(0, warm ? "#a94314" : "#165cce");
      side.addColorStop(1, i % 2 ? (warm ? "#ee8829" : "#18a6dc") : tint);
      face(pen, [base[i], base[j], cap[j], cap[i]], side);
    }
    pen.shadowBlur = 9;
    pen.shadowColor = tint;
    face(pen, cap, warm ? "#fff3c9" : "#dcfbff");
    pen.shadowBlur = 0;
    if (name === "New York" || name === "Los Angeles" || name === "Chicago") {
      labels.push({
        name,
        value,
        tx,
        ty,
        tint,
        alpha: opacity * visible * smooth((rise - 0.7) / 0.3),
      });
    }
  }
  const font = Math.max(11, Math.min(20, radius * 0.052));
  pen.textBaseline = "bottom";
  pen.textAlign = "center";
  pen.shadowColor = "#030712";
  pen.shadowBlur = 6;
  for (const { name, value, tx, ty, tint, alpha } of labels) {
    // Reserve a separate column for each name, including on narrow screens.
    const side = name === "Chicago" ? 0 : name === "New York" ? 1 : -1;
    const endX = cx + radius * (side ? side * 0.85 : 0.055);
    const endY = ty - radius * (side ? 0.05 : 0.13);
    if (
      !alpha ||
      Math.abs(tx - endX) > radius * 0.52 ||
      endY < cy - radius * 1.05 + font * 2.7 ||
      endY > cy + radius * 0.7
    )
      continue;
    pen.globalAlpha = alpha;
    pen.strokeStyle = tint;
    pen.lineWidth = 1;
    pen.beginPath();
    pen.moveTo(tx, ty);
    pen.lineTo(endX, endY);
    pen.stroke();
    pen.font = `540 ${font}px Geist`;
    pen.fillStyle = "#fff";
    pen.fillText(name, endX, endY - 3);
    pen.font = `650 ${font * 1.43}px Geist`;
    pen.fillStyle = tint;
    pen.fillText(String(value), endX, endY - 3 - font * 1.17);
  }
  pen.restore();
}

export function drawDemand(
  pen: Pen,
  position: Project,
  radius: number,
  columns: number,
  heatmap: number,
  progress: number,
) {
  if (heatmap > 0.005) density(pen, position, radius, heatmap, progress);
  if (columns > 0.005) bars(pen, position, radius, columns, progress);
}
