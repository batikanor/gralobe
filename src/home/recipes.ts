import { cities, hub, markers, type Place } from "./scenes";

type Recipe = {
  prompt: string;
  snippet: string;
  note: string;
  caption: string;
};

// Each copied snippet must stand alone in a browser module. The hero has
// additional rendering code which is not part of the published npm package.
const highlightStarter = `import { GlobeViz, toNumericCode } from "gralobe"

const globe = new GlobeViz("#map", {
  initialView: "flat",
  labels: "none",
  showLegend: false,
  hover: { enabled: false }
})
await globe.ready

function highlight(code) {
  globe.setStatistic({
    definition: {
      id: "stop", name: "Current stop",
      unit: "", description: "",
      colorScale: ["#243143", "#da9744", "#ffae25"],
      domain: [0, 1]
    },
    values: { [toNumericCode(code)]: 1 }
  })
}`;

const pause = "const wait = ms => new Promise(done => setTimeout(done, ms))";
const readout = `const map = document.querySelector("#map")
map.style.position = "relative"
const text = document.createElement("output")
Object.assign(text.style, {
  position: "absolute", top: "5%", left: 0, width: "100%",
  textAlign: "center", color: "white", background: "#07101acc",
  padding: "8px 0", font: "600 20px system-ui", zIndex: 5
})
map.append(text)`;

function markerStarter(name: string, places: Place[], view: "flat" | "globe" = "flat") {
  const rows = places.map((place) => `  ${JSON.stringify(place)}`).join(",\n");
  return `import { GlobeViz } from "gralobe"

const ${name} = [
${rows}
].map(([label, lng, lat]) => ({ label, lng, lat, value: 1 }))

const globe = new GlobeViz("#map", {
  initialView: "${view}",
  texture: "night",
  statistic: "",
  labels: "none",
  showLegend: false
})
await globe.ready`;
}

const recipes: Record<string, Recipe> = {
  spotlight: {
    caption: 'highlight("IN")',
    prompt:
      "Spotlight India in warm gold on a slowly turning blue Earth. Trace its border, attach its name to a point inside it, and let me change the selected country with one ISO code. Keep the starter's flat view as a fallback.",
    note: "The helper colors India on a flat map using the data layer. The moving camera, luminous outline and callout are custom.",
    snippet: `${highlightStarter}

highlight("IN")`,
  },
  tour: {
    caption: 'await tour(["IN", "TH", "JP"])',
    prompt:
      "Visit India, Thailand and Japan in order. Ease toward each country, move the gold highlight, and display its name. Make the order and hold time easy to change. Add replay and a manual next step.",
    note: "This local tour function changes the highlighted country every 1.8 seconds. The hero adds camera moves and animated labels.",
    snippet: `${highlightStarter}

${pause}
async function tour(countries, hold = 1800) {
  for (const country of countries) {
    highlight(country)
    await wait(hold)
  }
}

await tour(["IN", "TH", "JP"])`,
  },
  routes: {
    caption: "globe.setMarkers(ports, pins)",
    prompt:
      "Draw seven illustrative connections from Mumbai to Dubai, Nairobi, Singapore, Bangkok, Tokyo, London and Perth on a night map. Animate cyan and amber arcs outward from the first point. Keep the endpoints aligned and hide parts behind the globe. Use the supplied coordinates, with longitude first.",
    note: "The starter plots Mumbai and all seven destinations. The animated arcs and moving lights use a custom drawing layer.",
    snippet: `${markerStarter("ports", [hub, ...cities])}

const pins = { style: "dot", color: "#73dcff" }
ports[0].color = "#ffbc5f"
globe.setMarkers(ports, pins)`,
  },
  unfold: {
    caption: "globe.toFlat()",
    prompt:
      "Unfold a night globe into a flat map and let me return to the globe with a button. Mark Mumbai and seven connected cities, keep their route endpoints anchored during the transition, and handle repeated clicks smoothly.",
    note: "Gralobe animates the projection and moves the markers. The hero also tracks custom routes throughout the transition.",
    snippet: `${markerStarter("ports", [hub, ...cities], "globe")}

globe.setMarkers(ports, { style: "dot", color: "#73dcff" })
globe.toFlat()

const toggle = document.createElement("button")
toggle.textContent = "Switch projection"
toggle.onclick = () => globe.toggleProjection()
document.querySelector("#map").before(toggle)`,
  },
  data: {
    caption: "globe.setStatistic(forest)",
    prompt:
      "Color countries by forest area as a share of land in 2020, using World Bank indicator AG.LND.FRST.ZS. Extend the sample to all available countries. Show the data source and a fixed 0–100% green scale, shade missing values gray, and let the reader unfold and rotate the map.",
    note: "The starter uses nine rounded observations from the World Bank. The hero uses the full 2020 snapshot, custom lighting and a matching legend.",
    snippet: `import { GlobeViz } from "gralobe"

// World Bank AG.LND.FRST.ZS, 2020. Keys are ISO numeric codes.
const forest = {
  definition: {
    id: "forest2020", name: "Forest cover · 2020",
    description: "Share of land area · FAO / World Bank",
    unit: "%", domain: [0, 100],
    colorScale: ["#788a57", "#33cb91", "#064346"]
  },
  values: {
    "076": 59.42, "124": 38.70, "246": 73.73,
    "356": 24.27, "360": 49.07, "392": 68.41,
    "764": 38.90, "826": 13.19, "840": 33.87
  }
}

const globe = new GlobeViz("#map", { labels: "none" })
await globe.ready
globe.setStatistic(forest)
globe.toFlat()`,
  },
  cities: {
    caption: "globe.setMarkers(cities, glow)",
    prompt:
      "Turn the supplied city list into a night view of the US. Highlight Seattle, Los Angeles, Chicago, New York and Miami with pulsing light. Stagger the pulses and keep city names readable as the globe moves. Allow new cities by editing one list.",
    note: "These pins use Gralobe’s built-in glow on a flat night map. Camera framing, labels and individually timed pulses are custom.",
    snippet: `${markerStarter("cities", markers)}

const glow = {
  style: "pin", color: "#ffbc5f",
  maxHeight: 4, pulseAnimation: true
}
globe.setMarkers(cities, glow)`,
  },
  timeline: {
    caption: "showYear(year, percent)",
    prompt:
      "Show internet use in India from 1990 through 2023 using the supplied World Bank IT.NET.USER.ZS observations. Show each year and percentage, keep India in focus, and draw a synchronized line chart with a draggable playhead. Keep zero distinct from missing data. Use a JavaScript loop for playback in Gralobe 1.0.73.",
    note: "The starter steps through eight reported years with a text overlay. The chart and camera movement are custom.",
    snippet: `${highlightStarter}

// World Bank IT.NET.USER.ZS, India. Percent of population.
const series = [
  [1990, 0], [1995, 0.0262], [2000, 0.528], [2005, 2.388],
  [2010, 7.5], [2015, 14.9], [2020, 43.405], [2023, 60.252]
]
${readout}
${pause}
highlight("IN")
function showYear(year, percent) {
  text.textContent = "India · " + year + " · " + percent + "% online"
}
for (const [year, percent] of series) {
  showYear(year, percent)
  await wait(1000)
}`,
  },
  relief: {
    caption: 'const texture = "topographic"',
    prompt:
      "Create a rotating topographic globe and bring the Himalayas into view. Add oblique light and exaggerate mountain height using elevation data. Keep terrain exaggeration adjustable. Gralobe 1.0.73 extrudeHeight uses the data overlay, so explain any separate terrain shader needed.",
    note: "The starter rotates a topographic texture. The hero uses a custom elevation shader to raise mountains. Gralobe’s extrudeHeight option raises data regions.",
    snippet: `import { GlobeViz } from "gralobe"

const texture = "topographic"
const globe = new GlobeViz("#map", {
  texture, statistic: "", labels: "none", showLegend: false,
  effects: { atmosphere: true, atmosphereIntensity: 0.6 }
})
await globe.ready
globe.setAutoRotate(true)`,
  },
  blueprint: {
    caption: "globe.setEffects(grid)",
    prompt:
      "Build a blueprint globe with fine cyan latitude and longitude lines, glowing coastlines and thin national borders on dark navy. Let me adjust the grid and glow in code. Start with gridLines and glowPulse and implement any extra linework in a separate layer.",
    note: "The grid and glow use built-in effects. The hero adds a custom navy palette and luminous border lines.",
    snippet: `import { GlobeViz } from "gralobe"

const globe = new GlobeViz("#map", {
  texture: "night", statistic: "", labels: "none", showLegend: false
})
await globe.ready
const grid = {
  gridLines: true, gridOpacity: 0.28,
  atmosphere: true, atmosphereIntensity: 0.6,
  glowPulse: true
}
globe.setEffects(grid)
globe.setAutoRotate(true)`,
  },
  quiz: {
    caption: "highlight(country)",
    prompt:
      "Make a geography quiz for a vertical video. Highlight Australia without labels or tooltips. Give viewers three seconds to guess, then reveal the name. Use an animated countdown, an explicit replay button and a list of countries I can replace.",
    note: "The starter uses a flat highlight and a timed answer. The hero adds a globe close-up and an animated countdown.",
    snippet: `${highlightStarter}

${readout}
${pause}
const country = "AU"
highlight(country)
for (const seconds of [3, 2, 1]) {
  text.textContent = "Name the country · " + seconds
  await wait(1000)
}
text.textContent = "Australia"`,
  },
};

export function recipe(key: string): Recipe {
  const item = Object.hasOwn(recipes, key) ? recipes[key] : recipes.spotlight;
  const prompt = [
    item.prompt,
    "Use my existing framework and write editable JavaScript or TypeScript. The starter targets gralobe 1.0.73 and three 0.182.0. Check the installed types first. Keep extra effects in local code and explain any unsupported parts.",
    "Give #map a nonzero height, await globe.ready, and call globe.destroy() on unmount. Check mobile layout and reduced motion. Return runnable code and tell me what you tested.",
  ].join("\n\n");
  return { ...item, prompt };
}
