import { demand } from "./journeys";
import { cities, hub, markers, type Place } from "./scenes";
import { defaultTheme, palettes, type Theme } from "./themes";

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
  {{controls}}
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
      colorScale: ["#3d3027", "#da9744", "#ffae25"],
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
  textAlign: "center", color: "white", background: "#100e0ccc",
  padding: "8px 0", font: "600 20px system-ui", zIndex: 5
})
map.append(text)`;

const mapStarter = (texture = "night", view = "flat") => `import { GlobeViz } from "gralobe"

document.querySelector("#map").style.maxHeight = "100vw"
const globe = new GlobeViz("#map", {
  {{controls}}
  initialView: "${view}",
  texture: "${texture}",
  statistic: "",
  topology: { url: "" },
  labels: "none",
  showLegend: false
})
await globe.ready`;

const clockLabels = `const style = document.createElement("style")
style.textContent = "#map .custom-label { font: 600 clamp(10px, 2vw, 16px) system-ui;" +
  "letter-spacing: 0; color: white; background: #100e0ccc; padding: 3px 6px }"
document.querySelector("#map").append(style)
globe.setLabels("data")`;

function rows(places: unknown[][]) {
  return `[\n${places.map((place) => `  ${JSON.stringify(place)}`).join(",\n")}\n]`;
}

function markerStarter(name: string, places: Place[]) {
  return `${mapStarter()}

const ${name} = ${rows(places)}.map(([label, lng, lat]) => ({ label, lng, lat, value: 1 }))`;
}

const orders = `// Sample orders by city, longitude, latitude and count.
const orders = ${rows(demand)}`;

// Spherical destination points, shared by the range and horizon examples.
const ring = `function ring(lon, lat, km, count) {
  const rad = Math.PI / 180, a = lat * rad, d = km / 6371
  return Array.from({ length: count }, (_, i) => {
    const b = i * 2 * Math.PI / count
    const y = Math.asin(Math.sin(a) * Math.cos(d) +
      Math.cos(a) * Math.sin(d) * Math.cos(b))
    const x = Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(a),
      Math.cos(d) - Math.sin(a) * Math.sin(y))
    return { lng: (lon + x / rad + 540) % 360 - 180,
      lat: y / rad, value: 0.02 }
  })
}`;

const recipes: Record<string, Recipe> = {
  spotlight: {
    caption: 'highlight("IN")',
    prompt:
      "Spotlight India on a slowly turning globe. Trace its border, attach its name to a point inside it, and let me change the selected country with one ISO code. Keep the starter's flat view as a fallback.",
    note: "The helper colors India on a flat map using the data layer. The moving camera, luminous outline and callout are custom.",
    snippet: `${highlightStarter}

highlight("IN")`,
  },
  tour: {
    caption: 'await tour(["IN", "TH", "JP"])',
    prompt:
      "Visit India, Thailand and Japan in order. Ease toward each country, move the highlight, and display its name. Make the order and hold time easy to change. Add replay and a manual next step.",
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
      "Draw seven illustrative connections from Mumbai to Dubai, Nairobi, Singapore, Bangkok, Tokyo, London and Perth on a globe. Animate two colors of arcs outward from the first point. Keep the endpoints aligned and hide parts behind the globe. Use the supplied coordinates, with longitude first.",
    note: "The starter plots Mumbai and all seven destinations. The animated arcs and moving lights use a custom drawing layer.",
    snippet: `${markerStarter("ports", [hub, ...cities])}

const pins = { style: "dot", color: "{{route}}" }
ports[0].color = "{{secondary}}"
globe.setMarkers(ports, pins)`,
  },
  unfold: {
    caption: "globe.toFlat()",
    prompt:
      "Unfold a globe into a flat map and let me return to the globe with a button. Mark Mumbai and seven connected cities, keep their route endpoints anchored during the transition, and handle repeated clicks smoothly.",
    note: "Gralobe projects the city labels, styled here as glowing dots. The hero also tracks custom routes throughout the transition.",
    snippet: `${mapStarter("night", "globe")}

const ports = ${rows([hub, ...cities])}
// Gralobe 1.0.73 projects custom labels consistently in both views.
const style = document.createElement("style")
style.textContent = "#map .custom-label { font-size: 0; width: 7px; height: 7px;" +
  "border-radius: 50%; background: {{route}}; box-shadow: 0 0 8px {{route}} }"
document.querySelector("#map").append(style)
globe.setLabels("data")
globe.addCustomLabels(ports.map(([city, lon, lat]) => ({
  id: "port-" + city, name: city + " port", lon, lat, size: "large"
})))
globe.toFlat()`,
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

const globe = new GlobeViz("#map", {
  {{controls}}
  labels: "none"
})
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
  style: "pin", color: "{{secondary}}",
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
  {{controls}}
  texture, statistic: "", labels: "none", showLegend: false,
  effects: { atmosphere: true, atmosphereIntensity: 0.6 }
})
await globe.ready
globe.setAutoRotate(true)`,
  },
  blueprint: {
    caption: "globe.setEffects(grid)",
    prompt:
      "Build a blueprint globe with fine latitude and longitude lines, glowing coastlines and thin national borders on a contrasting background. Let me adjust the grid and glow in code. Start with gridLines and glowPulse and implement any extra linework in a separate layer.",
    note: "The grid and glow use built-in effects. The hero adds a custom palette and luminous border lines.",
    snippet: `import { GlobeViz } from "gralobe"

const globe = new GlobeViz("#map", {
  {{controls}}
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
  daylight: {
    caption: "showSun(utcHour)",
    prompt:
      "Animate sunrise and sunset across an equinox globe. Use the equator for the subsolar point, move it west 15° per hour and blend a day texture with night lights across the twilight band. Label the simulated UTC time. Keep the shading aligned with the geography when I rotate the globe.",
    note: "The starter moves three labels on an idealized equinox map. The globe’s moving light boundary and twilight colors use a custom shader.",
    snippet: `${mapStarter("natural")}

${pause}
${clockLabels}
${readout}
function showSun(utcHour) {
  const noon = (12 - utcHour) * 15
  text.textContent = "Equinox · " + utcHour + ":00 UTC"
  globe.clearCustomLabels()
  globe.addCustomLabels(["Sunrise", "Noon", "Sunset"].map((name, i) => ({
    id: name, name, size: "large", lat: 0,
    lon: (noon + (i - 1) * 90 + 540) % 360 - 180
  })))
}
for (const utcHour of [9, 10, 11, 12, 13, 14, 15]) {
  showSun(utcHour)
  await wait(600)
}`,
  },
  clocks: {
    caption: "localTime(utc, offset)",
    prompt:
      "Show three clocks anchored to São Paulo, Accra and Tokyo on a flat map. Advance one shared time from 09:00 to 12:00 UTC. Use the example’s fixed offsets for this simulation. For real dates, use named time zones with Intl.DateTimeFormat. Keep the labels apart on phones.",
    note: "The starter updates Gralobe labels once per simulated hour. The hero uses animated time displays and custom connecting lines.",
    snippet: `${mapStarter()}

// City, longitude, latitude, fixed UTC offset in hours.
const zones = [
  ["São Paulo", -46.63, -23.55, -3],
  ["Accra", -0.19, 5.56, 0],
  ["Tokyo", 139.69, 35.68, 9]
]
function localTime(utc, offset) {
  return String((utc + offset + 24) % 24).padStart(2, "0") + ":00"
}
${pause}
${clockLabels}
for (const utc of [9, 10, 11, 12]) {
  globe.clearCustomLabels()
  globe.addCustomLabels(zones.map(([id, lon, lat, offset]) => ({
    id, lon, lat, size: "large", name: id + " " + localTime(utc, offset)
  })))
  await wait(1000)
}`,
  },
  reach: {
    caption: "ring(lon, lat, km, count)",
    prompt:
      "Map the area within 500, 1,000 and 2,000 km of Dubai. Use spherical destination points for the rings. Draw them outwards in sequence with translucent fills and kilometre labels, and keep their distances correct as the globe moves. Allow a new center and radii in JavaScript.",
    note: "The starter samples three rings as dots on a flat map, using a spherical Earth. The animated outlines, fills and labels are custom.",
    snippet: `${mapStarter()}

${ring}
const [lon, lat] = [55.27, 25.2] // Dubai
const rings = [500, 1000, 2000].flatMap(km => {
  const count = Math.round(km / 40)
  return ring(lon, lat, km, count)
})
rings.push({ lng: lon, lat, value: 0.6, color: "{{secondary}}" })
globe.setMarkers(rings, { style: "dot", color: "{{route}}" })`,
  },
  distance: {
    caption: "greatCircle(lisbon, newYork)",
    prompt:
      "Trace the shorter great-circle arc from Lisbon to New York. Move a point along the arc at constant speed and count up the distance in kilometres. Use a spherical Earth with radius 6,371 km, label the endpoints and handle the antimeridian when I change cities.",
    note: "This helper samples the great circle as dots and counts up the distance. The hero draws the moving arc in a separate layer.",
    snippet: `${mapStarter()}

function greatCircle(start, end) {
  const rad = Math.PI / 180
  const xyz = ([x, y]) => [
    Math.cos(y * rad) * Math.cos(x * rad),
    Math.cos(y * rad) * Math.sin(x * rad), Math.sin(y * rad)
  ]
  const a = xyz(start), b = xyz(end)
  const angle = Math.acos(a.reduce((sum, v, i) => sum + v * b[i], 0))
  if (!(Math.sin(angle) > 1e-8)) throw Error("Pick distinct, non-antipodal points")
  const points = Array.from({ length: 21 }, (_, i) => {
    const f = i / 20
    const [x, y, z] = a.map((v, j) =>
      (v * Math.sin((1 - f) * angle) + b[j] * Math.sin(f * angle)) / Math.sin(angle))
    return { lng: Math.atan2(y, x) / rad, lat: Math.asin(z) / rad, value: 0.1 }
  })
  return { points, km: 6371 * angle }
}
const lisbon = [-9.14, 38.72], newYork = [-74, 40.71]
const { points, km } = greatCircle(lisbon, newYork)
globe.setMarkers(points, { style: "dot", color: "{{route}}" })
${readout}
${pause}
for (let i = 0; i <= 20; i++) {
  text.textContent = "Lisbon → New York · " + Math.round(km * i / 20) + " km"
  await wait(150)
}`,
  },
  columns: {
    caption: "globe.setMarkers(orders, spikes)",
    prompt:
      "Compare sample orders in North American cities with 3D columns rising from their coordinates. Scale heights by count, emphasize the largest city value and label it. Keep the order counts editable, call them sample data and never imply real sales. Animate the columns upward without losing their bases during rotation.",
    note: "This starter sizes spike markers by order count. Drag the flat map to see the heights at an angle. The hero animates custom columns on the globe.",
    snippet: `${mapStarter()}

${orders}.map(([label, lng, lat, value]) => ({ label, lng, lat, value }))
const largest = Math.max(...orders.map(city => city.value))
for (const city of orders) {
  if (city.value === largest) city.color = "{{secondary}}"
}
const spikes = { style: "spike", color: "{{route}}", maxHeight: 28 }
globe.setMarkers(orders, spikes)`,
  },
  heatmap: {
    caption: "await globe.setUrbanData(cells)",
    prompt:
      "Turn these sample orders into a heatmap across North America. Sum Gaussian weights around city coordinates and blend the values into a continuous field from cool to warm. Keep the smoothing radius configurable in kilometres, add a relative intensity legend and identify the data as illustrative.",
    note: "The starter estimates intensity on a grid and colors small circular areas. The hero uses a smooth custom layer. The order counts are illustrative.",
    snippet: `${mapStarter()}

${orders}
// Regional approximation. Distances and smoothing radius are in km.
function density(lon, lat, radius) {
  return orders.reduce((sum, [, x, y, count]) => {
    const dx = (x - lon) * 111 * Math.cos(lat * Math.PI / 180)
    const dy = (y - lat) * 111
    return sum + count * Math.exp(-(dx * dx + dy * dy) / (2 * radius ** 2))
  }, 0)
}
const cells = []
for (let lat = 24; lat <= 51; lat += 2) {
  for (let lon = -126; lon <= -66; lon += 3) {
    const value = density(lon, lat, 360)
    const id = lon + "," + lat
    if (value > 3) cells.push({ id, name: id, lon, lat, value })
  }
}
await globe.setUrbanData(cells)
globe.setStatistic({
  definition: {
    id: "heat", name: "Sample orders", unit: "", description: "Relative intensity",
    colorScale: ["#295aba", "#ff6559", "#ffda77"],
    domain: [0, Math.max(...cells.map(c => c.value), 1)]
  },
  values: Object.fromEntries(cells.map(c => [c.id, c.value]))
})`,
  },
  tracking: {
    caption: "follow(waypoints)",
    prompt:
      "Animate a simulated voyage from Miami to Lisbon using these waypoints. Interpolate between fixes, rotate the ship to its bearing and fade the wake behind it. Keep the route attached as I drag the globe. Make the replay speed editable and clearly label the voyage as simulated.",
    note: "The starter steps a marker through simulated positions with a short trail. The ship, smooth motion between fixes and wake are custom.",
    snippet: `${mapStarter()}

// Illustrative voyage, longitude first.
const waypoints = [
  [-80.19, 25.76], [-79.6, 27.5], [-74, 30], [-64, 31],
  [-51, 32], [-36, 34], [-23, 35.6], [-13, 37], [-9.14, 38.72]
]
${pause}
async function follow(waypoints) {
  const trail = []
  for (const [lng, lat] of waypoints) {
    trail.push({ lng, lat, value: 0.05 })
    const wake = trail.slice(-5)
    wake[wake.length - 1] = { lng, lat, value: 1, color: "{{secondary}}" }
    globe.setMarkers(wake, { style: "dot", color: "{{route}}" })
    await wait(450)
  }
}
await follow(waypoints)`,
  },
  contours: {
    caption: "const bands = 13",
    prompt:
      "Trace the Andes with glowing contour lines on a topographic globe. Derive line spacing from a normalized height texture, suppress the ocean and keep the strokes legible on a phone. Keep the elevation bands qualitative unless a calibrated elevation model is available.",
    note: "An SVG filter groups the shaded topographic image into brightness bands. The hero traces contours directly from the height texture.",
    snippet: `${mapStarter("topographic", "globe")}

const bands = 13
const levels = Array.from({ length: bands }, (_, i) => i / (bands - 1)).join(" ")
const filter = document.createElementNS("http://www.w3.org/2000/svg", "svg")
filter.setAttribute("width", "0")
filter.setAttribute("height", "0")
filter.innerHTML = '<filter id="terrain-bands" color-interpolation-filters="sRGB">' +
  '<feComponentTransfer>' + ["R", "G", "B"].map(channel =>
    '<feFunc' + channel + ' type="discrete" tableValues="' + levels + '"/>'
  ).join("") + '</feComponentTransfer></filter>'
const canvas = document.querySelector("#map canvas")
canvas.parentElement.append(filter)
canvas.style.filter = "brightness(1.5) url(#terrain-bands)"
globe.setAutoRotate(true)`,
  },
  dots: {
    caption: "const spacing = 6",
    prompt:
      "Create a flat world map made of dots in a contrasting color. Use a land mask so oceans stay empty, sample the mask at each dot center and control spacing from one JavaScript variable. Animate a gentle wave of light across the continents and keep coastlines recognizable on narrow screens.",
    note: "A CSS mask turns the entire map canvas into dots. The hero uses a land mask and animates the dot pattern in a shader.",
    snippet: `${mapStarter("natural")}

const canvas = document.querySelector("#map canvas")
const spacing = 6
canvas.parentElement.style.background = "{{sky}}"
canvas.style.maskImage = "radial-gradient(circle, black 44%, transparent 52%)"
canvas.style.maskSize = spacing + "px " + spacing + "px"
canvas.style.filter = "brightness(1.6) contrast(1.25)"`,
  },
  orbit: {
    caption: "groundTrack(51.6)",
    prompt:
      "Animate an illustrative satellite in a circular orbit at 1,000 km altitude and 51.6° inclination, crossing the equator at 35° east. Show the orbital path, the point directly below the satellite and a moving footprint with a sample radius of 920 km. Hide geometry behind Earth and label the orbit as simulated.",
    note: "The starter plots an inclined ground track and a sample footprint on a flat map with Earth held fixed. The moving satellite and beam are custom.",
    snippet: `${mapStarter()}

${ring}
function groundTrack(inclination) {
  const rad = Math.PI / 180, tilt = inclination * rad
  return Array.from({ length: 90 }, (_, i) => {
    const a = 2 * Math.PI * i / 90
    const angle = Math.atan2(Math.sin(a) * Math.cos(tilt), Math.cos(a))
    return {
      lng: (35 + angle / rad + 540) % 360 - 180,
      lat: Math.asin(Math.sin(a) * Math.sin(tilt)) / rad,
      value: 0.15, color: "{{secondary}}"
    }
  })
}
const track = groundTrack(51.6)
const footprint = ring(track[8].lng, track[8].lat, 920, 24)
globe.setMarkers([...track, ...footprint], { style: "dot", color: "{{route}}" })`,
  },
};

export function recipe(key: string, theme: Theme = defaultTheme, toolbar = true): Recipe {
  const item = Object.hasOwn(recipes, key) ? recipes[key] : recipes.spotlight;
  const { route, secondary, sky } = palettes[theme];
  const snippet = item.snippet
    // Include both flags so older library builds also display G and F.
    .replaceAll("{{controls}}", `showToolbar: ${toolbar}, enableShortcuts: ${toolbar},`)
    .replaceAll("{{route}}", route)
    .replaceAll("{{secondary}}", secondary)
    .replaceAll("{{sky}}", sky);
  const prompt = [
    item.prompt,
    "Use my existing framework and write editable JavaScript or TypeScript. The starter targets gralobe 1.0.73 and three 0.182.0. Check the installed types first. Keep extra effects in local code and explain any unsupported parts.",
    "Give #map a nonzero height, await globe.ready, and call globe.destroy() on unmount. Check mobile layout and reduced motion. Return runnable code and tell me what you tested.",
  ].join("\n\n");
  return { ...item, prompt, snippet };
}
