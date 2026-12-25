/**
 * GlobeViz - Main class for creating interactive globe visualizations
 */

import { gsap } from "gsap";
import GUI from "lil-gui";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

import {
  CHART_SERIES_COLORS,
  ChartPanel,
  type ChartSeries,
  MAX_CHART_SERIES,
} from "../components/ChartPanel";
import { ChoroplethRenderer } from "../components/ChoroplethRenderer";
import { CountryHighlight } from "../components/CountryHighlight";
import { CountryLabels } from "../components/CountryLabels";
import { CountryProfile, type ProfileMetric } from "../components/CountryProfile";
import { CountryTrendPanel } from "../components/CountryTrendPanel";
import { DataGrid } from "../components/DataGrid";
import { Exporter } from "../components/Exporter";
import { HelpManual } from "../components/HelpManual";
import { Legend } from "../components/Legend";
import { MarkerLayer } from "../components/MarkerLayer";
import { SearchBar } from "../components/SearchBar";
import { isMapFullscreen, Toolbar, toggleMapFullscreen } from "../components/Toolbar";
import { WatchlistStrip } from "../components/WatchlistStrip";
import { STATISTICS as INTERNAL_STATISTICS, WORLD_STATISTICS } from "../data/worldStatistics";
import { findCountry, normalizeCountryValues } from "./countryCodes";
import { ember, uiFont } from "./ember";
import { createFormatter } from "./formatters";
import { containsPlace } from "./mapPolygons";
import {
  atmosphereFragmentShader,
  atmosphereVertexShader,
  fragmentShader,
  haloFragmentShader,
  haloVertexShader,
  SPHERE_RADIUS,
  starFragmentShader,
  starVertexShader,
  vertexShader,
} from "./shaders";
import { BUILT_IN_STATISTICS } from "./statistics";
import { TEXTURE_PRESETS, TEXTURE_SOURCES, type TextureSource } from "./textures";
import type {
  CountryData,
  EffectsConfig,
  ExportOptions,
  FocusOptions,
  GlobeVizConfig,
  HighlightOptions,
  HoverConfig,
  LabelStyle,
  MarkerConfig,
  MarkerData,
  StatisticData,
  StatisticDefinition,
  TexturePreset,
  TimelineConfig,
  TimeSeriesData,
  TimeSeriesOptions,
  TopologyConfig,
  TourOptions,
} from "./types";
import { UrbanMapper } from "./UrbanMapper";

/**
 * Texture sources are defined in a dedicated module to keep URLs testable.
 */

/**
 * Public API for controlling the globe
 */
export interface GlobeVizAPI {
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
  getTimelineState(): { steps: string[]; currentIndex: number; playing: boolean } | null;
  /** Open the line/bar chart overlay for comparing selected countries */
  showChart(): void;
  /** Close the chart overlay */
  hideChart(): void;
  /** Light up a country, name it and turn the map to it. Resolves on arrival. */
  highlight(country: string, options?: HighlightOptions): Promise<void>;
  /** Remove the highlight and end a running tour. */
  clearHighlight(): void;
  /** Turn the map to a country without highlighting it. Resolves on arrival. */
  focusCountry(country: string, options?: FocusOptions): Promise<void>;
  /** Highlight several countries in order. Resolves after the last one or when stopped. */
  tour(countries: string[], options?: TourOptions): Promise<void>;
  /** End a running tour and keep the current country highlighted. */
  stopTour(): void;
  /** Change label style */
  setLabels(style: LabelStyle): void;
  /** Change texture */
  setTexture(preset: TexturePreset): void;
  /** Enable/disable auto-rotation */
  setAutoRotate(enabled: boolean, degreesPerSecond?: number): void;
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
  setUrbanData(
    points: {
      lat: number;
      lon: number;
      value: number;
      id?: string;
      name?: string;
      label?: string;
    }[],
  ): Promise<void>;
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
  /** List the codes and names in your data that have no place on this map */
  getUnmatchedKeys(): string[];
  /** Destroy the instance and clean up */
  destroy(): void;
}

type Region = NonNullable<ReturnType<ChoroplethRenderer["getRegion"]>>;

// Default configuration
const DEFAULT_CONFIG: Required<
  Omit<
    GlobeVizConfig,
    | "data"
    | "onCountryClick"
    | "onViewChange"
    | "onLoadProgress"
    | "onHover"
    | "width"
    | "height"
    | "initialGlobeFocus"
    | "topology"
  >
> = {
  texture: "satellite",
  labels: "data",
  statistic: "lifeExpectancy",
  autoRotate: false,
  autoRotateSpeed: 7,
  pauseOffscreen: false,
  idleFrameRate: 0,
  initialView: "globe",
  initialGlobeZoom: 1,
  showControls: false,
  showDebug: false,
  showToolbar: true,
  showLegend: true,
  showTrend: false,
  showHelp: true,
  showSearch: false,
  showWatchlist: false,
  effects: {
    atmosphereIntensity: 0,
    atmosphere: false,
    clouds: false,
    cloudSpeed: 1.0,
    cloudOpacity: 0.6,
    starTwinkle: true,
    aurora: false,
    cityLights: false,
    borders: false,
    halo: false,
    haloColor: ember.halo,
    oceanSpecular: false,
    gridLines: false,
    gridOpacity: 0.5,
    hologramMode: false,
    vintageMode: false,
    thermalMode: false,
    blueprintMode: false,
    glowPulse: false,
  },
  hover: {
    enabled: true,
    minZoom: 0,
    showValue: true,
  },
  extrudeHeight: false,
  pointRadius: 140,
  enableShortcuts: true,
};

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
export class GlobeViz implements GlobeVizAPI {
  private container: HTMLElement;
  private config: Required<
    Omit<
      GlobeVizConfig,
      | "data"
      | "onCountryClick"
      | "onViewChange"
      | "width"
      | "height"
      | "initialGlobeFocus"
      | "topology"
      | "onLoadProgress"
      | "onHover"
    >
  > & {
    data?: CountryData[];
    onCountryClick?: GlobeVizConfig["onCountryClick"];
    onViewChange?: GlobeVizConfig["onViewChange"];
    onLoadProgress?: GlobeVizConfig["onLoadProgress"];
    onHover?: GlobeVizConfig["onHover"];
    width?: number;
    height?: number;
    initialGlobeFocus?: [number, number];
    topology?: TopologyConfig;
  };

  // Three.js core
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private controls!: OrbitControls;

  // Globe components
  private globe: THREE.Mesh | null = null;
  private material: THREE.ShaderMaterial | null = null;
  private atmosphere: THREE.Mesh | null = null;
  private halo: THREE.Mesh | null = null;
  private lastTurn = 0;
  private stars: THREE.Points | null = null;

  // Helper components
  private categoryGUIs: GUI[] = [];
  private choropleth: ChoroplethRenderer | null = null;
  private legend: Legend | null = null;
  private exporter: Exporter | null = null;
  private countryLabels: CountryLabels | null = null;
  private markerLayer: MarkerLayer | null = null;
  private toolbar: Toolbar | null = null;
  private dataGrid: DataGrid | null = null;
  private countryProfile: CountryProfile | null = null;
  private chartPanel: ChartPanel | null = null;
  /**
   * Palette slot per country id. Colour follows the *entity*, so unchecking one
   * country in the chart never repaints the others; a freed slot is reused by
   * the next country selected.
   */
  private chartColorSlots = new Map<string, number>();
  private chartSelection: string[] = [];
  private trendPanel: CountryTrendPanel | null = null;
  private helpManual: HelpManual | null = null;
  private searchBar: SearchBar | null = null;
  private watchlistStrip: WatchlistStrip | null = null;
  private pinnedCountries: Set<string> = new Set();
  private textureLoader: THREE.TextureLoader = new THREE.TextureLoader();
  private dataTexture: THREE.CanvasTexture | null = null;

  // State
  private morph = 0;
  private currentStatistic: string | null = null;
  /** Definition behind the values currently painted (built-in or custom). */
  private currentDefinition: StatisticDefinition | null = null;
  private currentValues: Record<string, number> | null = null;
  private unmatchedKeys: string[] = [];
  private lastUnmatchedMessage = "";
  private currentPreviousValues: Record<string, number> | null = null;
  private animationId: number | null = null;
  private nextIdleFrame = 0;
  private lastDrawnMorph = -1;
  private lastDrawnOpacity = -1;
  private invalidateFrame = () => {
    this.nextIdleFrame = 0;
  };
  private isDestroyed = false;

  // Country highlight, camera flights and tours
  private countryHighlight: CountryHighlight | null = null;
  /** Counts camera requests, so that only the latest one moves the map. */
  private flightRequest = 0;
  /** Counts tours and stops, so that an ended tour cannot continue. */
  private tourRequest = 0;
  private endTourPause: (() => void) | null = null;
  private cameraFlight: gsap.core.Tween | null = null;
  private urbanPoints: { lat: number; lon: number; value: number; id?: string }[] | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private visibilityObserver: IntersectionObserver | null = null;

  // Timeline / time-lapse state
  private timelineData: TimeSeriesData | null = null;
  private timelineSeriesOptions: TimeSeriesOptions | null = null;
  private timelineSteps: string[] = [];
  private timelineIndex = 0;
  private timelinePlaying = false;
  private timelineConfig: Required<Omit<TimelineConfig, "onStep">> &
    Pick<TimelineConfig, "onStep"> = {
    fps: 1,
    loop: true,
    interpolate: true,
    transitionMs: 850,
  };
  private timelineTween: ReturnType<typeof gsap.to> | null = null;
  private timelineStepHandle: ReturnType<typeof setTimeout> | null = null;

  // "Data" GUI panel controls (Metric + Year), built lazily in createGUI()
  private statsGUIFolder: any = null;
  private metricState: { stat: string } = { stat: "" };
  private metricCtrl: any = null;
  private yearState: { year: string } = { year: "" };
  private yearCtrl: any = null;
  private lastContainerWidth = 0;
  private lastContainerHeight = 0;

  // Hover state
  private hoverTooltip: HTMLDivElement | null = null;
  private currentHoveredFeature: string | null = null;
  /** Feature id currently zoomed into via double-click, or null when at the default view. */
  private zoomedFeatureId: string | null = null;
  private lastHoverTime = 0;
  private readonly HOVER_THROTTLE_MS = 16; // ~60fps

  /** Promise that resolves when fully initialized */
  public ready: Promise<void>;
  private resolveReady!: () => void;
  private rejectReady!: (reason?: any) => void;

  /**
   * Create a new GlobeViz instance
   * @param container CSS selector or HTMLElement
   * @param config Configuration options
   */
  constructor(container: string | HTMLElement, config: GlobeVizConfig = {}) {
    // Get container element
    if (typeof container === "string") {
      const el = document.querySelector(container);
      if (!el) throw new Error(`Container not found: ${container}`);
      this.container = el as HTMLElement;
    } else {
      this.container = container;
    }

    this.container.classList.add("gralobe-viz-container");
    this.textureLoader.setCrossOrigin("anonymous");

    // Merge config with defaults
    this.config = {
      ...DEFAULT_CONFIG,
      ...config,
      showToolbar: config.showToolbar ?? config.showControls ?? DEFAULT_CONFIG.showToolbar,
      effects: { ...DEFAULT_CONFIG.effects, ...(config.effects || {}) },
      hover: { ...DEFAULT_CONFIG.hover, ...(config.hover || {}) },
    };

    console.log("GlobeViz v5 initialized", this.config.effects);

    // Create ready promise
    this.ready = new Promise((resolve, reject) => {
      this.resolveReady = resolve;
      this.rejectReady = reject;
    });

    // Initialize
    this.init();
  }
  private async init(): Promise<void> {
    try {
      const width = this.config.width || this.container.clientWidth || 800;
      const height = this.config.height || this.container.clientHeight || 600;

      // Setup Three.js
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(ember.sky);

      this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
      this.camera.position.set(0, 0, this.config.initialView === "flat" ? 350 : 150);

      this.renderer = new THREE.WebGLRenderer({ antialias: true });
      this.renderer.setSize(width, height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.container.appendChild(this.renderer.domElement);

      this.controls = new OrbitControls(this.camera, this.renderer.domElement);
      this.controls.addEventListener("change", this.invalidateFrame);
      this.controls.addEventListener("start", this.yieldToVisitor);
      this.controls.enableDamping = true;
      // Shorter inertia for close-up regional maps, especially on slower devices.
      if (this.config.initialGlobeFocus) this.controls.dampingFactor = 0.22;
      this.controls.minDistance = 2.0;
      this.controls.maxDistance = 400;

      // Initialize components
      this.choropleth = new ChoroplethRenderer(
        this.config.topology,
        (progress, status) => {
          this.config.onLoadProgress?.(progress, status);
        },
        () => {
          // Texture updated
          this.invalidateFrame();
          if (this.material && this.material.uniforms.uDataTexture.value) {
            this.material.uniforms.uDataTexture.value.needsUpdate = true;
            this.material.uniforms.uDataOverlay.value = 1;

            // If we receive an update and data opacity is 0, fade it in
            if (this.material.uniforms.uDataOpacity.value === 0) {
              gsap.to(this.material.uniforms.uDataOpacity, {
                value: 0.7,
                duration: 1.0,
              });
            }
          }
        },
      );

      if (this.config.showLegend) {
        this.legend = new Legend(this.container);
      }

      if (this.config.showTrend) {
        this.trendPanel = new CountryTrendPanel(this.container, (featureId) =>
          this.togglePin(featureId),
        );
      }

      if (this.config.showSearch) {
        this.searchBar = new SearchBar(this.container, (featureId) =>
          this.focusOnCountry(featureId),
        );
        this.searchBar.setCountries(WORLD_STATISTICS.map((c) => ({ id: c.id, name: c.name })));
      }

      if (this.config.showWatchlist) {
        this.watchlistStrip = new WatchlistStrip(
          this.container,
          (featureId) => this.focusOnCountry(featureId),
          (featureId) => this.togglePin(featureId),
        );
      }

      // Create globe with shaders
      await this.createGlobe();
      if (this.isDestroyed || !this.scene) return;
      this.createStars();
      if (this.config.effects.atmosphere) {
        this.createAtmosphere();
      }

      // Initialize country labels
      this.countryLabels = new CountryLabels(
        this.container,
        SPHERE_RADIUS,
        !this.config.topology?.disableNormalization,
        this.config.showToolbar,
      );
      this.scene.add(this.countryLabels.getGroup());
      if (this.globe) {
        this.countryLabels.setGlobe(this.globe);
      }
      this.countryLabels.setCamera(this.camera);
      this.countryLabels.setStyle(this.config.labels);

      // Initialize exporter with overlay elements
      this.exporter = new Exporter(this.renderer, this.scene, this.camera);
      if (this.legend) {
        this.exporter.setLegendElement(this.legend.getElement());
      }
      if (this.countryLabels) {
        this.exporter.setCountryLabels(this.countryLabels);
      }
      this.exporter.setHighlightPainter((ctx, width, height, camera) => {
        if (this.globe)
          this.countryHighlight?.draw(ctx, width, height, camera, this.globe, this.morph);
      });

      // Setup controls GUI if enabled
      if (this.config.showControls || this.config.showDebug) {
        this.createGUI();
      }

      // Setup Interactions
      this.setupInteraction();

      // Wait for choropleth data
      await this.choropleth.waitForLoad();
      if (this.isDestroyed) return;

      const { borders, cityLights, halo, haloColor } = this.config.effects;
      this.setEffects({ borders, cityLights, halo, haloColor });

      // Auto-label custom topology (e.g. for districts, counties)
      const featureLabels = this.choropleth.getFeatureLabels();
      if (featureLabels.length > 0) {
        this.addCustomLabels(featureLabels);
      }

      // Set initial statistic
      this.setStatistic(this.config.statistic);

      // Set initial view
      this.morph = this.config.initialView === "globe" ? 1 : 0;
      if (this.material) {
        this.material.uniforms.uMorph.value = this.morph;
      }
      this.countryLabels?.setMorph(this.morph);

      if (this.config.initialView === "globe" && this.config.initialGlobeFocus) {
        this.focusRegion(0);
      }

      // Handle resize - use ResizeObserver for container-specific changes
      window.addEventListener("resize", this.handleResize);

      // Use ResizeObserver to catch container-specific resize events (e.g., React layout changes)
      this.resizeObserver = new ResizeObserver((entries) => {
        if (this.isDestroyed) return;
        for (const entry of entries) {
          const { width, height } = entry.contentRect;
          // Only trigger resize if dimensions actually changed
          if (width !== this.lastContainerWidth || height !== this.lastContainerHeight) {
            this.lastContainerWidth = width;
            this.lastContainerHeight = height;
            this.handleResize();
          }
        }
      });
      this.resizeObserver.observe(this.container);

      // Handle fullscreen changes
      document.addEventListener("fullscreenchange", this.handleFullscreenChange);

      // Make canvas focusable for keyboard events
      this.renderer.domElement.tabIndex = 0;
      this.renderer.domElement.style.outline = "none"; // Remove default focus outline

      // Focus on click
      this.renderer.domElement.addEventListener("mousedown", () => {
        this.renderer.domElement.focus();
      });

      // Handle keyboard shortcuts
      this.renderer.domElement.addEventListener("keydown", this.handleKeydown);

      // Start animation loop
      this.animate();
      if (this.config.pauseOffscreen && typeof IntersectionObserver !== "undefined") {
        // Keep the camera and data alive while other maps in a gallery are in view.
        this.visibilityObserver = new IntersectionObserver((entries) => {
          if (this.isDestroyed) return;
          if (entries[entries.length - 1].isIntersecting) {
            if (this.animationId === null) {
              this.invalidateFrame();
              this.animate();
            }
          } else if (this.animationId !== null) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
          }
        });
        this.visibilityObserver.observe(this.container);
      }

      if (this.config.showToolbar) {
        this.toolbar = new Toolbar(this.container, {
          onShowData: () => this.showTable(),
          onToggleFullscreen: () => this.toggleFullscreen(),
          onToggleProjection: () => this.toggleProjection(),
          onShowChart: this.config.statistic ? () => this.showChart() : undefined,
          onShowHelp: this.config.showHelp ? () => this.helpManual?.show() : undefined,
        });
        if (this.config.showHelp) {
          this.helpManual = new HelpManual(this.container);
        }

        // Set initial icon state based on initialView
        this.toolbar.updateProjectionIcon(this.config.initialView === "globe");

        // Synch shortcut visibility
        this.toolbar.setShortcutsEnabled(!!this.config.enableShortcuts);
      }

      // Ensure correct dimensions after all initialization is complete
      // This fixes label positioning issues when container isn't fully laid out during construction
      this.lastContainerWidth = this.container.clientWidth;
      this.lastContainerHeight = this.container.clientHeight;
      this.handleResize();

      // Signal that initialization is complete
      this.resolveReady();
    } catch (err) {
      console.error("GlobeViz init failed:", err);
      // Explicitly reject the ready promise so listeners know it died
      this.rejectReady(err);
    }
  }

  // ... (existing code)

  private handleKeydown = (e: KeyboardEvent): void => {
    if (this.isDestroyed) return;

    // Only handle events if the canvas is focused
    if (document.activeElement !== this.renderer.domElement) return;

    if (
      !this.config.enableShortcuts ||
      e.defaultPrevented ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      e.repeat ||
      e.isComposing
    )
      return;

    if (e.key === "g" || e.key === "G") {
      this.toggleProjection();
    }

    if (e.key === "f" || e.key === "F") {
      this.toggleFullscreen();
    }
  };

  private async createGlobe(): Promise<void> {
    // Load base earth texture
    // Load base earth texture with timeout
    const loadTexture = this.loadTextureSource(TEXTURE_SOURCES[this.config.texture]);

    const timeout = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Texture load timed out after 10s")), 10000),
    );

    const baseTex = await Promise.race([loadTexture, timeout]);

    // Safety check: if destroyed before load finished
    if (this.isDestroyed || !this.renderer) return;

    baseTex.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
    baseTex.minFilter = THREE.LinearMipmapLinearFilter;
    baseTex.magFilter = THREE.LinearFilter;

    // Create empty data texture
    const emptyCanvas = document.createElement("canvas");
    emptyCanvas.width = 2048;
    emptyCanvas.height = 1024;
    this.dataTexture = new THREE.CanvasTexture(emptyCanvas);

    // High resolution plane geometry
    const geometry = new THREE.PlaneGeometry(
      Math.PI * 2 * SPHERE_RADIUS,
      Math.PI * SPHERE_RADIUS,
      256,
      128,
    );

    this.countryHighlight = new CountryHighlight(
      this.container,
      SPHERE_RADIUS,
      this.invalidateFrame,
    );

    // Shader material
    this.material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        // Core uniforms
        uMorph: { value: 0 },
        uTime: { value: 0 },
        uParchment: { value: 0 },
        uExtremeParchment: { value: 0 },
        uTransitionEffect: { value: 0 },
        uTexture: { value: baseTex },
        uDataTexture: { value: this.dataTexture },
        uCloudTexture: { value: null },
        uNightTexture: { value: null },
        uDataOpacity: {
          value: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.7 : 0,
        },
        uDataOverlay: { value: 0 },
        uExtrudeHeight: { value: this.config.extrudeHeight ? 1 : 0 },
        uSunDir: { value: new THREE.Vector3(1, 0.5, 1).normalize() },

        // Effect uniforms
        uClouds: { value: this.config.effects.clouds ? 1 : 0 },
        uCloudSpeed: { value: this.config.effects.cloudSpeed || 1.0 },
        uCloudOpacity: { value: this.config.effects.cloudOpacity || 0.6 },
        uAtmosphereIntensity: {
          value: this.config.effects.atmosphereIntensity || 0,
        },
        uAurora: { value: this.config.effects.aurora ? 1 : 0 },
        uAuroraIntensity: { value: 1.0 },
        uCityLights: { value: this.config.effects.cityLights ? 1 : 0 },
        uCityLightsIntensity: { value: 1.0 },
        uOceanSpecular: { value: this.config.effects.oceanSpecular ? 1 : 0 },
        uSpecularIntensity: { value: 1.0 },
        uSunGlow: { value: 0 },
        uGridLines: { value: this.config.effects.gridLines ? 1 : 0 },
        uGridOpacity: { value: this.config.effects.gridOpacity || 0.5 },
        uScanEffect: { value: 0 },
        uScanSpeed: { value: 1.0 },
        uHologram: { value: this.config.effects.hologramMode ? 1 : 0 },
        uHologramColor: { value: new THREE.Color(0x00ffff) },
        uVintage: { value: this.config.effects.vintageMode ? 1 : 0 },
        uThermal: { value: this.config.effects.thermalMode ? 1 : 0 },
        uBlueprint: { value: this.config.effects.blueprintMode ? 1 : 0 },
        uGlowPulse: { value: this.config.effects.glowPulse ? 1 : 0 },
        uGlowColor: { value: new THREE.Color(0x4488ff) },
        uHalo: { value: 0 },
        uHaloColor: { value: new THREE.Color() },
        ...this.countryHighlight.uniforms,
      },
      side: THREE.DoubleSide,
    });

    this.globe = new THREE.Mesh(geometry, this.material);
    if (this.markerLayer) this.globe.add(this.markerLayer.getGroup());
    this.scene.add(this.globe);
  }

  private createAtmosphere(): void {
    // Guard against destroyed instance (race condition with React Strict Mode)
    if (this.isDestroyed || !this.scene) return;

    const atmosGeometry = new THREE.PlaneGeometry(
      Math.PI * 2 * SPHERE_RADIUS * 1.15,
      Math.PI * SPHERE_RADIUS * 1.15,
      128,
      64,
    );

    const atmosMaterial = new THREE.ShaderMaterial({
      vertexShader: atmosphereVertexShader,
      fragmentShader: atmosphereFragmentShader,
      uniforms: {
        uMorph: { value: 0 },
        uOpacity: { value: 1.0 },
      },
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.atmosphere = new THREE.Mesh(atmosGeometry, atmosMaterial);
    this.scene.add(this.atmosphere);
  }

  private setHalo(visible: boolean, color: string): void {
    if (!this.material || !this.scene) return;
    const uniforms = this.material.uniforms;
    // The globe's shaders write display values, not linear ones.
    uniforms.uHaloColor.value.set(color).convertLinearToSRGB();
    uniforms.uHalo.value = visible ? 1 : 0;
    if (visible && !this.halo) {
      this.halo = new THREE.Mesh(
        new THREE.PlaneGeometry(2, 2),
        new THREE.ShaderMaterial({
          vertexShader: haloVertexShader,
          fragmentShader: haloFragmentShader,
          uniforms: { uMorph: uniforms.uMorph, uHaloColor: uniforms.uHaloColor },
          transparent: true,
          depthWrite: false,
        }),
      );
      this.halo.frustumCulled = false;
      this.scene.add(this.halo);
    }
    if (this.halo) this.halo.visible = visible;
  }

  /** The lights are an extra image, so load it only when someone wants them. */
  private async setCityLights(visible: boolean): Promise<void> {
    if (!this.material) return;
    const { uNightTexture, uCityLights } = this.material.uniforms;
    uCityLights.value = visible ? 1 : 0;
    if (!visible || uNightTexture.value) return;
    try {
      const lights = await this.loadTextureSource(TEXTURE_SOURCES.night);
      if (this.isDestroyed || uNightTexture.value) {
        lights.dispose();
        return;
      }
      uNightTexture.value = lights;
      this.invalidateFrame();
    } catch (error) {
      console.warn("Gralobe could not load the city lights:", error);
    }
  }

  private createStars(): void {
    // Guard against destroyed instance (race condition with React Strict Mode)
    if (this.isDestroyed || !this.scene) return;

    const starCount = 3000;
    const starsGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);
    const sizes = new Float32Array(starCount);
    const phases = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      const r = 300 + Math.random() * 300;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      sizes[i] = 0.5 + Math.random() * 1.5;
      phases[i] = Math.random() * Math.PI * 2;
    }

    starsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    starsGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    starsGeo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    const starsMat = new THREE.ShaderMaterial({
      vertexShader: starVertexShader,
      fragmentShader: starFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uTwinkle: { value: this.config.effects.starTwinkle ? 1 : 0 },
        uOpacity: { value: 1.0 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.stars = new THREE.Points(starsGeo, starsMat);
    this.scene.add(this.stars);
  }

  private createGUI(): void {
    // Ensure container has relative positioning for GUI
    const containerPosition = getComputedStyle(this.container).position;
    if (containerPosition === "static") {
      this.container.style.position = "relative";
    }

    console.warn("Creating GUI v6 (Two-Stage Navigation)");

    // Force-inject or Update custom styles
    let style = document.querySelector("style#gralobe-gui-style") as HTMLStyleElement;
    if (!style) {
      style = document.createElement("style");
      style.id = "gralobe-gui-style";
      document.head.appendChild(style);
    }

    style.textContent = `
        /* Root container helper */
        .gralobe-viz-container {
            position: relative;
        }

        /* 1. Main Toggle Button (Top Right) */
        .gralobe-gui-toggle {
          position: absolute !important;
          top: 12px !important;
          right: 12px !important;
          width: 32px !important;
          height: 32px !important;
          background: ${ember.panel} !important;
          border: 1px solid ${ember.line} !important;
          border-radius: 6px !important;
          color: ${ember.text} !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          cursor: pointer !important;
          z-index: 95 !important;
          backdrop-filter: blur(4px) !important;
          -webkit-backdrop-filter: blur(4px) !important;
          transition: all 0.2s ease !important;
          padding: 0 !important;
        }

        .gralobe-gui-toggle:hover {
          background: ${ember.land} !important;
          border-color: ${ember.accent} !important;
          color: ${ember.text} !important;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3) !important;
        }

        .gralobe-gui-toggle.expanded svg {
          transform: rotate(180deg) !important;
          color: ${ember.accent} !important;
        }
        
        .gralobe-gui-toggle svg {
           width: 18px !important;
           height: 18px !important;
           stroke: currentColor !important;
           transition: transform 0.3s ease !important;
        }

        /* 2. Category Toolbar (Vertical Stack beneath Toggle) */
        .gralobe-category-bar {
          position: absolute !important;
          top: 50px !important;
          right: 12px !important;
          display: flex !important;
          flex-direction: column !important;
          gap: 6px !important;
          z-index: 90 !important;
          transition: opacity 0.2s ease, transform 0.2s ease !important;
          pointer-events: none !important;
          opacity: 0 !important;
          transform: translateX(20px) !important;
        }

        .gralobe-category-bar.visible {
          pointer-events: auto !important;
          opacity: 1 !important;
          transform: translateX(0) !important;
        }

        .gralobe-category-btn {
          background: ${ember.panel} !important;
          border: 1px solid ${ember.line} !important;
          color: ${ember.text} !important;
          padding: 6px 12px !important;
          border-radius: 4px !important;
          font-family: ${uiFont} !important;
          font-size: 8px !important;
          text-align: right !important;
          cursor: pointer !important;
          backdrop-filter: blur(8px) !important;
          transition: all 0.2s ease !important;
          min-width: 80px !important;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3) !important;
        }

        .gralobe-category-btn:hover {
          background: ${ember.land} !important;
          border-color: ${ember.accent} !important;
          color: ${ember.text} !important;
          transform: translateX(-2px) !important;
        }

        .gralobe-category-btn.active {
          background: ${ember.land} !important;
          border-color: ${ember.accent} !important;
          color: ${ember.accent} !important;
          font-weight: 600 !important;
        }

        /* 3. Transient Panels (lil-gui instances) */
        .gralobe-viz-container .lil-gui.root {
          position: absolute !important;
          top: 50px !important; /* Align with top of toolbar */
          right: 100px !important; /* To the left of the toolbar */
          width: 160px !important;
          z-index: 70 !important;
          
          --background-color: ${ember.panel} !important;
          --text-color: ${ember.text} !important;
          --widget-color: ${ember.highlight} !important;
          --hover-color: rgba(255, 148, 87, 0.35) !important;
          --focus-color: ${ember.accent} !important;
          --number-color: ${ember.accent} !important;
          
          border-radius: 6px !important;
          border: 1px solid ${ember.line} !important;
          backdrop-filter: blur(12px) !important;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.6) !important;
          
          transition: opacity 0.2s ease, transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1) !important;
          opacity: 0 !important;
          pointer-events: none !important;
          transform: translateX(10px) !important;
          display: none !important; /* Hide by default */
        }

        .gralobe-viz-container .lil-gui.root.active-panel {
          opacity: 1 !important;
          pointer-events: auto !important;
          transform: translateX(0) !important;
          display: flex !important;
        }

        /* 4. Global Font Overrides */
        .gralobe-viz-container .lil-gui,
        .gralobe-viz-container .lil-gui * {
          font-size: 7px !important;
          font-family: ${uiFont} !important;
          line-height: 1.2 !important;
        }
        
        /* Hide internal titles - Ultra Aggressive & Global */
        /* Note: We need titles for sub-folders (like Atmosphere, Lighting) to be clickable/accordion */
        .gralobe-viz-container .lil-gui.root > .title {
            display: none !important;
        }
        
        /* But allow nested folders to show their title bars */
        .gralobe-viz-container .lil-gui .lil-folder > .lil-title {
            display: block !important;
            height: 20px !important;
            line-height: 20px !important;
            padding-left: 4px !important;
            font-weight: 600 !important;
            background: rgba(255, 255, 255, 0.05) !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important;
            margin-bottom: 2px !important;
            cursor: pointer !important;
        }
        
        /* Remove root padding/spacing and ensure no gaps */
        .gralobe-viz-container .lil-gui.root {
            padding: 0 !important;
            margin: 0 !important;
            gap: 0 !important;
            box-shadow: 0 4px 12px rgba(0,0,0,0.5) !important;
        }

        .gralobe-viz-container .lil-gui.root > .children {
            padding: 2px !important; /* Tiny padding for content */
            margin: 0 !important;
            gap: 1px !important; /* Strict gap control between controllers */
            display: flex !important;
            flex-direction: column !important;
        }

        /* Compact inputs */
        .gralobe-viz-container .lil-gui input[type="checkbox"] {
          width: 8px !important; height: 8px !important; margin-top: 1px !important;
        }
        .gralobe-viz-container .lil-gui input[type="text"],
        .gralobe-viz-container .lil-gui input[type="number"],
        .gralobe-viz-container .lil-gui select {
            height: 14px !important; /* Slightly more room for text */
            font-size: 8px !important; /* Readable but small */
            padding: 0 24px 0 2px !important; /* Larger margin from right controls */
            margin: 0 !important;
            line-height: 14px !important; /* Center text vertically */
            vertical-align: middle !important;
            background-position: right 2px center !important; /* If custom arrow */
            text-indent: 0 !important;
            padding-bottom: 0 !important;
        }
        
        /* Fix the display text overlay for selects */
        .gralobe-viz-container .lil-gui .lil-display {
            height: 14px !important;
            line-height: 14px !important;
            font-size: 8px !important;
            padding: 0 24px 0 4px !important; /* Larger margin from right border */
            display: block !important;
            white-space: nowrap !important;
            overflow: hidden !important;
            text-overflow: ellipsis !important;
            border-radius: 2px !important;
            max-width: 100% !important;
        }
        .gralobe-viz-container .lil-gui .controller {
            margin: 1px 0 !important; /* Tighter vertical spacing */
            min-height: 14px !important;
        }
        /* FORCE OVERFLOW VISIBLE FOR TOOLTIPS */
        .gralobe-viz-container .lil-gui .lil-controller,
        .gralobe-viz-container .lil-gui .lil-name {
            overflow: visible !important;
        }

        /* FLEX LAYOUT FOR NAME TO SUPPORT ICON */
        .gralobe-viz-container .lil-gui .lil-name {
            display: flex !important;
            align-items: center !important;
            min-height: 24px !important;
            width: 35% !important; /* Force more space for label */
        }

        /* SLIDER SPACING FIX */
        .gralobe-viz-container .lil-gui .lil-controller.lil-number .lil-widget {
            display: flex !important;
            align-items: center !important;
        }
        
        /* The slider track */
        .gralobe-viz-container .lil-gui .lil-controller.lil-number .lil-widget input[type="range"] {
            flex: 1 !important;
            margin-right: 20px !important; /* Force larger gap */
        }

        /* The number input */
        .gralobe-viz-container .lil-gui .lil-controller.lil-number .lil-widget input[type="text"],
        .gralobe-viz-container .lil-gui .lil-controller.lil-number .lil-widget input[type="number"] {
            flex: 0 0 35px !important; /* Smaller width for number */
            width: 35px !important;
            font-size: 0.9em !important;
            margin-left: 0 !important;
        }
    `;

    // 1. Cleanup existing GUI/Button/Toolbar
    this.categoryGUIs.forEach((g) => {
      g.destroy();
    });
    this.categoryGUIs = [];

    const oldBtn = this.container.querySelector(".gralobe-gui-toggle");
    if (oldBtn) oldBtn.remove();
    const oldToolbar = this.container.querySelector(".gralobe-category-bar");
    if (oldToolbar) oldToolbar.remove();

    // --- A. Main Toggle Button ---
    const toggleBtn = document.createElement("button");
    toggleBtn.className = "gralobe-gui-toggle";
    toggleBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="15 18 9 12 15 6"></polyline>
      </svg>
    `;
    toggleBtn.title = "Toggle Toolbar";
    this.container.appendChild(toggleBtn);

    // --- B. Category Toolbar Container ---
    const toolbar = document.createElement("div");
    toolbar.className = "gralobe-category-bar";
    this.container.appendChild(toolbar);

    // State
    let isToolbarOpen = false;
    let activeCategory: string | null = null;
    const categoryGUIs: { [key: string]: GUI } = {};
    const categoryBtns: { [key: string]: HTMLButtonElement } = {};

    // Helper: Close all panels
    const closeAllPanels = () => {
      Object.keys(categoryGUIs).forEach((key) => {
        categoryGUIs[key].domElement.classList.remove("active-panel");
        categoryBtns[key].classList.remove("active");
      });
      activeCategory = null;
    };

    // Helper: Toggle a specific category
    const toggleCategory = (key: string) => {
      if (activeCategory === key) {
        closeAllPanels();
      } else {
        closeAllPanels();
        activeCategory = key;
        categoryGUIs[key].domElement.classList.add("active-panel");
        categoryBtns[key].classList.add("active");
      }
    };

    // --- C. Logic: Toggle Main Toolbar ---
    const updateToolbarState = (open: boolean) => {
      isToolbarOpen = open;
      if (isToolbarOpen) {
        toolbar.classList.add("visible");
        toggleBtn.classList.add("expanded");
      } else {
        toolbar.classList.remove("visible");
        toggleBtn.classList.remove("expanded");
        closeAllPanels();
      }
    };

    toggleBtn.onclick = (e) => {
      e.stopPropagation();
      updateToolbarState(!isToolbarOpen);
    };

    // Initialize (Closed)
    updateToolbarState(false);

    // Helper: Build a Category
    const createCategory = (name: string, label: string) => {
      // 1. Button
      const btn = document.createElement("button");
      btn.className = "gralobe-category-btn";

      btn.innerText = label;
      btn.onclick = (e) => {
        e.stopPropagation();
        toggleCategory(name);
      };
      toolbar.appendChild(btn);
      categoryBtns[name] = btn;

      // 2. GUI Panel
      // Pass empty title so even if removal fails, no text shows
      const gui = new GUI({ container: this.container, title: "" });
      this.categoryGUIs.push(gui);
      gui.domElement.classList.add("root");

      // Programmatically hiding the title bar to prevent "double toggling"
      // The sidebar buttons already act as the toggle.
      // Robust removal: Try class selector, then fallback to first child
      const titleEl = gui.domElement.querySelector(".title");
      if (titleEl) {
        titleEl.remove();
      } else if (gui.domElement.children.length > 0) {
        // Fallback: lil-gui typically puts title as first child
        // Check if first child is NOT the .children container
        const firstChild = gui.domElement.children[0];
        if (!firstChild.classList.contains("children")) {
          firstChild.remove();
        }
      }

      categoryGUIs[name] = gui;

      return gui;
    };

    // 1. Theme
    const textureFolder = createCategory("texture", "Texture");
    const textureCtrl = textureFolder
      .add(this.config, "texture", TEXTURE_PRESETS)
      .name("Theme")
      .onChange((v: any) => this.setTexture(v));
    this.addTooltip(
      textureCtrl,
      "<b>Visual Theme</b><br><br>Change the base texture of the globe. Options include satellite imagery, natural earth, dark mode (lights), and more.",
    );

    // 2. Navigation
    const navGUI = createCategory("nav", "Navigation");
    const toGlobeCtrl = navGUI.add({ toGlobe: () => this.toGlobe() }, "toGlobe").name("→ Globe");
    const toFlatCtrl = navGUI.add({ toFlat: () => this.toFlat() }, "toFlat").name("→ Flat");
    const morphCtrl = navGUI
      .add({ morph: this.morph }, "morph", 0, 1)
      .name("Morph")
      .listen()
      .onChange((v: number) => this.setMorph(v));

    this.addTooltip(
      toGlobeCtrl,
      "<b>Switch to Globe View</b><br><br>Smoothly animate to the 3D spherical view.",
    );
    this.addTooltip(
      toFlatCtrl,
      "<b>Switch to Map View</b><br><br>Smoothly flatten the globe into a 2D map projection.",
    );
    this.addTooltip(
      morphCtrl,
      "<b>Projection Morph</b><br><br>Manually control the transition between Globe (1) and Flat Map (0).",
    );

    // 3. Stats
    const statsGUI = createCategory("stats", "Data");
    this.statsGUIFolder = statsGUI;

    // Determine initial ID (handle custom object vs string)
    const initialStatId =
      typeof this.config.statistic === "string"
        ? this.config.statistic
        : this.config.statistic.definition.id;

    this.metricState.stat = initialStatId;
    this.metricCtrl = statsGUI
      .add(this.metricState, "stat", Object.keys(BUILT_IN_STATISTICS))
      .name("Metric")
      .onChange((id: string) => this.selectMetric(id));
    this.addTooltip(
      this.metricCtrl,
      "<b>Data Metric</b><br><br>Select the statistical dataset to visualize on the globe. " +
        "Metrics with historical data also reveal a Year dropdown right below.",
    );

    // Reveal the Year dropdown here too, if a time series is already loaded
    // for the initial metric (e.g. via setTimeSeriesOptions before the GUI existed).
    this.rebuildYearControl();

    // 4. Effects
    const fxGUI = createCategory("fx", "Effects");
    const fx = this.config.effects!;

    // A. Atmosphere
    const atmosFolder = fxGUI.addFolder("Atmosphere");
    const atmosCtrl = atmosFolder.add(fx, "atmosphere").onChange((v: boolean) => {
      if (this.material) this.material.uniforms.uAtmosphereIntensity.value = v ? 1 : 0;
    });
    const cloudsCtrl = atmosFolder.add(fx, "clouds").onChange((v: boolean) => {
      if (this.material) this.material.uniforms.uClouds.value = v ? 1 : 0;
    });

    this.addTooltip(
      atmosCtrl,
      "<b>Atmosphere Glow</b><br><br>Toggle the outer atmospheric glow effect.",
    );
    this.addTooltip(cloudsCtrl, "<b>Cloud Layer</b><br><br>Toggle the moving cloud layer.");
    // ... add tooltips for other atmos controls if needed ...

    atmosFolder
      .add(fx, "cloudSpeed", 0, 5)
      .name("Cloud Speed")
      .onChange((v: number) => {
        if (this.material) this.material.uniforms.uCloudSpeed.value = v;
      });
    atmosFolder
      .add(fx, "cloudOpacity", 0, 1)
      .name("Cloud Opacity")
      .onChange((v: number) => {
        if (this.material) this.material.uniforms.uCloudOpacity.value = v;
      });
    atmosFolder
      .add(fx, "aurora")
      .name("Aurora")
      .onChange((v: boolean) => {
        if (this.material) this.material.uniforms.uAurora.value = v ? 1 : 0;
      });
    atmosFolder.add(fx, "starTwinkle").name("Star Twinkle"); // Handled in animate()
    atmosFolder.close();

    // B. Lighting
    const lightFolder = fxGUI.addFolder("Lighting");
    lightFolder
      .add(fx, "cityLights")
      .name("City Lights")
      .onChange((v: boolean) => {
        void this.setCityLights(v);
      });
    lightFolder
      .add(fx, "oceanSpecular")
      .name("Ocean Specular")
      .onChange((v: boolean) => {
        if (this.material) this.material.uniforms.uOceanSpecular.value = v ? 1 : 0;
      });
    lightFolder.close();

    // C. Grid
    const gridFolder = fxGUI.addFolder("Grid System");
    gridFolder
      .add(fx, "gridLines")
      .name("Enable Grid")
      .onChange((v: boolean) => {
        if (this.material) this.material.uniforms.uGridLines.value = v ? 1 : 0;
      });
    gridFolder
      .add(fx, "gridOpacity", 0, 1)
      .name("Opacity")
      .onChange((v: number) => {
        if (this.material) this.material.uniforms.uGridOpacity.value = v;
      });
    gridFolder.close();

    // Helper: Accordion logic (one folder open at a time)
    const setupAccordion = (folders: GUI[]) => {
      folders.forEach((folder) => {
        const originalOpen = folder.open;
        // Override open() to auto-close others
        folder.open = function (this: GUI) {
          originalOpen.apply(this);
          folders.forEach((f) => {
            if (f !== this) f.close();
          });
          return this;
        };
      });
    };

    // D. Special Modes
    const specialFolder = fxGUI.addFolder("Special Modes");
    specialFolder
      .add(fx, "hologramMode")
      .name("Hologram")
      .onChange((v: boolean) => {
        if (this.material) this.material.uniforms.uHologram.value = v ? 1 : 0;
      });
    specialFolder
      .add(fx, "vintageMode")
      .name("Vintage")
      .onChange((v: boolean) => {
        if (this.material) this.material.uniforms.uVintage.value = v ? 1 : 0;
      });
    // ... other special modes ...
    specialFolder
      .add(fx, "thermalMode")
      .name("Thermal")
      .onChange((v: boolean) => {
        if (this.material) this.material.uniforms.uThermal.value = v ? 1 : 0;
      });
    specialFolder
      .add(fx, "blueprintMode")
      .name("Blueprint")
      .onChange((v: boolean) => {
        if (this.material) this.material.uniforms.uBlueprint.value = v ? 1 : 0;
      });
    specialFolder
      .add(fx, "glowPulse")
      .name("Glow Pulse")
      .onChange((v: boolean) => {
        if (this.material) this.material.uniforms.uGlowPulse.value = v ? 1 : 0;
      });
    specialFolder.close();

    // Apply accordion to Effects sub-folders
    setupAccordion([atmosFolder, lightFolder, gridFolder, specialFolder]);

    // 5. Settings
    const settingsGUI = createCategory("settings", "Settings");
    const labelsCtrl = settingsGUI
      .add(this.config, "labels", ["none", "minimal", "all", "data"])
      .onChange((v: any) => this.setLabels(v));

    this.addTooltip(
      labelsCtrl,
      "<b>Label Visibility</b><br><br>Control which labels are shown.<br>• <b>none</b>: No labels<br>• <b>minimal</b>: Top 7 major countries<br>• <b>all</b>: All countries<br>• <b>data</b>: Only entities with active data",
    );

    const radiusCtrl = settingsGUI
      .add(this.config, "pointRadius", 50, 500)
      .name("Point Radius")
      .onChange(() => {
        // Refresh data to apply new radius
        if (this.urbanPoints) {
          this.setUrbanData(this.urbanPoints);
        } else if (this.currentValues && this.currentDefinition) {
          this.paintValues(this.currentValues, this.currentDefinition);
        }
      });

    this.addTooltip(
      radiusCtrl,
      "<b>Synthetic Geometry Radius</b><br><br>" +
        "If our data consists of point locations (like cities) without defined 2D borders, " +
        "we generate synthetic circular boundaries for them.<br><br>" +
        "This control scales the size (in km) of these generated circles. " +
        "Larger values make small cities more visible on the global map.",
    );
    settingsGUI
      .add(this.config, "extrudeHeight", 0, 2)
      .name("Extrude")
      .onChange((v: number) => {
        if (this.material) this.material.uniforms.uExtrudeRaw.value = v;
      });

    settingsGUI.add(this.config, "autoRotate").name("Auto Rotate");
    settingsGUI
      .add({ screenshot: () => this.screenshot({ width: 1920, height: 1080 }) }, "screenshot")
      .name("Screenshot");

    settingsGUI
      .add(this.config, "enableShortcuts")
      .name("Keyboard Shortcuts")
      .onChange((v: boolean) => {
        this.toolbar?.setShortcutsEnabled(v);
      });

    // 6. Hover Settings
    const hoverGUI = createCategory("hover", "Hover Info");

    const hoverEnabledCtrl = hoverGUI.add(this.config.hover!, "enabled").name("Enable Hover");

    this.addTooltip(
      hoverEnabledCtrl,
      "<b>Hover Information</b><br><br>Show a tooltip with feature information when hovering over countries or regions.",
    );

    const hoverMinZoomCtrl = hoverGUI
      .add(this.config.hover!, "minZoom", 0, 1)
      .name("Min Zoom Level")
      .step(0.1);

    this.addTooltip(
      hoverMinZoomCtrl,
      "<b>Minimum Zoom Level</b><br><br>Only show hover information when zoomed in past this level.<br>• <b>0</b>: Always show<br>• <b>1</b>: Only when very close",
    );

    const hoverShowValueCtrl = hoverGUI.add(this.config.hover!, "showValue").name("Show Value");

    this.addTooltip(
      hoverShowValueCtrl,
      "<b>Show Value</b><br><br>Display the data value in the hover tooltip (if available for the current statistic).",
    );
  }

  private handleResize = (): void => {
    if (this.isDestroyed) return;

    const width = this.config.width || this.container.clientWidth;
    const height = this.config.height || this.container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.countryLabels?.resize(width, height);
    this.invalidateFrame();
  };

  private handleFullscreenChange = (): void => {
    if (this.isDestroyed) return;
    this.toolbar?.updateFullscreenIcon(this.isFullscreen());
    // Resize after fullscreen change
    setTimeout(() => this.handleResize(), 50);
  };

  private animate = (): void => {
    if (this.isDestroyed) return;

    this.animationId = requestAnimationFrame(this.animate);

    if (this.config.initialGlobeFocus) {
      // OrbitControls maps a drag of one canvas height to a full revolution.
      // Match the angular motion to the visible surface at the current zoom.
      this.controls.minDistance = this.morph === 1 ? SPHERE_RADIUS + 2 : 2;
      const gap = Math.max(2, this.controls.getDistance() - SPHERE_RADIUS);
      const halfFov = THREE.MathUtils.degToRad(this.camera.fov / 2);
      this.controls.rotateSpeed = Math.min(
        1,
        (gap * Math.tan(halfFov)) / (Math.PI * SPHERE_RADIUS),
      );
    }
    this.controls.update();

    // Keep controls and damping live every frame. Spare a stationary gallery
    // card the label projection and WebGL pass while its neighbours move.
    const now = performance.now();
    const fps = this.config.idleFrameRate;
    if (fps > 0) {
      const opacity = this.material?.uniforms.uDataOpacity.value;
      if (
        now < this.nextIdleFrame &&
        !this.config.autoRotate &&
        !this.timelinePlaying &&
        !this.exporter?.getIsRecording() &&
        !this.markerLayer &&
        this.morph === this.lastDrawnMorph &&
        opacity === this.lastDrawnOpacity
      )
        return;
      this.nextIdleFrame = now + 1000 / fps;
      this.lastDrawnMorph = this.morph;
      this.lastDrawnOpacity = opacity;
    }

    const time = now * 0.001;
    if (this.material) this.material.uniforms.uTime.value = time;
    if (this.stars) {
      (this.stars.material as THREE.ShaderMaterial).uniforms.uTime.value = time;
    }

    // Auto rotation
    // Hold still during a camera move, which aims at where a country is now.
    const elapsed = Math.min(0.1, time - this.lastTurn);
    this.lastTurn = time;
    if (this.config.autoRotate && this.globe && !this.cameraFlight) {
      const turn = THREE.MathUtils.degToRad(this.config.autoRotateSpeed ?? 7);
      this.globe.rotation.y += turn * elapsed * this.morph;
    }

    // Update labels
    this.countryLabels?.update();

    // Update markers
    this.markerLayer?.update(time);

    this.renderer.render(this.scene, this.camera);
    // The browser empties the canvas after this frame, so copy it now.
    this.exporter?.updateVideoFrame();
    this.countryLabels?.render(this.scene, this.camera);
    if (this.globe) this.countryHighlight?.render(this.camera, this.globe, this.morph);
  };

  // Public API Implementation

  private cancelNavigation(): void {
    this.cameraFlight?.kill();
    this.cameraFlight = null;
    gsap.killTweensOf(this);
    gsap.killTweensOf([this.camera.position, this.camera.up, this.controls.target]);
    if (this.globe) gsap.killTweensOf([this.globe.rotation, this.globe.quaternion]);
    if (this.atmosphere) gsap.killTweensOf(this.atmosphere.rotation);
  }

  async highlight(country: string, options: HighlightOptions = {}): Promise<void> {
    const region = this.findRegion(country);
    this.stopTour();
    await this.showHighlight(region, options);
  }

  clearHighlight(): void {
    this.stopTour();
    this.countryHighlight?.hide();
  }

  async focusCountry(country: string, options: FocusOptions = {}): Promise<void> {
    const region = this.findRegion(country);
    this.stopTour();
    await this.flyTo(region, options);
  }

  async tour(countries: string[], options: TourOptions = {}): Promise<void> {
    // Look up every stop first, so a typo fails before the tour sets off.
    const stops = countries.map((country) => this.findRegion(country));
    this.stopTour();
    const request = this.tourRequest;
    const { hold = 1800, loop = false, labels = true, onStop, ...style } = options;
    do {
      for (const [index, stop] of stops.entries()) {
        onStop?.(stop.name, index);
        await this.showHighlight(stop, { ...style, label: labels ? undefined : false });
        if (request !== this.tourRequest) return;
        await this.pauseTour(hold);
        if (request !== this.tourRequest) return;
      }
    } while (loop && stops.length > 0);
  }

  stopTour(): void {
    this.tourRequest++;
    this.endTourPause?.();
  }

  private pauseTour(milliseconds: number): Promise<void> {
    return new Promise((resolve) => {
      const timer = setTimeout(() => this.endTourPause?.(), milliseconds);
      this.endTourPause = () => {
        clearTimeout(timer);
        this.endTourPause = null;
        resolve();
      };
    });
  }

  /** Dragging or zooming takes over from a tour or camera move. */
  private yieldToVisitor = (): void => {
    this.stopTour();
    this.flightRequest++;
    if (!this.cameraFlight) return;
    this.cameraFlight.kill();
    this.cameraFlight = null;
    gsap.killTweensOf([this.camera.position, this.controls.target]);
  };

  private findRegion(country: string): Region {
    const region = this.choropleth?.getRegion(country);
    if (!region) {
      throw new Error(
        `Gralobe found no "${country}" on this map. Await globe.ready first, then use a country code or a name from the map.`,
      );
    }
    return region;
  }

  private async showHighlight(region: Region, options: HighlightOptions): Promise<void> {
    const { color = "#ff9f2e", dim = 0.8, label, focus = true } = options;
    this.countryHighlight?.show(region, { color, dim, label: label ?? region.name });
    if (focus) await this.flyTo(region, options);
  }

  private async flyTo(region: Region, { zoom = 1, duration = 1300 }: FocusOptions): Promise<void> {
    const request = ++this.flightRequest;
    // Let the map finish unfolding. Two moves at once would leave it halfway.
    while (gsap.getTweensOf(this).length > 0) {
      await new Promise(requestAnimationFrame);
      if (this.isDestroyed || request !== this.flightRequest) return;
    }
    if (!this.globe) return;
    this.zoomedFeatureId = null;
    this.countryProfile?.hide();
    const seconds = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : Math.max(0, duration) / 1000;
    const closeness = THREE.MathUtils.clamp(zoom || 1, 0.25, 10);
    const flight =
      this.morph < 0.5
        ? this.fitCameraToBoundsFlat(this.surroundings(region.bounds, closeness), seconds)
        : this.orbitCameraTo(region.point, closeness, seconds);
    if (seconds === 0) {
      flight.progress(1);
      return;
    }
    this.cameraFlight = flight;
    await new Promise<void>((resolve) => {
      flight.eventCallback("onComplete", resolve).eventCallback("onInterrupt", resolve);
    });
    if (this.cameraFlight === flight) this.cameraFlight = null;
  }

  /** Widen a country's bounds so the flat map keeps its neighbors in view. */
  private surroundings([west, south, east, north]: Region["bounds"], zoom: number) {
    const halfWidth = Math.max(((east - west) * 0.9) / zoom, 40 / zoom);
    const halfHeight = Math.max(((north - south) * 0.9) / zoom, 20 / zoom);
    const lon = (west + east) / 2;
    const lat = (south + north) / 2;
    return [
      Math.max(-180, lon - halfWidth),
      Math.max(-90, lat - halfHeight),
      Math.min(180, lon + halfWidth),
      Math.min(90, lat + halfHeight),
    ] as Region["bounds"];
  }

  /**
   * Move along the globe to look straight down at a point. A straight line
   * between two camera positions would cut through the globe.
   */
  private orbitCameraTo([lon, lat]: [number, number], zoom: number, seconds: number) {
    this.cancelNavigation();
    const latRad = THREE.MathUtils.degToRad(lat);
    const lonRad = THREE.MathUtils.degToRad(lon);
    const direction = new THREE.Vector3(
      Math.cos(latRad) * Math.sin(lonRad),
      Math.sin(latRad),
      Math.cos(latRad) * Math.cos(lonRad),
    ).applyQuaternion(this.globe!.quaternion);

    // At zoom 1 the globe fills 72% of the shorter side.
    const halfView = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const apparent = Math.atan(0.72 * halfView * Math.min(1, this.camera.aspect));
    const wholeGlobe = SPHERE_RADIUS / Math.sin(apparent);
    const distance = Math.min(
      this.controls.maxDistance,
      SPHERE_RADIUS + (wholeGlobe - SPHERE_RADIUS) / zoom,
    );

    const from = new THREE.Spherical().setFromVector3(this.camera.position);
    const to = new THREE.Spherical().setFromVector3(direction);
    const turn = THREE.MathUtils.euclideanModulo(to.theta - from.theta + Math.PI, 2 * Math.PI);
    const eastward = turn - Math.PI;
    const target = this.controls.target.clone();
    const position = new THREE.Spherical();
    const progress = { value: 0 };
    return gsap.to(progress, {
      value: 1,
      duration: seconds,
      ease: "power2.inOut",
      onUpdate: () => {
        const t = progress.value;
        position.set(
          THREE.MathUtils.lerp(from.radius, distance, t),
          THREE.MathUtils.lerp(from.phi, to.phi, t),
          from.theta + eastward * t,
        );
        this.camera.position.setFromSpherical(position.makeSafe());
        this.controls.target.copy(target).multiplyScalar(1 - t);
        this.invalidateFrame();
      },
    });
  }

  toGlobe(focus?: [number, number]): void {
    this.cancelNavigation();
    // A projection toggle supersedes any double-click country zoom.
    this.zoomedFeatureId = null;
    this.countryProfile?.hide();

    // Unlock controls
    this.controls.enabled = true;
    this.controls.enableRotate = true;
    this.controls.minAzimuthAngle = -Infinity;
    this.controls.maxAzimuthAngle = Infinity;
    this.controls.minPolarAngle = 0;
    this.controls.maxPolarAngle = Math.PI;

    // Restore Globe Navigation defaults
    this.controls.screenSpacePanning = false;
    this.controls.touches.ONE = THREE.TOUCH.ROTATE;
    this.controls.mouseButtons = {
      LEFT: THREE.MOUSE.ROTATE,
      MIDDLE: THREE.MOUSE.DOLLY,
      RIGHT: THREE.MOUSE.PAN,
    };

    // Calculate rotation to center the active region
    let targetRotationY = 0;
    const bounds = this.choropleth?.getBounds();
    if (bounds) {
      const [minLon, _, maxLon, __] = bounds;
      // Center of the visible region
      const centerLon = (minLon + maxLon) / 2;
      // Rotate the globe so the center longitude faces the camera (Z-axis is view)
      // Assuming standard mapping: -Lon brings it to center
      targetRotationY = -centerLon * (Math.PI / 180);
    }

    gsap.to(this, {
      morph: 1,
      duration: 2.5,
      ease: "power2.inOut",
      onUpdate: () => {
        if (this.material) {
          this.material.uniforms.uMorph.value = this.morph;
        }
        if (this.atmosphere) {
          (this.atmosphere.material as THREE.ShaderMaterial).uniforms.uMorph.value = this.morph;
        }
        this.countryLabels?.setMorph(this.morph);
        this.markerLayer?.setMorph(this.morph);
        this.config.onViewChange?.("globe", this.morph);
      },
      onComplete: () => {
        if (this.isDestroyed) return;
        if (focus) this.fitCameraToPointGlobe(focus, 1.3);
        else if (this.config.initialGlobeFocus) this.focusRegion(1.3);
      },
    });

    // Reset Camera Position to standard distance
    gsap.to(this.camera.position, {
      x: 0,
      y: 0,
      z: 200,
      duration: 2.5,
      ease: "power2.inOut",
    });

    // Reset Controls Target to world center
    gsap.to(this.controls.target, {
      x: 0,
      y: 0,
      z: 0,
      duration: 2.5,
      ease: "power2.inOut",
      onUpdate: () => {
        this.controls.update();
      },
    });

    // Rotate Globe to face the region
    if (this.globe) {
      gsap.to(this.globe.rotation, {
        y: targetRotationY,
        x: 0,
        z: 0,
        duration: 2.5,
        ease: "power2.inOut",
      });
    }

    // Restore space elements
    if (this.stars) {
      gsap.to((this.stars.material as THREE.ShaderMaterial).uniforms.uOpacity, {
        value: 1,
        duration: 1.0,
      });
    }
    if (this.atmosphere) {
      gsap.to((this.atmosphere.material as THREE.ShaderMaterial).uniforms.uOpacity, {
        value: 1,
        duration: 1.0,
      });
    }

    // Update toolbar icon
    this.toolbar?.updateProjectionIcon(true);
  }

  toFlat(): void {
    this.cancelNavigation();
    this.countryProfile?.hide();
    // A projection toggle supersedes any double-click country zoom (this is
    // also called by resetCountryZoom() itself, where it's already null).
    this.zoomedFeatureId = null;

    // 1. Get Bounds from Choropleth (if region-specific)
    const bounds = this.choropleth?.getBounds();

    // Map dimensions (World)
    const worldWidth = Math.PI * 2 * SPHERE_RADIUS;
    const worldHeight = Math.PI * SPHERE_RADIUS;

    let targetX = 0;
    let targetY = 0;
    let fitWidth = worldWidth;
    let fitHeight = worldHeight;

    if (bounds) {
      const [minLon, minLat, maxLon, maxLat] = bounds;

      // Convert to Map Coordinates
      // Lon (-180 to 180) -> X (-width/2 to width/2)
      // Lat (-90 to 90) -> Y (-height/2 to height/2)
      const minX = (minLon / 180) * (worldWidth / 2);
      const maxX = (maxLon / 180) * (worldWidth / 2);
      const minY = (minLat / 90) * (worldHeight / 2);
      const maxY = (maxLat / 90) * (worldHeight / 2);

      targetX = (minX + maxX) / 2;
      targetY = (minY + maxY) / 2;
      fitWidth = (maxX - minX) * 1.2; // Add 20% padding
      fitHeight = (maxY - minY) * 1.2;
    }

    // Camera FOV calculation
    const fovRad = (this.camera.fov * Math.PI) / 180;
    const aspect = this.camera.aspect;

    // Distance to fit height
    const distFitHeight = fitHeight / 2 / Math.tan(fovRad / 2);

    // Distance to fit width
    const distFitWidth = fitWidth / (2 * Math.tan(fovRad / 2) * aspect);

    // Pick minimum distance to ensuring coverage (or fit if it's a region?)
    // If it's a region, we want to FIT it (see all of it).
    // If it's the world, we want to COVER it (no black bars).
    // But usually for stats, we want to see everything.
    // "Cover" logic (used previously) zooms in. "Fit" logic zooms out.
    // Let's use FIT for regions, COVER for world?
    // Actually, "Constrain the 2d version... to only available places" calls for FIT.
    // So let's use MAX distance to ensure the whole region fits.
    const fitZ = Math.max(distFitHeight, distFitWidth);

    // Disable controls during animation
    this.controls.enabled = false;

    // Animate Morph
    gsap.to(this, {
      morph: 0,
      duration: 2.0,
      ease: "power3.inOut",
      onUpdate: () => {
        if (this.material) {
          this.material.uniforms.uMorph.value = this.morph;
        }
        if (this.atmosphere) {
          (this.atmosphere.material as THREE.ShaderMaterial).uniforms.uMorph.value = this.morph;
        }
        this.countryLabels?.setMorph(this.morph);
        this.markerLayer?.setMorph(this.morph);
        this.config.onViewChange?.("flat", this.morph);
      },
      onComplete: () => {
        // Re-enable and lock controls to 2D view
        this.controls.enabled = true;
        this.controls.enableRotate = false;
        this.controls.enableZoom = true;
        this.controls.enablePan = true;

        // Strict Constraints for Front View
        this.controls.minAzimuthAngle = 0;
        this.controls.maxAzimuthAngle = 0;
        this.controls.minPolarAngle = Math.PI / 2;
        this.controls.maxPolarAngle = Math.PI / 2;

        this.controls.target.set(targetX, targetY, 0);
        this.controls.update();
      },
    });

    // Reset rotation
    if (this.globe) {
      gsap.to(this.globe.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 2.0,
        ease: "power3.inOut",
      });
    }
    if (this.atmosphere) {
      gsap.to(this.atmosphere.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 2.0,
        ease: "power3.inOut",
      });
    }

    // Animate Camera Position & Target
    gsap.to(this.camera.position, {
      x: targetX,
      y: targetY,
      z: fitZ,
      duration: 2.0,
      ease: "power3.inOut",
    });

    gsap.to(this.controls.target, {
      x: targetX,
      y: targetY,
      z: 0,
      duration: 2.0,
      ease: "power3.inOut",
    });

    gsap.to(this.camera.up, {
      x: 0,
      y: 1,
      z: 0,
      duration: 2.0,
      ease: "power3.inOut",
    });

    // Setup Flat Map Navigation
    this.controls.screenSpacePanning = true;
    this.controls.touches.ONE = THREE.TOUCH.PAN;
    this.controls.mouseButtons = {
      LEFT: THREE.MOUSE.PAN,
      MIDDLE: THREE.MOUSE.DOLLY,
      RIGHT: THREE.MOUSE.ROTATE,
    };

    // Fade out space elements
    if (this.stars) {
      gsap.to((this.stars.material as THREE.ShaderMaterial).uniforms.uOpacity, {
        value: 0,
        duration: 1.0,
      });
    }
    if (this.atmosphere) {
      gsap.to((this.atmosphere.material as THREE.ShaderMaterial).uniforms.uOpacity, {
        value: 0,
        duration: 1.0,
      });
    }

    // Update toolbar icon
    this.toolbar?.updateProjectionIcon(false);
  }

  /**
   * Setup mouse interactions (Click to Zoom, Hover, etc.)
   */
  private setupInteraction(): void {
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const planeIntersect = new THREE.Vector3();

    let isDragging = false;
    const mouseDownPosition = new THREE.Vector2();

    // Create hover tooltip
    this.createHoverTooltip();

    // Track dragging to distinguish from clicking
    this.renderer.domElement.addEventListener("mousedown", (event) => {
      isDragging = false;
      mouseDownPosition.set(event.clientX, event.clientY);
    });

    // Handle mouse move for both drag tracking and hover
    this.renderer.domElement.addEventListener("mousemove", (event) => {
      if (
        Math.hypot(event.clientX - mouseDownPosition.x, event.clientY - mouseDownPosition.y) > 5
      ) {
        isDragging = true;
      }

      // While dragging, the map moves under the pointer. Avoid unnecessary
      // polygon tests and tooltip layouts until the pointer is free again.
      if (isDragging && event.buttons) {
        this.hideHoverTooltip();
        return;
      }
      if (this.config.hover?.enabled) {
        this.handleHover(event, raycaster, mouse, plane, planeIntersect);
      }
    });

    // Hide tooltip when mouse leaves canvas
    this.renderer.domElement.addEventListener("mouseleave", () => {
      this.hideHoverTooltip();
    });

    // Handle Click (Zoom In)
    this.renderer.domElement.addEventListener("click", (event) => {
      if (gsap.getTweensOf(this).length > 0) return;
      // If drag occurred or long press, ignore
      if (isDragging) return;

      // Calculate mouse position
      const rect = this.renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      // Identify which country/region (if any) was clicked, in either projection
      this.handleFeatureClick(mouse, raycaster, plane, planeIntersect);

      // Only handle interaction in Flat mode
      if (this.morph < 0.1) {
        raycaster.setFromCamera(mouse, this.camera);

        // Raycast against the mathematical plane at Z=0 (where the map is)
        raycaster.ray.intersectPlane(plane, planeIntersect);

        if (planeIntersect) {
          // Check bounds (Map Width/Height from shader)
          const mapLimitX = Math.PI * SPHERE_RADIUS;
          const mapLimitY = (Math.PI * SPHERE_RADIUS) / 2;

          if (Math.abs(planeIntersect.x) <= mapLimitX && Math.abs(planeIntersect.y) <= mapLimitY) {
            // Valid Map Click: Zoom to Point
            this.cancelNavigation();
            const targetZ = 50; // Close zoom level

            // Animate Target (Pan to point)
            gsap.to(this.controls.target, {
              x: planeIntersect.x,
              y: planeIntersect.y,
              z: 0,
              duration: 1.5,
              ease: "power2.inOut",
            });

            // Animate Camera (Zoom In)
            gsap.to(this.camera.position, {
              x: planeIntersect.x,
              y: planeIntersect.y,
              z: targetZ,
              duration: 1.5,
              ease: "power2.inOut",
            });
          }
        }
      }
    });

    // Handle Double-Click (zoom into the country under the cursor; a second
    // double-click, anywhere, reverts to the default view).
    this.renderer.domElement.addEventListener("dblclick", (event) => {
      event.preventDefault();
      if (gsap.getTweensOf(this).length > 0) return;

      if (this.zoomedFeatureId) {
        this.resetCountryZoom();
        return;
      }

      const latLon = this.latLonFromEvent(event, raycaster, mouse, plane, planeIntersect);
      if (!latLon) return;

      const feature = this.findFeatureAtLatLon(latLon.lat, latLon.lon);
      const featureId = feature?.id || feature?.properties?.id;
      if (!featureId) return;

      this.zoomToCountry(featureId);
    });
  }

  /**
   * Zoom the camera in to fit a single country/region, in either flat or
   * globe mode. Hover keeps working normally at any zoom level since
   * `handleHover`/`latLonFromEvent` don't depend on camera distance.
   */
  private zoomToCountry(featureId: string): void {
    if (!this.choropleth) return;

    if (this.morph < 0.5) {
      const bounds = this.choropleth.getFeatureBounds(featureId);
      if (!bounds) return;
      this.zoomedFeatureId = featureId;
      this.fitCameraToBoundsFlat(bounds, 1.3);
    } else {
      const centroid = this.choropleth.getFeatureCentroid(featureId);
      if (!centroid) return;
      this.zoomedFeatureId = featureId;
      this.fitCameraToPointGlobe(centroid, 1.3);
    }

    this.showCountryProfile(featureId);
  }

  /** Revert from a double-click country zoom back to the default full view. */
  private resetCountryZoom(): void {
    this.zoomedFeatureId = null;
    this.countryProfile?.hide();

    if (this.morph < 0.5) {
      // Re-fit the whole map/region, same as the initial flat-view framing.
      this.toFlat();
    } else {
      gsap.to(this.camera.position, { x: 0, y: 0, z: 200, duration: 1.3, ease: "power2.inOut" });
      gsap.to(this.controls.target, { x: 0, y: 0, z: 0, duration: 1.3, ease: "power2.inOut" });
    }
  }

  /**
   * Build and display the profile panel for one country: every loaded metric
   * at the selected year, each with its trend sparkline and world rank.
   */
  private showCountryProfile(featureId: string): void {
    if (this.isDestroyed) return;

    const name = this.choropleth?.getFeatureName(featureId) ?? featureId;
    const year = this.timelineSteps[this.timelineIndex] ?? "";
    const metrics = this.buildProfileMetrics(featureId);

    if (!this.countryProfile) {
      this.countryProfile = new CountryProfile(this.container, {
        // Closing the panel also drops the zoom, so the two never disagree.
        onClose: () => this.resetCountryZoom(),
      });
    }
    this.countryProfile.show(name, year, metrics);
  }

  /** Re-render the profile panel in place when the year or metric changes. */
  private refreshCountryProfile(): void {
    if (this.zoomedFeatureId && this.countryProfile?.isVisible()) {
      this.showCountryProfile(this.zoomedFeatureId);
    }
  }

  /**
   * For each loaded time series, pull this country's value at the selected
   * year, rank it against every other country that reported that year, and
   * collect its full trend for the sparkline.
   *
   * Falls back to the single active statistic when no time series is loaded,
   * so the panel still says something useful in plain-statistic mode.
   */
  private buildProfileMetrics(featureId: string): ProfileMetric[] {
    const seriesMap = this.timelineData
      ? (this.timelineSeriesOptions ?? { [this.timelineData.definition.id]: this.timelineData })
      : null;

    if (!seriesMap) {
      // Plain statistic mode: no history to chart, but still show the value.
      if (!this.currentValues || !this.currentStatistic) return [];
      const definition = this.currentDefinition;
      const value = this.currentValues[featureId];
      const entries = Object.values(this.currentValues).filter((v) => Number.isFinite(v));
      return [
        {
          id: this.currentStatistic,
          name: definition?.name ?? this.currentStatistic,
          formatted: value === undefined ? null : this.formatWithDefinition(value, definition),
          rank: value === undefined ? null : entries.filter((v) => v > value).length + 1,
          total: entries.length,
          series: [],
          trend: null,
          isActive: true,
        },
      ];
    }

    const selectedYear = this.timelineSteps[this.timelineIndex];

    return Object.entries(seriesMap).map(([id, data]) => {
      const years = Object.keys(data.frames).sort((a, b) => {
        const na = Number(a);
        const nb = Number(b);
        if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
        return a.localeCompare(b);
      });

      const frameValues = (year: string): Record<string, number> => {
        const raw = data.frames[year];
        return raw instanceof Map ? Object.fromEntries(raw) : (raw ?? {});
      };

      // Trend across every year this metric has data for.
      const series: Array<number | null> = [];
      years.forEach((year) => {
        const v = frameValues(year)[featureId];
        series.push(v !== undefined && Number.isFinite(v) ? v : null);
      });

      // Value + rank at the year currently selected. Metrics whose year
      // coverage differs (e.g. health spending starts in 2000) simply have
      // no value here, and render as "no data" rather than guessing.
      const atSelected = selectedYear ? frameValues(selectedYear) : {};
      const value = atSelected[featureId];

      // Direction of change at the selected year vs. this metric's own
      // previous data point (which may not be the previous timeline step,
      // since coverage differs per metric).
      let trend: ProfileMetric["trend"] = null;
      const selectedPos = selectedYear ? years.indexOf(selectedYear) : -1;
      if (value !== undefined && Number.isFinite(value) && selectedPos >= 0) {
        const valueAt = (i: number): number | undefined => {
          const v = frameValues(years[i])[featureId];
          return v !== undefined && Number.isFinite(v) ? v : undefined;
        };
        const direction = (delta: number): ProfileMetric["trend"] =>
          Math.abs(delta) < 1e-9 ? "flat" : delta > 0 ? "up" : "down";

        // Prefer the change since the previous data point...
        for (let i = selectedPos - 1; i >= 0; i--) {
          const prev = valueAt(i);
          if (prev !== undefined) {
            trend = direction(value - prev);
            break;
          }
        }
        // ...but on the first year there is nothing behind it, so colour by
        // where the series goes next rather than leaving it neutral.
        if (trend === null) {
          for (let i = selectedPos + 1; i < years.length; i++) {
            const next = valueAt(i);
            if (next !== undefined) {
              trend = direction(next - value);
              break;
            }
          }
        }
      }
      const peers = Object.values(atSelected).filter((v) => Number.isFinite(v));
      const rank =
        value === undefined || !Number.isFinite(value)
          ? null
          : peers.filter((v) => v > value).length + 1;

      return {
        id,
        name: data.definition.name,
        formatted:
          value === undefined || !Number.isFinite(value)
            ? null
            : this.formatWithDefinition(value, data.definition),
        rank,
        total: peers.length,
        series,
        trend,
        isActive: id === this.currentStatistic,
      };
    });
  }

  // --- Chart view (line / bar comparison of picked countries) --------------

  /** Open the chart overlay, creating it on first use. */
  showChart(): void {
    if (this.isDestroyed) return;

    if (!this.chartPanel) {
      this.chartPanel = new ChartPanel(this.container, {
        onSelectionChange: (ids) => {
          this.setChartSelection(ids);
        },
        onTypeChange: () => this.renderChart(),
        onMetricChange: (id) => this.selectMetric(id),
        onYearChange: (index) => this.setTimelineStep(index),
        onShowTable: () => this.showTable(),
        onClose: () => this.setGlobeChromeVisible(true),
      });
    }

    // Countries of an earlier statistic may have no value in this one.
    const available = new Set(this.availableChartCountries().map(({ id }) => id));
    this.setChartSelection(
      this.chartSelection.filter((id) => available.has(id)),
      /* skipRender */ true,
    );

    // Seed with a few countries so the chart is never blank on first open --
    // the zoomed country if any, then the largest values at the current year
    // (more interesting than the alphabetical head of the list).
    if (this.chartSelection.length === 0) {
      const seed = this.zoomedFeatureId ? [this.zoomedFeatureId] : [];
      // Fall back to the plain statistic's values when the metric has no
      // history, so stats without a time series still open pre-populated.
      const atYear = this.timelineData
        ? this.getTimelineFrameValues(this.timelineIndex)
        : (this.currentValues ?? {});
      const ranked = this.availableChartCountries()
        .filter((c) => Number.isFinite(atYear[c.id]))
        .sort((a, b) => atYear[b.id] - atYear[a.id]);

      // Three are pre-ticked so the chart is populated on open and the user
      // only has to untick to change it, rather than starting from nothing.
      for (const c of ranked) {
        if (seed.length >= 3) break;
        if (!seed.includes(c.id)) seed.push(c.id);
      }
      this.setChartSelection(seed, /* skipRender */ true);
    }

    this.setGlobeChromeVisible(false);
    this.chartPanel.show();
    this.renderChart();
  }

  /** Close the chart overlay. */
  hideChart(): void {
    this.chartPanel?.hide();
    this.setGlobeChromeVisible(true);
  }

  /**
   * Show/hide the globe's own chrome (the settings chevron, its category bar,
   * and the toolbar). The chart overlay covers the canvas, and these float
   * above it, so they'd otherwise sit on top of the chart.
   */
  private setGlobeChromeVisible(visible: boolean): void {
    // These two are laid out with `display: flex !important`, so hiding them
    // needs the same priority -- a plain inline style would lose.
    const setHidden = (el: HTMLElement | null) => {
      if (!el) return;
      if (visible) el.style.removeProperty("display");
      else el.style.setProperty("display", "none", "important");
    };
    setHidden(this.container.querySelector<HTMLElement>(".gralobe-gui-toggle"));
    setHidden(this.container.querySelector<HTMLElement>(".gralobe-category-bar"));
    this.container
      .querySelectorAll<HTMLElement>(".gralobe-trend, .gralobe-search, .gralobe-watchlist")
      .forEach(setHidden);

    if (!visible) {
      // The lil-gui panels are shown via an `!important` rule, so an inline
      // style can't hide them -- drop the class the rule keys off instead.
      this.categoryGUIs.forEach((g) => {
        g.domElement.classList.remove("active-panel");
      });
      this.container.querySelectorAll(".gralobe-category-btn").forEach((b) => {
        b.classList.remove("active");
      });
    }

    this.toolbar?.setVisible(visible);
  }

  private setChartSelection(ids: string[], skipRender = false): void {
    const capped = ids.slice(0, MAX_CHART_SERIES);

    // Release slots for countries that are no longer selected...
    for (const id of [...this.chartColorSlots.keys()]) {
      if (!capped.includes(id)) this.chartColorSlots.delete(id);
    }
    // ...then give each newcomer the lowest free slot, leaving existing
    // assignments untouched so survivors keep their colour.
    for (const id of capped) {
      if (this.chartColorSlots.has(id)) continue;
      const taken = new Set(this.chartColorSlots.values());
      let slot = 0;
      while (taken.has(slot) && slot < MAX_CHART_SERIES) slot++;
      this.chartColorSlots.set(id, slot % MAX_CHART_SERIES);
    }

    this.chartSelection = capped;
    if (!skipRender) this.renderChart();
  }

  private chartColorFor(id: string): string {
    return CHART_SERIES_COLORS[this.chartColorSlots.get(id) ?? 0];
  }

  /** Countries that have data in the active series, sorted by name. */
  private availableChartCountries(): Array<{ id: string; name: string }> {
    const ids = new Set<string>();
    if (this.timelineData) {
      for (const year of this.timelineSteps) {
        const raw = this.timelineData.frames[year];
        const values = raw instanceof Map ? Object.fromEntries(raw) : (raw ?? {});
        Object.keys(values).forEach((id) => {
          ids.add(id);
        });
      }
    } else if (this.currentValues) {
      Object.keys(this.currentValues).forEach((id) => {
        ids.add(id);
      });
    }

    // Countries that are too small for the map belong into a comparison too.
    // Only entries without a name are of no use there.
    return [...ids]
      .map((id) => ({ id, name: this.placeName(id) }))
      .filter((c): c is { id: string; name: string } => typeof c.name === "string" && c.name !== "")
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  /** The name on the map, or that of a country the map has no shape for. */
  private placeName(id: string): string | undefined {
    const name = this.choropleth?.getFeatureName(id);
    if (name || this.config.topology?.disableNormalization) return name;
    return findCountry(id)?.english;
  }

  /** Open a table with the values of all countries. */
  private showTable(): void {
    const definition = this.timelineData?.definition ?? this.currentDefinition;
    const year = this.timelineSteps[this.timelineIndex];
    const rows = Object.entries(this.currentValues ?? {})
      .filter(([, value]) => Number.isFinite(value))
      .sort(([, a], [, b]) => b - a)
      .map(([id, value]) => ({
        name: this.placeName(id) ?? id,
        value: this.formatWithDefinition(value, definition),
      }));
    this.dataGrid ??= new DataGrid(this.container);
    this.dataGrid.show(
      [definition?.name ?? "Current data", year].filter(Boolean).join(" · "),
      rows,
    );
  }

  /** Rebuild and push the current chart data into the panel. */
  private renderChart(): void {
    if (!this.chartPanel) return;

    const countries = this.availableChartCountries();
    this.chartPanel.setCountries(countries, this.chartSelection, (id) => this.chartColorFor(id));

    // The globe's Data panel is hidden behind the chart overlay, so the chart
    // carries its own metric + year pickers driving the same state.
    const metricList = this.timelineSeriesOptions
      ? Object.entries(this.timelineSeriesOptions).map(([id, d]) => ({
          id,
          name: d.definition.name,
        }))
      : this.currentStatistic && this.currentStatistic in BUILT_IN_STATISTICS
        ? Object.entries(BUILT_IN_STATISTICS).map(([id, { name }]) => ({ id, name }))
        : [];
    this.chartPanel.setMetrics(metricList, this.currentStatistic ?? metricList[0]?.id ?? "");
    this.chartPanel.setYears([...this.timelineSteps], this.timelineIndex);

    // Falls back to whatever definition last painted, so custom statistics
    // (which `getStatisticMetadata` doesn't know) keep their name and unit.
    const definition = this.timelineData?.definition ?? this.currentDefinition;
    const years = [...this.timelineSteps];
    const nameOf = (id: string) => this.placeName(id) ?? id;

    const series: ChartSeries[] = this.chartSelection.map((id) => {
      const values: Array<number | null> = years.map((year) => {
        const raw = this.timelineData?.frames[year];
        const frame = raw instanceof Map ? Object.fromEntries(raw) : (raw ?? {});
        const v = frame[id];
        return v !== undefined && Number.isFinite(v) ? v : null;
      });

      // Plain-statistic mode has no history, only a current value.
      const fallback = this.currentValues?.[id];
      return {
        id,
        name: nameOf(id),
        color: this.chartColorFor(id),
        values: years.length > 0 ? values : [],
        valueAtYear:
          years.length > 0
            ? (values[this.timelineIndex] ?? null)
            : fallback !== undefined && Number.isFinite(fallback)
              ? fallback
              : null,
      };
    });

    this.chartPanel.render({
      metricName: definition?.name ?? this.currentStatistic ?? "Value",
      year: years[this.timelineIndex] ?? "",
      years,
      series,
      format: (v) => this.formatWithDefinition(v, definition),
    });
  }

  /** Keep an open chart in sync when the metric or year changes. */
  private refreshChart(): void {
    if (this.chartPanel?.isVisible()) this.renderChart();
  }

  /** Format a value using a statistic definition's own formatter/unit. */
  private formatWithDefinition(value: number, definition?: StatisticDefinition | null): string {
    if (definition?.format) return definition.format(value);
    if (definition?.unit) return `${value.toLocaleString()} ${definition.unit}`;
    return value.toLocaleString();
  }

  /** Fit the flat-map camera to a lon/lat bounding box (same projection math as `toFlat()`). */
  private fitCameraToBoundsFlat(
    bounds: [number, number, number, number],
    durationSec: number,
  ): gsap.core.Tween {
    this.cancelNavigation();
    const [minLon, minLat, maxLon, maxLat] = bounds;
    const worldWidth = Math.PI * 2 * SPHERE_RADIUS;
    const worldHeight = Math.PI * SPHERE_RADIUS;

    const minX = (minLon / 180) * (worldWidth / 2);
    const maxX = (maxLon / 180) * (worldWidth / 2);
    const minY = (minLat / 90) * (worldHeight / 2);
    const maxY = (maxLat / 90) * (worldHeight / 2);

    const targetX = (minX + maxX) / 2;
    const targetY = (minY + maxY) / 2;
    // Generous padding (and a floor) so tiny countries don't zoom in absurdly close.
    const fitWidth = Math.max((maxX - minX) * 1.6, 6);
    const fitHeight = Math.max((maxY - minY) * 1.6, 6);

    const fovRad = (this.camera.fov * Math.PI) / 180;
    const aspect = this.camera.aspect;
    const distFitHeight = fitHeight / 2 / Math.tan(fovRad / 2);
    const distFitWidth = fitWidth / (2 * Math.tan(fovRad / 2) * aspect);
    const fitZ = Math.max(distFitHeight, distFitWidth, 8);

    gsap.to(this.controls.target, {
      x: targetX,
      y: targetY,
      z: 0,
      duration: durationSec,
      ease: "power2.inOut",
    });
    return gsap.to(this.camera.position, {
      x: targetX,
      y: targetY,
      z: fitZ,
      duration: durationSec,
      ease: "power2.inOut",
    });
  }

  private focusRegion(duration: number): void {
    if (!this.config.initialGlobeFocus) return;
    // Back up on narrow cards so the opening view still shows the region.
    const zoom = THREE.MathUtils.clamp(this.config.initialGlobeZoom || 1, 0.25, 10);
    const distance = SPHERE_RADIUS * (1 + (0.5 / zoom) * Math.max(1, 1.55 / this.camera.aspect));
    this.fitCameraToPointGlobe(this.config.initialGlobeFocus, duration, distance);
  }

  /**
   * Move the globe-mode camera to look at a lon/lat point from close range.
   * Computes the direction in the globe's local (unrotated) space -- matching
   * the shader's lat/lon convention -- then applies the mesh's current
   * rotation, so this works correctly regardless of any prior rotation.
   */
  private fitCameraToPointGlobe(
    centroid: [number, number],
    durationSec: number,
    zoomDistance = SPHERE_RADIUS * 1.5,
  ): void {
    if (!this.globe) return;
    this.cancelNavigation();
    const [lon, lat] = centroid;
    const latRad = lat * (Math.PI / 180);
    const lonRad = lon * (Math.PI / 180);

    const localDir = new THREE.Vector3(
      Math.cos(latRad) * Math.sin(lonRad),
      Math.sin(latRad),
      Math.cos(latRad) * Math.cos(lonRad),
    );
    const worldDir = localDir.applyQuaternion(this.globe.quaternion);

    gsap.to(this.camera.position, {
      x: worldDir.x * zoomDistance,
      y: worldDir.y * zoomDistance,
      z: worldDir.z * zoomDistance,
      duration: durationSec,
      ease: "power2.inOut",
    });
    gsap.to(this.controls.target, {
      x: 0,
      y: 0,
      z: 0,
      duration: durationSec,
      ease: "power2.inOut",
    });
  }

  /**
   * Create the hover tooltip element
   */
  private createHoverTooltip(): void {
    this.hoverTooltip = document.createElement("div");
    this.hoverTooltip.className = "gralobe-hover-tooltip";

    const style = this.config.hover?.style || {};

    Object.assign(this.hoverTooltip.style, {
      position: "absolute",
      display: "none",
      pointerEvents: "none",
      zIndex: "60",
      padding: "8px 12px",
      borderRadius: "6px",
      fontSize: "12px",
      fontFamily: uiFont,
      lineHeight: "1.4",
      textRendering: "geometricPrecision",
      maxWidth: "200px",
      backdropFilter: "blur(8px)",
      WebkitBackdropFilter: "blur(8px)",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.4)",
      transition: "opacity 0.15s ease",
      background: style.background || ember.panel,
      color: style.color || ember.text,
      border: `1px solid ${style.borderColor || ember.line}`,
    });

    this.container.appendChild(this.hoverTooltip);
  }

  /**
   * Convert a mouse event to a lat/lon on the globe/map, handling both flat
   * (plane-intersection) and globe (sphere-intersection, rotation-aware)
   * modes. Shared by hover detection and the double-click zoom handler.
   */
  private latLonFromEvent(
    event: MouseEvent,
    raycaster: THREE.Raycaster,
    mouse: THREE.Vector2,
    plane: THREE.Plane,
    planeIntersect: THREE.Vector3,
  ): { lat: number; lon: number } | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    if (this.morph < 0.5) {
      // Flat map mode - use plane intersection
      raycaster.setFromCamera(mouse, this.camera);
      const intersection = raycaster.ray.intersectPlane(plane, planeIntersect);

      if (intersection) {
        const mapLimitX = Math.PI * SPHERE_RADIUS;
        const mapLimitY = (Math.PI * SPHERE_RADIUS) / 2;

        if (Math.abs(planeIntersect.x) <= mapLimitX && Math.abs(planeIntersect.y) <= mapLimitY) {
          // Convert map coordinates to lat/lon
          const lon = (planeIntersect.x / (Math.PI * SPHERE_RADIUS)) * 180;
          const lat = (planeIntersect.y / ((Math.PI * SPHERE_RADIUS) / 2)) * 90;
          return { lat, lon };
        }
      }
      return null;
    }

    // Globe mode - use mathematical ray-sphere intersection
    // The mesh is a PlaneGeometry morphed via shader, so we cannot use
    // raycaster.intersectObject() - it would hit the original plane, not the sphere.
    raycaster.setFromCamera(mouse, this.camera);

    const sphereIntersection = this.raySphereIntersection(
      raycaster.ray.origin,
      raycaster.ray.direction,
      SPHERE_RADIUS,
    );

    if (sphereIntersection && this.globe) {
      // Apply inverse globe rotation to get correct world coordinates
      // The globe may have been rotated by user interaction or auto-rotate
      const inverseRotation = new THREE.Quaternion();
      this.globe.getWorldQuaternion(inverseRotation);
      inverseRotation.invert();

      const rotatedPoint = sphereIntersection.clone().applyQuaternion(inverseRotation);

      // Convert 3D point on sphere to lat/lon using the shader's coordinate system:
      // x = R * cos(lat) * sin(lon)
      // y = R * sin(lat)
      // z = R * cos(lat) * cos(lon)
      const r = SPHERE_RADIUS;
      const lat = Math.asin(rotatedPoint.y / r) * (180 / Math.PI);
      const lon = Math.atan2(rotatedPoint.x, rotatedPoint.z) * (180 / Math.PI);
      return { lat, lon };
    }

    return null;
  }

  /**
   * Handle hover interactions with throttling for performance
   */
  private handleHover(
    event: MouseEvent,
    raycaster: THREE.Raycaster,
    mouse: THREE.Vector2,
    plane: THREE.Plane,
    planeIntersect: THREE.Vector3,
  ): void {
    if (!this.choropleth || !this.hoverTooltip) return;

    // Throttle hover checks for performance
    const now = performance.now();
    if (now - this.lastHoverTime < this.HOVER_THROTTLE_MS) return;
    this.lastHoverTime = now;

    // Check zoom level (camera distance)
    const cameraDistance = this.camera.position.length();
    const minZoom = this.config.hover?.minZoom ?? 0;

    // Map minZoom (0-1) to distance threshold (400-50)
    // 0 = always show (distance 400), 1 = only when close (distance 50)
    const maxDistance = 400 - minZoom * 350;

    if (cameraDistance > maxDistance) {
      this.hideHoverTooltip();
      return;
    }

    const latLon = this.latLonFromEvent(event, raycaster, mouse, plane, planeIntersect);
    const lat = latLon?.lat ?? null;
    const lon = latLon?.lon ?? null;

    if (lat !== null && lon !== null) {
      // Find feature at this lat/lon
      const feature = this.findFeatureAtLatLon(lat, lon);

      if (feature) {
        const featureId = feature.id || feature.properties?.id;
        const featureName = this.choropleth.getFeatureName(featureId) || featureId;

        // Get value if available. When a time series is active, read the
        // exact (non-blended) value for the selected step, so hover numbers
        // stay stable even mid-transition-animation.
        let value: number | undefined;
        if (this.timelineData && featureId) {
          value = this.getTimelineFrameValues(this.timelineIndex)[featureId];
        } else if (this.currentValues && featureId) {
          value = this.currentValues[featureId];
        }

        // Update tooltip
        this.showHoverTooltip(event, featureName, featureId, value);

        // Track current hovered feature
        if (this.currentHoveredFeature !== featureId) {
          this.currentHoveredFeature = featureId;
          this.config.onHover?.(featureId, featureName, value);
        }
      } else {
        this.hideHoverTooltip();
        if (this.currentHoveredFeature !== null) {
          this.currentHoveredFeature = null;
          this.config.onHover?.(null, null);
        }
      }
    } else {
      this.hideHoverTooltip();
      if (this.currentHoveredFeature !== null) {
        this.currentHoveredFeature = null;
        this.config.onHover?.(null, null);
      }
    }
  }

  /**
   * Identify the country/region clicked at the current mouse position (in
   * either flat or globe projection) and notify onCountryClick plus the
   * summary panel, if configured.
   */
  private handleFeatureClick(
    mouse: THREE.Vector2,
    raycaster: THREE.Raycaster,
    plane: THREE.Plane,
    planeIntersect: THREE.Vector3,
  ): void {
    if (!this.choropleth) return;

    let lat: number | null = null;
    let lon: number | null = null;

    if (this.morph < 0.5) {
      raycaster.setFromCamera(mouse, this.camera);
      raycaster.ray.intersectPlane(plane, planeIntersect);

      if (planeIntersect) {
        const mapLimitX = Math.PI * SPHERE_RADIUS;
        const mapLimitY = (Math.PI * SPHERE_RADIUS) / 2;

        if (Math.abs(planeIntersect.x) <= mapLimitX && Math.abs(planeIntersect.y) <= mapLimitY) {
          lon = (planeIntersect.x / (Math.PI * SPHERE_RADIUS)) * 180;
          lat = (planeIntersect.y / ((Math.PI * SPHERE_RADIUS) / 2)) * 90;
        }
      }
    } else if (this.globe) {
      raycaster.setFromCamera(mouse, this.camera);

      const sphereIntersection = this.raySphereIntersection(
        raycaster.ray.origin,
        raycaster.ray.direction,
        SPHERE_RADIUS,
      );

      if (sphereIntersection) {
        const inverseRotation = new THREE.Quaternion();
        this.globe.getWorldQuaternion(inverseRotation);
        inverseRotation.invert();

        const rotatedPoint = sphereIntersection.clone().applyQuaternion(inverseRotation);
        const r = SPHERE_RADIUS;
        lat = Math.asin(rotatedPoint.y / r) * (180 / Math.PI);
        lon = Math.atan2(rotatedPoint.x, rotatedPoint.z) * (180 / Math.PI);
      }
    }

    if (lat === null || lon === null) return;

    const feature = this.findFeatureAtLatLon(lat, lon);
    if (!feature) return;

    const featureId = feature.id || feature.properties?.id;
    if (!featureId) return;

    const featureName = this.choropleth.getFeatureName(featureId) || featureId;
    const value = this.currentValues ? this.currentValues[featureId] : undefined;

    this.config.onCountryClick?.(featureId, featureName, value);

    if (this.trendPanel) {
      const def = this.currentDefinition;
      const previousValue = this.currentPreviousValues
        ? this.currentPreviousValues[featureId]
        : undefined;
      const format = def?.format ?? createFormatter(def?.unit ?? "");
      const colorScale = def?.colorScale ?? [ember.land, ember.accent, ember.secondary];
      this.trendPanel.show(
        featureId,
        featureName,
        def?.name ?? "Value",
        value,
        previousValue,
        format,
        colorScale,
        this.pinnedCountries.has(featureId),
        def?.unit,
      );
    }
  }

  /**
   * Resolve a display name for a feature id, falling back to the
   * WORLD_STATISTICS name when the country has no polygon in the loaded
   * topology (e.g. small nations dropped at 110m border resolution) and
   * finally to the raw id if truly unknown.
   */
  private resolveFeatureDisplayName(id: string): string {
    const fromChoropleth = this.choropleth?.getFeatureName(id);
    if (fromChoropleth) return fromChoropleth;
    const fromWorldStats = WORLD_STATISTICS.find((c) => c.id === id)?.name;
    return fromWorldStats || id;
  }

  /**
   * Rotate the globe to bring a country's centroid to face the camera.
   * Used by the search bar and the watchlist strip's "click to fly there".
   */
  private focusOnCountry(featureId: string): void {
    if (!this.globe || !this.choropleth) return;

    const centroid = this.choropleth.getFeatureCentroid(featureId);
    if (!centroid) return;
    this.zoomedFeatureId = null;
    this.countryProfile?.hide();
    // Use the projection transition so orbit controls, atmosphere and labels
    // stay aligned, then move the camera to the country in world space.
    if (this.morph < 0.99) this.toGlobe(centroid);
    else this.fitCameraToPointGlobe(centroid, 1.3);
  }

  /**
   * Pin or unpin a country on the watchlist strip, and keep the trend
   * panel's pin icon in sync if it's currently showing that same country.
   */
  private togglePin(featureId: string): void {
    if (this.pinnedCountries.has(featureId)) {
      this.pinnedCountries.delete(featureId);
    } else {
      this.pinnedCountries.add(featureId);
    }
    this.trendPanel?.setPinned(featureId, this.pinnedCountries.has(featureId));
    this.updateWatchlist();
  }

  /**
   * Refresh the watchlist strip with each pinned country's value for the
   * currently active statistic.
   */
  private updateWatchlist(): void {
    if (!this.watchlistStrip) return;

    const def = this.currentDefinition;
    const format = def?.format ?? createFormatter(def?.unit ?? "");

    const items = Array.from(this.pinnedCountries).map((id) => ({
      id,
      name: this.resolveFeatureDisplayName(id),
      value: this.currentValues ? this.currentValues[id] : undefined,
    }));

    this.watchlistStrip.update(items, format);
  }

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
  private raySphereIntersection(
    rayOrigin: THREE.Vector3,
    rayDirection: THREE.Vector3,
    radius: number,
  ): THREE.Vector3 | null {
    // Sphere is centered at origin
    // Ray equation: P(t) = O + t*D
    // Sphere equation: |P|² = R²
    //
    // Substituting: |O + t*D|² = R²
    // (O + tD)·(O + tD) = R²
    // O·O + 2t(O·D) + t²(D·D) = R²
    // t²(D·D) + 2t(O·D) + (O·O - R²) = 0
    //
    // Quadratic formula: at² + bt + c = 0
    // a = D·D (= 1 if normalized)
    // b = 2(O·D)
    // c = O·O - R²

    const a = rayDirection.dot(rayDirection);
    const b = 2.0 * rayOrigin.dot(rayDirection);
    const c = rayOrigin.dot(rayOrigin) - radius * radius;

    const discriminant = b * b - 4.0 * a * c;

    if (discriminant < 0) {
      // No intersection - ray misses the sphere
      return null;
    }

    // Two solutions: t1 (entry point) and t2 (exit point)
    const sqrtDisc = Math.sqrt(discriminant);
    const t1 = (-b - sqrtDisc) / (2.0 * a); // Closer intersection (front face)
    const t2 = (-b + sqrtDisc) / (2.0 * a); // Farther intersection (back face)

    // We want the closest POSITIVE t value (in front of camera, not behind)
    let t: number | null = null;

    if (t1 > 0.001) {
      // t1 is positive - use front face intersection
      t = t1;
    } else if (t2 > 0.001) {
      // Camera is inside sphere - use exit point
      // This shouldn't normally happen but handle it gracefully
      t = t2;
    }

    if (t === null) {
      return null;
    }

    // Calculate intersection point: P = O + t*D
    return rayOrigin.clone().add(rayDirection.clone().multiplyScalar(t));
  }

  /**
   * Find feature at given lat/lon using point-in-polygon test
   */
  private findFeatureAtLatLon(lat: number, lon: number): any | null {
    if (!this.choropleth) return null;

    const features = this.choropleth.getFeatures();
    if (!features || features.length === 0) return null;

    for (const feature of features) {
      if (this.isPointInFeature(lon, lat, feature)) {
        return feature;
      }
    }

    return null;
  }

  /**
   * Check if a point is inside a feature geometry
   */
  private isPointInFeature(lon: number, lat: number, feature: any): boolean {
    const geometry = feature.geometry;
    if (!geometry) return false;

    if (geometry.type === "Polygon" || geometry.type === "MultiPolygon") {
      return containsPlace(geometry, lon, lat);
    } else if (geometry.type === "Point") {
      // For point features, check if within a small radius
      const [pLon, pLat] = geometry.coordinates;
      const dist = Math.sqrt((lon - pLon) ** 2 + (lat - pLat) ** 2);
      return dist < 2; // 2 degrees tolerance
    }

    return false;
  }

  /**
   * Show hover tooltip at mouse position
   */
  private showHoverTooltip(
    event: MouseEvent,
    name: string,
    featureId: string | undefined,
    value?: number,
  ): void {
    if (!this.hoverTooltip) return;

    // Build tooltip content
    const escapeText = (value: string): string =>
      value.replace(
        /[&<>"']/g,
        (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!,
      );
    let content = `<strong>${escapeText(name)}</strong>`;

    if (this.config.hover?.showValue !== false && value !== undefined) {
      // Prefer the active time series' definition (for formatting) since it
      // may be a custom stat `getStatisticMetadata` doesn't know about.
      const definition = this.currentDefinition;

      const formatValue = (v: number): string => {
        if (definition?.format) return definition.format(v);
        if (definition?.unit) return `${v.toLocaleString()} ${definition.unit}`;
        return v.toLocaleString();
      };

      content += `<br><span style="color: rgba(255,255,255,0.7); font-size: 11px;">${escapeText(formatValue(value))}</span>`;

      // Delta vs. the previous timeline step, when a time series is active.
      if (this.timelineData && featureId && this.timelineIndex > 0) {
        const previous = this.getTimelineFrameValues(this.timelineIndex - 1)[featureId];
        if (previous !== undefined) {
          const delta = value - previous;
          const previousStep = this.timelineSteps[this.timelineIndex - 1];

          if (Math.abs(delta) < 1e-9) {
            content += `<br><span style="color: #888; font-size: 10px;">— no change vs ${escapeText(previousStep)}</span>`;
          } else {
            const arrow = delta > 0 ? "▲" : "▼";
            const color = delta > 0 ? "#5fd88f" : "#ff6b6b";

            // For a metric that's already a percentage (e.g. "% GDP",
            // renewable energy share), a *relative* percent-change of a
            // percent-value is misleading -- a rise from 0.01% to 0.2% is a
            // real 20x relative jump but reads as an absurd "+1900%" for a
            // bounded 0-100 metric. Percentage-point change is the
            // convention economists use for exactly this case.
            const isPercentUnit = definition?.unit?.includes("%") ?? false;
            const changeText = isPercentUnit
              ? `${delta > 0 ? "+" : ""}${delta.toFixed(2)} pp`
              : (() => {
                  const pct = previous !== 0 ? (delta / Math.abs(previous)) * 100 : null;
                  return pct !== null
                    ? `${formatValue(Math.abs(delta))} (${pct > 0 ? "+" : ""}${pct.toFixed(1)}%)`
                    : formatValue(Math.abs(delta));
                })();

            content +=
              `<br><span style="color: ${color}; font-size: 10px;">` +
              `${arrow} ${escapeText(changeText)} vs ${escapeText(previousStep)}</span>`;
          }
        }
      }
    }

    this.hoverTooltip.innerHTML = content;
    this.hoverTooltip.style.display = "block";

    // Position tooltip near cursor
    const rect = this.container.getBoundingClientRect();
    const tooltipRect = this.hoverTooltip.getBoundingClientRect();

    let x = event.clientX - rect.left + 15;
    let y = event.clientY - rect.top + 15;

    // Keep tooltip within container bounds
    if (x + tooltipRect.width > rect.width) {
      x = event.clientX - rect.left - tooltipRect.width - 15;
    }
    if (y + tooltipRect.height > rect.height) {
      y = event.clientY - rect.top - tooltipRect.height - 15;
    }

    this.hoverTooltip.style.left = `${x}px`;
    this.hoverTooltip.style.top = `${y}px`;
  }

  /**
   * Hide hover tooltip
   */
  private hideHoverTooltip(): void {
    if (this.hoverTooltip) {
      this.hoverTooltip.style.display = "none";
    }
  }

  setMorph(value: number): void {
    this.morph = value;
    if (this.material) this.material.uniforms.uMorph.value = value;
    if (this.atmosphere) {
      (this.atmosphere.material as THREE.ShaderMaterial).uniforms.uMorph.value = value;
    }
    this.countryLabels?.setMorph(value);
    this.markerLayer?.setMorph(value);
  }

  getMorph(): number {
    return this.morph;
  }

  setStatistic(idOrData: string | StatisticData): void {
    if (this.isDestroyed) return;

    // Exit time-series mode -- this may be a plain, one-off statistic switch.
    this.pauseTimeline();
    this.timelineData = null;
    this.timelineSteps = [];
    this.timelineIndex = 0;

    let customStat: StatisticData | undefined;

    if (typeof idOrData === "string") {
      this.currentStatistic = idOrData;
      // Resolve built-in or internal statistic data from ID
      const statData = this.getStatisticMetadata(idOrData);
      if (statData) {
        customStat = statData;
      }
    } else {
      customStat = idOrData;
      this.currentStatistic = customStat.definition.id;
    }

    if (customStat) {
      // The built-in data has a few countries that are too small for the default map.
      const isBuiltIn = typeof idOrData === "string";
      const [values] = isBuiltIn
        ? [this.normalizeValues(customStat.values)]
        : this.readValues([customStat.values], customStat.definition.name);
      if (isBuiltIn) this.unmatchedKeys = [];
      this.currentPreviousValues = customStat.previousValues
        ? this.normalizeValues(customStat.previousValues)
        : null;
      this.paintValues(values, customStat.definition);
    }

    this.syncStatsGUI();
    // Highlight the newly active metric in an open country profile / chart.
    this.refreshCountryProfile();
    this.refreshChart();
  }

  /**
   * Repaint the choropleth (data texture, legend, active labels) for a given
   * set of country values. Shared by `setStatistic` and timeline playback
   * (which calls this repeatedly with blended values between two steps).
   */
  private normalizeValues(
    values: Record<string, number> | Map<string, number>,
  ): Record<string, number> {
    return this.choropleth?.resolveValues(values).values ?? normalizeCountryValues(values);
  }

  /** Normalize new data, and say in one line which entries have no place on this map. */
  private readValues(
    sets: (Record<string, number> | Map<string, number>)[],
    name: string,
  ): Record<string, number>[] {
    const unmatched = new Set<string>();
    const resolved = sets.map((values) => {
      const result = this.choropleth?.resolveValues(values);
      for (const key of result?.unmatched ?? []) unmatched.add(key);
      return result?.values ?? normalizeCountryValues(values);
    });
    this.unmatchedKeys = [...unmatched];
    this.warnAboutUnmatchedKeys(name);
    return resolved;
  }

  private warnAboutUnmatchedKeys(name: string): void {
    const keys = this.unmatchedKeys;
    const list = (some: string[]) =>
      some.slice(0, 20).join(", ") + (some.length > 20 ? ` and ${some.length - 20} more` : "");
    const isWorldMap = !this.config.topology?.disableNormalization;
    const missing = keys.filter((key) => isWorldMap && findCountry(key));
    const unknown = keys.filter((key) => !missing.includes(key));
    let message = "";
    if (keys.length > 0) message = `Gralobe can't show ${keys.length} of the places in "${name}".`;
    if (unknown.length > 0) message += ` Not found: ${list(unknown)}.`;
    if (missing.length > 0) message += ` Not on this map: ${list(missing)}.`;
    // Data that is updated often would repeat the same line.
    // Known countries that are too small for a map are nothing to repair.
    if (message && message !== this.lastUnmatchedMessage)
      console[unknown.length > 0 ? "warn" : "info"](message);
    this.lastUnmatchedMessage = message;
  }

  getUnmatchedKeys(): string[] {
    return [...this.unmatchedKeys];
  }

  private paintValues(values: Record<string, number>, definition: StatisticDefinition): void {
    this.currentValues = values;
    this.currentDefinition = definition;

    // Update labels with new data IDs
    if (this.countryLabels) {
      // Translate numeric IDs (156) to Alpha-2 codes (CN)
      // Also keep custom IDs (like FIPS or City Names) that don't match standard countries
      const activeIds = new Set(Object.keys(values));
      const activeCodes = new Set<string>();

      // 1. Try to map standard numeric/alpha codes to standard Alpha-2
      const matchedIds = new Set<string>();

      if (!this.config.topology?.disableNormalization)
        WORLD_STATISTICS.forEach((c) => {
          // Check if data is using numeric ID ("840")
          if (activeIds.has(c.id)) {
            activeCodes.add(c.code);
            matchedIds.add(c.id);
          }
          // Check if data is already using Alpha-2 ("US") or Alpha-3 ("USA") - (c.code is Alpha-2)
          else if (activeIds.has(c.code)) {
            activeCodes.add(c.code);
            matchedIds.add(c.code);
          }
        });

      // 2. Include any IDs that were NOT matched (Custom IDs: FIPS, City Names, etc.)
      activeIds.forEach((id) => {
        if (!matchedIds.has(id)) {
          activeCodes.add(id);
        }
      });

      this.countryLabels.setDataIds(Array.from(activeCodes));
    }

    if (this.choropleth) {
      const canvas = this.choropleth.renderCustomTexture(
        values,
        definition.colorScale,
        definition.domain,
      );
      if (this.material && canvas) {
        const previousTexture = this.material.uniforms.uDataTexture.value as THREE.Texture | null;
        const texture = new THREE.CanvasTexture(canvas);
        texture.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
        texture.needsUpdate = true;
        this.material.uniforms.uDataTexture.value = texture;
        this.material.uniforms.uDataOverlay.value = 1;
        // Dispose the outgoing texture -- repainting can happen many times a
        // second during timeline playback, so leaving these around leaks GPU memory.
        if (previousTexture && previousTexture !== this.dataTexture) {
          previousTexture.dispose();
        }

        // If we receive an update and data opacity is 0, fade it in
        if (this.material.uniforms.uDataOpacity.value === 0) {
          gsap.to(this.material.uniforms.uDataOpacity, {
            value: 0.7,
            duration: 1.0,
          });
        }
      }

      // Update legend with the statistic definition
      if (this.legend) {
        this.legend.show(definition as any);
      }
    }
    this.updateWatchlist();
    const featureId = this.trendPanel?.getFeatureId();
    if (featureId && this.trendPanel?.isVisible()) {
      const format = definition.format ?? createFormatter(definition.unit ?? "");
      this.trendPanel.show(
        featureId,
        this.resolveFeatureDisplayName(featureId),
        definition.name,
        values[featureId],
        this.currentPreviousValues?.[featureId],
        format,
        definition.colorScale,
        this.pinnedCountries.has(featureId),
        definition.unit,
      );
    }
  }

  // --- Timeline: year + data selectors live in the "Data" GUI panel -------

  /**
   * Load a single time series (one statistic sampled across steps). Frame
   * labels (typically years) are sorted numerically when possible, otherwise
   * alphabetically. Jumps to the first step and, if the GUI is enabled,
   * reveals a Year dropdown in the "Data" panel next to Metric.
   */
  setTimeSeries(data: TimeSeriesData): void {
    if (this.isDestroyed) return;
    this.timelineSeriesOptions = null;
    this.applyTimeSeries(this.normalizeTimeSeries(data));
  }

  /**
   * Load several alternative time series the user can switch between from
   * the existing "Metric" dropdown (e.g. GDP / CO2 / life expectancy, each
   * animated across the same years) -- any metric id that has a matching key
   * here automatically gets a Year dropdown next to it. `initialKey` picks
   * which one is shown first (defaults to the first key).
   */
  setTimeSeriesOptions(options: TimeSeriesOptions, initialKey?: string): void {
    if (this.isDestroyed) return;
    const keys = Object.keys(options);
    if (keys.length === 0) return;

    this.timelineSeriesOptions = Object.fromEntries(
      Object.entries(options).map(([id, data]) => [id, this.normalizeTimeSeries(data)]),
    );
    const key = initialKey && options[initialKey] ? initialKey : keys[0];
    this.applyTimeSeries(this.timelineSeriesOptions[key], key);
  }

  private normalizeTimeSeries(data: TimeSeriesData): TimeSeriesData {
    const frames = this.readValues(Object.values(data.frames), data.definition.name);
    return {
      definition: data.definition,
      frames: Object.fromEntries(Object.keys(data.frames).map((year, i) => [year, frames[i]])),
    };
  }

  /** Metric dropdown handler: route to time-series mode if this id has one, plain stat otherwise. */
  private selectMetric(id: string): void {
    const series = this.timelineSeriesOptions?.[id];
    if (series) {
      this.applyTimeSeries(series, id);
    } else {
      this.setStatistic(id);
    }
  }

  private applyTimeSeries(data: TimeSeriesData, selectionKey = data.definition.id): void {
    this.pauseTimeline();
    this.timelineData = data;
    this.timelineSteps = Object.keys(data.frames).sort((a, b) => {
      const na = Number(a);
      const nb = Number(b);
      if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
      return a.localeCompare(b);
    });
    this.timelineIndex = 0;
    this.currentStatistic = selectionKey;

    // Empty histories must clear the old metric rather than retain its values.
    if (this.timelineSteps.length === 0) {
      this.currentPreviousValues = null;
      this.paintValues({}, data.definition);
      this.refreshCountryProfile();
      this.refreshChart();
    }
    this.applyTimelineStep(0, false);
    this.syncStatsGUI();
  }

  private getTimelineFrameValues(index: number): Record<string, number> {
    if (!this.timelineData) return {};
    const raw = this.timelineData.frames[this.timelineSteps[index]];
    return this.normalizeValues(raw ?? {});
  }

  private applyTimelineStep(index: number, animate: boolean): void {
    if (!this.timelineData || this.timelineSteps.length === 0) return;
    if (!Number.isFinite(index)) return;
    const clamped = Math.max(0, Math.min(this.timelineSteps.length - 1, Math.trunc(index)));
    const fromValues = this.getTimelineFrameValues(this.timelineIndex);
    const toValues = this.getTimelineFrameValues(clamped);
    const definition = this.timelineData.definition;

    this.timelineIndex = clamped;
    this.currentPreviousValues = clamped > 0 ? this.getTimelineFrameValues(clamped - 1) : null;
    this.timelineConfig.onStep?.(this.timelineSteps[clamped], clamped);
    // Keep an open country profile / chart in sync with the newly selected year.
    this.refreshCountryProfile();
    this.refreshChart();

    // Keep the Year dropdown's displayed value in sync when the step changes
    // from any source (dropdown, or a direct setTimelineStep() call).
    if (this.yearCtrl && this.yearState.year !== this.timelineSteps[clamped]) {
      this.yearState.year = this.timelineSteps[clamped];
      this.yearCtrl.updateDisplay();
    }

    this.timelineTween?.kill();
    this.timelineTween = null;

    // A blend draws every frame anew. A map that needs several frames for one
    // drawing would never be complete.
    const canBlend = this.choropleth?.drawsAtOnce() ?? false;
    if (!animate || !this.timelineConfig.interpolate || !canBlend) {
      this.paintValues(toValues, definition);
      return;
    }

    const proxy = { t: 0 };
    this.timelineTween = gsap.to(proxy, {
      t: 1,
      // Finish before the next step begins.
      duration: Math.min(this.timelineConfig.transitionMs / 1000, 1 / this.timelineConfig.fps),
      ease: "none",
      onUpdate: () => {
        const blended: Record<string, number> = {};
        // A country without a value in the next step has no color right away.
        for (const [key, value] of Object.entries(toValues)) {
          const previous = fromValues[key] ?? value;
          blended[key] = previous + (value - previous) * proxy.t;
        }
        this.paintValues(blended, definition);
      },
      onComplete: () => this.paintValues(toValues, definition),
    });
  }

  private advanceTimeline(): void {
    if (!this.timelinePlaying || !this.timelineData) return;

    const next = this.timelineIndex + 1;
    const hasNext = next < this.timelineSteps.length;

    if (!hasNext && !this.timelineConfig.loop) {
      this.pauseTimeline();
      return;
    }

    this.applyTimelineStep(hasNext ? next : 0, true);

    this.timelineStepHandle = setTimeout(() => {
      if (this.timelinePlaying) this.advanceTimeline();
    }, 1000 / this.timelineConfig.fps);
  }

  playTimeline(config: TimelineConfig = {}): void {
    if (this.isDestroyed || !this.timelineData) return;

    this.pauseTimeline();
    this.timelineConfig = { ...this.timelineConfig, ...config };
    this.timelinePlaying = true;
    this.advanceTimeline();
  }

  pauseTimeline(): void {
    this.timelinePlaying = false;
    const wasInterpolating = this.timelineTween !== null;
    this.timelineTween?.kill();
    this.timelineTween = null;
    if (wasInterpolating && this.timelineData && !this.isDestroyed) {
      this.paintValues(
        this.getTimelineFrameValues(this.timelineIndex),
        this.timelineData.definition,
      );
    }
    if (this.timelineStepHandle) {
      clearTimeout(this.timelineStepHandle);
      this.timelineStepHandle = null;
    }
  }

  stopTimeline(): void {
    this.pauseTimeline();
    this.applyTimelineStep(0, false);
  }

  setTimelineStep(index: number): void {
    this.pauseTimeline();
    this.applyTimelineStep(index, true);
  }

  getTimelineState(): { steps: string[]; currentIndex: number; playing: boolean } | null {
    if (!this.timelineData) return null;
    return {
      steps: [...this.timelineSteps],
      currentIndex: this.timelineIndex,
      playing: this.timelinePlaying,
    };
  }

  /**
   * Reflect the current statistic/timeline state onto the "Data" GUI panel:
   * the Metric dropdown's displayed value, and whether/what the Year
   * dropdown next to it shows. No-op if the GUI hasn't been built (only
   * relevant when `showControls`/`showDebug` is on).
   */
  private syncStatsGUI(): void {
    if (!this.metricCtrl) return;

    this.metricCtrl.destroy();
    const options: Record<string, string> = Object.fromEntries(
      Object.keys(BUILT_IN_STATISTICS).map((id) => [id, id]),
    );
    Object.entries(this.timelineSeriesOptions ?? {}).forEach(([key, series]) => {
      options[series.definition.name] = key;
    });
    if (this.currentStatistic && !Object.values(options).includes(this.currentStatistic)) {
      options[this.currentDefinition?.name ?? this.currentStatistic] = this.currentStatistic;
    }
    this.metricState.stat = this.currentStatistic ?? "lifeExpectancy";
    this.metricCtrl = this.statsGUIFolder
      .add(this.metricState, "stat", options)
      .name("Metric")
      .onChange((id: string) => this.selectMetric(id));

    this.rebuildYearControl();
  }

  /** lil-gui's `.options()` replaces the controller, so a changed year list is
   * simplest handled by destroying and re-adding rather than mutating in place. */
  private rebuildYearControl(): void {
    if (!this.statsGUIFolder) return;

    if (this.yearCtrl) {
      this.yearCtrl.destroy();
      this.yearCtrl = null;
    }

    if (!this.timelineData || this.timelineSteps.length === 0) return;

    this.yearState.year = this.timelineSteps[this.timelineIndex];
    this.yearCtrl = this.statsGUIFolder
      .add(this.yearState, "year", this.timelineSteps)
      .name("Year")
      .onChange((label: string) => {
        const idx = this.timelineSteps.indexOf(label);
        if (idx >= 0) this.setTimelineStep(idx);
      });
    this.addTooltip(
      this.yearCtrl,
      "<b>Year</b><br><br>Jump this metric to a specific year. Only shown for " +
        "metrics that have historical data loaded.",
    );
  }

  setLabels(style: LabelStyle): void {
    this.countryLabels?.setStyle(style);
  }

  /**
   * Add custom labels for cities, states, or any geographic points
   */
  addCustomLabels(
    labels: Array<{
      id: string;
      name: string;
      lat: number;
      lon: number;
      size?: "large" | "medium" | "small" | "tiny";
    }>,
  ): void {
    this.countryLabels?.addCustomLabels(labels);
  }

  /**
   * Clear all custom labels (keeps country labels)
   */
  clearCustomLabels(): void {
    this.countryLabels?.clearCustomLabels();
  }

  async setTexture(preset: TexturePreset): Promise<void> {
    if (!this.renderer || !this.material) return;

    this.config.texture = preset;

    try {
      const loadTexture = this.loadTextureSource(TEXTURE_SOURCES[preset]);
      const timeout = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Texture load timed out after 10s")), 10000),
      );

      const newTex = await Promise.race([loadTexture, timeout]);

      // Safety check if destroyed or component unmounted during load
      if (this.isDestroyed || !this.material || !this.material.uniforms.uTexture) return;

      newTex.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
      newTex.minFilter = THREE.LinearMipmapLinearFilter;
      newTex.magFilter = THREE.LinearFilter;

      // Update uniform
      this.material.uniforms.uTexture.value = newTex;
      this.invalidateFrame();
      this.material.needsUpdate = true;
    } catch (err) {
      console.error(`Failed to set texture ${preset}:`, err);
    }
  }

  private async loadTextureSource(source: TextureSource): Promise<THREE.Texture> {
    if (source.type === "svg") {
      return this.loadSvgTexture(source.url, source.width, source.height);
    }

    return this.textureLoader.loadAsync(source.url);
  }

  private async loadSvgTexture(url: string, width: number, height: number): Promise<THREE.Texture> {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch SVG texture (${response.status})`);
    }

    const svgText = await response.text();
    const sizedSvg = this.resizeSvgTexture(svgText, width, height);
    const svgBlob = new Blob([sizedSvg], { type: "image/svg+xml" });
    const objectUrl = URL.createObjectURL(svgBlob);

    try {
      return await this.textureLoader.loadAsync(objectUrl);
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  private resizeSvgTexture(svgText: string, width: number, height: number): string {
    let updatedSvg = svgText;

    if (updatedSvg.includes("width=")) {
      updatedSvg = updatedSvg.replace(/\bwidth="[^"]*"/i, `width="${width}"`);
    } else {
      updatedSvg = updatedSvg.replace("<svg", `<svg width="${width}"`);
    }

    if (updatedSvg.includes("height=")) {
      updatedSvg = updatedSvg.replace(/\bheight="[^"]*"/i, `height="${height}"`);
    } else {
      updatedSvg = updatedSvg.replace("<svg", `<svg height="${height}"`);
    }

    if (updatedSvg.includes("preserveAspectRatio=")) {
      updatedSvg = updatedSvg.replace(
        /\bpreserveAspectRatio="[^"]*"/i,
        'preserveAspectRatio="none"',
      );
    } else {
      updatedSvg = updatedSvg.replace("<svg", '<svg preserveAspectRatio="none"');
    }

    return updatedSvg;
  }

  setAutoRotate(enabled: boolean, degreesPerSecond?: number): void {
    this.config.autoRotate = enabled;
    if (degreesPerSecond !== undefined) this.config.autoRotateSpeed = degreesPerSecond;
    this.invalidateFrame();
  }

  screenshot(options?: ExportOptions): void {
    this.exporter?.screenshot(options);
  }

  async recordGif(options?: ExportOptions): Promise<void> {
    if (!this.exporter) return;

    const duration = options?.duration || 5;
    const fps = options?.fps || 20;

    this.exporter.startGifCapture(options);

    // The first capture can take long, so the time counts from there.
    let end = Number.POSITIVE_INFINITY;
    while (performance.now() < end) {
      if (this.isDestroyed) return;
      const started = performance.now();
      this.exporter.captureGifFrame();
      const captured = performance.now();
      end = Math.min(end, captured + duration * 1000);
      // Leave the page time for its own work, also when a capture takes long.
      const pause = Math.max(16, 1000 / fps - (captured - started));
      await new Promise((r) => setTimeout(r, pause));
    }
    await this.exporter.stopGifCapture({ ...options, fps });
  }

  async recordVideo(options?: ExportOptions): Promise<void> {
    if (!this.exporter) return;

    const duration = options?.duration || 5;

    await this.exporter.startVideoRecording(options);

    // Record for specified duration
    await new Promise((r) => setTimeout(r, duration * 1000));

    this.exporter.stopVideoRecording();
  }

  setEffects(effects: Partial<EffectsConfig>): void {
    Object.assign(this.config.effects, effects);

    if (!this.material) return;

    // Apply effects to uniforms
    if (effects.atmosphere !== undefined) {
      if (effects.atmosphere && !this.atmosphere) {
        this.createAtmosphere();
      } else if (!effects.atmosphere && this.atmosphere) {
        this.scene.remove(this.atmosphere);
        this.atmosphere.geometry.dispose();
        (this.atmosphere.material as THREE.Material).dispose();
        this.atmosphere = null;
      }
    }
    if (effects.clouds !== undefined) {
      this.material.uniforms.uClouds.value = effects.clouds ? 1 : 0;
    }
    if (effects.cloudSpeed !== undefined) {
      this.material.uniforms.uCloudSpeed.value = effects.cloudSpeed;
    }
    if (effects.cloudOpacity !== undefined) {
      this.material.uniforms.uCloudOpacity.value = effects.cloudOpacity;
    }
    if (effects.atmosphereIntensity !== undefined) {
      this.material.uniforms.uAtmosphereIntensity.value = effects.atmosphereIntensity;
    }
    if (effects.gridLines !== undefined) {
      this.material.uniforms.uGridLines.value = effects.gridLines ? 1 : 0;
    }
    if (effects.gridOpacity !== undefined) {
      this.material.uniforms.uGridOpacity.value = effects.gridOpacity;
    }
    if (effects.cityLights !== undefined) void this.setCityLights(effects.cityLights);
    if (effects.borders !== undefined && this.choropleth) {
      const map = this.choropleth;
      this.countryHighlight?.setBorders(effects.borders, () => map.getBorders());
    }
    if (effects.halo !== undefined || effects.haloColor !== undefined) {
      const { halo = false, haloColor = ember.halo } = this.config.effects;
      this.setHalo(halo, haloColor);
    }
    this.invalidateFrame();
    if (effects.glowPulse !== undefined) {
      this.material.uniforms.uGlowPulse.value = effects.glowPulse ? 1 : 0;
    }
    if (effects.starTwinkle !== undefined && this.stars) {
      (this.stars.material as THREE.ShaderMaterial).uniforms.uTwinkle.value = effects.starTwinkle
        ? 1
        : 0;
    }
  }

  /**
   * Update hover configuration
   * @param hover - Partial hover configuration to merge
   */
  setHover(hover: Partial<HoverConfig>): void {
    if (!this.config.hover) {
      this.config.hover = { enabled: true, minZoom: 0, showValue: true };
    }
    Object.assign(this.config.hover, hover);

    // If disabling hover, hide tooltip immediately
    if (hover.enabled === false) {
      this.hideHoverTooltip();
      this.currentHoveredFeature = null;
    }
  }

  setMarkers(data: MarkerData[], config?: MarkerConfig): void {
    // Create marker layer if it doesn't exist
    if (!this.markerLayer) {
      this.markerLayer = new MarkerLayer(config);
      // Markers follow the globe's orientation, including auto-rotation.
      this.globe?.add(this.markerLayer.getGroup());
      this.markerLayer.setMorph(this.morph);
    } else if (config) {
      this.markerLayer.setConfig(config);
    }

    this.markerLayer.setMarkers(data);
  }

  async setUrbanData(
    points: {
      lat: number;
      lon: number;
      value: number;
      id?: string;
      name?: string;
      label?: string;
    }[],
  ): Promise<void> {
    if (!this.choropleth) return;

    // Save points for regeneration (e.g. radius change)
    this.urbanPoints = points;

    // 1. Map points to urban topology
    const radius = this.config.pointRadius || 140;

    // We force synthetic boundaries to allow user control over radius/visibility
    const urbanData = await UrbanMapper.mapPointsToTopology(points, radius, true);

    // 2. Inject features into ChoroplethRenderer
    // 2. Inject features into ChoroplethRenderer
    // User requested "City Based Gralobe", NOT with all countries.
    // So we REPLACE the existing features with just the cities.
    this.choropleth.setFeatures(urbanData.features);

    // Clear any previous custom labels to prevent duplicates/ghosts
    this.clearCustomLabels();

    // Auto-label the new urban features
    const featureLabels = this.choropleth.getFeatureLabels();
    if (featureLabels.length > 0) {
      // enhance labels with size based on value if possible, or default to medium
      const enhancedLabels = featureLabels.map((l) => ({
        ...l,
        size: "medium" as const, // Force medium visibility so they don't fade too early
      }));
      this.addCustomLabels(enhancedLabels);
    }

    // 3. Render the texture with the new data
    // Use the color scale from the current statistic if available, otherwise default heatmap
    let colorScale: [string, string, string] = ["#ffffb2", "#fd8d3c", "#bd0026"];

    if (this.currentStatistic) {
      const stats = this.getStatisticMetadata(this.currentStatistic);
      if (stats && stats.definition.colorScale) {
        colorScale = stats.definition.colorScale as [string, string, string];
      }
    }

    // Calculate max for domain
    const values = Object.values(urbanData.statistics) as number[];
    const max = Math.max(...values, 1); // Avoid 0/0

    this.choropleth.renderCustomTexture(urbanData.statistics, colorScale, [0, max]);

    // FORCE Update: changing the texture requires notifying the shader
    if (this.material && this.material.uniforms.uDataTexture.value) {
      this.material.uniforms.uDataTexture.value.needsUpdate = true;
      this.material.uniforms.uDataOverlay.value = 1;
    }

    // Update current values for Data Grid
    // Use names/labels if available for better readability in the grid
    const displayValues: Record<string, number> = {};
    let hasNames = false;

    points.forEach((p) => {
      if (p.name || p.label) {
        hasNames = true;
        const key = p.name || p.label || p.id || "Unknown";
        displayValues[key] = p.value;
      }
    });

    // Fallback to statistics IDs if no names provided
    this.currentValues = hasNames ? displayValues : urbanData.statistics;

    // 4. Set effects
    if (this.material) {
      this.material.uniforms.uCityLights.value = 1;
      this.config.effects.cityLights = true;
    }

    // Hide country labels as they are confusing for city-level data
    // We don't hide the group entirely anymore, relying on style="data" or "none" set by user/config
    // But we might want to default to "data" if not set?
    // For now, let's just ensure custom labels are added to dataIds (happens in addCustomLabels)
    // Ensure labels group is visible
    if (this.countryLabels) {
      this.countryLabels.getGroup().visible = true;
    }
  }

  resize(width: number, height: number): void {
    this.config.width = width;
    this.config.height = height;
    this.handleResize();
  }

  toggleProjection(): void {
    const pendingMorph = gsap
      .getTweensOf(this)
      .find((tween) => typeof tween.vars.morph === "number")?.vars.morph;
    // Reverse the requested view even before a slow animation has reached
    // its halfway point, so rapid keyboard/toolbar toggles remain responsive.
    if ((pendingMorph ?? this.morph) > 0.5) {
      this.toFlat();
    } else {
      this.toGlobe();
    }
  }

  async toggleFullscreen(): Promise<void> {
    await toggleMapFullscreen(this.container);
    this.handleFullscreenChange();
  }

  isFullscreen(): boolean {
    return isMapFullscreen(this.container);
  }

  getCurrentData(): Record<string, number> {
    // 1. If we are displaying a custom statistic (e.g. from main.ts), use that source of truth
    if (this.currentStatistic) {
      // Check if it's a custom stat object passed directly to setStatistic logic
      if (this.currentValues) {
        if (this.choropleth) {
          // Enhanced lookup: Try to find names for IDs
          const result: Record<string, number> = {};
          const entries = Array.isArray(this.currentValues)
            ? this.currentValues // Should not happen with current types but safety
            : Object.entries(this.currentValues);

          for (const [id, value] of entries) {
            // Try to resolve name from topology
            const name = this.choropleth.getFeatureName(id) || id;
            // Handle duplicates if needed? For now simple overwrite
            result[name] = value;
          }
          return result;
        }
        return this.currentValues;
      }

      // Check built-ins
      // Check built-ins
      const internalStat = INTERNAL_STATISTICS.find((s) => s.id === this.currentStatistic);

      if (internalStat) {
        const result: Record<string, number> = {};

        // Use choropleth stats if available, fall back to global data for built-ins
        const statsMap = this.choropleth?.getStatsMap();
        const hasMapData = statsMap && statsMap.size > 0;

        if (hasMapData) {
          statsMap.forEach((countryStats, key) => {
            const val = internalStat.accessor(countryStats);
            const name = countryStats.name || key;
            if (val !== undefined && val !== null) {
              result[name] = val;
            }
          });
        } else {
          // Robust fallback for built-in stats directly from data array
          WORLD_STATISTICS.forEach((country) => {
            const val = internalStat.accessor(country);
            if (val !== undefined && val !== null) {
              result[country.name || country.code] = val;
            }
          });
        }

        return result;
      }
    }

    // Fallback: Empty data
    return {};
  }

  destroy(): void {
    this.isDestroyed = true;
    this.container.removeAttribute("data-gralobe-expanded");
    this.visibilityObserver?.disconnect();
    this.visibilityObserver = null;

    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }

    this.stopTour();
    this.flightRequest++;
    this.cameraFlight?.kill();
    this.countryHighlight?.dispose();
    this.countryHighlight = null;
    this.pauseTimeline();
    this.timelineTween?.kill();
    gsap.killTweensOf(this);
    if (this.camera) gsap.killTweensOf([this.camera.position, this.camera.up]);
    if (this.controls) gsap.killTweensOf(this.controls.target);
    if (this.globe) gsap.killTweensOf([this.globe.rotation, this.globe.quaternion]);

    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("keydown", this.handleKeydown);
    document.removeEventListener("fullscreenchange", this.handleFullscreenChange);

    // Clean up ResizeObserver
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }

    // Dispose helper components
    this.categoryGUIs.forEach((g) => {
      g.destroy();
    });
    this.categoryGUIs = [];
    this.legend?.dispose();
    this.countryProfile?.dispose();
    this.countryProfile = null;
    this.chartPanel?.dispose();
    this.chartPanel = null;
    this.countryLabels?.dispose();
    this.markerLayer?.dispose();
    this.controls?.removeEventListener("change", this.invalidateFrame);
    this.controls?.removeEventListener("start", this.yieldToVisitor);
    this.controls?.dispose();
    this.toolbar?.dispose();
    this.dataGrid?.dispose();
    this.trendPanel?.dispose();
    this.helpManual?.dispose();
    this.searchBar?.dispose();
    this.watchlistStrip?.dispose();

    // Remove hover tooltip
    if (this.hoverTooltip && this.hoverTooltip.parentNode) {
      this.hoverTooltip.parentNode.removeChild(this.hoverTooltip);
      this.hoverTooltip = null;
    }

    // Remove tooltips
    document.querySelectorAll(".lil-gui-tooltip").forEach((el) => {
      el.remove();
    });

    // Dispose Three.js objects
    this.globe?.geometry.dispose();
    (this.globe?.material as THREE.Material)?.dispose();
    this.halo?.geometry.dispose();
    (this.halo?.material as THREE.Material)?.dispose();
    (this.material?.uniforms.uNightTexture.value as THREE.Texture | null)?.dispose();
    this.atmosphere?.geometry.dispose();
    (this.atmosphere?.material as THREE.Material)?.dispose();
    this.stars?.geometry.dispose();
    (this.stars?.material as THREE.Material)?.dispose();
    const activeDataTexture = this.material?.uniforms.uDataTexture.value as THREE.Texture | null;
    if (activeDataTexture && activeDataTexture !== this.dataTexture) activeDataTexture.dispose();
    this.dataTexture?.dispose();

    // Clear scene to ensure all meshes are detached
    this.scene?.clear();

    // Force WebGL Context Loss to prevent leaks (limit ~16 contexts)
    // This is critical for dashboards with multiple globes
    try {
      this.renderer?.dispose();
      this.renderer?.forceContextLoss();
      // Also try extension approach for older three.js/browsers if forceContextLoss not exposed directly
      const context = this.renderer?.getContext();
      context?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch (e) {
      console.warn("Error forcing context loss:", e);
    }

    if (this.renderer?.domElement && this.container?.contains(this.renderer.domElement)) {
      this.container.removeChild(this.renderer.domElement);
    }

    // Break references
    // @ts-expect-error
    this.renderer = null;
    // @ts-expect-error
    this.scene = null;
    // @ts-expect-error
    this.camera = null;
  }

  private addTooltip(controller: any, text: string) {
    // Increase delay to ensure DOM is ready
    setTimeout(() => {
      const domElement = controller.domElement;
      if (!domElement) return;

      // Look for lil-controller and lil-name classes
      const row = domElement.closest(".lil-controller") || domElement.closest(".controller");
      if (!row) return;

      const nameEl = row.querySelector(".lil-name") || row.querySelector(".name");
      if (!nameEl) return;

      // Check duplicate
      if (nameEl.querySelector(".gralobe-help-icon")) return;

      // Create Icon Container
      const iconContainer = document.createElement("div");
      Object.assign(iconContainer.style, {
        display: "inline-flex",
        marginLeft: "auto", // Push to right if flex
        paddingLeft: "8px",
        cursor: "help",
        pointerEvents: "auto",
      });

      // Create The Icon Visual
      const helpIcon = document.createElement("div");
      helpIcon.className = "gralobe-help-icon";
      helpIcon.innerText = "?";

      // Styles
      Object.assign(helpIcon.style, {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "10px",
        height: "10px",
        borderRadius: "50%",
        background: ember.highlight,
        border: `1px solid ${ember.line}`,
        color: ember.text,
        fontSize: "8px",
        fontWeight: "bold",
        transition: "all 0.2s ease",
      });

      // Hover
      helpIcon.onmouseenter = () => {
        helpIcon.style.background = ember.accent;
        helpIcon.style.color = ember.ink;
      };
      helpIcon.onmouseleave = () => {
        helpIcon.style.background = ember.highlight;
        helpIcon.style.color = ember.text;
      };

      iconContainer.appendChild(helpIcon);
      nameEl.appendChild(iconContainer);

      // Tooltip Logic (Same as before but simplified)
      const showTooltip = (e: MouseEvent) => {
        const existing = document.getElementById("gralobe-active-tooltip");
        if (existing) existing.remove();

        const tooltip = document.createElement("div");
        tooltip.id = "gralobe-active-tooltip";
        tooltip.innerHTML = text;

        Object.assign(tooltip.style, {
          position: "fixed",
          background: ember.surface,
          color: ember.text,
          padding: "10px 14px",
          borderRadius: "6px",
          fontSize: "12px",
          lineHeight: "1.5",
          maxWidth: "250px",
          zIndex: "99",
          border: `1px solid ${ember.line}`,
          boxShadow: "0 8px 32px rgba(0,0,0,0.8)",
          pointerEvents: "none",
          fontFamily: uiFont,
          backdropFilter: "blur(8px)",
          // Initial Position
          left: e.clientX + 15 + "px",
          top: e.clientY + 15 + "px",
        });

        document.body.appendChild(tooltip);

        const moveHandler = (moveEvent: MouseEvent) => {
          tooltip.style.left = moveEvent.clientX + 15 + "px";
          tooltip.style.top = moveEvent.clientY + 15 + "px";
        };

        const leaveHandler = () => {
          tooltip.remove();
          window.removeEventListener("mousemove", moveHandler);
          iconContainer.removeEventListener("mouseleave", leaveHandler);
        };

        window.addEventListener("mousemove", moveHandler);
        iconContainer.addEventListener("mouseleave", leaveHandler);
      };

      iconContainer.addEventListener("mouseenter", showTooltip);
    }, 500); // 500ms delay to be safe
  }

  private getStatisticMetadata(id: string): StatisticData | null {
    // Check built-in statistics
    if (BUILT_IN_STATISTICS[id as keyof typeof BUILT_IN_STATISTICS]) {
      const def = BUILT_IN_STATISTICS[id as keyof typeof BUILT_IN_STATISTICS];

      // For built-in stats, we map from WORLD_STATISTICS data
      const internalStat = INTERNAL_STATISTICS.find((s) => s.id === id);
      const values: Record<string, number> = {};

      let previousValues: Record<string, number> | undefined;

      if (internalStat) {
        WORLD_STATISTICS.forEach((country) => {
          const val = internalStat.accessor(country);
          if (val !== undefined && val !== null) {
            values[country.id] = val;
          }
        });

        if (internalStat.previousAccessor) {
          previousValues = {};
          WORLD_STATISTICS.forEach((country) => {
            const val = internalStat.previousAccessor?.(country);
            if (val !== undefined && val !== null) {
              (previousValues as Record<string, number>)[country.id] = val;
            }
          });
        }
      }

      return {
        definition: def,
        values,
        previousValues,
      };
    }

    // Check world statistics
    const worldStat = INTERNAL_STATISTICS.find((s) => s.id === id);
    if (worldStat) {
      // For these internal stats, we also map from WORLD_STATISTICS
      const values: Record<string, number> = {};
      WORLD_STATISTICS.forEach((country) => {
        const val = worldStat.accessor(country);
        if (val !== undefined && val !== null) {
          values[country.id] = val;
        }
      });

      let previousValues: Record<string, number> | undefined;
      if (worldStat.previousAccessor) {
        previousValues = {};
        WORLD_STATISTICS.forEach((country) => {
          const val = worldStat.previousAccessor?.(country);
          if (val !== undefined && val !== null) {
            (previousValues as Record<string, number>)[country.id] = val;
          }
        });
      }

      return {
        definition: {
          id: worldStat.id,
          name: worldStat.name,
          unit: worldStat.unit,
          description: worldStat.description,
          colorScale: worldStat.colorScale as [string, string, string],
          domain: worldStat.domain as [number, number],
          format: worldStat.format,
        },
        values,
        previousValues,
      };
    }

    return null;
  }
}
