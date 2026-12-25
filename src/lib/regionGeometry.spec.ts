import { describe, expect, it } from "vitest";
import { mainland } from "./regionGeometry";

const square = (west: number, south: number, size: number) => [
  [west, south],
  [west + size, south],
  [west + size, south + size],
  [west, south + size],
  [west, south],
];

describe("mainland", () => {
  it("ignores remote islands", () => {
    const result = mainland({
      type: "MultiPolygon",
      coordinates: [[square(-60, 0, 2)], [square(0, 40, 10)], [square(55, -20, 1)]],
    });
    expect(result?.bounds).toEqual([0, 40, 10, 50]);
    expect(result?.point[0]).toBeCloseTo(5);
    expect(result?.point[1]).toBeCloseTo(45);
  });

  it("keeps the point inside a crescent", () => {
    // A "C" open to the east. Its center of mass lies in the opening.
    const crescent = [
      [0, 0],
      [10, 0],
      [10, 1],
      [1, 1],
      [1, 9],
      [10, 9],
      [10, 10],
      [0, 10],
      [0, 0],
    ];
    const point = mainland({ type: "Polygon", coordinates: [crescent] })?.point;
    expect(point?.[0]).toBeCloseTo(0.5);
    expect(point?.[1]).toBeCloseTo(5);
  });

  it("does not depend on the winding order", () => {
    const ring = square(20, 10, 4);
    const forward = mainland({ type: "Polygon", coordinates: [ring] });
    const backward = mainland({ type: "Polygon", coordinates: [[...ring].reverse()] });
    expect(backward?.point[0]).toBeCloseTo(forward?.point[0] ?? 0);
    expect(backward?.point[1]).toBeCloseTo(forward?.point[1] ?? 0);
  });

  it("keeps a region on both sides of the date line together", () => {
    const west = [
      [170, 60],
      [-170, 60],
      [-170, 70],
      [170, 70],
      [170, 60],
    ];
    const result = mainland({ type: "Polygon", coordinates: [west] });
    expect(Math.abs(result?.point[0] ?? 0)).toBeCloseTo(180);
    expect(result?.point[1]).toBeCloseTo(65);
    expect(result?.bounds).toEqual([170, 60, 180, 70]);
  });

  it("accepts points and rejects geometry without an area", () => {
    expect(mainland({ type: "Point", coordinates: [12, 34] })?.point).toEqual([12, 34]);
    expect(mainland({ type: "MultiPolygon", coordinates: [] })).toBeNull();
    expect(mainland({ type: "LineString", coordinates: [[0, 0]] })).toBeNull();
  });
});
