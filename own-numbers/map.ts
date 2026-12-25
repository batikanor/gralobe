import { GlobeViz, type StatisticData } from "../src";
import { type Colors, colorRange, formatNumber } from "./scale";

/** All that is needed to draw a map again, also in the saved page. */
export interface MapContent {
  title: string;
  unit: string;
  source: string;
  colors: Colors;
  values: Record<string, number>;
}

function statistic({ title, unit, source, colors, values }: MapContent): StatisticData {
  const { low, high, capped } = colorRange(Object.values(values));
  // Just above the round number, so that only the legend gets the plus sign.
  const top = capped ? high * (1 + 1e-12) : high;
  return {
    definition: {
      id: "own-numbers",
      name: title,
      unit,
      description: source && `Source: ${source}`,
      colorScale: colors,
      domain: [low, top],
      format: (value) => formatNumber(value, unit) + (capped && value === top ? " or more" : ""),
    },
    values,
  };
}

export function createMap(container: string, borders: string, content: MapContent) {
  const globe = new GlobeViz(container, {
    labels: "none",
    showToolbar: false,
    hover: { enabled: true, showValue: true },
    initialGlobeFocus: [12, 28],
    initialGlobeZoom: 0.32,
    statistic: statistic(content),
    topology: { url: borders, objectName: "countries" },
  });
  let flat = false;
  return {
    ready: globe.ready,
    show: (next: MapContent) => globe.setStatistic(statistic(next)),
    savePicture: (filename: string) => globe.screenshot({ filename, width: 1920, height: 1080 }),
    /** Switch between globe and flat map. Returns whether the map is flat now. */
    turnOver() {
      flat = !flat;
      if (flat) globe.toFlat();
      else globe.toGlobe();
      return flat;
    },
  };
}
