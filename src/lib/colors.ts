import * as THREE from "three";

const known = new Map<string, { r: number; g: number; b: number }>();

/** The parts of a CSS color from 0 to 255: `#ff8800`, `#f80`, `orange` or `rgb(255 136 0)`. */
export function readColor(color: string): { r: number; g: number; b: number } {
  let parts = known.get(color);
  if (!parts) {
    const { r, g, b } = new THREE.Color(color).getRGB({ r: 0, g: 0, b: 0 }, THREE.SRGBColorSpace);
    parts = { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
    known.set(color, parts);
  }
  return parts;
}
