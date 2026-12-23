import { course } from "../../home/travel";
import type { Point } from "./interactions";

type Site = { name: string; point: Point };
type Source = Site & { stations: Site[] };
export const sources: Source[] = [
  {
    name: "Dubai",
    point: [55.27, 25.2],
    stations: [
      { name: "Cairo", point: [31.24, 30.04] },
      { name: "Nairobi", point: [36.82, -1.29] },
      { name: "Singapore", point: [103.82, 1.35] },
    ],
  },
  {
    name: "Bogotá",
    point: [-74.07, 4.71],
    stations: [
      { name: "Lima", point: [-77.04, -12.05] },
      { name: "Mexico City", point: [-99.13, 19.43] },
      { name: "New York", point: [-74, 40.71] },
    ],
  },
  {
    name: "Bangkok",
    point: [100.5, 13.76],
    stations: [
      { name: "Singapore", point: [103.82, 1.35] },
      { name: "Tokyo", point: [139.69, 35.68] },
      { name: "Mumbai", point: [72.88, 19.08] },
    ],
  },
];

export const fast = 8,
  slow = 5; // km/s along the sphere
export function arrivals(source: Source) {
  return source.stations
    .map((station) => {
      const distance = course([source.point, station.point]).total;
      const first = distance / fast,
        second = distance / slow;
      // Keep the gap consistent with the two arrival times displayed to the second.
      return { ...station, distance, first, second, gap: Math.round(second) - Math.round(first) };
    })
    .sort((a, b) => a.first - b.first);
}
export function elapsed(seconds: number) {
  const rounded = Math.round(seconds);
  return [Math.floor(rounded / 60), rounded % 60].map((n) => String(n).padStart(2, "0")).join(":");
}
