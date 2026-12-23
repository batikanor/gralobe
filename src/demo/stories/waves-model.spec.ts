import { describe, expect, it } from "vitest";
import { arrivals, elapsed, fast, slow, sources } from "./waves-model";

describe("Race the ripples", () => {
  it("sorts great-circle arrivals with a widening delay", () => {
    for (const source of sources) {
      const sites = arrivals(source);
      expect(sites).toHaveLength(3);
      for (const [i, s] of sites.entries()) {
        expect(s.first * fast).toBeCloseTo(s.distance);
        expect(s.second * slow).toBeCloseTo(s.distance);
        expect(s.first).toBeGreaterThan(sites[i - 1]?.first ?? 0);
        expect(s.gap).toBeGreaterThan(sites[i - 1]?.gap ?? 0);
      }
    }
  });
  it("matches the two displayed Nairobi times to the displayed gap", () => {
    const s = arrivals(sources[0])[1];
    expect(s.name).toBe("Nairobi");
    expect(elapsed(s.first)).toBe("07:24");
    expect(elapsed(s.second)).toBe("11:51");
    expect(elapsed(s.gap)).toBe("04:27");
  });
  it("carries rounding across a minute", () => {
    expect(elapsed(59.49)).toBe("00:59");
    expect(elapsed(59.5)).toBe("01:00");
  });
});
