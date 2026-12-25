# Changelog

## 1.1.0

This release brings the npm package in line with the documentation. No
function, option or type from 1.0.73 was removed.

### Added

- Historical data: `setTimeSeries`, `setTimeSeriesOptions`, `playTimeline`,
  `pauseTimeline`, `stopTimeline`, `setTimelineStep` and `getTimelineState`,
  with the `TimeSeriesData`, `TimeSeriesOptions` and `TimelineConfig` types.
- Country comparison charts through the toolbar, `showChart` and `hideChart`.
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
- The search bar, watchlist, trend panel, chart and help manual also stay
  within the documented z-index range of 5 to 99.
- `dist/data` and `dist/lib` are no longer part of the package. The library
  never loaded them.

### Fixed

- Unmounting a map while it loads no longer causes errors in React Strict Mode.
- `recordGif` now saves the file. Before, it captured the frames and stopped
  there, which also blocked later recordings.
- Export filenames work with or without an extension, and `recordVideo` uses the
  `filename` option.
- A map appears even when the image of the Earth can't be loaded. Nothing is
  loaded from `unpkg.com` anymore, except for two of the other Earth images.
- Interrupted projection changes and country searches leave the map usable.
- Data finds every country on the default and the detailed map by code, number
  or name. Before, codes and names worked for only 61 countries. Entries without
  a place on the map are listed in the console and by `getUnmatchedKeys`.
