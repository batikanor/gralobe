import type { Feature } from "geojson";
import { labelPoint } from "./carbon-data";

export const baselines = [2000, 2005, 2010, 2015, 2020];
export const end = 2023;
export const visible = 10;
type History = Record<number, Record<string, number>>;
export type Measure = "people" | "share";

// One cohort across all comparisons. Do not silently interpret a missing
// observation as zero when estimating growth from the two endpoint levels.
export function cohort(data: { population: History; internetUsers: History }, features: Feature[]) {
  const rows = [];
  for (const f of features) {
    const id = String(f.id);
    const key = ({ "250": "FR", "578": "NO" } as Record<string, string>)[id] ?? id;
    const series = [...baselines, end].map((year) => {
      const share = data.internetUsers[year]?.[key];
      const population = data.population[year]?.[key] ?? Number.NaN;
      return { people: (share * population) / 100_000_000, share };
    });
    if (!series.every(({ people, share }) => Number.isFinite(people) && Number.isFinite(share)))
      continue;
    const name = id === "840" ? "United States" : String(f.properties?.name);
    rows.push({ id, name, point: labelPoint(f), series });
  }
  return rows;
}

export type Panel = ReturnType<typeof cohort>;

export function gains(panel: Panel, index: number, measure: Measure) {
  return panel
    .map(({ id, name, point, series }) => {
      const from = series[index],
        to = series[baselines.length];
      const change = to[measure] - from[measure];
      return { id, name, point, change, from, to };
    })
    .sort((a, b) => b.change - a.change);
}

// Only ship economies that appear on the map in at least one comparison.
export function divideSeries(...args: Parameters<typeof cohort>) {
  const panel = cohort(...args);
  const featured = new Set<string>();
  for (const metric of ["people", "share"] as const) {
    for (const index of baselines.keys()) {
      for (const { id } of gains(panel, index, metric).slice(0, visible)) featured.add(id);
    }
  }
  return panel.filter(({ id }) => featured.has(id));
}
