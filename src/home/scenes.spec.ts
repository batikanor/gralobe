import { describe, expect, it } from "vitest";
import { duration, pose, sceneAt, scenes } from "./scenes";

describe("the homepage film", () => {
  it("keeps every preview and hold inside its own chapter", () => {
    expect(new Set(scenes.map((s) => s.key)).size).toBe(10);
    scenes.forEach(({ start, still, hold }, i) => {
      expect(start).toBeLessThan(still);
      expect(still).toBeLessThan(hold);
      expect(hold).toBeLessThan(scenes[i + 1]?.start ?? duration);
      for (const seconds of [start, still, hold]) expect(sceneAt(seconds)).toBe(i);
    });
  });
  it("moves each highlight, retains routes across unfolding and reveals the data", () => {
    expect(pose(1).weights).toEqual([1, 0, 0]);
    expect(pose(5).weights).toEqual([0, 1, 0]);
    expect(pose(8).weights).toEqual([0, 0, 1]);
    expect(pose(12).morph).toBe(1);
    expect(pose(16).morph).toBe(0);
    for (const t of [12, 14, 16]) expect(pose(t).arc).toBe(1);
    expect(pose(20).dat).toBe(1);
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
