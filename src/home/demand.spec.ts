import { describe, expect, it } from "vitest";
import { addKernel } from "./demand";

describe("projected order density", () => {
  it("adds nearby city weights even when the projected axes are oblique", () => {
    const field = new Float32Array(16 * 16);
    const at = (x: number, y: number) => field[y * 16 + x];
    addKernel(field, [7, 7], [3, 1], [1, -2], 80);
    expect(at(7, 7)).toBe(80);
    expect(at(10, 8)).toBeCloseTo(80 * Math.exp(-0.5));
    expect(at(8, 5)).toBeCloseTo(at(10, 8));
    addKernel(field, [10, 8], [3, 1], [1, -2], 40);
    expect(at(7, 7)).toBeCloseTo(80 + 40 * Math.exp(-0.5));
  });

  it("clips at the map edge and skips a footprint seen edge-on", () => {
    const field = new Float32Array(16 * 16);
    addKernel(field, [8, 8], [1, 1], [2, 2], 60);
    expect(field.every((value) => value === 0)).toBe(true);
    addKernel(field, [0, 7], [2, 0], [0, 2], 60);
    expect(field[7 * 16]).toBe(60);
    expect(field[7 * 16 - 1]).toBe(0);
  });
});
