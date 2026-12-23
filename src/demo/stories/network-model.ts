import { demand } from "../../home/journeys";
import { course } from "../../home/travel";
import type { Point } from "./interactions";

export const markets = demand.map(([name, lon, lat, orders]) => ({
  name,
  point: [lon, lat] as Point,
  orders,
}));
export type Market = (typeof markets)[number];
export const origin = markets.find((city) => city.name === "New York")!;
export const candidates = markets.filter((city) => city !== origin);
export const total = markets.reduce((sum, c) => sum + c.orders, 0);

// Existing orders stay with New York even if both hubs could reach them.
export function plan(hub: Market, radius: number) {
  const current: Market[] = [],
    added: Market[] = [],
    missed: Market[] = [];
  let covered = 0,
    extra = 0,
    travel = 0;
  for (const city of markets) {
    if (course([origin.point, city.point]).total <= radius) {
      current.push(city);
      covered += city.orders;
      continue;
    }
    const distance = course([hub.point, city.point]).total;
    if (distance <= radius) {
      added.push(city);
      extra += city.orders;
      travel += city.orders * distance;
    } else missed.push(city);
  }
  return { hub, current, added, missed, covered, extra, travel };
}

// Break an equal-coverage tie with fewer order-kilometres for the new orders.
export function bestHub(radius: number) {
  return candidates
    .map((c) => plan(c, radius))
    .sort((a, b) => b.extra - a.extra || a.travel - b.travel)[0];
}
