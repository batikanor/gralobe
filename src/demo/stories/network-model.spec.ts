import { describe, expect, it } from "vitest";
import { bestHub, candidates, markets, origin, plan, total } from "./network-model";

describe("The next hub", () => {
  it("counts each city's orders once even when both hubs cover the same city", () => {
    for (const hub of candidates) {
      for (let radius = 500; radius <= 2000; radius += 100) {
        const { current, added, missed, covered, extra } = plan(hub, radius);
        expect(current).toContain(origin);
        expect([...current, ...added, ...missed].map((c) => c.name).sort()).toEqual(
          markets.map((c) => c.name).sort(),
        );
        expect(covered + extra + missed.reduce((n, c) => n + c.orders, 0)).toBe(total);
      }
    }
  });

  it("includes no new orders when the new hub covers only existing cities", () => {
    const result = plan(candidates.find((c) => c.name === "Montréal")!, 1600);
    expect(result.covered).toBe(299);
    expect(result.extra).toBe(0);
    expect(result.added).toEqual([]);
  });

  it.each([
    [600, "Los Angeles", 161],
    [1200, "San Francisco", 204],
    [1600, "Denver", 271],
  ] as const)("finds the best second hub within %i km", (radius, name, extra) => {
    const best = bestHub(radius);
    expect(best.hub.name).toBe(name);
    expect(best.extra).toBe(extra);
  });
  it("breaks a tie by order-weighted distance", () => {
    const phoenix = plan(candidates.find((c) => c.name === "Phoenix")!, 1800);
    const denver = plan(candidates.find((c) => c.name === "Denver")!, 1800);
    expect(phoenix.extra).toBe(denver.extra);
    expect(phoenix.travel).not.toBe(denver.travel);
    expect(bestHub(1800).travel).toBe(Math.min(phoenix.travel, denver.travel));
  });
});
