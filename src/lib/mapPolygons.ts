type Point = number[];
type Bounds = [west: number, south: number, east: number, north: number];

/** One closed line of a region, with longitudes that run on past 180 degrees. */
export interface MapRing {
  /** The area to fill. It includes the pole when the line goes around it. */
  area: Point[];
  /** The border. Its first point is repeated at the end. */
  border: Point[];
}

interface Geometry {
  type: string;
  coordinates: unknown;
}

const known = new WeakMap<object, MapRing[][]>();

/**
 * Longitudes jump from 180 to -180 where a region crosses the date line. Undo
 * those jumps, so that both parts of the region stay in one piece.
 */
function continuousRing(ring: Point[]): MapRing {
  let previous = ring[0][0];
  const border = ring.map(([lon, lat]) => {
    previous = lon - Math.round((lon - previous) / 360) * 360;
    return [previous, lat];
  });
  const [firstLon, firstLat] = border[0];
  const [lastLon, lastLat] = border[border.length - 1];
  const turns = Math.round((lastLon - firstLon) / 360);
  if (turns === 0) {
    if (lastLon !== firstLon || lastLat !== firstLat) border.push([firstLon, firstLat]);
    return { area: border, border };
  }
  // The line goes around the Earth, like the coast of Antarctica.
  const pole = border.reduce((sum, [, lat]) => sum + lat, 0) < 0 ? -90 : 90;
  return { area: [...border, [lastLon, pole], [firstLon, pole]], border };
}

/** The polygons of a region, each with its outer ring first and then its holes. */
export function mapPolygons(geometry: Geometry): MapRing[][] {
  let polygons = known.get(geometry);
  if (!polygons) {
    const coordinates =
      geometry.type === "Polygon"
        ? [geometry.coordinates as Point[][]]
        : geometry.type === "MultiPolygon"
          ? (geometry.coordinates as Point[][][])
          : [];
    polygons = coordinates.map((rings) =>
      rings.filter((ring) => ring.length > 0).map(continuousRing),
    );
    known.set(geometry, polygons);
  }
  return polygons;
}

function longitudeRange(points: Point[]): [west: number, east: number] {
  let west = Infinity;
  let east = -Infinity;
  for (const [lon] of points) {
    if (lon < west) west = lon;
    if (lon > east) east = lon;
  }
  return [west, east];
}

/** Whether a line only follows the edge of the flat map, where no border is. */
function followsMapEdge([lon1, lat1]: Point, [lon2, lat2]: Point): boolean {
  const onDateLine = (lon: number) => Math.abs(Math.abs(lon % 360) - 180) < 0.01;
  const onPole = (lat: number) => Math.abs(lat) > 89.99;
  return (onDateLine(lon1) && onDateLine(lon2)) || (onPole(lat1) && onPole(lat2));
}

/**
 * Paths for an evenly spaced world map from -180 to 180 degrees. A region that
 * crosses the date line is drawn at both edges, and the canvas cuts it off.
 */
export function mapPaths(
  geometry: Geometry,
  width: number,
  height: number,
): { area: Path2D; border: Path2D } {
  const area = new Path2D();
  const border = new Path2D();
  const project = ([lon, lat]: Point, shift: number): [number, number] => [
    ((lon + shift + 180) / 360) * width,
    ((90 - lat) / 180) * height,
  ];
  for (const ring of mapPolygons(geometry).flat()) {
    const [west, east] = longitudeRange(ring.area);
    const first = Math.ceil((-180 - east) / 360);
    const last = Math.floor((180 - west) / 360);
    for (let turn = first; turn <= last; turn++) {
      const shift = turn * 360;
      ring.area.forEach((point, i) => {
        if (i === 0) area.moveTo(...project(point, shift));
        else area.lineTo(...project(point, shift));
      });
      area.closePath();

      let drawing = false;
      for (let i = 1; i < ring.border.length; i++) {
        const from = ring.border[i - 1];
        const to = ring.border[i];
        if (followsMapEdge(from, to)) {
          drawing = false;
          continue;
        }
        if (!drawing) border.moveTo(...project(from, shift));
        border.lineTo(...project(to, shift));
        drawing = true;
      }
    }
  }
  return { area, border };
}

/** Whether a place lies in a region, holes excluded. */
export function containsPlace(geometry: Geometry, lon: number, lat: number): boolean {
  return mapPolygons(geometry).some((rings) => {
    let inside = false;
    for (const { area } of rings) {
      for (let i = 0; i < area.length; i++) {
        const [lon1, lat1] = area[i];
        const [lon2, lat2] = area[(i + 1) % area.length];
        if (lat1 > lat === lat2 > lat) continue;
        const crossing = lon1 + ((lat - lat1) * (lon2 - lon1)) / (lat2 - lat1);
        // The same place can be one turn further east or west.
        for (const turn of [-360, 0, 360]) if (lon + turn < crossing) inside = !inside;
      }
    }
    return inside;
  });
}

/** The average of a region's points, as `[lon, lat]`. */
export function averagePlace(geometry: Geometry): [number, number] | null {
  const rings = mapPolygons(geometry).flat();
  if (rings.length === 0) return null;
  const average = (points: Point[], axis: 0 | 1) =>
    points.reduce((sum, point) => sum + point[axis], 0) / points.length;

  // Islands on the other side of the date line belong next to the main land.
  const main = rings.reduce((a, b) => (b.border.length > a.border.length ? b : a));
  const mainLon = average(main.border, 0);
  let count = 0;
  let lon = 0;
  let lat = 0;
  for (const { border } of rings) {
    const shift = Math.round((mainLon - average(border, 0)) / 360) * 360;
    count += border.length;
    lon += (average(border, 0) + shift) * border.length;
    lat += average(border, 1) * border.length;
  }
  lon /= count;
  return [lon - Math.round(lon / 360) * 360, lat / count];
}

/** The smallest box on the flat map that shows the regions. */
export function mapBounds(geometries: Geometry[]): Bounds | null {
  const spans: [west: number, east: number][] = [];
  let south = Infinity;
  let north = -Infinity;
  const add = (points: Point[]) => {
    const [west, east] = longitudeRange(points);
    const shift = Math.floor((west + 180) / 360) * 360;
    spans.push([west - shift, east - shift]);
    for (const [, lat] of points) {
      if (lat < south) south = lat;
      if (lat > north) north = lat;
    }
  };
  for (const geometry of geometries) {
    if (geometry.type === "Point") add([geometry.coordinates as Point]);
    for (const ring of mapPolygons(geometry).flat()) add(ring.border);
  }
  if (spans.length === 0) return null;
  spans.sort((a, b) => a[0] - b[0]);

  // Regions on both sides of the date line leave a wide gap elsewhere. Start
  // the box after the widest gap, instead of stretching it around the world.
  let reach = Math.max(...spans.map(([, east]) => east));
  let west = spans[0][0];
  let east = reach;
  let widest = west + 360 - reach;
  reach = spans[0][1];
  for (const [start, end] of spans) {
    if (start - reach > widest) {
      widest = start - reach;
      west = start;
      east = reach + 360;
    }
    reach = Math.max(reach, end);
  }
  if (widest < 90) return [-180, south, 180, north];
  if (east <= 180) return [west, south, east, north];
  // The flat map ends at the date line. Show the side with the larger part.
  return 180 - west >= east - 180 ? [west, south, 180, north] : [-180, south, east - 360, north];
}
