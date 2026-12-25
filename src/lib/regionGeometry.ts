type Ring = number[][];
type Bounds = [west: number, south: number, east: number, north: number];

export interface RegionGeometry {
  type: string;
  coordinates: unknown;
}

/** Twice the signed area of a ring, in square degrees. */
function doubleArea(ring: Ring): number {
  let sum = 0;
  for (let i = 0; i < ring.length; i++) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[(i + 1) % ring.length];
    sum += x1 * y2 - x2 * y1;
  }
  return sum;
}

function centerOfMass(ring: Ring): [number, number] {
  const area = doubleArea(ring);
  if (Math.abs(area) < 1e-9) return [ring[0][0], ring[0][1]];
  let x = 0;
  let y = 0;
  for (let i = 0; i < ring.length; i++) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[(i + 1) % ring.length];
    const cross = x1 * y2 - x2 * y1;
    x += (x1 + x2) * cross;
    y += (y1 + y2) * cross;
  }
  return [x / (3 * area), y / (3 * area)];
}

/** Longitudes where a parallel crosses the polygon, in ascending order. */
function crossings(rings: Ring[], lat: number): number[] {
  const found: number[] = [];
  for (const ring of rings) {
    for (let i = 0; i < ring.length; i++) {
      const [x1, y1] = ring[i];
      const [x2, y2] = ring[(i + 1) % ring.length];
      if (y1 > lat !== y2 > lat) found.push(x1 + ((lat - y1) * (x2 - x1)) / (y2 - y1));
    }
  }
  return found.sort((a, b) => a - b);
}

/**
 * Describe the main landmass of a region: a point inside it for a label or
 * camera, and its bounds. Remote islands and overseas territories would pull a
 * plain average of the coordinates out to sea.
 */
export function mainland(
  geometry: RegionGeometry,
): { point: [lon: number, lat: number]; bounds: Bounds } | null {
  if (geometry.type === "Point") {
    const [lon, lat] = geometry.coordinates as number[];
    return { point: [lon, lat], bounds: [lon, lat, lon, lat] };
  }
  const polygons =
    geometry.type === "Polygon"
      ? [geometry.coordinates as Ring[]]
      : geometry.type === "MultiPolygon"
        ? (geometry.coordinates as Ring[][])
        : [];
  let largest: Ring[] | null = null;
  let size = -1;
  for (const rings of polygons) {
    if (!rings[0]?.length) continue;
    const area = Math.abs(doubleArea(rings[0]));
    if (area > size) {
      size = area;
      largest = rings;
    }
  }
  if (!largest) return null;

  const [outer] = largest;
  const lons = outer.map(([lon]) => lon);
  const lats = outer.map(([, lat]) => lat);
  const bounds: Bounds = [
    Math.min(...lons),
    Math.min(...lats),
    Math.max(...lons),
    Math.max(...lats),
  ];

  let [lon, lat] = centerOfMass(outer);
  const edges = crossings(largest, lat);
  let inside = false;
  let widest = 0;
  let middle = lon;
  for (let i = 0; i + 1 < edges.length; i += 2) {
    if (lon >= edges[i] && lon <= edges[i + 1]) inside = true;
    if (edges[i + 1] - edges[i] > widest) {
      widest = edges[i + 1] - edges[i];
      middle = (edges[i] + edges[i + 1]) / 2;
    }
  }
  // The center of a crescent or ring lies outside it. Use its widest part.
  if (!inside) lon = middle;
  return { point: [lon, lat], bounds };
}
