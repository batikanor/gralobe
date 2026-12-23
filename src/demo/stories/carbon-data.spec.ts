import { readFileSync } from "node:fs";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import { expect, it } from "vitest";
import { carbonSeries, ranking, years } from "./carbon-data";

const topology: Topology = JSON.parse(
  readFileSync("public/vendor/data/countries-110m.json", "utf8"),
);
const atlas = feature(topology, topology.objects.countries);
if (atlas.type !== "FeatureCollection") throw Error("No boundaries");
const data = JSON.parse(readFileSync("src/demo/data/worldbank-history.json", "utf8"));
const series = carbonSeries(atlas.features, data);

it("uses the same complete set for all 35 years, with France and Norway mapped", () => {
  expect(series.length).toBe(165);
  expect(years.length).toBe(35);
  expect(series.map((c) => c.id)).toEqual(expect.arrayContaining(["250", "578"]));
  for (const country of series) {
    expect(country.values.length).toBe(years.length);
    expect(country.values.flat().every(Number.isFinite)).toBe(true);
    expect(country.center).not.toEqual([0, 0]);
  }
});

it("ranks estimated million tonnes separately from per-person tonnes", () => {
  const totals = ranking(series, 2024, false);
  const individual = ranking(series, 2024, true);
  expect(totals[2].country.name).toBe("India");
  expect(totals[2].value).toBeCloseTo(3153.8291, 4);
  expect(individual[91].country.name).toBe("India");
  expect(individual[91].value).toBeCloseTo(2.17365, 5);
  expect(ranking(series, 1990, false)[6].country.name).toBe("India");
  expect(individual[0].country.name).toBe("Qatar");
});

it("drops a country if a single year lacks population", () => {
  const population = { ...data.population, 2005: { ...data.population[2005], "356": undefined } };
  const incomplete = carbonSeries(
    atlas.features.filter((f) => f.id === "356"),
    { ...data, population },
  );
  expect(incomplete).toEqual([]);
});
