import { course } from "../../home/travel";
import type { Point } from "./interactions";

// Illustrative sea lanes, longitude first. Both ships pass through Malacca
// and approach Rotterdam through the English Channel.
export const singapore: Point = [103.82, 1.22];
export const rotterdam: Point = [4.03, 51.98];
export const canal: Point = [32.55, 29.88];
export const cape: Point = [19.9, -35.4];
const malacca: Point[] = [
  singapore,
  [103.59, 1.16],
  [103.3, 1.26],
  [102.53, 1.76],
  [101.8, 2.38],
  [100.75, 2.94],
  [99.7, 4.2],
  [98, 5.66],
  [95.65, 6.42],
  [94, 6.35],
];
const channel: Point[] = [
  [-9.78, 38.38],
  [-9.9, 43.53],
  [-5.9, 48.66],
  [-2.3, 49.8],
  [-1.4, 50.05],
  [0, 50.36],
  [1.51, 50.95],
  [2.75, 51.57],
  rotterdam,
];
const suez = course([
  ...malacca,
  [91, 5.9],
  [80.4, 5.3],
  [78.9, 5.3],
  [60.2, 12.5],
  [54, 13.2],
  [50.12, 12.9],
  [46.74, 12.45],
  [44.7, 12.36],
  [43.42, 12.65],
  [42.75, 14.4],
  [41.4, 16],
  [39.35, 19.5],
  [37.16, 22.64],
  [35, 26.1],
  [33.97, 27.75],
  canal,
  [32.58, 30.23],
  [32.34, 30.57],
  [32.31, 31.4],
  [31.7, 31.9],
  [26.2, 33.2],
  [21.5, 34.4],
  [15.27, 35.6],
  [13.2, 36.03],
  [11.3, 37.23],
  [9.4, 37.6],
  [5.3, 37.65],
  [1, 36.9],
  [-2.2, 36.2],
  [-5.2, 35.88],
  [-5.65, 35.92],
  [-6.3, 36],
  [-9.35, 36.3],
  ...channel,
]);
const africa = course([
  ...malacca,
  [71, -5],
  [58.7, -19.8],
  [56.6, -21.9],
  [52, -26],
  [46, -29.4],
  [26, -35.46],
  cape,
  [16, -34.9],
  [6, -19],
  [-6, -2],
  [-11.3, 2],
  [-15, 8.5],
  [-18.4, 14.68],
  [-17.9, 19.7],
  [-16, 24.74],
  [-12.44, 30.34],
  ...channel,
]);

export const routes = [suez, africa];
const canalKm = suez.legs.find((leg) => leg.start === canal)!.from;
export const nauticalMile = 1.852;
export function race(knots: number, wait: number) {
  const perDay = knots * 24 * nauticalMile;
  const tie = (africa.total - suez.total) / perDay;
  const arrivals = [suez.total / perDay + wait, africa.total / perDay];
  const duration = Math.max(...arrivals);
  const stop = canalKm / perDay;
  function distances(day: number) {
    const delay = Math.min(wait, Math.max(0, day - stop));
    return [Math.min(suez.total, (day - delay) * perDay), Math.min(africa.total, day * perDay)];
  }
  return { tie, arrivals, duration, stop, distances };
}
