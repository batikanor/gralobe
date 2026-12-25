import { expect, test } from "vitest";
import { readColor } from "./colors";

test("short, long and named colors give the same parts", () => {
  for (const color of ["#ff8800", "#f80", "#F80", "rgb(255, 136, 0)"])
    expect(readColor(color), color).toEqual({ r: 255, g: 136, b: 0 });
  expect(readColor("orange")).toEqual({ r: 255, g: 165, b: 0 });
  expect(readColor("#100e0c")).toEqual({ r: 16, g: 14, b: 12 });
});
