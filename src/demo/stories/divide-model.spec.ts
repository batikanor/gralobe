import { readFileSync } from "node:fs";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import { expect, it } from "vitest";
import { baselines, cohort, divideSeries, gains, visible } from "./divide-model";

const topology: Topology = JSON.parse(
  readFileSync("public/vendor/data/countries-110m.json", "utf8"),
);
const atlas = feature(topology, topology.objects.countries);
if (atlas.type !== "FeatureCollection") throw Error("No boundaries");
const data = JSON.parse(readFileSync("src/demo/data/worldbank-history.json", "utf8"));
const panel = cohort(data, atlas.features);

it("keeps all top ten comparisons intact in the smaller browser dataset", () => {
  const reduced = divideSeries(data, atlas.features);
  expect(reduced.length).toBeLessThan(panel.length);
  for (const metric of ["people", "share"] as const) {
    for (const index of baselines.keys()) {
      expect(gains(reduced, index, metric).slice(0, visible)).toEqual(
        gains(panel, index, metric).slice(0, visible),
      );
    }
  }
});

it("compares the same economies at every baseline, including France and Norway", () => {
  expect(panel.length).toBe(145);
  expect(panel.map((r) => r.id)).toEqual(expect.arrayContaining(["250", "578"]));
  for (const row of panel) {
    expect(row.series).toHaveLength(baselines.length + 1);
    expect(row.point).not.toEqual([0, 0]);
  }
});

it("ranks net user gains in millions independently of percentage point changes", () => {
  const i = baselines.indexOf(2015);
  const people = gains(panel, i, "people"),
    share = gains(panel, i, "share");
  expect(people[0].name).toBe("India");
  expect(people[0].change).toBeCloseTo(668.6, 1);
  expect(share[0].name).toBe("Cambodia");
  expect(share[0].change).toBeCloseTo(62.5, 1);
  expect(gains(panel, 0, "people")[0].name).toBe("China");
  expect(gains(panel, 0, "share")[0].name).toBe("Saudi Arabia");
});

it("retains reported zero access but drops economies with missing observations", () => {
  const india = atlas.features.filter((f) => f.id === "356");
  for (const [field, value, count] of [
    ["internetUsers", 0, 1],
    ["internetUsers", undefined, 0],
    ["population", null, 0],
  ] as const) {
    const history = { ...data[field], 2010: { ...data[field][2010], "356": value } };
    expect(divideSeries({ ...data, [field]: history }, india)).toHaveLength(count);
  }
});
