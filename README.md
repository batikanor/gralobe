# Gralobe

An interactive globe for your website that colors countries by data and unfolds into a flat map.

[![A turning globe colored by life expectancy unfolds into a flat map and folds back](https://raw.githubusercontent.com/batikanor/gralobe/main/docs/images/globe.webp)](https://gralobe.maptheory.org/)

**[Homepage](https://gralobe.maptheory.org/)** · **[Examples to try](https://gralobe.maptheory.org/examples/)** · [Video](https://youtu.be/0sl-scBeB88) · [Changelog](https://github.com/batikanor/gralobe/blob/main/CHANGELOG.md)

[![npm version](https://img.shields.io/npm/v/gralobe.svg)](https://www.npmjs.com/package/gralobe)
[![npm downloads](https://img.shields.io/npm/dm/gralobe.svg)](https://www.npmjs.com/package/gralobe)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/batikanor/gralobe/blob/main/LICENSE)

## Install

```bash
npm install gralobe
```

This also installs [three.js](https://threejs.org/), which draws the globe.

## Your first globe

Save this as `index.html` in the same folder:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>My globe</title>
  </head>
  <body style="margin: 0; background: #100e0c">
    <div id="globe" style="height: 100vh"></div>
    <script type="module">
      import { GlobeViz } from "gralobe";

      const globe = new GlobeViz("#globe", {
        statistic: "lifeExpectancy",
        labels: "none",
        autoRotate: true,
      });
    </script>
  </body>
</html>
```

Then start it and open the address it prints:

```bash
npx vite
```

This is the globe in the picture above. Drag to turn it, scroll to zoom, and
point at a country to see its value. Click the globe and press **G** to unfold
the map. In your own project, give the container a height and use the same
`import`.

The Earth image and the country borders load from other websites. You can also
[serve them yourself](#files-from-other-websites).

## What else it can do

Wait for `await globe.ready` first, then try a line:

- Unfold into a flat map: `globe.toFlat()`
- Fold back, facing India: `globe.toGlobe([78, 22])`
- Show other built-in data: `globe.setStatistic("internetUsers")`
- Name the countries: `globe.setLabels("major")`
- Change the Earth image: `globe.setTexture("natural")`
- Light up a country and turn to it: `globe.highlight("IN")`
- Travel through several countries: `globe.tour(["IN", "TH", "JP"])`
- Add clouds: `globe.setEffects({ clouds: true })`
- Look like the homepage: `globe.setEffects({ borders: true, cityLights: true, halo: true })`
- Mark a place: `globe.setMarkers([{ lat: 52.5, lng: 13.4, value: 1, label: "Berlin" }])`
- Compare countries in a chart (choose **Bar** for built-in data): `globe.showChart()`
- Save a picture: `globe.screenshot({ filename: "globe.png" })`
- Save a GIF: `globe.recordGif({ duration: 5, fps: 30 })`
- Save a video: `globe.recordVideo({ duration: 10 })`

These are switched on when you create the globe:

- Search for a country: `new GlobeViz("#globe", { showSearch: true })`
- Pin countries and keep their values in view: `new GlobeViz("#globe", { showTrend: true, showWatchlist: true })`
- Start on the flat map: `new GlobeViz("#globe", { initialView: "flat" })`
- Start close to a region: `new GlobeViz("#globe", { initialGlobeFocus: [-98, 39] })`

The [examples](https://gralobe.maptheory.org/examples/) show maps built with
Gralobe, with prompts you can copy for an AI assistant. Assistants can also read
[a short guide](https://gralobe.maptheory.org/llms.txt) to them. Some scenes on
the homepage use extra drawing code that is not part of the package.

## Your own data

Use country codes or English country names as keys:

```typescript
globe.setStatistic({
  definition: {
    id: "coffee",
    name: "Cups of coffee",
    unit: "per day",
    description: "Made-up numbers for this example",
    colorScale: ["#feedde", "#fdbe85", "#d94701"],
    domain: [0, 5],
    format: (v) => `${v.toFixed(1)} cups`,
  },
  values: {
    US: 2.1, // ISO alpha-2
    Germany: 3.4, // country name
    BRA: 4.2, // ISO alpha-3
    "356": 0.6, // ISO numeric
  },
});
```

`colorScale` holds the colors for low, middle and high values. `domain` is the
range they cover. `format` is optional.

### Data over time

One frame per year gives the map a timeline:

```typescript
globe.setTimeSeries({
  definition: {
    id: "internetUse",
    name: "Internet use",
    unit: "%",
    description: "People using the internet",
    colorScale: ["#eff3ff", "#9ecae1", "#3182bd"],
    domain: [0, 100],
  },
  frames: {
    "2020": { FR: 84, NO: 97 },
    "2023": { FR: 87, NO: 99 },
  },
});
globe.playTimeline({ fps: 1 });
```

`setTimelineStep(index)` jumps to a year, `pauseTimeline()` and
`stopTimeline()` end playback. `setTimeSeriesOptions({ gdp, co2 })` offers
several series in a menu. The chart, trend panel and pinned countries follow
the chosen series and year. Changes in percentages are shown in percentage
points. For a single statistic, an optional `previousValues` map gives the
trend panel an earlier value to compare with. Missing data stays missing.

### Points instead of countries

```typescript
await globe.setUrbanData([
  { lat: 40.7128, lon: -74.006, value: 100, name: "New York" },
  { lat: 35.6762, lon: 139.6503, value: 85, name: "Tokyo" },
]);
```

This colors a circle around each point. `pointRadius` sets its size in kilometers.

## Highlight a country, move the camera, run a tour

```typescript
await globe.ready;

// Light up India, show its name and turn the map to it
await globe.highlight("IN");

// Visit three countries in order
await globe.tour(["IN", "TH", "JP"]);

// Move the camera only
await globe.focusCountry("Japan", { zoom: 2 });

globe.stopTour(); // keep the current country highlighted
globe.clearHighlight(); // back to the plain map
```

Countries can be ISO codes or names. Maps with their own topology use its region
ids or names. All three calls work on the globe and the flat map, and the
highlight appears in screenshots, GIFs and videos.

| Option | Default | Used by |
|--------|---------|---------|
| `zoom` | `1` (whole globe) | all three |
| `duration` | `1300` ms per camera move | all three |
| `color`, `dim` | `"#ff9f2e"`, `0.8` | `highlight`, `tour` |
| `label` (text or `false`), `focus` | country name, `true` | `highlight` |
| `hold`, `loop`, `labels`, `onStop` | `1800` ms, `false`, `true` | `tour` |

Dragging or zooming the map ends a tour. With reduced motion enabled, the camera
moves without animation.

## Built-in data

Values for 92 countries, collected from World Bank, UN and WHO data
(2022–2023 estimates). Other countries keep the color of the Earth image.

| ID | Name | Unit |
|----|------|------|
| `lifeExpectancy` | Life Expectancy | years |
| `humanDevIndex` | Human Development Index | - |
| `gdpPerCapita` | GDP per Capita (PPP) | $ |
| `co2Emissions` | CO₂ Emissions | t/capita |
| `renewableEnergy` | Renewable Energy | % |
| `internetUsers` | Internet Penetration | % |
| `urbanPopulation` | Urbanization | % |
| `healthExpenditure` | Health Spending | % GDP |
| `forestArea` | Forest Coverage | % |
| `population` | Population | millions |
| `accessElectricity` | Electricity Access | % |
| `educationExpenditure` | Education Spending | % GDP |

## Options

Everything is optional. These are the defaults unless a comment says otherwise:

```typescript
const globe = new GlobeViz("#globe", {
  // 'satellite' | 'natural' | 'day' | 'dark' | 'light' | 'night'
  // | 'topographic' | 'bathymetry' | 'atlas' (political map, add labels for names)
  texture: "satellite",

  // 'none' | 'minimal' | 'major' | 'all' | 'data' (countries with a value)
  labels: "data",

  // A built-in ID or your own data
  statistic: "lifeExpectancy",

  // 'globe' or 'flat'
  initialView: "globe",
  autoRotate: false,
  autoRotateSpeed: 7, // degrees per second
  extrudeHeight: false, // raise countries by their value

  // Buttons and panels
  showLegend: true,
  showToolbar: true, // chart, flat map, fullscreen and help buttons
  showHelp: true,
  showSearch: false,
  showTrend: false, // summary of the clicked country, with a pin
  showWatchlist: false, // pinned countries
  enableShortcuts: true, // G for the projection, F for fullscreen

  // Stop drawing while the map is scrolled out of view
  pauseOffscreen: false,

  effects: {
    atmosphere: false,
    atmosphereIntensity: 0, // 0 to 1
    clouds: false,
    cloudSpeed: 1,
    cloudOpacity: 0.6,
    gridLines: false,
    gridOpacity: 0.5,
    starTwinkle: true,
    borders: false, // thin borders around every country
    cityLights: false, // on the dark side, and all around a highlight
    halo: false, // soft light around the globe
    haloColor: "#fa7431",
  },

  // Not set by default
  onCountryClick: (id, name, value) => console.log(name, value),
  onViewChange: (view, morph) => console.log(view, morph),
});
```

A double click opens a country profile and zooms in. Double click again to
return. With `showTrend`, a click also shows a summary that visitors can pin or
download as a picture. The chart compares up to eight countries.

## Methods

| Method | What it does |
| --- | --- |
| `ready` | Promise that resolves when the map can be used |
| `toGlobe([lon, lat]?)`, `toFlat()`, `toggleProjection()` | Change the projection |
| `setMorph(0.5)`, `getMorph()` | Set or read the state between flat (0) and globe (1) |
| `setStatistic(idOrData)` | Show built-in data or your own |
| `setTimeSeries(data)`, `setTimeSeriesOptions(options)` | Load data over time |
| `playTimeline()`, `pauseTimeline()`, `stopTimeline()`, `setTimelineStep(index)`, `getTimelineState()` | Control the timeline |
| `showChart()`, `hideChart()` | Open or close the comparison chart |
| `setLabels(style)`, `setTexture(preset)`, `setEffects(effects)`, `setHover(options)` | Change the look |
| `setMarkers(markers, options?)`, `setUrbanData(points)` | Show places |
| `highlight(country, options?)`, `clearHighlight()` | Light up a country and show its name |
| `tour(countries, options?)`, `stopTour()` | Visit several countries in order |
| `focusCountry(country, options?)` | Move the camera to a country |
| `setAutoRotate(true, speed?)` | Turn the globe on its own |
| `screenshot()`, `recordGif()`, `recordVideo()` | Save a file |
| `resize(width, height)`, `toggleFullscreen()`, `isFullscreen()` | Change the size |
| `getCurrentData()` | Read the values on the map |
| `destroy()` | Remove the map and free its memory, for example when a component unmounts |

The package includes its TypeScript types, among them `GlobeVizConfig`,
`GlobeVizAPI`, `StatisticData`, `StatisticDefinition`, `CountryData`,
`TimeSeriesData`, `TexturePreset`, `LabelStyle`, `EffectsConfig`,
`ExportOptions`, `FocusOptions`, `HighlightOptions` and `TourOptions`. The [data format guide](https://github.com/batikanor/gralobe/blob/main/docs/DATA_FORMATS.md)
covers states, districts and other borders of your own.

## Good to know

- **Browsers.** Gralobe needs WebGL 2, which current versions of Chrome, Edge,
  Firefox and Safari have. The automated tests run in Chromium.
- **Fullscreen.** Where a browser blocks the Fullscreen API, the map fills the
  page instead. In an iframe, add `allowfullscreen`.
- **Older options.** `showControls` is deprecated. Use `showToolbar`, or
  `showDebug` for the settings panel.

### Files from other websites

By default, your visitors' browsers load the Earth image from
`raw.githubusercontent.com`, the country borders from `cdn.jsdelivr.net` and
the topojson-client script from `unpkg.com`. The other Earth images come from
GitHub, unpkg or Wikimedia.

To serve everything yourself, save
[the Earth image](https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg)
as `public/earth.jpg`. Then save this as `borders.mjs` and run `node borders.mjs`
once to write the borders to `public/countries.json`:

```js
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { feature } from "topojson-client";

const world = JSON.parse(readFileSync("node_modules/world-atlas/countries-110m.json", "utf8"));
mkdirSync("public", { recursive: true });
writeFileSync("public/countries.json", JSON.stringify(feature(world, world.objects.countries)));
```

Point Gralobe to both files:

```js
import { DefaultLoadingManager } from "three";
import { GlobeViz } from "gralobe";

DefaultLoadingManager.setURLModifier((url) =>
  url.endsWith("/earth_atmos_2048.jpg") ? "/earth.jpg" : url,
);

const globe = new GlobeViz("#globe", { topology: { url: "/countries.json" } });
```

This covers the default `satellite` image. For another `texture`, add its file
the same way.

### Layers

Everything Gralobe draws stays between z-index **5 and 99**. Use 100 or more for
menus and dialogs that must appear above the map. Only the fullscreen fallback
goes higher until the visitor leaves it.

| Z-Index | Element |
|---------|---------|
| 5 | Country labels |
| 6 | Highlighted country name |
| 10 | Legend |
| 20 | Country profile |
| 45 | Comparison chart |
| 50 | Toolbar (bottom-right buttons) |
| 55 | Country search and watchlist |
| 58 | Trend panel |
| 60 | Hover tooltips |
| 70 | lil-gui control panels |
| 80 | Data grid overlay |
| 90 | Category bar |
| 95 | GUI toggle button |
| 97 | Help manual |
| 99 | Peak tooltips |

## Contributing

Bug reports and ideas are welcome in the
[issues](https://github.com/batikanor/gralobe/issues). Setup, tests, the website
and hosting are described in
[CONTRIBUTING.md](https://github.com/batikanor/gralobe/blob/main/CONTRIBUTING.md).

Built with [three.js](https://threejs.org/), [GSAP](https://gsap.com/) and
[lil-gui](https://github.com/georgealways/lil-gui).

## License

[MIT](https://github.com/batikanor/gralobe/blob/main/LICENSE)
