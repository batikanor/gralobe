/**
 * Core Type Definitions for GlobeViz
 *
 * This is the SINGLE SOURCE OF TRUTH for all public types.
 * Internal modules should import from here.
 */

/**
 * Available texture presets for the globe
 */
export type TexturePreset =
  | "satellite" // NASA Blue Marble (default)
  | "natural" // Natural Earth colors
  | "dark" // Dark theme
  | "light" // Light/minimal theme
  | "night" // Night lights view
  | "topographic" // Terrain/elevation
  | "day" // Day view
  | "bathymetry" // Ocean depth view
  | "atlas"; // Atlas-style political map

/**
 * Country data with a value for visualization.
 * Uses ISO 3166-1 numeric codes for country identification.
 */
export interface CountryData {
  /** ISO 3166-1 numeric code (e.g., "840" for USA, "156" for China) */
  id: string;
  /** The value to visualize */
  value: number;
  /** Optional: ISO 3166-1 alpha-2 code (e.g., "US", "CN") */
  code?: string;
  /** Optional: Country name for display */
  name?: string;
}

/**
 * Definition of a statistic to visualize.
 *
 * This is the canonical type for statistic definitions.
 * The `format` function is optional - if not provided, a default
 * formatter will be created based on the `unit` field.
 */
export interface StatisticDefinition {
  /** Unique identifier (snake_case recommended) */
  id: string;

  /** Human-readable display name */
  name: string;

  /** Unit of measurement (e.g., "%", "years", "$", "per capita") */
  unit: string;

  /** Description shown in legend/tooltip */
  description: string;

  /**
   * Color scale as [low, mid, high] hex colors.
   * Used for choropleth rendering.
   * @example ['#fee5d9', '#fcae91', '#cb181d'] // Red scale
   * @example ['#e5f5e0', '#a1d99b', '#31a354'] // Green scale
   */
  colorScale: [string, string, string];

  /**
   * Value domain [min, max] for color mapping.
   * Values outside this range are clamped.
   * @example [0, 100] // For percentages
   * @example [1000, 80000] // For GDP per capita
   */
  domain: [number, number];

  /**
   * Optional custom formatter for displaying values.
   * If not provided, a default formatter is created based on `unit`.
   *
   * NOTE: This function cannot be serialized to JSON.
   * When sending statistics over the wire, omit this field
   * and the renderer will create a default formatter.
   *
   * @example (v) => `${v.toFixed(1)}%`
   * @example (v) => `$${(v/1000).toFixed(1)}k`
   */
  format?: (value: number) => string;
}

/**
 * Complete statistic data ready for visualization.
 * Combines the definition with actual country values.
 */
export interface StatisticData {
  /** The statistic definition */
  definition: StatisticDefinition;

  /**
   * Country values keyed by ISO 3166-1 numeric code.
   * Accepts both Map and plain object for flexibility.
   * @example { "840": 85, "156": 68 } // USA: 85, China: 68
   */
  values: Map<string, number> | Record<string, number>;

  /**
   * Optional prior-period values (e.g. the same statistic one year earlier),
   * keyed the same way as `values`. When provided, clicking a country shows
   * whether its value increased, decreased, or stayed flat since then.
   * Omit if you don't have a real baseline to compare against.
   */
  previousValues?: Map<string, number> | Record<string, number>;
}

/**
 * A statistic sampled at multiple points in time (e.g. one frame per year),
 * for time-lapse playback via `GlobeViz.setTimeSeries` / `playTimeline`.
 *
 * @example
 * const co2ByDecade: TimeSeriesData = {
 *   definition: { id: 'co2', name: 'CO2 Emissions', unit: 't/capita', ... },
 *   frames: {
 *     '1990': { '840': 19.3, '156': 2.1 },
 *     '2000': { '840': 20.0, '156': 2.7 },
 *     '2010': { '840': 17.6, '156': 6.2 },
 *     '2020': { '840': 14.4, '156': 8.0 },
 *   },
 * };
 */
export interface TimeSeriesData {
  /** The statistic definition shared across all frames (color scale, domain, unit, etc). */
  definition: StatisticDefinition;
  /**
   * Country values for each step, keyed by step label (typically a year, but
   * any string works — labels are sorted numerically when they parse as
   * numbers, otherwise alphabetically). Each frame accepts a Map or plain object.
   */
  frames: Record<string, Map<string, number> | Record<string, number>>;
}

/**
 * A set of alternative time series a user can switch between via a dropdown
 * (e.g. GDP per capita / CO2 / life expectancy, each animated across the same
 * years), for `GlobeViz.setTimeSeriesOptions`. Keyed by a stable id used only
 * to identify the option; each value's own `definition.name` is what's shown
 * in the dropdown.
 */
export type TimeSeriesOptions = Record<string, TimeSeriesData>;

/**
 * Playback configuration for `GlobeViz.playTimeline`.
 */
export interface TimelineConfig {
  /** Steps advanced per second while playing. @default 1 */
  fps?: number;
  /** Loop back to the first step after the last. @default true */
  loop?: boolean;
  /** Smoothly blend country colors between steps instead of hard-cutting. @default true */
  interpolate?: boolean;
  /** Duration in ms of the blend between two steps, when `interpolate` is true. @default 850 */
  transitionMs?: number;
  /** Called each time the active step changes (including while scrubbing). */
  onStep?: (step: string, index: number) => void;
}

/**
 * Visual effects configuration
 */
export interface EffectsConfig {
  /** Show atmosphere glow around globe */
  atmosphere?: boolean;
  /** Show cloud layer */
  clouds?: boolean;
  /** Cloud animation speed (0.1-3) */
  cloudSpeed?: number;
  /** Cloud layer opacity (0-1) */
  cloudOpacity?: number;
  /** Atmosphere glow intensity (0-1) */
  atmosphereIntensity?: number;
  /** Show aurora effect */
  aurora?: boolean;
  /** Show city lights on the dark side, and all around while a highlight dims the map */
  cityLights?: boolean;
  /** Draw thin borders around every country */
  borders?: boolean;
  /** Surround the globe with a soft light */
  halo?: boolean;
  /** Color of the soft light. Defaults to the Ember orange. */
  haloColor?: string;
  /** Ocean specular reflection */
  oceanSpecular?: boolean;
  /** Show lat/lon grid lines */
  gridLines?: boolean;
  /** Grid line opacity (0-1) */
  gridOpacity?: number;
  /** Hologram visual mode */
  hologramMode?: boolean;
  /** Vintage/sepia mode */
  vintageMode?: boolean;
  /** Thermal imaging mode */
  thermalMode?: boolean;
  /** Blueprint wireframe mode */
  blueprintMode?: boolean;
  /** Pulsing glow effect */
  glowPulse?: boolean;
  /** Star twinkling animation */
  starTwinkle?: boolean;
}

/**
 * Export options for screenshots, GIFs, and videos
 */
export interface ExportOptions {
  /** Output width in pixels */
  width?: number;
  /** Output height in pixels */
  height?: number;
  /** Animation duration in seconds (for GIF/video) */
  duration?: number;
  /** Frames per second (for GIF/video) */
  fps?: number;
  /** Output filename. The extension is added when it is missing. */
  filename?: string;
}

/**
 * Data for a single marker point on the globe
 */
export interface MarkerData {
  /** Latitude in degrees (-90 to 90) */
  lat: number;
  /** Longitude in degrees (-180 to 180) */
  lng: number;
  /** Value for sizing/coloring the marker */
  value: number;
  /** Optional label to show on hover */
  label?: string;
  /** Optional custom color (hex) */
  color?: string;
  /** Optional unique identifier */
  id?: string;
}

/**
 * Configuration for marker layer rendering
 */
export interface MarkerConfig {
  /** Marker visual style */
  style?: "spike" | "dot" | "pin";
  /** Default marker color (hex) */
  color?: string;
  /** Maximum spike height (for 'spike' style) */
  maxHeight?: number;
  /** Enable pulsing glow animation */
  pulseAnimation?: boolean;
  /** Marker opacity (0-1) */
  opacity?: number;
  /** Callback when marker is clicked */
  onMarkerClick?: (marker: MarkerData) => void;
}

/**
 * Configuration for custom map topology (GeoJSON/TopoJSON)
 */
export interface TopologyConfig {
  /** URL to the TopoJSON/GeoJSON file */
  url?: string;
  /** Name of the object in TopoJSON objects (files can containing multiple) */
  objectName?: string;
  /** Property key to use as ID (default: "id" or "ISO_A3") */
  idProperty?: string;
  /** Disable value normalization (for pre-calculated stats) */
  disableNormalization?: boolean;
  /** Property to use for labeling (default: "name") */
  labelProperty?: string;
}

/**
 * Country label display styles
 */
export type LabelStyle =
  | "none"
  | "major"
  | "all"
  | "all-countries"
  | "capitals"
  | "minimal"
  | "data";

/**
 * Configuration options for GlobeViz
 */
export interface GlobeVizConfig {
  /**
   * Earth texture preset
   * @default 'satellite' (NASA Blue Marble)
   */
  texture?: TexturePreset;

  /**
   * Custom map topology configuration
   * Allows loading custom borders (cities, states) instead of countries
   *
   * Supported Data Modes:
   * 1. **Country Mode** (Default):
   *    - Loads 110m resolution country borders.
   *    - Data mapped by ISO-A3/A2 codes or Name.
   *    - `topology` should be undefined or `{ url: '', ... }` to suppress.
   *
   * 2. **State/Province Mode**:
   *    - Provide a URL to state-level GeoJSON/TopoJSON.
   *    - Use `objectName` if TopoJSON.
   *    - Data mapped by state name or ID property.
   *
   * 3. **City/Urban Mode**:
   *    - Provide a URL to urban area polygons (e.g., Natural Earth Urban Areas).
   *    - Displays actual city boundaries.
   *
   * 4. **Point Mode** (Synthetic):
   *    - Map points (lat/lon) directly without existing polygons.
   *    - Uses `pointRadius` to generate synthetic circular boundaries.
   *    - Perfect for "World Cities" style visualization where only lat/lon is known.
   */
  topology?: TopologyConfig;

  /**
   * Radius for synthetic point markers (in km)
   * Used when mapping point data to topology (e.g. World Cities or Point Mode)
   *
   * This value controls the size of the synthetic circles generated for data points
   * that do not have associated polygon geometry.
   *
   * - Range: 10km - 500km
   * - Default: 140km
   */
  pointRadius?: number;

  /**
   * Country label display style
   * @default 'all'
   */
  labels?: LabelStyle;

  /**
   * Initial statistic to display
   * Can be a built-in statistic ID or a custom StatisticData object
   * @default 'lifeExpectancy'
   */
  statistic?: string | StatisticData;

  /**
   * Custom statistics data (country values)
   * If not provided, uses built-in world statistics
   */
  data?: CountryData[];

  /**
   * Enable auto-rotation
   * @default false
   */
  autoRotate?: boolean;

  /**
   * Speed of the auto-rotation in degrees per second. Negative values turn the other way.
   * @default 7
   */
  autoRotateSpeed?: number;

  /** Suspend drawing while the container is off screen. Defaults to false. */
  pauseOffscreen?: boolean;

  /** Limit background effects while the camera and data are still. 0 leaves rendering uncapped. */
  idleFrameRate?: number;

  /**
   * Initial view: 'globe' or 'flat'
   * @default 'globe'
   */
  initialView?: "globe" | "flat";

  /** Start the globe close to [longitude, latitude], without a fly-in animation. */
  initialGlobeFocus?: [number, number];

  /** Magnification of the regional view set by initialGlobeFocus. Defaults to 1. */
  initialGlobeZoom?: number;

  /**
   * Show debug control panel (lil-gui)
   * @default false
   */
  showDebug?: boolean;

  /**
   * Enable keyboard shortcuts (G for toggle projection, F for fullscreen)
   * @default true
   */
  enableShortcuts?: boolean;

  /**
   * Show the bottom-right projection and fullscreen controls. Overrides showControls.
   * @default true
   */
  showToolbar?: boolean;

  /**
   * @deprecated Use showDebug or showToolbar instead
   */
  showControls?: boolean;

  /**
   * Show legend
   * @default true
   */
  showLegend?: boolean;

  /**
   * Show a year-over-year trend panel docked at the top of the map.
   * Populated when a country/region is clicked: shows the current value
   * and, if `previousValues` was supplied for the active statistic, whether
   * it went up, down, or stayed flat since then.
   * @default false
   */
  showTrend?: boolean;

  /**
   * Show a search box (top-left) to jump straight to a country by name
   * instead of dragging to find it.
   * @default false
   */
  showSearch?: boolean;

  /**
   * Show a pinned-countries strip docked to the bottom of the map. Pin a
   * country from its trend panel to keep it visible there, showing its
   * value for whichever statistic is currently active.
   * @default false
   */
  showWatchlist?: boolean;

  /**
   * Show a "?" help button (in the toolbar) that opens an in-app manual
   * explaining controls, data options, and tips for best results.
   * Only rendered when `showToolbar` (or the deprecated `showControls`) is also enabled.
   * @default true
   */
  showHelp?: boolean;

  /**
   * Visual effects configuration
   */
  effects?: EffectsConfig;

  /**
   * Enable 3D height extrusion based on data values
   * @default false
   */
  extrudeHeight?: boolean;

  /**
   * Width of the container (defaults to container's width)
   */
  width?: number;

  /**
   * Height of the container (defaults to container's height)
   */
  height?: number;

  /**
   * Callback when a country is clicked
   */
  onCountryClick?: (countryId: string, countryName: string, value?: number) => void;

  /**
   * Callback when view changes between flat and globe
   */
  onViewChange?: (view: "globe" | "flat", morph: number) => void;

  /**
   * Callback for loading progress (0-1)
   */
  onLoadProgress?: (progress: number, status?: string) => void;

  /**
   * Callback when hovering over a feature
   */
  onHover?: (featureId: string | null, featureName: string | null, value?: number) => void;

  /**
   * Hover information configuration
   */
  hover?: HoverConfig;
}

/** How the camera approaches a country. */
export interface FocusOptions {
  /** 1 shows the whole globe, higher values move closer. @default 1 */
  zoom?: number;
  /** Length of the camera move in milliseconds. @default 1300 */
  duration?: number;
}

/** Appearance of a highlighted country. */
export interface HighlightOptions extends FocusOptions {
  /** Any CSS color. @default "#ff9f2e" */
  color?: string;
  /** How far the rest of the map steps back, from 0 to 1. @default 0.8 */
  dim?: number;
  /** Text beside the country. Defaults to its name on the map, false hides it. */
  label?: string | false;
  /** Turn the map to the country. @default true */
  focus?: boolean;
}

export interface TourOptions extends Omit<HighlightOptions, "label" | "focus"> {
  /** Time at each country after the camera arrives, in milliseconds. @default 1800 */
  hold?: number;
  /** Start again after the last country. @default false */
  loop?: boolean;
  /** Show country names. @default true */
  labels?: boolean;
  /** Called as the camera sets off for each country. */
  onStop?: (name: string, index: number) => void;
}

/**
 * Configuration for hover information display
 */
export interface HoverConfig {
  /**
   * Enable hover information tooltip
   * @default true
   */
  enabled?: boolean;

  /**
   * Minimum zoom level (camera distance) for hover to activate.
   * Value between 0 and 1, where 0 means always show and 1 means only when very close.
   * Maps to camera distance: 0 = 400 (far), 1 = 50 (close)
   * @default 0 (always show)
   */
  minZoom?: number;

  /**
   * Show the feature value in the tooltip (if available)
   * @default true
   */
  showValue?: boolean;

  /**
   * Custom tooltip style
   */
  style?: {
    /** Background color */
    background?: string;
    /** Text color */
    color?: string;
    /** Border color */
    borderColor?: string;
  };
}
