import { countries, nameIn } from "./countries";
import type { MapContent } from "./map";
import { formatNumber } from "./scale";
import { texts } from "./texts";
import timelineStyle from "./timeline.css?inline";

const escapeHtml = (text: string) =>
  text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** One HTML file with the map, its numbers and the code that draws it. */
export function savedPage(content: MapContent, player: string, font: string): string {
  const { language, title, unit, values } = content;
  const years = Object.entries(content.years ?? { "": values });
  const cell = (value?: number) =>
    `<td>${value === undefined ? "" : escapeHtml(formatNumber(value, unit, language))}</td>`;
  const rows = countries
    .filter(({ id }) => years.some(([, numbers]) => id in numbers))
    .map(
      (country) =>
        `<tr><th>${escapeHtml(nameIn(language, country))}</th>${years.map(([, numbers]) => cell(numbers[country.id])).join("")}</tr>`,
    );
  return `<!doctype html>
<html lang="${language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<!--
Made with Gralobe, https://gralobe.maptheory.org/ (MIT license, Batikan Bora Ormanci).
Also inside: three.js (MIT), GSAP (gsap.com/standard-license), lil-gui (MIT), gifenc (MIT),
topojson-client (ISC), the Geist font (SIL Open Font License), borders from Natural Earth
(public domain) and an Earth image from the three.js examples.
-->
<style>
@font-face { font-family: Geist; src: url(${font}); font-weight: 100 900; }
:root { color-scheme: dark; }
html, body { height: 100%; margin: 0; background: #100e0c; }
#map { position: relative; height: 100%; overflow: hidden; }
#view { position: fixed; right: 12px; bottom: 12px; min-height: 44px; padding: 0 16px; border: 1px solid #59463a; border-radius: 22px; background: #191512; color: #fff7e9; font: 15px Geist, system-ui, sans-serif; cursor: pointer; }
#view:focus-visible { outline: 2px solid #ffdc86; outline-offset: 2px; }
#list { position: absolute; top: 0; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
${timelineStyle}
:lang(de) .gralobe-cp-value.empty { font-size: 0; }
:lang(de) .gralobe-cp-value.empty::after { content: "keine Angabe"; font-size: 11px; }
</style>
</head>
<body>
<div id="timeline" hidden></div>
<div id="map"></div>
<button id="view">${texts[language].flatMap}</button>
<div id="list"><table><caption>${escapeHtml(title)}</caption>${content.years ? `<tr><td></td>${years.map(([year]) => `<th>${year}</th>`).join("")}</tr>` : ""}${rows.join("")}</table></div>
<script type="application/json" id="content">${JSON.stringify(content).replaceAll("<", "\\u003c")}</script>
<script>${player.replace(/<\/(script)/gi, "<\\/$1").replaceAll("<!--", "<\\!--")}</script>
</body>
</html>
`;
}

/** The line that shows the saved file inside another page. */
export const embedLine = (filename: string, title: string) =>
  `<iframe src="${filename}" title="${escapeHtml(title)}" style="width:100%;height:min(600px,75vh);border:0" loading="lazy"></iframe>`;

/** A name that every web server and every address line can handle. */
export const fileName = (title: string) =>
  title
    .toLowerCase()
    .replace(/[äöü]/g, (letter) => `${letter.normalize("NFD")[0]}e`)
    .replaceAll("ß", "ss")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "map";
