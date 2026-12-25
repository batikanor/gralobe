import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";

type Source = string | Topology;

self.onmessage = async (event: MessageEvent) => {
  const { source, objectName, idProperty } = event.data as {
    source: Source;
    objectName: string;
    idProperty?: string;
  };

  try {
    let data: any = source;
    if (typeof source === "string") {
      self.postMessage({ status: "Fetching data...", progress: 0.1 });
      const response = await fetch(source);
      if (!response.ok) throw new Error(`Fetch failed: ${response.statusText}`);
      data = await response.json();
    }

    let features: any[];
    if (data.type === "FeatureCollection") {
      features = data.features;
    } else {
      self.postMessage({ status: "Processing TopoJSON...", progress: 0.4 });
      const topology = data as Topology;
      let objects = topology.objects[objectName];
      if (!objects) {
        const firstKey = Object.keys(topology.objects)[0];
        if (!firstKey) {
          throw new Error(`Object "${objectName}" not found and no objects available`);
        }
        console.warn(`Object "${objectName}" not found, falling back to "${firstKey}"`);
        objects = topology.objects[firstKey];
      }
      features = feature(topology, objects as GeometryCollection).features;
    }

    if (idProperty) {
      for (const item of features) {
        if (item.properties?.[idProperty]) item.id = item.properties[idProperty];
      }
    }

    self.postMessage({ status: "Complete", progress: 1.0 });
    self.postMessage({ success: true, features });
  } catch (error) {
    self.postMessage({ success: false, error: (error as Error).message });
  }
};
