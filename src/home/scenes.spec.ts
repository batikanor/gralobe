import { describe, expect, it } from "vitest";
import { duration, pose, sceneAt, scenes } from "./scenes";
import { clock, orbitPoint } from "./sky";

describe("the homepage film", () => {
  it("keeps every preview and hold inside its own chapter", () => {
    expect(new Set(scenes.map((s) => s.key)).size).toBe(20);
    scenes.forEach(({ start, still, hold }, i) => {
      expect(start).toBeLessThan(still);
      expect(still).toBeLessThan(hold);
      expect(hold).toBeLessThan(scenes[i + 1]?.start ?? duration);
      for (const seconds of [start, still, hold]) expect(sceneAt(seconds)).toBe(i);
    });
  });
  it("opens on the globe, unfolds the routes and returns to spotlight India", () => {
    expect(scenes[0].key).toBe("unfold");
    expect(pose(0).morph).toBe(1);
    expect(pose(2.4).morph).toBeCloseTo(0.51, 1);
    expect(pose(scenes[0].still).morph).toBe(0);
    for (const t of [0, 2.4, 4, 5.1]) expect(pose(t).arc).toBe(1);
    expect(pose(scenes[1].still).morph).toBe(1);
    expect(pose(scenes[1].still).weights).toEqual([1, 0, 0]);
    expect(pose(10.7).weights).toEqual([0, 1, 0]);
    expect(pose(scenes[2].still).weights).toEqual([0, 0, 1]);
    expect(pose(scenes[3].still).arc).toBe(1);
    expect(pose(20).dat).toBe(1);
  });
  it("keeps all new stills fully visible on their intended projection", () => {
    for (const { key, still, hold } of scenes.slice(10)) {
      for (const t of [still, hold]) {
        expect(pose(t).alpha, key).toBe(1);
        expect(pose(t).morph, key).toBe(key === "clocks" || key === "dots" ? 0 : 1);
      }
    }
  });
  it("converts simulated time and calculates the satellite's inclined path", () => {
    expect(clock(12 - 3)).toBe("09:00");
    expect(clock(12 + 9)).toBe("21:00");
    expect(clock(15.5)).toBe("15:30");
    expect(orbitPoint(0)).toEqual([35, 0]);
    expect(orbitPoint(Math.PI / 2)[1]).toBeCloseTo(51.6);
    expect(orbitPoint(-Math.PI / 2)[1]).toBeCloseTo(-51.6);
  });
  it("takes the viewer through each effect and closes the loop", () => {
    for (const [i, key] of (
      ["city", "timeline", "relief", "blueprint", "quiz"] as const
    ).entries()) {
      expect(pose(scenes[i + 5].still)[key]).toBe(1);
    }
    expect(pose(duration)).toEqual(pose(0));
  });
});
