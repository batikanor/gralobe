/**
 * StatCard
 *
 * Renders a shareable image summarizing one country's current statistic
 * (and trend, if available) as a 2D canvas. Pure canvas drawing — no WebGL,
 * so it never competes for GPU context budget with the globe itself.
 */

import { ember, uiFont } from "../lib/ember";

export interface StatCardTrend {
  direction: "up" | "down" | "flat";
  /** e.g. "+2.3% vs last year" */
  label: string;
}

export interface StatCardParams {
  countryName: string;
  statLabel: string;
  formattedValue: string;
  trend?: StatCardTrend | null;
  colorScale: [string, string, string];
}

const CARD_WIDTH = 1200;
const CARD_HEIGHT = 630;

function fitFontSize(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  startSize: number,
  weight: number,
  minSize = 28,
): number {
  let size = startSize;
  ctx.font = `${weight} ${size}px ${uiFont}`;
  while (ctx.measureText(text).width > maxWidth && size > minSize) {
    size -= 2;
    ctx.font = `${weight} ${size}px ${uiFont}`;
  }
  return size;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawGlobeMotif(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((-32 * Math.PI) / 180);
  ctx.translate(-cx, -cy);
  ctx.strokeStyle = ember.accent;
  ctx.globalAlpha = 0.54;
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.clip();

  // Latitude rings
  [0.5, 0.82].forEach((ratio) => {
    const ry = r * 0.12;
    const rx = r * Math.sqrt(1 - ratio * ratio);
    ctx.beginPath();
    ctx.ellipse(cx, cy - r * ratio, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * ratio, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.beginPath();
  ctx.ellipse(cx, cy, r, r * 0.16, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Longitude rings
  [0.35, 0.7].forEach((ratio) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * ratio, r, 0, 0, Math.PI * 2);
    ctx.stroke();
  });

  ctx.restore();
}

/**
 * Draw a 1200x630 shareable card for the given country/statistic.
 */
export function renderStatCard(params: StatCardParams): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const [low, mid, high] = params.colorScale;

  const cx = CARD_WIDTH - 260;
  const cy = CARD_HEIGHT / 2;
  const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 460);
  glow.addColorStop(0, ember.land);
  glow.addColorStop(1, ember.sky);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);
  drawGlobeMotif(ctx, cx, cy, 200);

  // Keep the statistic's own scale visible without tinting the text or background.
  const grad = ctx.createLinearGradient(0, 0, CARD_WIDTH, 0);
  grad.addColorStop(0, low);
  grad.addColorStop(0.5, mid);
  grad.addColorStop(1, high);
  ctx.fillStyle = grad;
  ctx.fillRect(0, CARD_HEIGHT - 6, CARD_WIDTH, 6);

  ctx.textBaseline = "top";

  // Wordmark
  ctx.fillStyle = ember.accent;
  ctx.font = `700 32px ${uiFont}`;
  ctx.fillText("gralobe", 64, 54);

  // Country name (auto-shrinks to fit)
  const nameSize = fitFontSize(ctx, params.countryName, 620, 64, 700, 32);
  ctx.fillStyle = ember.text;
  ctx.font = `700 ${nameSize}px ${uiFont}`;
  ctx.fillText(params.countryName, 64, 190, 620);

  // Stat label
  ctx.fillStyle = ember.muted;
  const statLabel = params.statLabel.toUpperCase();
  const labelSize = fitFontSize(ctx, statLabel, 620, 20, 600, 16);
  ctx.font = `600 ${labelSize}px ${uiFont}`;
  ctx.fillText(statLabel, 64, 280, 620);

  // Big value (auto-shrinks to fit)
  const valueSize = fitFontSize(ctx, params.formattedValue, 620, 96, 800, 44);
  ctx.fillStyle = ember.accent;
  ctx.font = `800 ${valueSize}px ${uiFont}`;
  ctx.fillText(params.formattedValue, 64, 310, 620);

  // Trend badge
  if (params.trend) {
    const { direction, label } = params.trend;
    const color = direction === "up" ? "#8fe0a8" : direction === "down" ? "#f6a3a3" : "#dcdcdc";
    const bg =
      direction === "up"
        ? "rgba(46,125,70,0.4)"
        : direction === "down"
          ? "rgba(168,31,29,0.4)"
          : "rgba(150,150,150,0.35)";
    const arrow = direction === "up" ? "▲" : direction === "down" ? "▼" : "●";
    const text = `${arrow} ${label}`;

    const badgeFontSize = fitFontSize(ctx, text, 584, 24, 600, 16);
    ctx.font = `600 ${badgeFontSize}px ${uiFont}`;
    const textWidth = Math.min(584, ctx.measureText(text).width);
    const badgeY = 450;
    const paddingX = 18;
    roundRect(ctx, 64, badgeY, textWidth + paddingX * 2, 48, 24);
    ctx.fillStyle = bg;
    ctx.fill();

    ctx.fillStyle = color;
    ctx.textBaseline = "middle";
    ctx.fillText(text, 64 + paddingX, badgeY + 24, 584);
    ctx.textBaseline = "top";
  }

  // Footer
  ctx.fillStyle = ember.muted;
  ctx.font = `500 15px ${uiFont}`;
  ctx.fillText("Made with Gralobe — npmjs.com/package/gralobe", 64, CARD_HEIGHT - 46);

  return canvas;
}

/**
 * Trigger a browser download of the rendered card as a PNG.
 */
export function downloadStatCard(canvas: HTMLCanvasElement, filename: string): void {
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    try {
      a.click();
    } finally {
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  }, "image/png");
}
