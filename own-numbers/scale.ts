import type { Language } from "./texts";

export type Colors = [low: string, middle: string, high: string];

export const palettes: Record<string, Colors> = {
  Orange: ["#fff0e0", "#ffb27d", "#d94801"],
  Blue: ["#e0f2ff", "#7cc0f5", "#1f6fd0"],
  Green: ["#eaf7e0", "#8fd07f", "#1f8f4a"],
  Purple: ["#f3e8ff", "#c39af0", "#7d3fd0"],
};

/** A scale from nearly white to the given color. */
export function scaleTo(color: string): Colors {
  const mix = (white: number) =>
    `#${[1, 3, 5]
      .map((i) => Number.parseInt(color.slice(i, i + 2), 16))
      .map((part) => Math.round(part + (255 - part) * white))
      .map((part) => part.toString(16).padStart(2, "0"))
      .join("")}`;
  return [mix(0.88), mix(0.45), color];
}

/** The color for a part of the way from the first to the last color. */
export function colorAt(colors: Colors, part: number): string {
  const way = Math.min(1, Math.max(0, part)) * 2;
  const [from, to] = way < 1 ? colors : colors.slice(1);
  const channel = (color: string, i: number) => Number.parseInt(color.slice(i, i + 2), 16);
  const mixed = [1, 3, 5].map((i) => {
    const start = channel(from, i);
    return Math.round(start + (channel(to, i) - start) * (way < 1 ? way : way - 1));
  });
  return `rgb(${mixed.join(", ")})`;
}

export interface Range {
  low: number;
  high: number;
  /** True when a few very large numbers lie above the range. */
  capped: boolean;
}

/** Round numbers for the two ends of the color scale. */
export function colorRange(values: number[]): Range {
  const sorted = [...values].sort((a, b) => a - b);
  if (sorted.length === 0) return { low: 0, high: 1, capped: false };
  const smallest = sorted[0];
  const largest = sorted[sorted.length - 1];
  if (smallest === largest) {
    const room = Math.abs(largest) || 1;
    return {
      low: Math.min(0, largest - (largest > 0 ? 0 : room)),
      high: Math.max(0, largest) || room,
      capped: false,
    };
  }
  // China and India would leave all other countries nearly white on a map of
  // the population. Let the strongest color start where most countries end.
  const most = sorted[Math.floor((sorted.length - 1) * 0.9)];
  const capped =
    sorted.length >= 10 && largest - smallest > 3 * (most - smallest) && most > smallest;
  const top = capped ? most : largest;
  const span = top - smallest;
  const power = 10 ** Math.floor(Math.log10(span / 5));
  const step = [1, 2, 5, 10].map((n) => n * power).find((n) => span / n <= 10) ?? 10 * power;
  const tidy = (n: number) => Number((n * step).toPrecision(12));
  let low = tidy(Math.floor(smallest / step));
  if (smallest >= 0 && smallest < span * 0.25) low = 0;
  return { low, high: tidy(Math.ceil(top / step)), capped };
}

/** @param exact Keep all digits, for the round numbers at the ends of the legend. */
export function formatNumber(
  value: number,
  unit: string,
  language: Language = "en",
  exact = false,
): string {
  const size = Math.abs(value);
  const digits = exact
    ? { maximumSignificantDigits: 10 }
    : size > 0 && size < 1
      ? { maximumSignificantDigits: 2 }
      : { maximumFractionDigits: size >= 1e6 ? 1 : size >= 1000 ? 0 : size >= 10 ? 1 : 2 };
  // "|| 0" also turns -0 into 0.
  const text = (value || 0).toLocaleString(language, {
    ...digits,
    ...(size >= 1e6 && { notation: "compact" }),
  });
  if (!unit) return text;
  if (language === "en") {
    if (/^[$€£¥₺₹]$/.test(unit)) return value < 0 ? `-${unit}${text.slice(1)}` : unit + text;
    if (/^[%°‰]/.test(unit)) return text + unit;
  }
  return `${text} ${unit}`;
}
