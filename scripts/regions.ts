import { readFileSync } from "node:fs";
import type { FeatureCollection } from "geojson";
import { labelPoint } from "../src/demo/stories/carbon-data";
import { course } from "../src/home/travel";

// Keep the geometry out of the demo bundle and preserve zero-padded FIPS codes.
const atlas = JSON.parse(readFileSync("public/vendor/data/counties-10m.json", "utf8"));
export const countyIds: string[] = atlas.objects.counties.geometries.map(
  (county: { id: string }) => county.id,
);

// Distances between representative points, not roads or administrative centres.
const districts: FeatureCollection = JSON.parse(
  readFileSync("public/vendor/data/germany-districts.geo.json", "utf8"),
);
const berlin = labelPoint(districts.features.find((d) => d.properties?.NAME_3 === "Berlin")!);
export const distanceToBerlin: Record<string, number> = Object.fromEntries(
  districts.features.map((d) => {
    if (d.id == null) throw Error("Missing district ID");
    return [d.id, Math.round(course([berlin, labelPoint(d)]).total)];
  }),
);

export const regionalData = {
  __COUNTY_IDS__: JSON.stringify(countyIds),
  __DISTANCE_TO_BERLIN__: JSON.stringify(distanceToBerlin),
};
