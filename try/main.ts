import { GlobeViz } from "../src";

const countries = {
  IN: "India",
  TH: "Thailand",
  JP: "Japan",
  DE: "Germany",
  TR: "Türkiye",
  BR: "Brazil",
  ZA: "South Africa",
};
const stops = ["IN", "TH", "JP"];
const degreesPerSecond = 2;

const find = <T extends Element>(selector: string) => document.querySelector<T>(selector)!;
const line = find<HTMLElement>("#code code");
const tourButton = find<HTMLButtonElement>("#tour");
const clearButton = find<HTMLButtonElement>("#clear");
const extras = find<HTMLFieldSetElement>("fieldset");
const picks = new Map<string, HTMLButtonElement>();
const show = (code: string) => {
  line.textContent = code;
};

const option = (name: string) => find<HTMLInputElement>(`input[name="${name}"]`);
const turning = option("turning");
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) turning.checked = false;

const globe = new GlobeViz("#map", {
  labels: "none",
  showLegend: false,
  showToolbar: false,
  effects: { borders: true, cityLights: true, halo: true },
  autoRotate: turning.checked,
  autoRotateSpeed: degreesPerSecond,
  topology: { url: "./assets/countries-110m.json", objectName: "countries" },
});

let tours = 0;
function mark(code?: string) {
  for (const [id, button] of picks) button.setAttribute("aria-pressed", String(id === code));
}
function endTour() {
  tours++;
  globe.stopTour();
  tourButton.textContent = "Start the tour";
}

for (const [code, name] of Object.entries(countries)) {
  const button = document.createElement("button");
  button.textContent = name;
  button.disabled = true;
  button.onclick = () => {
    endTour();
    mark(code);
    show(`globe.highlight("${code}")`);
    void globe.highlight(code);
  };
  picks.set(code, button);
  find("#countries").append(button);
}

tourButton.onclick = async () => {
  if (tourButton.textContent === "Stop the tour") {
    endTour();
    show("globe.stopTour()");
    return;
  }
  endTour();
  const run = tours;
  tourButton.textContent = "Stop the tour";
  mark();
  show(`globe.tour(${JSON.stringify(stops)})`);
  await globe.tour(stops, { onStop: (_, index) => mark(stops[index]) });
  if (run === tours) endTour();
};

clearButton.onclick = () => {
  endTour();
  mark();
  show("globe.clearHighlight()");
  globe.clearHighlight();
};

extras.onchange = (event) => {
  const { name, checked } = event.target as HTMLInputElement;
  if (name === "turning") {
    globe.setAutoRotate(checked, degreesPerSecond);
    show(checked ? `globe.setAutoRotate(true, ${degreesPerSecond})` : "globe.setAutoRotate(false)");
  } else {
    globe.setEffects({ [name]: checked });
    show(`globe.setEffects({ ${name}: ${checked} })`);
  }
};

try {
  await globe.ready;
  for (const button of [...picks.values(), tourButton, clearButton]) button.disabled = false;
  extras.disabled = false;
  picks.get("IN")!.click();
} catch {
  show("The globe could not start. It needs WebGL and a working connection.");
}
