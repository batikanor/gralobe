import { countries } from "./countries";
import type { MapContent } from "./map";
import { formatNumber } from "./scale";

const escapeHtml = (text: string) =>
  text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** One HTML file with the map, its numbers and the code that draws it. */
export function savedPage(content: MapContent, player: string, font: string): string {
  const rows = countries
    .filter(({ id }) => id in content.values)
    .map(
      ({ id, english }) =>
        `<tr><th>${escapeHtml(english)}</th><td>${escapeHtml(formatNumber(content.values[id], content.unit))}</td></tr>`,
    );
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(content.title)}</title>
<!--
Made with Gralobe, https://gralobe.maptheory.org/ (MIT license, Batikan Bora Ormanci).
Also inside: three.js (MIT), GSAP (gsap.com/standard-license), lil-gui (MIT), gifenc (MIT),
topojson-client (ISC), the Geist font (SIL Open Font License), borders from Natural Earth
(public domain) and an Earth image from the three.js examples.
-->
<style>
@font-face { font-family: Geist; src: url(${font}); font-weight: 100 900; }
html, body { height: 100%; margin: 0; background: #100e0c; }
#map { position: relative; height: 100%; overflow: hidden; }
#view { position: fixed; right: 12px; bottom: 12px; min-height: 44px; padding: 0 16px; border: 1px solid #59463a; border-radius: 22px; background: #191512; color: #fff7e9; font: 15px Geist, system-ui, sans-serif; cursor: pointer; }
#view:focus-visible { outline: 2px solid #ffdc86; outline-offset: 2px; }
table { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
</style>
</head>
<body>
<div id="map"></div>
<button id="view">Flat map</button>
<table><caption>${escapeHtml(content.title)}</caption>${rows.join("")}</table>
<script type="application/json" id="content">${JSON.stringify(content).replaceAll("<", "\\u003c")}</script>
<script>${player.replace(/<\/(script)/gi, "<\\/$1").replaceAll("<!--", "<\\!--")}</script>
</body>
</html>
`;
}
