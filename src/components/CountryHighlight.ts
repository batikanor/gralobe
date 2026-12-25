import { gsap } from "gsap";
import * as THREE from "three";
import { ember, uiFont } from "../lib/ember";

const MASK_WIDTH = 4096;
const MASK_HEIGHT = 2048;
const FADE_SECONDS = 0.6;
/**
 * One color channel per country, so two can cross-fade within one texture.
 * The blue channel holds the borders of all countries.
 */
const CHANNELS = [
  { fill: "#b00000", line: "#ff0000", rest: "#00ffff" },
  { fill: "#00b000", line: "#00ff00", rest: "#ff00ff" },
] as const;

export interface HighlightTarget {
  /** Area on an equirectangular 4096 × 2048 canvas. */
  path: Path2D;
  /** The line around it, without the edge of the map. */
  border: Path2D;
  name: string;
  point: [lon: number, lat: number];
}

export interface HighlightStyle {
  color: string;
  dim: number;
  label: string | false;
}

interface Callout {
  text: string;
  point: [lon: number, lat: number];
}

const smooth = (value: number) => THREE.MathUtils.smoothstep(value, 0, 1);

/**
 * Lights up one country at a time. The globe's shader draws the fill, outline
 * and glow from a mask, so they follow both projections and appear in exports.
 * The name and its leader line are drawn on a canvas above the map.
 */
export class CountryHighlight {
  readonly uniforms = {
    uHighlightTexture: { value: null as THREE.Texture | null },
    uHighlightWeights: { value: new THREE.Vector2() },
    uHighlightColor: { value: new THREE.Color() },
    uHighlight: { value: 0 },
    uHighlightDim: { value: 0 },
    uBorders: { value: 0 },
  };
  private mask: CanvasRenderingContext2D | null = null;
  private hasBorders = false;
  private overlay: HTMLDivElement | null = null;
  private pen: CanvasRenderingContext2D | null = null;
  private callouts: (Callout | null)[] = [null, null];
  private color: string = ember.secondary;
  private readonly still = window.matchMedia("(prefers-reduced-motion: reduce)");
  private readonly local = new THREE.Vector3();
  private readonly normal = new THREE.Vector3();
  private readonly toCamera = new THREE.Vector3();

  private readonly container: HTMLElement;
  private readonly radius: number;
  private readonly onChange: () => void;

  constructor(container: HTMLElement, radius: number, onChange: () => void) {
    this.container = container;
    this.radius = radius;
    this.onChange = onChange;
  }

  /** Maps that never highlight a country keep their markup unchanged. */
  private createOverlay(): HTMLDivElement {
    const overlay = document.createElement("div");
    overlay.className = "gralobe-highlight";
    overlay.setAttribute("role", "img");
    Object.assign(overlay.style, {
      position: "absolute",
      inset: "0",
      zIndex: "6",
      pointerEvents: "none",
    });
    const canvas = document.createElement("canvas");
    Object.assign(canvas.style, { display: "block", width: "100%", height: "100%" });
    overlay.appendChild(canvas);
    this.pen = canvas.getContext("2d")!;
    this.container.appendChild(overlay);
    return overlay;
  }

  show(target: HighlightTarget, style: HighlightStyle): void {
    const weights = this.uniforms.uHighlightWeights.value;
    // Reuse the channel that is less visible. The other one fades out.
    const slot = weights.x <= weights.y ? 0 : 1;
    weights.setComponent(slot, 0);
    this.paintMask(slot, target);

    const text = style.label === false ? "" : style.label || target.name;
    this.callouts[slot] = { text, point: target.point };
    this.color = style.color;
    // The globe's shader writes display values, not linear ones.
    this.uniforms.uHighlightColor.value.set(style.color).convertLinearToSRGB();
    this.uniforms.uHighlightDim.value = THREE.MathUtils.clamp(style.dim, 0, 1);
    this.overlay ??= this.createOverlay();
    this.overlay.hidden = false;
    this.overlay.setAttribute("aria-label", `${text || target.name} highlighted`);
    this.fade(slot === 0 ? [1, 0] : [0, 1], 1);
  }

  hide(): void {
    this.fade([0, 0], 0);
  }

  private fade([x, y]: [number, number], strength: number): void {
    const { uHighlightWeights, uHighlight } = this.uniforms;
    gsap.killTweensOf([uHighlightWeights.value, uHighlight]);
    const motion = {
      duration: this.still.matches ? 0 : FADE_SECONDS,
      ease: "power2.inOut",
      onUpdate: this.onChange,
      onComplete: this.onChange,
    };
    gsap.to(uHighlightWeights.value, { x, y, ...motion });
    gsap.to(uHighlight, { value: strength, ...motion });
    this.onChange();
  }

  /** Show or hide the borders. They are painted once, when first needed. */
  setBorders(visible: boolean, getPath: () => Path2D): void {
    if (visible && !this.hasBorders) {
      const pen = this.openMask();
      pen.save();
      pen.globalCompositeOperation = "lighten";
      pen.lineJoin = "round";
      pen.lineWidth = 1.6;
      pen.strokeStyle = "#0000ff";
      pen.stroke(getPath());
      pen.restore();
      this.uniforms.uHighlightTexture.value!.needsUpdate = true;
      this.hasBorders = true;
    }
    this.uniforms.uBorders.value = visible ? 1 : 0;
    this.onChange();
  }

  private openMask(): CanvasRenderingContext2D {
    if (!this.mask) {
      const canvas = document.createElement("canvas");
      canvas.width = MASK_WIDTH;
      canvas.height = MASK_HEIGHT;
      this.mask = canvas.getContext("2d")!;
      this.mask.fillRect(0, 0, MASK_WIDTH, MASK_HEIGHT);
      this.uniforms.uHighlightTexture.value = new THREE.CanvasTexture(canvas);
    }
    return this.mask;
  }

  private paintMask(slot: number, { path, border }: HighlightTarget): void {
    const pen = this.openMask();
    const { fill, line, rest } = CHANNELS[slot];
    pen.save();
    pen.globalCompositeOperation = "multiply";
    pen.fillStyle = rest;
    pen.fillRect(0, 0, MASK_WIDTH, MASK_HEIGHT);
    // Keep the brighter value per channel, which leaves the other one alone.
    pen.globalCompositeOperation = "lighten";
    pen.fillStyle = pen.shadowColor = fill;
    pen.shadowBlur = 23;
    pen.fill(path);
    pen.shadowBlur = 0;
    pen.lineJoin = "round";
    pen.lineWidth = 3.1;
    pen.strokeStyle = line;
    pen.stroke(border);
    pen.restore();
    if (this.uniforms.uHighlightTexture.value)
      this.uniforms.uHighlightTexture.value.needsUpdate = true;
  }

  /** Draw the callout above the live map. */
  render(camera: THREE.Camera, globe: THREE.Mesh, morph: number): void {
    if (!this.overlay || !this.pen || this.overlay.hidden) return;
    const { uHighlight } = this.uniforms;
    if (uHighlight.value === 0 && gsap.getTweensOf(uHighlight).length === 0) {
      this.overlay.hidden = true;
      return;
    }
    const canvas = this.pen.canvas;
    const { clientWidth: width, clientHeight: height } = this.overlay;
    const ratio = Math.min(window.devicePixelRatio, 2);
    if (
      canvas.width !== Math.round(width * ratio) ||
      canvas.height !== Math.round(height * ratio)
    ) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
    }
    this.pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    this.pen.clearRect(0, 0, width, height);
    this.draw(this.pen, width, height, camera, globe, morph);
  }

  /** Draw the callout onto any canvas, including exports. */
  draw(
    pen: CanvasRenderingContext2D,
    width: number,
    height: number,
    camera: THREE.Camera,
    globe: THREE.Mesh,
    morph: number,
  ): void {
    const weights = this.uniforms.uHighlightWeights.value;
    this.callouts.forEach((callout, slot) => {
      // Let one name leave before the next one arrives.
      const alpha = smooth(weights.getComponent(slot) * 2 - 1);
      if (!callout || alpha < 0.01) return;
      const [x, y, facing] = this.project(callout.point, width, height, camera, globe, morph);
      if (alpha * facing < 0.01) return;
      pen.save();
      pen.globalAlpha = alpha * facing;
      if (callout.text) this.drawName(pen, callout.text, x, y, width, height);
      this.drawPin(pen, x, y, THREE.MathUtils.clamp(width / 1300, 0.78, 1.55));
      pen.restore();
    });
  }

  /** Screen position of a coordinate, and how far it faces the viewer (0-1). */
  private project(
    [lon, lat]: [number, number],
    width: number,
    height: number,
    camera: THREE.Camera,
    globe: THREE.Mesh,
    morph: number,
  ): [x: number, y: number, facing: number] {
    const lonRad = THREE.MathUtils.degToRad(lon);
    const latRad = THREE.MathUtils.degToRad(lat);
    this.normal.set(
      Math.cos(latRad) * Math.sin(lonRad),
      Math.sin(latRad),
      Math.cos(latRad) * Math.cos(lonRad),
    );
    // The same unfolding as the globe's vertex shader.
    const round = smooth(morph);
    this.local
      .set(lonRad * this.radius, latRad * this.radius, 0.15)
      .lerp(this.toCamera.copy(this.normal).multiplyScalar(this.radius + 0.15), round)
      .applyMatrix4(globe.matrixWorld);
    this.normal.transformDirection(globe.matrixWorld);
    this.toCamera.copy(camera.position).sub(this.local).normalize();
    const facing = THREE.MathUtils.smoothstep(this.normal.dot(this.toCamera), 0.02, 0.18);
    this.local.project(camera);
    return [
      (this.local.x * 0.5 + 0.5) * width,
      (-this.local.y * 0.5 + 0.5) * height,
      THREE.MathUtils.lerp(1, facing, round),
    ];
  }

  private drawName(
    pen: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    width: number,
    height: number,
  ): void {
    const size = Math.round(17 * THREE.MathUtils.clamp(width / 1300, 0.78, 1.55));
    const reach = Math.min(width, height) * 0.075;
    pen.font = `560 ${size}px ${uiFont}`;
    const length = pen.measureText(text).width;
    // Lead to the side with room for the whole name.
    const side = x + reach * 2.4 + length + 20 > width ? -1 : 1;
    const top = Math.max(size, y - reach);
    const end = x + side * reach * 2.4;
    pen.lineWidth = 1.15;
    pen.strokeStyle = "rgba(255, 243, 210, 0.81)";
    pen.beginPath();
    pen.moveTo(x, y);
    pen.lineTo(x + side * reach, top);
    pen.lineTo(end, top);
    pen.stroke();
    pen.textAlign = side > 0 ? "left" : "right";
    pen.textBaseline = "middle";
    pen.lineJoin = "round";
    pen.lineWidth = 4;
    pen.strokeStyle = "rgba(16, 14, 12, 0.78)";
    pen.strokeText(text, end + side * 8, top);
    pen.fillStyle = "#fff";
    pen.fillText(text, end + side * 8, top);
  }

  private drawPin(pen: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
    const dot = (radius: number, color: string) => {
      pen.fillStyle = color;
      pen.beginPath();
      pen.arc(x, y, radius, 0, Math.PI * 2);
      pen.fill();
    };
    pen.shadowBlur = 9;
    pen.shadowColor = this.color;
    dot(4.6 * scale, this.color);
    pen.shadowBlur = 0;
    dot(2.2 * scale, "#fff");
    if (this.still.matches) return;
    const phase = ((performance.now() / 1000) % 1.5) / 1.5;
    pen.globalAlpha *= 1 - phase;
    pen.lineWidth = 1.6;
    pen.strokeStyle = this.color;
    pen.beginPath();
    pen.arc(x, y, scale * (6 + phase * 14), 0, Math.PI * 2);
    pen.stroke();
  }

  dispose(): void {
    gsap.killTweensOf([this.uniforms.uHighlightWeights.value, this.uniforms.uHighlight]);
    this.uniforms.uHighlightTexture.value?.dispose();
    this.overlay?.remove();
  }
}
