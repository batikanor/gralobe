import {
  CanvasTexture,
  DataTexture,
  type Mesh,
  NearestFilter,
  type PerspectiveCamera,
  Plane,
  Raycaster,
  Sphere,
  Vector2,
  Vector3,
} from "three";
import { SPHERE_RADIUS as radius } from "../lib/shaders";
import { rad } from "./scenes";

// Store one country index per texel and keep the changing colours in a
// separate 1 KiB table. No polygon fills or large uploads during playback.
export function regionAtlas(ctx: CanvasRenderingContext2D, shapes: { id: string; path: Path2D }[]) {
  if (shapes.length > 255) throw Error("Country index overflow");
  const slots = new Map<string, number>();
  for (const [i, shape] of shapes.entries()) {
    const n = i + 1;
    slots.set(shape.id, n);
    // A check channel distinguishes edge blends from real indices.
    ctx.fillStyle = `rgb(${n},${(n * 103) % 256},0)`;
    ctx.fill(shape.path);
  }
  const spots = new CanvasTexture(ctx.canvas);
  spots.minFilter = spots.magFilter = NearestFilter;
  spots.generateMipmaps = false;
  const bytes = new Uint8Array(256 * 4);
  const colors = new DataTexture(bytes, 256, 1);
  function paint(id: string, color: number, selected: boolean) {
    const slot = slots.get(id);
    if (!slot) return;
    bytes.set([color >> 16, (color >> 8) & 255, color & 255, selected ? 255 : 0], slot * 4);
    colors.needsUpdate = true;
  }
  function pick(x: number, y: number, morph: number, camera: PerspectiveCamera, globe: Mesh) {
    // x and y are normalised device coordinates, including camera view offset.
    const caster = new Raycaster();
    caster.setFromCamera(new Vector2(x, y), camera);
    const point = new Vector3();
    let lon: number, lat: number;
    if (morph === 1) {
      if (!caster.ray.intersectSphere(new Sphere(new Vector3(), radius), point)) return;
      globe.worldToLocal(point);
      lon = Math.atan2(point.x, point.z);
      lat = Math.asin(point.y / radius);
    } else if (morph === 0) {
      if (!caster.ray.intersectPlane(new Plane(new Vector3(0, 0, 1), 0), point)) return;
      lon = point.x / radius;
      lat = point.y / radius;
    } else return;
    const u = ((180 + lon / rad) * ctx.canvas.width) / 360;
    const v = ((90 - lat / rad) * ctx.canvas.height) / 180;
    return shapes.find(({ path }) => ctx.isPointInPath(path, u, v))?.id;
  }
  return { spots, colors, paint, pick };
}
