# Gralobe

> **Open-source NPM package for beautiful 3D globe visualizations**
>
> Created as part of a submission to [TechArena Finland Hackathon](https://platform.techarena-finland.hackathon.com). This is a community contribution we're committed to maintaining and improving!

Interactive 3D globe visualization with world statistics, smooth flat map ↔ globe transitions, and country labels. **Nothing like this existed before** - and it's 100% useful for data visualization, dashboards, and educational projects!

[![npm version](https://img.shields.io/npm/v/gralobe.svg)](https://www.npmjs.com/package/gralobe)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![npm downloads](https://img.shields.io/npm/dm/gralobe.svg)](https://www.npmjs.com/package/gralobe)

## Features

- Smooth morphing animation between flat (Mercator) map and 3D globe
- Built-in world statistics (Life Expectancy, GDP, CO2 Emissions, etc.)
- Country labels with multiple display styles
- NASA Blue Marble and other texture presets
- Visual effects (clouds, atmosphere, grid lines, etc.)
- Screenshot and video/GIF recording
- Height extrusion based on data values
- Fully typed TypeScript API
- Historical metric and year selection, country profiles, and comparison charts
- Country search, pinned watchlists, trend summaries, and downloadable statistic cards

## Development and verification with Docker

From a clean checkout with Docker and Docker Compose installed:

```bash
docker compose --profile dev up --build dev
# Open http://localhost:5173
docker compose --profile test run --build --rm test
docker compose --profile test run --build --rm e2e
docker compose down
```

The test container runs unit tests, TypeScript checks, and both the library and
demo builds. The browser container runs Chromium with software WebGL and writes
reports to `playwright-report/` and `test-results/`. Unit tests keep external
texture availability checks skipped unless explicitly enabled; browser integration
fixtures replace external textures while running the real globe and components.

### Visual review

The browser suite compares Carbon, The next hub, Race the ripples and the
simulated election against 12 reviewed screenshots. Chromium uses desktop
(1366×850), touch tablet (820×1180) and narrow touch phone (320×680) layouts.
Run a full visual sweep against the current checkout or the staging release.

```bash
docker compose --profile test run --build --rm e2e sh -ec '
  npm run dev -- --host 127.0.0.1 --strictPort &
  for i in $(seq 1 60); do curl -fs http://127.0.0.1:5173/ >/dev/null && break; sleep .25; done
  node scripts/review-examples.mjs'
docker compose --profile test run --build --rm e2e \
  node scripts/review-examples.mjs https://gralobe.hetzner.maptheory.org/
```

The review discovers cards and scenes from the site, checks loads, browser
errors, layout and toolbar interactions, and writes full-size PNGs, contact
sheets and `review.json` to `test-results/review/`. Inspect the images on all
three layouts, including the second projection of each story. Use
`PROFILES=phone,tablet` inside the container to narrow a rerun. Append
`gallery`, `stories` or `scenes` after the URL to select a group.

For an intentional change, inspect the failing diff in the Playwright report
first. Generate candidates in the container and inspect the resulting PNGs.
Copy only approved images to `tests/golden.test.ts-snapshots/` and rerun the
browser suite without the update flag.

```bash
docker compose --profile test run --build --rm e2e sh -ec '
  npm run test:e2e -- tests/golden.test.ts --update-snapshots
  cp -R tests/golden.test.ts-snapshots test-results/'
```

## Homepage and examples

The homepage plays 20 scenes using Gralobe's projection shader, starting with
the globe unfolding into a flat map. All 20 appear in two rows on desktop.
On smaller screens, swipe the scene list or use the arrows to browse. Pick a scene
to replay it, drag the globe to pause, or open **View code** for a JavaScript
starter and the embeddable scene. Each prompt carries the selected example.
The film uses additional camera, lighting and drawing code in `src/home`.
The code panel identifies which effects are specific to the website.

Nine interactive examples open the gallery at `/examples/`. Each pairs a
sample request with a working map. **Copy prompt** gives a coding agent the
brief and a reference URL. **Copy embed** provides a self-contained iframe.
Each story runs in the browser without an AI service.

- [The next hub](examples/network/) finds the best second hub alongside New
  York for 664 sample orders in 14 markets. Change the delivery radius to
  see when the answer changes. Distances are great-circle distances.
- [Race the ripples](examples/waves/) compares two illustrative waves at
  8 and 5 km/s. Swap the origin or tap a city to jump to the first arrival.
- [The digital divide](examples/divide/) compares five starting years with
  2023 for 145 economies from the bundled World Bank series. Compare the
  rise in internet access in percentage points with the estimated increase
  in users, calculated from population and access in each year.
- [Carbon in context](examples/carbon/) follows 165 economies with complete
  1990–2024 observations on the bundled map. The Vite build pairs World Bank
  [CO₂ per person](https://data.worldbank.org/indicator/EN.GHG.CO2.PC.CE.AR5)
  and [population](https://data.worldbank.org/indicator/SP.POP.TOTL) for each
  year. Totals in Mt are their product divided by a million. The series excludes
  land use, land use change and forestry. Grey areas are excluded from rankings.
- [The Suez shortcut](examples/shipping/) compares two illustrative sea routes at
  the same constant speed. The break-even wait equals the extra distance around
  Africa divided by speed.
- [Eyes in orbit](examples/constellation/) simulates three planes of circular
  orbits. A city has coverage when a satellite reaches at least 10° elevation.
  **Best pass** samples the next two hours at one-minute intervals.

These six stories preserve scenario settings in the URL and the iframe.
Playback time for ships and satellites starts afresh. The original
[flight map](examples/flight/), [daylight planner](examples/daylight/) and
[capitals quiz](examples/capitals/) follow them.

The gallery pauses rendering when a map leaves the viewport. The simulated
US election starts over the US and shows more county names as you zoom in.
Older links like
`/#country-level` open the corresponding section there. Link directly to
`/#cities` for one chapter or use `/?embed=1#cities` for a map-only frame.
The `?layout=centered` option switches the homepage composition.

Ember is the default for Gralobe’s website, shared scenes and embeds.
Use the footer swatches to change colors without restarting playback.
The links `?theme=paper`, `?theme=moss`, `?theme=plum` and `?theme=blue`
select an alternative. Existing `?theme=ember` links still work.
AI prompts include the selected palette. Data legends retain their own scales.

## Map controls

Interactive maps start with a bottom-right toolbar. **G** switches between the
globe and flat map. **F** toggles fullscreen. In a gallery, click a map first
to give it keyboard focus. A story keeps its current data and playback when
you change projection. In a single-scene embed, G pauses the frame for
inspection and Replay starts the original animation again.

For a control-free story or scene embed, add `&toolbar=0` to its `?embed=1`
URL. Keep `allowfullscreen` on your iframe for native fullscreen. Browsers
that block the Fullscreen API can expand the viewer only within its page.

In the library, `showToolbar: false` hides the buttons. Set
`enableShortcuts: false` to disable the keys independently. An explicit `showToolbar` overrides
the deprecated `showControls` flag. The debug panel stays off by default.

## Country exploration

Enable `showTrend`, `showSearch`, and `showWatchlist` to show the country search,
click summary, pin controls, and current values for pinned countries. `showHelp`
adds a manual when `showToolbar` is enabled. A double click opens a country profile
and zooms in; double click again to return. The toolbar chart button compares up
to eight countries using line or bar charts.

Historical data can be supplied through `setTimeSeries` or `setTimeSeriesOptions`:

```typescript
await globe.ready;
globe.setTimeSeries({
  definition: {
    id: 'internetUsers', name: 'Internet use', unit: '%',
    description: 'People using the internet',
    colorScale: ['#eff3ff', '#9ecae1', '#3182bd'], domain: [0, 100],
  },
  frames: {
    '2020': { '250': 84, '578': 97 },
    '2023': { '250': 87, '578': 99 },
  },
});
globe.setTimelineStep(1);
```

The trend panel and watchlist follow the active metric and year. Percentage
metrics show changes in percentage points. Plain statistics may provide an
optional `previousValues` map for prior-period comparisons. Missing data stays
missing in profiles and charts. The demo's World Bank cache is refreshed through
a reviewed pull request rather than a direct update to the default branch.

## Hosting

All project hosting must use Hetzner. Vercel deployments and managed services
require direct owner approval for the specific project, environment and service;
automatic Git deployments are disabled by `vercel.json`. Existing recovery
artifacts do not authorize further Vercel deployment.

The Docker runtime serves the built demo through an unprivileged Nginx process:

```bash
docker compose up --build --detach web
# http://localhost:8081 and http://localhost:8081/healthz
```

The runtime is stateless and exposes only a loopback port. On Hetzner, place it
behind the existing TLS reverse proxy. Deploy an immutable image or commit and
retain the previous image for rollback. No DNS or live deployment is changed by
the development and test commands above.

The production demo vendors its texture, geographic and worker assets in
`public/vendor`; the build verifies their committed checksums. Asset attribution
is available through the demo footer. Library builds retain their existing asset
defaults. See [the Hetzner deployment runbook](docs/HETZNER_DEPLOYMENT.md) for
image identity, the shared proxy, public verification and rollback commands.

## Live Demo

Explore [20 animated scenes](https://gralobe.maptheory.org/) or
[search the interactive examples](https://gralobe.maptheory.org/examples/).
Use **Copy link** on a story to share your settings, **Copy embed** for an
iframe, or **Copy prompt** to ask your AI assistant for a variant.
[The assistant guide](https://gralobe.maptheory.org/llms.txt) links directly to the stories.

After changing a story title, teaser or map capture, regenerate its social
preview in Docker and inspect the resulting images at 1200 × 630.

```sh
docker compose --profile test run --build --rm -e SHARE_DIR=/app/test-results/share e2e node scripts/share-cards.mjs
cp test-results/share/*.jpg public/share/
```

[![Gralobe Demo](https://img.youtube.com/vi/0sl-scBeB88/0.jpg)](https://youtu.be/0sl-scBeB88)

**[▶️ Watch the demo on YouTube](https://youtu.be/0sl-scBeB88)**

## Installation

```bash
npm install gralobe three
```

## Quick Start

```typescript
import { GlobeViz } from 'gralobe';

// Create a globe with default settings
const globe = new GlobeViz('#container');
```

The default configuration displays:
- NASA Blue Marble satellite texture
- All country labels
- Life Expectancy statistic
- Globe view (morphed to sphere)

## Configuration

```typescript
import { GlobeViz } from 'gralobe';

const globe = new GlobeViz('#container', {
  // Earth texture: 'satellite' | 'natural' | 'dark' | 'light' | 'night' | 'topographic' | 'day' | 'bathymetry' | 'atlas'
  texture: 'satellite',

  // Label style: 'none' | 'minimal' | 'major' | 'all' | 'data'
  labels: 'data',

  // Initial statistic to display (built-in ID or custom StatisticData)
  statistic: 'lifeExpectancy',

  // Initial view: 'globe' or 'flat'
  initialView: 'globe',

  // Optionally focus the opening globe at [longitude, latitude].
  // initialGlobeFocus: [-98, 39],

  // Suspend rendering outside the viewport. The gallery enables this.
  pauseOffscreen: false,

  // Enable auto-rotation, in degrees per second
  autoRotate: false,
  autoRotateSpeed: 7,

  // Show control panel (lil-gui) - Now a modular Category Bar in top-right
  showControls: true,

  // Show legend
  showLegend: true,

  // Enable 3D height extrusion based on data values
  extrudeHeight: false,

  // Visual effects
  effects: {
    atmosphereIntensity: 0.5,
    clouds: true,
    cloudSpeed: 1.0,
    cloudOpacity: 0.6,
    gridLines: false,
    starTwinkle: true,
    borders: false,    // thin borders around every country
    cityLights: false, // on the dark side, and all around a highlight
    halo: false,       // soft light around the globe
    haloColor: '#fa7431',
  },

  // Callbacks
  onCountryClick: (id, name, value) => {
    console.log(`Clicked: ${name} (${id}) = ${value}`);
  },
  onViewChange: (view, morph) => {
    console.log(`View: ${view}, Morph: ${morph}`);
  },
});
```

## API

### View Control

```typescript
// Animate to globe view
globe.toGlobe();

// Animate to flat map view
globe.toFlat();

// Set morph value directly (0 = flat, 1 = globe)
globe.setMorph(0.5);

// Get current morph value
const morph = globe.getMorph();
```

### Highlight a country, move the camera, run a tour

```typescript
await globe.ready;

// Light up India, show its name and turn the map to it
await globe.highlight('IN');

// Visit three countries in order
await globe.tour(['IN', 'TH', 'JP']);

// Move the camera only
await globe.focusCountry('Japan', { zoom: 2 });

globe.stopTour();       // keep the current country highlighted
globe.clearHighlight(); // back to the plain map
```

Countries can be ISO codes or names. Maps with their own topology use its region
ids or names. All three calls work on the globe and the flat map, and the
highlight appears in screenshots, GIFs and videos.

| Option | Default | Used by |
|--------|---------|---------|
| `zoom` | `1` (whole globe) | all three |
| `duration` | `1300` ms per camera move | all three |
| `color`, `dim` | `'#ff9f2e'`, `0.8` | `highlight`, `tour` |
| `label` (text or `false`), `focus` | country name, `true` | `highlight` |
| `hold`, `loop`, `labels`, `onStop` | `1800` ms, `false`, `true` | `tour` |

Dragging or zooming the map ends a tour. With reduced motion enabled, the camera
moves without animation.

### Statistics

```typescript
// Change to a built-in statistic
globe.setStatistic('gdpPerCapita');

// Available built-in statistics:
// - lifeExpectancy
// - humanDevIndex
// - gdpPerCapita
// - co2Emissions
// - renewableEnergy
// - internetUsers
// - urbanPopulation
// - healthExpenditure
// - forestArea
// - population
// - accessElectricity
// - educationExpenditure
```

### Labels

```typescript
// Change label style
globe.setLabels('major'); // 'none' | 'minimal' | 'major' | 'all' | 'data'
```

### Texture

```typescript
// Change earth texture
await globe.setTexture('night');
```

Available texture presets:

- `satellite`, `natural`, `day`
- `dark`, `light`, `night`
- `topographic`, `bathymetry`
- `atlas` (political boundary map; pair with labels for names)

### Effects

```typescript
// Update visual effects
globe.setEffects({
  clouds: true,
  cloudSpeed: 1.5,
  atmosphereIntensity: 0.8,
  gridLines: true,
});

// The look of gralobe.maptheory.org
globe.setEffects({ borders: true, cityLights: true, halo: true });
globe.setAutoRotate(true, 2);
```

### Export

```typescript
// Take a screenshot
globe.screenshot({ filename: 'globe.png' });

// Record a GIF
await globe.recordGif({ duration: 5, fps: 30 });

// Record a video
await globe.recordVideo({ duration: 10 });
```

### Urban Data (Points)

Visualize city-level or point-based data with synthetic boundaries.

```typescript
globe.setUrbanData([
  { lat: 40.7128, lon: -74.0060, value: 100, name: "New York" },
  { lat: 35.6762, lon: 139.6503, value: 85, name: "Tokyo" },
]);
```

### Other

```typescript
// Enable/disable auto-rotation
globe.setAutoRotate(true);

// Turn slowly, at 2 degrees per second
globe.setAutoRotate(true, 2);

// Resize
globe.resize(800, 600);

// Clean up
globe.destroy();
```

## Built-in Statistics

| ID | Name | Unit |
|----|------|------|
| `lifeExpectancy` | Life Expectancy | years |
| `humanDevIndex` | Human Development Index | - |
| `gdpPerCapita` | GDP per Capita (PPP) | $ |
| `co2Emissions` | CO2 Emissions | t/capita |
| `renewableEnergy` | Renewable Energy | % |
| `internetUsers` | Internet Penetration | % |
| `urbanPopulation` | Urbanization | % |
| `healthExpenditure` | Health Spending | % GDP |
| `forestArea` | Forest Coverage | % |
| `population` | Population | millions |
| `accessElectricity` | Electricity Access | % |
| `educationExpenditure` | Education Spending | % GDP |

## Custom Statistics

You can provide your own statistics data:

```typescript
import type { StatisticData } from 'gralobe';

const customStat: StatisticData = {
  definition: {
    id: 'myStatistic',
    name: 'My Custom Statistic',
    unit: '%',
    description: 'Description of my statistic',
    colorScale: ['#feedde', '#fdbe85', '#d94701'],
    domain: [0, 100],
    format: (v) => `${v.toFixed(1)}%`,
  },
  values: {
    'US': 75.5,      // ISO alpha-2
    'Germany': 42.3, // Country name
    'CHN': 60.0,     // ISO alpha-3
    '826': 55.0,     // ISO numeric
  },
};

globe.setStatistic(customStat);
```

### Supported Country Code Formats

Gralobe accepts multiple country identifier formats:

| Format | Example | Description |
|--------|---------|-------------|
| ISO 3166-1 alpha-2 | `US`, `DE`, `TR` | 2-letter country codes |
| ISO 3166-1 alpha-3 | `USA`, `DEU`, `TUR` | 3-letter country codes |
| ISO 3166-1 numeric | `840`, `276`, `792` | 3-digit numeric codes |
| Country name | `Germany`, `Turkey` | Common English names |

All formats are automatically normalized internally.

## TypeScript Types

```typescript
import type {
  GlobeVizConfig,
  GlobeVizAPI,
  StatisticDefinition,
  StatisticData,
  CountryData,
  TexturePreset,
  LabelStyle,
  EffectsConfig,
  ExportOptions,
  FocusOptions,
  HighlightOptions,
  TourOptions,
} from 'gralobe';
```

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build library
npm run build:lib

# Build demo app
npm run build
```

## Z-Index Layering

Gralobe constrains all UI elements to z-index range **5-99** for predictable layering:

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

**For host applications:** Use z-index 100+ for any UI that must appear above gralobe controls (navbars, modals, install prompts, etc.).

The one exception is fullscreen. Where the browser blocks the Fullscreen API,
the map container itself is raised above the page until the user leaves fullscreen.

## Browser Support

Gralobe requires WebGL support. It works in all modern browsers:

- Chrome 80+
- Firefox 75+
- Safari 14+
- Edge 80+

## Dependencies

- [three.js](https://threejs.org/) - 3D rendering
- [GSAP](https://greensock.com/gsap/) - Animations
- [lil-gui](https://github.com/georgealways/lil-gui) - Control panel

## License

MIT
