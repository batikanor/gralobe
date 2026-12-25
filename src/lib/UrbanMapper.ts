interface GeoPoint {
  lat: number;
  lon: number;
  value: number;
  id?: string;
  name?: string;
}

interface UrbanTopologyResult {
  features: any[];
  statistics: Record<string, number>;
}

export class UrbanMapper {
  /**
   * Generate a synthetic circular polygon (approximate) for a point
   * @param lat Latitude
   * @param lon Longitude
   * @param radiusKm Radius in km (default 5km)
   */
  static generateSyntheticBoundary(lat: number, lon: number, radiusKm: number = 85): any {
    // console.log("Generating synthetic boundary with radius:", radiusKm);
    const steps = 16; // Low polygon count for performance
    const coordinates: number[][] = [];

    // Simple equirectangular approximation (good enough for small visual circles)
    const R = 6371; // Earth radius km
    const dLat = (radiusKm / R) * (180 / Math.PI);
    const dLon = dLat / Math.cos((lat * Math.PI) / 180);

    for (let i = 0; i <= steps; i++) {
      const angle = (i / steps) * 2 * Math.PI;
      const pLat = lat + dLat * Math.sin(angle);
      const pLon = lon + dLon * Math.cos(angle);
      coordinates.push([pLon, pLat]);
    }

    return {
      type: "Feature",
      id: `synthetic_${lat.toFixed(4)}_${lon.toFixed(4)}_${radiusKm}`,
      properties: {
        name: "Unknown City",
        featurecla: "Synthetic Urban Area",
      },
      geometry: {
        type: "Polygon",
        coordinates: [coordinates],
      },
    };
  }

  /**
   * Draw each point as a circle and use its value as the statistic of that circle
   */
  static async mapPointsToTopology(
    points: GeoPoint[],
    radiusKm: number = 85,
  ): Promise<UrbanTopologyResult> {
    const features: any[] = [];
    const statistics: Record<string, number> = {};

    for (const point of points) {
      const circle = UrbanMapper.generateSyntheticBoundary(point.lat, point.lon, radiusKm);
      if (point.id) circle.id = point.id;
      if (point.name) circle.properties.name = point.name;

      features.push(circle);
      statistics[circle.id] = point.value;
    }

    return { features, statistics };
  }
}
