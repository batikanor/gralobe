import type { Feature } from "geojson";

export const firstYear = 1990;
export const lastYear = 2024;
export const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);
type History = Record<number, Record<string, number>>;
export interface Economy {
  id: string;
  name: string;
  center: [number, number];
  // Annual tonnes per person and million tonnes, in chronological order.
  values: [number, number][];
}

// Build-time label placement. Select an interior point along a wide horizontal
// slice. A bounding box can put the pin in the sea for islands and crescents.
export function labelPoint(f: Feature): [number, number] {
  const geo = f.geometry;
  if (geo.type !== "MultiPolygon" && geo.type !== "Polygon")
    throw Error("Missing country geometry");
  let best = 0;
  let point: [number, number] = [0, 0];
  for (const polygon of geo.type === "Polygon" ? [geo.coordinates] : geo.coordinates) {
    const lats = polygon[0].map((p) => p[1]);
    const low = Math.min(...lats),
      height = Math.max(...lats) - low;
    for (let i = 1; i < 20; i++) {
      const lat = low + (height * i) / 20;
      const edges: number[] = [];
      for (const ring of polygon) {
        for (let j = 1; j < ring.length; j++) {
          const [a, b] = ring[j - 1],
            [c, d] = ring[j];
          if (b > lat !== d > lat) edges.push(a + ((c - a) * (lat - b)) / (d - b));
        }
      }
      edges.sort((a, b) => a - b);
      for (let j = 1; j < edges.length; j += 2) {
        const width = edges[j] - edges[j - 1];
        const score = width * height * Math.sin((Math.PI * i) / 20);
        if (score > best) {
          point = [(edges[j] + edges[j - 1]) / 2, lat];
          best = score;
        }
      }
    }
  }
  return point;
}

export function carbonSeries(
  features: Feature[],
  data: { population: History; co2Emissions: History },
) {
  const rows: Economy[] = [];
  for (const f of features) {
    const id = String(f.id);
    const key = ({ "250": "FR", "578": "NO" } as Record<string, string>)[id] ?? id;
    const values = years.map((year): [number, number] => {
      const per = data.co2Emissions[year][key];
      const total = (per * data.population[year][key]) / 1e6;
      return [per, total];
    });
    if (!values.every(([per, total]) => Number.isFinite(per) && Number.isFinite(total))) continue;
    const name = id === "840" ? "United States" : String(f.properties?.name);
    rows.push({ id, name, center: labelPoint(f), values });
  }
  return rows.sort((a, b) => a.name.localeCompare(b.name, "en"));
}

export function ranking(series: Economy[], year: number, perPerson: boolean) {
  return series
    .map((country) => ({ country, value: country.values[year - firstYear][perPerson ? 0 : 1] }))
    .sort((a, b) => b.value - a.value);
}
