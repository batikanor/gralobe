# Contributing to Gralobe

Thank you for your interest in contributing to Gralobe! This document provides guidelines for maintaining a high-quality, sustainable codebase.

## 🌟 Core Philosophy

As an AI agent or human contributor, your goal is not just to "make it work", but to **leave the codebase cleaner than you found it**.

- **Quality over Quantity**: Do not add features if they degrade architecture.
- **Sustainability**: Write code that is easy to read, test, and maintain.
- **Proactive Refactoring**: If you see messy code, fix it (safely).

### 🤖 For AI Agents & Contributors

If you are an AI agent or a human using AI tools:

1.  **Do NOT hallucinate APIs or syntax.** Verify every change.
2.  **Self-Correction**: If a tool call fails or a build fails, investigate the error log. Do not blindly retry.
3.  **Visual Verification**: If you modify UI code, you MUST inspect the relevant files (view_file) or output to ensure you haven't introduced syntax errors (missing `}`, broken imports).
4.  **Strict Mode**: Treat TypeScript errors as blockers. **Do not suppress them** with `// @ts-ignore` unless absolutely necessary and documented.

## 🧪 Testing Strategy

We use **Vitest** for unit tests and **Playwright** for End-to-End (E2E) testing.

### 1. Unit Tests (Colocated)

- **Location**: Next to the source file (e.g., `src/lib/formatters.ts` -> `src/lib/formatters.spec.ts`).
- **Purpose**: Test individual functions, classes, and logic in isolation.
- **Runner**: Vitest
- **Naming**: `*.spec.ts`
- **Goal**: High coverage of business logic and edge cases.

### 2. E2E / Integration Tests

- **Location**: `tests/` directory.
- **Purpose**: Test the application as a whole (browser interaction, rendering, data flow).
- **Naming**: `*.test.ts`
- **Goal**: Ensure the user experience remains broken-free.

## 🚀 Development Workflow

### Setup

```bash
git clone https://github.com/YOUR_USERNAME/gralobe.git
npm install
```

### Running Tests

```bash
# Run unit tests (Vitest)
npm test

# Run E2E tests (Playwright)
npm run test:e2e

# Run Playwright with UI (good for debugging E2E)
npm run test:ui

# Run texture URL checks (opt-in, hits public CDNs)
RUN_TEXTURE_TESTS=1 npm test

## Texture URL Validation (Opt-In)

Some texture presets are loaded from public CDNs. We include a **gated test** that verifies each URL is reachable and returns an image content-type.

- **Why gated?** Some CI runners block outbound HTTP requests. To avoid flaky CI, the test only runs when explicitly enabled.
- **How to run**: `RUN_TEXTURE_TESTS=1 npm test`
- **When to run**: Anytime texture URLs change or you suspect CDN regressions.
```

## 📝 Code Style & Quality

- **TypeScript**: Strict typing is required. Avoid `any`.
- **Formatting**: Code should be formatted consistently (Biome).
- **Comments**: Explain _why_, not _what_. Add JSDoc to all public interfaces.
- **Components**: Keep components small and focused. Refactor large files (like `GlobeViz.ts`) into smaller sub-modules when possible.

## 🐛 Bug Fixing

When fixing a bug:

1. **Reproduce** it with a failing test case (Unit or E2E).
2. **Fix** the code.
3. **Verify** the test passes.
4. **Refactor** adjacent code if it contributed to the bug.

## Pull Request Process

### 🛑 BEFORE YOU COMMIT: Strict Verification

**You MUST perform the following checks locally.** Failing to do so wastes review time and breaks the build.

1.  **Build the Project**: Run the build command to catch syntax errors (like missing braces or type mismatches).

    ```bash
    npm run build
    ```

    _If this fails, DO NOT COMMIT._

2.  **Linting & Type Checking**: Ensure your IDE shows NO red squigglies.
    - If you see a red underline, it is a compilation error. **Fix it.**
    - Run the linter manually if needed:

    ```bash
    npm run lint  # If available, or rely on IDE feedback
    ```

3.  **Run All Tests**:
    ```bash
    npm test
    ```

### Submission Checklist

1.  [ ] `npm run build` passes with NO errors.
2.  [ ] All tests pass.
3.  [ ] No console errors in the browser developer tools.
4.  [ ] Documentation is updated.

## ❓ Common Issues & Troubleshooting

### "Cannot find name 'process'"

If you encounter this error (e.g., in `playwright.config.ts`), it means TypeScript cannot see Node.js global types.

1. Ensure `@types/node` is installed: `npm i --save-dev @types/node`
2. Ensure `tsconfig.json` includes `"types": ["node"]`.

### "Strict Mode Violation" in Tests

Playwright strict mode fails if a selector matches multiple elements.

- **Fix**: Use more specific selectors (e.g., `#globe-container-id .target-class`) instead of generic ones.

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

### Without Docker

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

### Images and borders in the package

`scripts/map-files.ts` lists every file the globe can load on its own. For the
package, `npm run build:lib` writes each one unchanged into `dist/files` as a
JavaScript module, because all bundlers can load those. The website serves the same
files from `public/vendor`. `dist/files` is not committed; the build creates it.

## The website: homepage and examples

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

Use **Copy link** on a story to share your settings, **Copy embed** for an
iframe, or **Copy prompt** to ask your AI assistant for a variant.
[The assistant guide](https://gralobe.maptheory.org/llms.txt) links directly to the stories.

### Map controls on the website

Interactive maps start with a bottom-right toolbar. **G** switches between the
globe and flat map. **F** toggles fullscreen. In a gallery, click a map first
to give it keyboard focus. A story keeps its current data and playback when
you change projection. In a single-scene embed, G pauses the frame for
inspection and Replay starts the original animation again.

For a control-free story or scene embed, add `&toolbar=0` to its `?embed=1`
URL. Keep `allowfullscreen` on your iframe for native fullscreen. Browsers
that block the Fullscreen API can expand the viewer only within its page.

The demo's World Bank cache is refreshed through a reviewed pull request rather
than a direct update to the default branch.

### Social previews

After changing a story title, teaser or map capture, regenerate its social
preview in Docker and inspect the resulting images at 1200 × 630.

```sh
docker compose --profile test run --build --rm -e SHARE_DIR=/app/test-results/share e2e node scripts/share-cards.mjs
cp test-results/share/*.jpg public/share/
```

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

## Where Gralobe comes from

Gralobe was created as part of a submission to the TechArena Finland Hackathon.
It is a community contribution we are committed to maintaining and improving.
