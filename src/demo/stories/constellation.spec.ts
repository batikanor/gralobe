import { describe, expect, it } from "vitest";
import {
  alignment,
  bestPass,
  elevation,
  footprint,
  orbit,
  period,
  satellites,
} from "./constellation-model";

describe("constellation", () => {
  it("uses a 10° elevation cutoff and widens the footprint with altitude", () => {
    for (const km of [400, 1100, 1600]) {
      expect(elevation(Math.cos(footprint(km)), km)).toBeCloseTo(10, 8);
      expect(elevation(1, km)).toBeCloseTo(90);
    }
    expect(footprint(400)).toBeLessThan(footprint(1100));
    expect(period(400) / 60).toBeCloseTo(92.4, 1);
    expect(period(1600)).toBeGreaterThan(period(400));
  });
  it("rotates the ground track west and normalizes dates across the seam", () => {
    expect(orbit(0, 0, 0)).toEqual([58, 0]);
    expect(orbit(0, 0, 86164 / 4)).toEqual([-32, 0]);
    expect(orbit(1, Math.PI / 2, 0)[1]).toBeCloseTo(53);
    expect(alignment([-180, 30], [180, 30])).toBeCloseTo(1);
    expect(new Set(satellites(24, 0, 0).map((s) => s.point.join())).size).toBe(24);
  });
  it("finds a known overhead pass after tracking both satellite and Earth motion", () => {
    const km = 1100;
    const time = 3600;
    const point = satellites(12, (time * 2 * Math.PI) / period(km), time)[1].point;
    expect(bestPass(point, 12, 0, 0, km)).toBe(time);
  });
});
