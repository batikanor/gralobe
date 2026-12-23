import { describe, expect, it } from "vitest";
import { course, destination } from "./travel";

describe("homepage distances", () => {
  it("keeps all three Dubai rings at their stated radii", () => {
    const center: [number, number] = [55.27, 25.2];
    for (const km of [500, 1000, 2000]) {
      for (let bearing = 0; bearing < 360; bearing += 15) {
        const [x, y] = destination(center, bearing, km);
        const r = Math.PI / 180;
        const h =
          Math.sin(((y - center[1]) * r) / 2) ** 2 +
          Math.cos(y * r) * Math.cos(center[1] * r) * Math.sin(((x - center[0]) * r) / 2) ** 2;
        expect(2 * 6371 * Math.asin(Math.sqrt(h))).toBeCloseTo(km, 6);
      }
    }
  });
  it("measures a great circle from Lisbon to New York, bowing northward", () => {
    const route = course([
      [-9.14, 38.72],
      [-74, 40.71],
    ]);
    expect(route.total).toBeGreaterThan(5400);
    expect(route.total).toBeLessThan(5500);
    expect(route.at(route.total / 2)[1]).toBeGreaterThan(44);
    expect(route.at(route.total)[0]).toBeCloseTo(-74);
    expect(route.at(route.total)[1]).toBeCloseTo(40.71);
  });
  it("travels equal distances on either side of a waypoint even if the legs differ", () => {
    const route = course([
      [0, 0],
      [1, 0],
      [1, 3],
    ]);
    expect(route.at(route.total / 4)[0]).toBeCloseTo(1);
    expect(route.at(route.total / 4)[1]).toBeCloseTo(0);
    expect(route.at(route.total / 2)[0]).toBeCloseTo(1);
    expect(route.at(route.total / 2)[1]).toBeCloseTo(1);
    expect(route.at(route.total + 100)).toEqual([1, 3]);
  });
});
