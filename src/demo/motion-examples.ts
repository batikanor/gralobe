import { ember } from "../lib/ember";
import type { GlobeViz } from "../lib/GlobeViz";
import type { GlobeVizConfig, StatisticData, TimeSeriesData } from "../lib/types";
import { worldCitiesCoordinates } from "./data";
import type { DemoSection } from "./demo-config";

function spotlight(country: string): StatisticData {
  return {
    definition: {
      id: "spotlight",
      name: "Country spotlight",
      description: "Selected country",
      unit: "",
      colorScale: [ember.land, ember.accent, ember.secondary],
      domain: [0, 1],
    },
    values: { [country]: 1 },
  };
}

function action(panel: HTMLElement, label: string, handler: () => void) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", handler);
  panel.append(button);
  return button;
}

function status(panel: HTMLElement) {
  const text = document.createElement("output");
  panel.append(text);
  return text;
}

const stops = [
  { code: "IN", name: "India" },
  { code: "TH", name: "Thailand" },
  { code: "JP", name: "Japan" },
];

function countryTour(globe: GlobeViz, panel: HTMLElement) {
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) globe.toFlat();
  let index = 0;
  let timer: number | undefined;
  function pause() {
    window.clearInterval(timer);
    timer = undefined;
    play.textContent = "Play tour";
  }
  function show(next: number) {
    index = next;
    globe.setStatistic(spotlight(stops[index].code));
    buttons.forEach((button, i) => {
      button.setAttribute("aria-pressed", String(i === index));
    });
  }
  const play = action(panel, "Play tour", () => {
    if (timer !== undefined) return pause();
    if (index === stops.length - 1) show(0);
    play.textContent = "Pause";
    timer = window.setInterval(() => {
      show(index + 1);
      if (index === stops.length - 1) pause();
    }, 1900);
  });
  const buttons = stops.map(({ name }, i) =>
    action(panel, name, () => {
      pause();
      show(i);
    }),
  );
  show(0);
  return pause;
}

const questions = [
  { code: "BR", answer: "Brazil", choices: ["Peru", "Brazil", "Argentina"] },
  { code: "EG", answer: "Egypt", choices: ["Egypt", "Sudan", "Morocco"] },
  { code: "AU", answer: "Australia", choices: ["Indonesia", "New Zealand", "Australia"] },
];

function quiz(globe: GlobeViz, panel: HTMLElement) {
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) globe.toFlat();
  let round = 0;
  function ask() {
    const { code, answer, choices } = questions[round];
    globe.setStatistic(spotlight(code));
    panel.replaceChildren();
    const result = status(panel);
    result.textContent = `Round ${round + 1} of ${questions.length}`;
    const buttons = choices.map((name) =>
      action(panel, name, () => {
        result.textContent = name === answer ? `Correct! ${answer}` : `It’s ${answer}.`;
        buttons.forEach((button) => {
          button.disabled = true;
          if (button.textContent === answer) button.classList.add("answer");
        });
        const last = round === questions.length - 1;
        const next = action(panel, last ? "Play again" : "Next country", () => {
          round = last ? 0 : round + 1;
          ask();
          panel.querySelector("button")?.focus({ preventScroll: true });
        });
        next.focus({ preventScroll: true });
      }),
    );
  }
  ask();
}

function cityMarkers(globe: GlobeViz, panel: HTMLElement) {
  const cities = Object.entries(worldCitiesCoordinates).map(([label, point]) => ({
    label,
    lat: point.lat,
    lng: point.lon,
    value: 1,
  }));
  const styles = ["dot", "pin", "spike"] as const;
  const buttons = styles.map((style) =>
    action(panel, `${style[0].toUpperCase()}${style.slice(1)}s`, () => {
      const points = style === "dot" ? cities.map((city) => ({ ...city, value: 0.18 })) : cities;
      globe.setMarkers(points, { style, color: ember.accent, maxHeight: 8, pulseAnimation: false });
      buttons.forEach((button, i) => {
        button.setAttribute("aria-pressed", String(style === styles[i]));
      });
    }),
  );
  buttons[0].click();
  let flat = false;
  const projection = action(panel, "Unfold", () => {
    flat = !flat;
    if (flat) globe.toFlat();
    else globe.toGlobe();
    projection.textContent = flat ? "To globe" : "Unfold";
  });
}

function internetHistory(globe: GlobeViz, panel: HTMLElement, series: TimeSeriesData) {
  const years = ["2000", "2010", "2020", "2023"];
  const frames = Object.fromEntries(years.map((year) => [year, series.frames[year]]));
  globe.setTimeSeries({ definition: series.definition, frames });
  const text = status(panel);
  const buttons = years.map((year, index) =>
    action(panel, year, () => {
      globe.setTimelineStep(index);
      const data = frames[year];
      const india = data instanceof Map ? data.get("356") : data["356"];
      text.textContent = india == null ? "India · No data" : `India · ${india.toFixed(1)}% online`;
      buttons.forEach((button, i) => {
        button.setAttribute("aria-pressed", String(i === index));
      });
    }),
  );
  buttons[0].click();
}

const base: GlobeVizConfig = {
  texture: "natural",
  labels: "none",
  initialView: "flat",
  showLegend: false,
  enableShortcuts: false,
  hover: { enabled: false },
};

export function motionExamples(getInternetSeries: () => TimeSeriesData): DemoSection {
  return {
    id: "motion",
    title: "Maps in motion",
    description: "Play a sequence, change the view or challenge a friend.",
    demos: [
      {
        id: "globe-tour",
        title: "Across Asia",
        scene: "tour",
        config: { ...base, statistic: spotlight(stops[0].code), labels: "data" },
        controls: countryTour,
        description: "Play all three stops in order, or select a country to highlight it.",
      },
      {
        id: "globe-markers",
        title: "Cities after dark",
        scene: "cities",
        config: {
          ...base,
          initialView: "globe",
          texture: "night",
          statistic: "",
          effects: { atmosphere: true },
        },
        controls: cityMarkers,
        description: "Switch marker styles and unfold the globe to see all 15 cities.",
      },
      {
        id: "globe-quiz",
        title: "Name the country",
        scene: "quiz",
        config: { ...base, statistic: spotlight(questions[0].code) },
        controls: quiz,
        description: "Which country is highlighted in gold? Choose one answer per round.",
      },
      {
        id: "globe-internet-history",
        title: "A world online",
        scene: "timeline",
        config: {
          ...base,
          initialView: "globe",
          statistic: "internetUsers",
          showLegend: true,
          hover: { enabled: true },
        },
        controls: (globe, panel) => internetHistory(globe, panel, getInternetSeries()),
        description:
          'Share of the population using the internet. Hover over a country to compare. <a href="https://data.worldbank.org/indicator/IT.NET.USER.ZS">World Bank ↗</a>',
      },
    ],
  };
}
