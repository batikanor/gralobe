import borders from "virtual:borders";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import { createMap, type MapContent } from "./map";
import { texts } from "./texts";

// Runs in the saved page. Everything it needs is inside that one file.
const world = borders as unknown as Topology<{ countries: GeometryCollection }>;
const countries = new Blob([JSON.stringify(feature(world, world.objects.countries))], {
  type: "application/json",
});
const content = JSON.parse(document.querySelector("#content")!.textContent!);

// A page opened from a folder may read data: addresses, but no blob: ones.
const reader = new FileReader();
reader.onload = () => {
  const map = createMap("#map", reader.result as string, content);
  const text = texts[(content as MapContent).language];
  const view = document.querySelector<HTMLButtonElement>("#view")!;
  view.onclick = () => {
    view.textContent = map.turnOver() ? text.globe : text.flatMap;
  };
};
reader.readAsDataURL(countries);

// Inside another page the mouse wheel scrolls that page. Pinching still zooms.
if (window !== window.parent)
  window.addEventListener("wheel", (event) => event.ctrlKey || event.stopImmediatePropagation(), {
    capture: true,
  });
