/**
 * Built-in statistics available out of the box
 */
export declare const BUILT_IN_STATISTICS: Record<string, StatisticDefinition>;

/**
 * Country data with a value for visualization.
 * Uses ISO 3166-1 numeric codes for country identification.
 */
export declare interface CountryData {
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
 * Real World Statistics Data
 * Sources: World Bank Open Data, UN Data, WHO (2022-2023 estimates)
 * Country codes follow ISO 3166-1 numeric standard
 */
declare interface CountryStatistics {
    id: string;
    code: string;
    name: string;
    population: number;
    gdpPerCapita: number;
    co2Emissions: number;
    lifeExpectancy: number;
    humanDevIndex: number;
    internetUsers: number;
    renewableEnergy: number;
    urbanPopulation: number;
    healthExpenditure: number;
    educationExpenditure: number;
    forestArea: number;
    accessElectricity: number;
}

/**
 * Value Formatters
 *
 * Centralized formatting utilities for statistic values.
 * Used by Legend, tooltips, and any other display components.
 */
/**
 * Create a formatter function based on the unit type.
 *
 * @param unit - The unit string (e.g., "%", "$", "years")
 * @returns A function that formats numeric values with the appropriate unit
 *
 * @example
 * const fmt = createFormatter('%');
 * fmt(42.567); // "42.6%"
 *
 * const currencyFmt = createFormatter('$');
 * currencyFmt(1234567); // "$1,234,567"
 */
export declare function createFormatter(unit: string): (value: number) => string;

/**
 * Visual effects configuration
 */
export declare interface EffectsConfig {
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
    /** Show city lights on dark side */
    cityLights?: boolean;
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
export declare interface ExportOptions {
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
 * Format a value using the provided formatter or create a default one.
 *
 * @param value - The numeric value to format
 * @param unit - The unit string
 * @param customFormatter - Optional custom formatter function
 * @returns Formatted string
 */
export declare function formatValue(value: number, unit: string, customFormatter?: (value: number) => string): string;

/**
 * GlobeViz - Interactive 3D Globe Visualization
 *
 * @example
 * ```typescript
 * // Basic usage
 * const globe = new GlobeViz('#container');
 *
 * // With configuration
 * const globe = new GlobeViz('#container', {
 *   texture: 'satellite',
 *   labels: 'all',
 *   statistic: 'lifeExpectancy',
 *   autoRotate: true,
 * });
 *
 * // Control programmatically
 * globe.toFlat();
 * globe.setStatistic('gdpPerCapita');
 * ```
 */
export declare class GlobeViz implements GlobeVizAPI {
    private container;
    private config;
    private scene;
    private camera;
    private renderer;
    private controls;
    private globe;
    private material;
    private atmosphere;
    private stars;
    private categoryGUIs;
    private choropleth;
    private legend;
    private exporter;
    private countryLabels;
    private markerLayer;
    private toolbar;
    private dataGrid;
    private countryProfile;
    private chartPanel;
    /**
     * Palette slot per country id. Colour follows the *entity*, so unchecking one
     * country in the chart never repaints the others; a freed slot is reused by
     * the next country selected.
     */
    private chartColorSlots;
    private chartSelection;
    private trendPanel;
    private helpManual;
    private searchBar;
    private watchlistStrip;
    private pinnedCountries;
    private textureLoader;
    private dataTexture;
    private morph;
    private currentStatistic;
    /** Definition behind the values currently painted (built-in or custom). */
    private currentDefinition;
    private currentValues;
    private currentPreviousValues;
    private animationId;
    private nextIdleFrame;
    private lastDrawnMorph;
    private lastDrawnOpacity;
    private invalidateFrame;
    private isDestroyed;
    private urbanPoints;
    private resizeObserver;
    private visibilityObserver;
    private timelineData;
    private timelineSeriesOptions;
    private timelineSteps;
    private timelineIndex;
    private timelinePlaying;
    private timelineConfig;
    private timelineTween;
    private timelineStepHandle;
    private statsGUIFolder;
    private metricState;
    private metricCtrl;
    private yearState;
    private yearCtrl;
    private lastContainerWidth;
    private lastContainerHeight;
    private hoverTooltip;
    private currentHoveredFeature;
    /** Feature id currently zoomed into via double-click, or null when at the default view. */
    private zoomedFeatureId;
    private lastHoverTime;
    private readonly HOVER_THROTTLE_MS;
    /** Promise that resolves when fully initialized */
    ready: Promise<void>;
    private resolveReady;
    private rejectReady;
    /**
     * Create a new GlobeViz instance
     * @param container CSS selector or HTMLElement
     * @param config Configuration options
     */
    constructor(container: string | HTMLElement, config?: GlobeVizConfig);
    private init;
    private handleKeydown;
    private createGlobe;
    private createAtmosphere;
    private createStars;
    private createGUI;
    private handleResize;
    private handleFullscreenChange;
    private animate;
    private cancelNavigation;
    toGlobe(focus?: [number, number]): void;
    toFlat(): void;
    /**
     * Setup mouse interactions (Click to Zoom, Hover, etc.)
     */
    private setupInteraction;
    /**
     * Zoom the camera in to fit a single country/region, in either flat or
     * globe mode. Hover keeps working normally at any zoom level since
     * `handleHover`/`latLonFromEvent` don't depend on camera distance.
     */
    private zoomToCountry;
    /** Revert from a double-click country zoom back to the default full view. */
    private resetCountryZoom;
    /**
     * Build and display the profile panel for one country: every loaded metric
     * at the selected year, each with its trend sparkline and world rank.
     */
    private showCountryProfile;
    /** Re-render the profile panel in place when the year or metric changes. */
    private refreshCountryProfile;
    /**
     * For each loaded time series, pull this country's value at the selected
     * year, rank it against every other country that reported that year, and
     * collect its full trend for the sparkline.
     *
     * Falls back to the single active statistic when no time series is loaded,
     * so the panel still says something useful in plain-statistic mode.
     */
    private buildProfileMetrics;
    /** Open the chart overlay, creating it on first use. */
    showChart(): void;
    /** Close the chart overlay. */
    hideChart(): void;
    /**
     * Show/hide the globe's own chrome (the settings chevron, its category bar,
     * and the toolbar). The chart overlay covers the canvas, and these float
     * above it, so they'd otherwise sit on top of the chart.
     */
    private setGlobeChromeVisible;
    private setChartSelection;
    private chartColorFor;
    /** Countries that have data in the active series, sorted by name. */
    private availableChartCountries;
    /** Rebuild and push the current chart data into the panel. */
    private renderChart;
    /** Keep an open chart in sync when the metric or year changes. */
    private refreshChart;
    /** Format a value using a statistic definition's own formatter/unit. */
    private formatWithDefinition;
    /** Fit the flat-map camera to a lon/lat bounding box (same projection math as `toFlat()`). */
    private fitCameraToBoundsFlat;
    private focusRegion;
    /**
     * Move the globe-mode camera to look at a lon/lat point from close range.
     * Computes the direction in the globe's local (unrotated) space -- matching
     * the shader's lat/lon convention -- then applies the mesh's current
     * rotation, so this works correctly regardless of any prior rotation.
     */
    private fitCameraToPointGlobe;
    /**
     * Create the hover tooltip element
     */
    private createHoverTooltip;
    /**
     * Convert a mouse event to a lat/lon on the globe/map, handling both flat
     * (plane-intersection) and globe (sphere-intersection, rotation-aware)
     * modes. Shared by hover detection and the double-click zoom handler.
     */
    private latLonFromEvent;
    /**
     * Handle hover interactions with throttling for performance
     */
    private handleHover;
    /**
     * Identify the country/region clicked at the current mouse position (in
     * either flat or globe projection) and notify onCountryClick plus the
     * summary panel, if configured.
     */
    private handleFeatureClick;
    /**
     * Resolve a display name for a feature id, falling back to the
     * WORLD_STATISTICS name when the country has no polygon in the loaded
     * topology (e.g. small nations dropped at 110m border resolution) and
     * finally to the raw id if truly unknown.
     */
    private resolveFeatureDisplayName;
    /**
     * Rotate the globe to bring a country's centroid to face the camera.
     * Used by the search bar and the watchlist strip's "click to fly there".
     */
    private focusOnCountry;
    /**
     * Pin or unpin a country on the watchlist strip, and keep the trend
     * panel's pin icon in sync if it's currently showing that same country.
     */
    private togglePin;
    /**
     * Refresh the watchlist strip with each pinned country's value for the
     * currently active statistic.
     */
    private updateWatchlist;
    /**
     * Mathematical ray-sphere intersection
     * Returns the closest intersection point on the front face of the sphere,
     * or null if the ray doesn't hit the sphere.
     *
     * This is necessary because the globe mesh is a PlaneGeometry that's morphed
     * to a sphere via GPU shaders - raycasting against the mesh would hit the
     * original plane geometry, not the visual sphere.
     *
     * @param rayOrigin - Ray origin point
     * @param rayDirection - Normalized ray direction vector
     * @param radius - Sphere radius (centered at origin)
     * @returns Intersection point or null
     */
    private raySphereIntersection;
    /**
     * Find feature at given lat/lon using point-in-polygon test
     */
    private findFeatureAtLatLon;
    /**
     * Check if a point is inside a feature geometry
     */
    private isPointInFeature;
    /**
     * Ray casting algorithm for point-in-polygon test
     */
    private isPointInPolygon;
    /**
     * Show hover tooltip at mouse position
     */
    private showHoverTooltip;
    /**
     * Hide hover tooltip
     */
    private hideHoverTooltip;
    setMorph(value: number): void;
    getMorph(): number;
    setStatistic(idOrData: string | StatisticData): void;
    /**
     * Repaint the choropleth (data texture, legend, active labels) for a given
     * set of country values. Shared by `setStatistic` and timeline playback
     * (which calls this repeatedly with blended values between two steps).
     */
    private normalizeValues;
    private paintValues;
    /**
     * Load a single time series (one statistic sampled across steps). Frame
     * labels (typically years) are sorted numerically when possible, otherwise
     * alphabetically. Jumps to the first step and, if the GUI is enabled,
     * reveals a Year dropdown in the "Data" panel next to Metric.
     */
    setTimeSeries(data: TimeSeriesData): void;
    /**
     * Load several alternative time series the user can switch between from
     * the existing "Metric" dropdown (e.g. GDP / CO2 / life expectancy, each
     * animated across the same years) -- any metric id that has a matching key
     * here automatically gets a Year dropdown next to it. `initialKey` picks
     * which one is shown first (defaults to the first key).
     */
    setTimeSeriesOptions(options: TimeSeriesOptions, initialKey?: string): void;
    private normalizeTimeSeries;
    /** Metric dropdown handler: route to time-series mode if this id has one, plain stat otherwise. */
    private selectMetric;
    private applyTimeSeries;
    private getTimelineFrameValues;
    private applyTimelineStep;
    private advanceTimeline;
    playTimeline(config?: TimelineConfig): void;
    pauseTimeline(): void;
    stopTimeline(): void;
    setTimelineStep(index: number): void;
    getTimelineState(): {
        steps: string[];
        currentIndex: number;
        playing: boolean;
    } | null;
    /**
     * Reflect the current statistic/timeline state onto the "Data" GUI panel:
     * the Metric dropdown's displayed value, and whether/what the Year
     * dropdown next to it shows. No-op if the GUI hasn't been built (only
     * relevant when `showControls`/`showDebug` is on).
     */
    private syncStatsGUI;
    /** lil-gui's `.options()` replaces the controller, so a changed year list is
     * simplest handled by destroying and re-adding rather than mutating in place. */
    private rebuildYearControl;
    setLabels(style: LabelStyle): void;
    /**
     * Add custom labels for cities, states, or any geographic points
     */
    addCustomLabels(labels: Array<{
        id: string;
        name: string;
        lat: number;
        lon: number;
        size?: "large" | "medium" | "small" | "tiny";
    }>): void;
    /**
     * Clear all custom labels (keeps country labels)
     */
    clearCustomLabels(): void;
    setTexture(preset: TexturePreset): Promise<void>;
    private loadTextureSource;
    private loadSvgTexture;
    private resizeSvgTexture;
    setAutoRotate(enabled: boolean): void;
    screenshot(options?: ExportOptions): void;
    recordGif(options?: ExportOptions): Promise<void>;
    recordVideo(options?: ExportOptions): Promise<void>;
    setEffects(effects: Partial<EffectsConfig>): void;
    /**
     * Update hover configuration
     * @param hover - Partial hover configuration to merge
     */
    setHover(hover: Partial<HoverConfig>): void;
    setMarkers(data: MarkerData[], config?: MarkerConfig): void;
    setUrbanData(points: {
        lat: number;
        lon: number;
        value: number;
        id?: string;
        name?: string;
        label?: string;
    }[]): Promise<void>;
    resize(width: number, height: number): void;
    toggleProjection(): void;
    toggleFullscreen(): Promise<void>;
    isFullscreen(): boolean;
    getCurrentData(): Record<string, number>;
    destroy(): void;
    private addTooltip;
    private getStatisticMetadata;
}

/**
 * Texture sources are defined in a dedicated module to keep URLs testable.
 */
/**
 * Public API for controlling the globe
 */
export declare interface GlobeVizAPI {
    /** Promise that resolves when globe is fully initialized */
    ready: Promise<void>;
    /** Animate to globe view */
    toGlobe(): void;
    /** Animate to flat map view */
    toFlat(): void;
    /** Set morph value directly (0 = flat, 1 = globe) */
    setMorph(value: number): void;
    /** Get current morph value */
    getMorph(): number;
    /** Change the displayed statistic */
    setStatistic(id: string | StatisticData): void;
    /** Load a single time series (one statistic sampled across multiple steps/years) */
    setTimeSeries(data: TimeSeriesData): void;
    /** Load several time series the user can switch between via a data dropdown */
    setTimeSeriesOptions(options: TimeSeriesOptions, initialKey?: string): void;
    /** Start (or resume) timeline playback, optionally overriding fps/loop/interpolate */
    playTimeline(config?: TimelineConfig): void;
    /** Pause timeline playback, keeping the current step */
    pauseTimeline(): void;
    /** Pause and jump back to the first step */
    stopTimeline(): void;
    /** Jump to a specific step index, blending into it */
    setTimelineStep(index: number): void;
    /** Current timeline steps/index/playing state, or null if no time series is loaded */
    getTimelineState(): {
        steps: string[];
        currentIndex: number;
        playing: boolean;
    } | null;
    /** Open the line/bar chart overlay for comparing selected countries */
    showChart(): void;
    /** Close the chart overlay */
    hideChart(): void;
    /** Change label style */
    setLabels(style: LabelStyle): void;
    /** Change texture */
    setTexture(preset: TexturePreset): void;
    /** Enable/disable auto-rotation */
    setAutoRotate(enabled: boolean): void;
    /** Take a screenshot */
    screenshot(options?: ExportOptions): void;
    /** Record a GIF animation */
    recordGif(options?: ExportOptions): Promise<void>;
    /** Record a video */
    recordVideo(options?: ExportOptions): Promise<void>;
    /** Update effects configuration */
    setEffects(effects: Partial<EffectsConfig>): void;
    /** Update hover configuration */
    setHover(hover: Partial<HoverConfig>): void;
    /** Set marker data for city-level visualization */
    setMarkers(data: MarkerData[], config?: MarkerConfig): void;
    /** Set urban city data for visualization */
    setUrbanData(points: {
        lat: number;
        lon: number;
        value: number;
        id?: string;
        name?: string;
        label?: string;
    }[]): Promise<void>;
    /** Resize the visualization */
    resize(width: number, height: number): void;
    /** Toggle fullscreen mode */
    toggleFullscreen(): Promise<void>;
    /** Check if currently fullscreen */
    isFullscreen(): boolean;
    /** Toggle between globe and flat projection */
    toggleProjection(): void;
    /** Get current statistical data for grid */
    getCurrentData(): Record<string, number>;
    /** Destroy the instance and clean up */
    destroy(): void;
}

/**
 * Configuration options for GlobeViz
 */
export declare interface GlobeVizConfig {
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

/**
 * Configuration for hover information display
 */
export declare interface HoverConfig {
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

/**
 * Country label display styles
 */
export declare type LabelStyle = "none" | "major" | "all" | "all-countries" | "capitals" | "minimal" | "data";

/**
 * Configuration for marker layer rendering
 */
export declare interface MarkerConfig {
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
 * Data for a single marker point on the globe
 */
export declare interface MarkerData {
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
 * Normalize a values object/map to use numeric codes
 */
export declare function normalizeCountryValues(values: Record<string, number> | Map<string, number>): Record<string, number>;

/**
 * Complete statistic data ready for visualization.
 * Combines the definition with actual country values.
 */
export declare interface StatisticData {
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
 * Definition of a statistic to visualize.
 *
 * This is the canonical type for statistic definitions.
 * The `format` function is optional - if not provided, a default
 * formatter will be created based on the `unit` field.
 */
export declare interface StatisticDefinition {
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
 * Core Type Definitions for GlobeViz
 *
 * This is the SINGLE SOURCE OF TRUTH for all public types.
 * Internal modules should import from here.
 */
/**
 * Available texture presets for the globe
 */
export declare type TexturePreset = "satellite" | "natural" | "dark" | "light" | "night" | "topographic" | "day" | "bathymetry" | "atlas";

/**
 * Playback configuration for `GlobeViz.playTimeline`.
 */
export declare interface TimelineConfig {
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
export declare interface TimeSeriesData {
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
export declare type TimeSeriesOptions = Record<string, TimeSeriesData>;

/**
 * ISO 3166-1 country code mappings
 * Maps alpha-2, alpha-3, and common names to numeric codes
 */
/**
 * Convert any country identifier to ISO 3166-1 numeric code
 * Supports: numeric codes, alpha-2, alpha-3, and common names
 */
export declare function toNumericCode(input: string): string;

/**
 * Configuration for custom map topology (GeoJSON/TopoJSON)
 */
declare interface TopologyConfig {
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

export declare const WORLD_STATISTICS: CountryStatistics[];

export { }
