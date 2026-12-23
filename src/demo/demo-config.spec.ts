import { describe, expect, it } from "vitest";
import { countyIds, distanceToBerlin } from "../../scripts/regions";
import type { GlobeViz } from "../lib/GlobeViz";
import type { StatisticData, TimeSeriesData } from "../lib/types";
import history from "./data/worldbank-history.json";
import { sections } from "./demo-config";

it("simulates exactly one bounded vote share per county, retaining padded IDs", () => {
  const election = sections.flatMap((s) => s.demos).find((d) => d.id === "globe-us-election")!;
  const stat = election.config.statistic as StatisticData;
  expect(new Set(Object.keys(stat.values))).toEqual(new Set(countyIds));
  expect(Object.values(stat.values).every((v) => v >= 0 && v <= 1)).toBe(true);
  expect(stat.definition.format!(0.547)).toBe("54.7%");
  expect(stat.values).toHaveProperty("06037");
});

it("uses the bundled Berlin and Munich districts to anchor the distance scale", () => {
  expect(distanceToBerlin["157"]).toBe(0);
  expect(distanceToBerlin["100"]).toBeGreaterThan(490);
  expect(distanceToBerlin["100"]).toBeLessThan(520);
  expect(Object.values(distanceToBerlin).every((km) => km >= 0 && km <= 800)).toBe(true);
});

describe("real historical demo data", () => {
  it("uses the same numeric country ids in every demo's maps, profiles and charts", async () => {
    const countryDemos = sections.find((section) => section.id === "country-level")!.demos;
    for (const demo of countryDemos) {
      let options: Record<string, TimeSeriesData> = {};
      const globe = {
        ready: Promise.resolve(),
        setTimeSeriesOptions(value: Record<string, TimeSeriesData>) {
          options = value;
        },
      } as unknown as GlobeViz;
      await demo.setup!(globe);
      const values = options.lifeExpectancy.frames["2020"] as Record<string, number>;
      expect(values["250"]).toBe(history.lifeExpectancy["2020"].FR);
      expect(values["578"]).toBe(history.lifeExpectancy["2020"].NO);
      expect(values.FR).toBeUndefined();
      expect(values.NO).toBeUndefined();
      expect(Object.keys(options)).toHaveLength(11);
      expect(options.gdpPerCapita.definition.name).toContain("PPP");
    }
  });
});
