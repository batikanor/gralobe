import { GlobeViz, type StatisticData } from "../src";
import { countries, nameIn } from "./countries";
import { createFlatMap } from "./flat-map";
import { allNumbers } from "./frame";
import { type Colors, colorRange, formatNumber } from "./scale";
import { type Language, texts } from "./texts";
import { stepTime } from "./timeline";

/** All that is needed to draw a map again, also in the saved page. */
export interface MapContent {
  language: Language;
  title: string;
  unit: string;
  source: string;
  colors: Colors;
  /** The numbers of the list, or those of the last year. */
  values: Record<string, number>;
  /** The numbers of each year, when the list has several. */
  years?: Record<string, Record<string, number>>;
}

function statistic(content: MapContent): StatisticData {
  const { language, title, unit, source, colors, values } = content;
  const text = texts[language];
  const { low, high, capped } = colorRange(allNumbers(content));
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

/** What the visitor sees of the map right now. */
export interface View {
  flat: boolean;
  camera?: number[];
  target?: number[];
}

export interface WorldMap {
  ready: Promise<unknown>;
  /** @param year The year to show first, when the content has several. */
  show(content: MapContent, year?: string): void;
  showYear(year: string): void;
  savePicture(filename: string): void;
  /** Switch between globe and flat map. Returns whether the map is flat now. */
  turnOver?(): boolean;
  view?(): View;
}

/** The library compares each year with the one before, in English. */
const inGerman = (html: string) =>
  html
    .replace("— no change vs ", "— unverändert seit ")
    .replace(/(\d)\.(\d\d) pp vs /, "$1,$2 Prozentpunkte gegenüber ")
    .replace(/\.(\d)%\) vs /, ",$1 %) gegenüber ")
    .replace(/ vs (?=\d{4}<)/, " gegenüber ");

/** Returns nothing when the browser cannot draw a globe. */
export function createGlobe(
  container: HTMLElement,
  borders: string,
  first: MapContent,
  view: View = { flat: false },
) {
  let { flat } = view;
  const globe = new GlobeViz(container, {
    labels: "none",
    showToolbar: false,
    hover: { enabled: true, showValue: true },
    initialView: flat ? "flat" : "globe",
    initialGlobeFocus: [12, 28],
    initialGlobeZoom: 0.32,
    statistic: statistic(first),
    topology: { url: borders, objectName: "countries" },
  });
  if (!globe["renderer"]) {
    globe.ready.catch(() => {});
    return;
  }

  let content = first;
  let year: string | undefined;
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
  const showTooltip = globe["showHoverTooltip"].bind(globe);
  globe["showHoverTooltip"] = (...details) => {
    showTooltip(...details);
    const tooltip = globe["hoverTooltip"];
    if (tooltip && language === "de") tooltip.innerHTML = inGerman(tooltip.innerHTML);
  };

  function show(next: MapContent, nextYear?: string) {
    content = next;
    year = nextYear;
    void nameCountries(next.language);
    const data = statistic(next);
    if (!next.years) {
      globe.setStatistic(data);
      return;
    }
    const years = Object.keys(next.years);
    // Go to the year without a blend, then let the next years blend.
    const settings = globe["timelineConfig"];
    settings.interpolate = false;
    settings.fps = 1000 / stepTime(years.length);
    settings.onStep = (step) => {
      data.definition.name = `${next.title} ·\u00a0${step}`;
    };
    globe.setTimeSeries({ definition: data.definition, frames: next.years });
    globe.setTimelineStep(years.indexOf(year ?? years[years.length - 1]));
    settings.interpolate = true;
  }

  const ready = globe.ready.then(() => {
    show(content, year);
    if (!view.camera || !view.target) return;
    globe["controls"].target.fromArray(view.target);
    globe["camera"].position.fromArray(view.camera);
    globe["controls"].update();
  });
  void nameCountries(first.language);
  return {
    globe,
    ready,
    show,
    showYear(next: string) {
      year = next;
      globe.setTimelineStep(Object.keys(content.years ?? {}).indexOf(next));
    },
    savePicture: (filename: string) => globe.screenshot({ filename, width: 1920, height: 1080 }),
    turnOver() {
      flat = !flat;
      if (flat) globe.toFlat();
      else globe.toGlobe();
      return flat;
    },
    view: (): View => ({
      flat,
      camera: globe["camera"].position.toArray(),
      target: globe["controls"].target.toArray(),
    }),
  };
}

export const createMap = (container: HTMLElement, borders: string, content: MapContent): WorldMap =>
  createGlobe(container, borders, content) ?? createFlatMap(container, borders, content);
