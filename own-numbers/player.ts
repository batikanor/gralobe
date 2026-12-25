import borders from "virtual:borders";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import { createMap, type MapContent } from "./map";
import { texts } from "./texts";
import { createTimeline, movesLess } from "./timeline";

// Runs in the saved page. Everything it needs is inside that one file.
const world = borders as unknown as Topology<{ countries: GeometryCollection }>;
const countries = new Blob([JSON.stringify(feature(world, world.objects.countries))], {
  type: "application/json",
});
const content: MapContent = JSON.parse(document.querySelector("#content")!.textContent!);

// A page opened from a folder may read data: addresses, but no blob: ones.
const reader = new FileReader();
reader.onload = () => {
  const map = createMap(document.querySelector("#map")!, reader.result as string, content);
  const text = texts[content.language];
  const timeline = createTimeline(document.querySelector("#timeline")!, map.showYear, true);
  timeline.setYears(Object.keys(content.years ?? {}), content.language);
  map.ready.then(() => movesLess() || timeline.play(), console.error);
  const view = document.querySelector<HTMLButtonElement>("#view")!;
  view.hidden = !map.turnOver;
  view.onclick = () => {
    view.textContent = map.turnOver?.() ? text.globe : text.flatMap;
  };
};
reader.readAsDataURL(countries);

// Inside another page the mouse wheel scrolls that page. Pinching still zooms.
if (window !== window.parent)
  window.addEventListener("wheel", (event) => event.ctrlKey || event.stopImmediatePropagation(), {
    capture: true,
  });
