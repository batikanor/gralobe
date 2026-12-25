# Changelog

## Unreleased

- `highlight` lights up a country with a glowing outline and its name, and turns
  the map to it. `clearHighlight` removes it.
- `tour` visits several countries in order. `stopTour` ends it.
- `focusCountry` moves the camera to a country.
- `effects.borders` draws thin borders around every country.
- `effects.halo` surrounds the globe with a soft light, in `effects.haloColor`.
- `effects.cityLights` now shows city lights. The option had no effect before.
  The lights are an extra image, which loads only when they are switched on.
- `autoRotateSpeed` sets the speed of the auto-rotation, also as the second
  argument of `setAutoRotate`. The globe now turns equally fast on every screen
  and holds still while the camera moves to a country.

## 1.1.0

This release brings the npm package in line with the documentation. No
function, option or type from 1.0.73 was removed.

### Added

- Historical data: `setTimeSeries`, `setTimeSeriesOptions`, `playTimeline`,
  `pauseTimeline`, `stopTimeline`, `setTimelineStep` and `getTimelineState`,
  with the `TimeSeriesData`, `TimeSeriesOptions` and `TimelineConfig` types.
- Country comparison charts through the toolbar, `showChart` and `hideChart`. A
  table in the chart lists all countries with their values.
- Country profiles. Double-click a country to open one, double-click again to
  return.
- Optional panels: `showTrend`, `showSearch` and `showWatchlist`. All three are
  off by default. `showHelp` controls the help button in the toolbar.
- `initialGlobeFocus` and `initialGlobeZoom` to open the globe on a region, and
  an optional `[longitude, latitude]` argument for `toGlobe`.
- `pauseOffscreen` and `idleFrameRate` to reduce rendering work.
- `previousValues` on statistics for comparisons with an earlier period.
- Downloadable statistic cards for countries.

### Changed

- The toolbar with projection (G), fullscreen (F), chart and help buttons is
  now visible by default. Set `showToolbar: false` to hide it.
- Controls and panels use the warm Ember colors. Data scales are unchanged.
- Decimal points stay visible in small numbers. Chrome squeezed them away on
  pages with the Geist font.
- The search bar, watchlist, trend panel, chart and help manual also stay
  within the documented z-index range of 5 to 99.
- `dist/data` and `dist/lib` are no longer part of the package. The library
  never loaded them.

### Fixed

- Countries on the date line are drawn completely. Before, the far east of
  Russia was empty, with a stripe from there across the sea, and a circle around
  the South Pole was missing. No border line follows the 180th degree.
- Hover, click, zoom and labels find countries on both sides of the date line,
  such as Russia and Fiji. They also tell Lesotho from South Africa around it.
- Unmounting a map while it loads no longer causes errors in React Strict Mode.
- Color scales accept short codes and names, such as `#f80` and `orange`.
  Before, countries stayed without color.
- `recordGif` now saves the file. Before, it captured the frames and stopped
  there, which also blocked later recordings.
- GIFs and videos show the globe. Before, they were black except for the legend,
  and videos had only one picture. GIFs also keep the real speed and the colors
  that appear later.
- Export filenames work with or without an extension, and `recordVideo` uses the
  `filename` option.
- Interrupted projection changes and country searches leave the map usable.
- Data finds every country on the default and the detailed map by code, number
  or name. Before, codes and names worked for only 61 countries. Entries without
  a place on the map are listed in the console and by `getUnmatchedKeys`.
