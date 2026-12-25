import { GlobeViz, type StatisticData } from "../src";
import { countries, nameIn } from "./countries";
import { type Colors, colorRange, formatNumber } from "./scale";
import { type Language, texts } from "./texts";

/** All that is needed to draw a map again, also in the saved page. */
export interface MapContent {
  language: Language;
  title: string;
  unit: string;
  source: string;
  colors: Colors;
  values: Record<string, number>;
}

function statistic(content: MapContent): StatisticData {
  const { language, title, unit, source, colors, values } = content;
  const text = texts[language];
  const { low, high, capped } = colorRange(Object.values(values));
  // Just above the round number, so that only the legend gets the plus sign.
  const top = capped ? high * (1 + 1e-12) : high;
  return {
    definition: {
      id: "own-numbers",
      name: title,
      unit,
      description: source && text.source(source),
      colorScale: colors,
      domain: [low, top],
      format: (value) => {
        if (capped && value === top) return text.orMore(formatNumber(high, unit, language, true));
        return formatNumber(value, unit, language, value === low || value === high);
      },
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
  let language: Language | undefined;
  /** The tooltip takes the names from the map data, which the library keeps to itself. */
  async function nameCountries(next: Language) {
    if (language === next) return;
    language = next;
    await globe.ready;
    if (language !== next) return;
    const names = new Map(countries.map((country) => [country.id, nameIn(next, country)]));
    for (const label of globe["choropleth"]?.getFeatureLabels() ?? [])
      label.name = names.get(label.id) ?? label.name;
  }
  void nameCountries(content.language);
  return {
    ready: globe.ready,
    show(next: MapContent) {
      void nameCountries(next.language);
      globe.setStatistic(statistic(next));
    },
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
