import type { TexturePreset } from "./types";

export type TextureSource = {
  /** Loads the address of the image. The images come with the package. */
  load: () => Promise<{ default: string }>;
  /** Pixel size to draw an SVG at. */
  svgSize?: [width: number, height: number];
};

const lights = () => import("map-files/lights");

export const TEXTURE_SOURCES: Record<TexturePreset, TextureSource> = {
  satellite: { load: () => import("map-files/satellite") },
  natural: { load: () => import("map-files/natural") },
  dark: { load: lights },
  light: { load: () => import("map-files/light") },
  night: { load: lights },
  topographic: { load: () => import("map-files/topographic") },
  day: { load: () => import("map-files/day") },
  bathymetry: { load: () => import("map-files/bathymetry") },
  atlas: { load: () => import("map-files/atlas"), svgSize: [8192, 4096] },
};

export const TEXTURE_PRESETS = Object.keys(TEXTURE_SOURCES) as TexturePreset[];
