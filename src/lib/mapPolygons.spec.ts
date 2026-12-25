import type { Feature } from "geojson";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import { describe, expect, test } from "vitest";
import detailed from "world-atlas/countries-50m.json";
import simple from "world-atlas/countries-110m.json";
import { averagePlace, containsPlace, mapBounds, mapPolygons } from "./mapPolygons";

function country(atlas: unknown, id: string) {
  const topology = atlas as Topology<{ countries: GeometryCollection }>;
  const { features } = feature(topology, topology.objects.countries);
  return (features as Feature[]).find((f) => f.id === id)!.geometry as {
    type: string;
    coordinates: unknown;
  };
}

for (const [name, atlas] of Object.entries({ simple, detailed })) {
  describe(`countries on the date line in the ${name} map`, () => {
    const russia = country(atlas, "643");
    const fiji = country(atlas, "242");
    const antarctica = country(atlas, "010");

    test("have no jumps in their borders", () => {
      for (const { border } of [russia, fiji, antarctica].flatMap(mapPolygons).flat()) {
        for (let i = 1; i < border.length; i++) {
          expect(Math.abs(border[i][0] - border[i - 1][0])).toBeLessThan(180);
        }
      }
    });

    test("contain the places on both sides", () => {
      expect(containsPlace(russia, 37.6, 55.8)).toBe(true); // Moscow
      expect(containsPlace(russia, 177, 66)).toBe(true);
      expect(containsPlace(russia, 180, 67)).toBe(true);
      expect(containsPlace(russia, -180, 67)).toBe(true);
      expect(containsPlace(russia, -175, 67)).toBe(true);
      expect(containsPlace(russia, -150, 65)).toBe(false); // Alaska
      expect(containsPlace(russia, 0, 67)).toBe(false); // Norwegian Sea
      expect(containsPlace(fiji, 178, -17.8)).toBe(true);
      expect(containsPlace(fiji, 0, -16.5)).toBe(false);
    });

    test("include the South Pole", () => {
      for (const lon of [-180, -90, 0, 90, 180]) {
        expect(containsPlace(antarctica, lon, -89.5)).toBe(true);
        expect(containsPlace(antarctica, lon, -40)).toBe(false);
      }
    });

    test("have their label and camera near their land", () => {
      expect(Math.abs(averagePlace(fiji)![0])).toBeGreaterThan(177);
      const [west, , east] = mapBounds([fiji])!;
      expect(east - west).toBeLessThan(6);
      const wide = mapBounds([russia])!;
      expect(wide[0]).toBeGreaterThan(18);
      expect(wide[2]).toBe(180);
    });

    test("don't change the bounds of the whole world", () => {
      const topology = atlas as unknown as Topology<{ countries: GeometryCollection }>;
      const { features } = feature(topology, topology.objects.countries);
      const [west, , east] = mapBounds(features.map((f) => f.geometry as typeof russia))!;
      expect([west, east]).toEqual([-180, 180]);
    });
  });
}

test("a hole does not belong to the country around it", () => {
  const southAfrica = country(simple, "710");
  expect(containsPlace(southAfrica, 25, -29)).toBe(true);
  expect(containsPlace(southAfrica, 28.2, -29.5)).toBe(false); // Lesotho
});

test("a circle around a point near the date line reaches the other side", () => {
  const circle = {
    type: "Polygon",
    coordinates: [
      [
        [178, 0],
        [180, 2],
        [182, 0],
        [180, -2],
        [178, 0],
      ],
    ],
  };
  expect(containsPlace(circle, 179, 0)).toBe(true);
  expect(containsPlace(circle, -179, 0)).toBe(true);
  expect(containsPlace(circle, 0, 0)).toBe(false);
});
