import { mod, rad } from "../../home/scenes";
import type { Point } from "./interactions";

export const earthKm = 6371;
const inclination = 53 * rad;
const minimumElevation = 10 * rad;
const siderealDay = 86164;
const mu = 398600; // km³/s²
const turn = Math.PI * 2;
export const planes = 3;

export function period(altitude: number) {
  return turn * Math.sqrt((earthKm + altitude) ** 3 / mu);
}

// Radius of the visible cap on a spherical Earth, in radians.
export function footprint(altitude: number) {
  return (
    Math.acos((earthKm * Math.cos(minimumElevation)) / (earthKm + altitude)) - minimumElevation
  );
}

export function elevation(closest: number, altitude: number) {
  const overhead = closest - earthKm / (earthKm + altitude);
  return Math.atan2(overhead, Math.sqrt(Math.max(0, 1 - closest ** 2))) / rad;
}

// Three circular planes, equally spaced nodes and staggered starting phases.
export function orbit(plane: number, phase: number, seconds: number): Point {
  const node = 58 + 360 * (plane / planes - seconds / siderealDay);
  const longitude =
    node + Math.atan2(Math.sin(phase) * Math.cos(inclination), Math.cos(phase)) / rad;
  return [
    mod(longitude + 180, 360) - 180,
    Math.asin(Math.sin(phase) * Math.sin(inclination)) / rad,
  ];
}

export function satellites(count: number, phase: number, seconds: number) {
  return Array.from({ length: count }, (_, index) => {
    const plane = index % planes;
    const angle = phase + (turn * index) / count;
    return { point: orbit(plane, angle, seconds), plane, angle };
  });
}

export function alignment([x, y]: Point, [u, v]: Point) {
  return (
    Math.sin(y * rad) * Math.sin(v * rad) +
    Math.cos(y * rad) * Math.cos(v * rad) * Math.cos((x - u) * rad)
  );
}

// At a fixed orbital altitude the closest satellite also appears highest.
// Sample both endpoints and every minute between them.
export function bestPass(
  city: Point,
  count: number,
  phase: number,
  seconds: number,
  altitude: number,
) {
  const rate = turn / period(altitude);
  let best = -1;
  let delay = 0;
  for (let offset = 0; offset <= 7200; offset += 60) {
    for (const sat of satellites(count, phase + rate * offset, seconds + offset)) {
      const match = alignment(city, sat.point);
      if (match > best) {
        best = match;
        delay = offset;
      }
    }
  }
  return delay;
}
