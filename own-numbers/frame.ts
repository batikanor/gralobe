import type { MapContent } from "./map";
import { colorRange, formatNumber } from "./scale";
import { texts } from "./texts";

/** All numbers that share one color scale: those of every year, or of the one list. */
export const allNumbers = ({ values, years }: MapContent) =>
  Object.values(years ?? { all: values }).flatMap((year) => Object.values(year));

/** The words at the two ends of the legend. */
export function rangeEnds(content: MapContent): [low: string, high: string] {
  const { language, unit } = content;
  const { low, high, capped } = colorRange(allNumbers(content));
  const end = formatNumber(high, unit, language, true);
  return [formatNumber(low, unit, language, true), capped ? texts[language].orMore(end) : end];
}

/** Write the year, the title, the legend and the source onto a picture of the map. */
export function drawWords(
  pen: CanvasRenderingContext2D,
  width: number,
  height: number,
  content: MapContent,
  year?: string,
) {
  const { title, source, language, colors } = content;
  const size = Math.max(0.55, Math.min(width / 1280, height / 720));
  const edge = 36 * size;
  const barWidth = 300 * size;
  const write = (
    text: string,
    x: number,
    y: number,
    pixels: number,
    color: string,
    weight = 400,
  ) => {
    pen.font = `${weight} ${pixels * size}px Geist, system-ui, sans-serif`;
    pen.fillStyle = color;
    // Long words become narrower instead of leaving the picture.
    pen.fillText(text, x, y, width - 2 * edge);
  };
  pen.save();
  pen.shadowColor = "#100e0c";
  pen.shadowBlur = 8 * size;
  pen.textBaseline = "alphabetic";
  if (year) write(year, edge - 4 * size, edge + 84 * size, 116, "#ffdc86", 600);

  let y = height - edge;
  if (source) {
    write(texts[language].source(source), edge, y, 16, "#bcafa4");
    y -= 30 * size;
  }
  const [low, high] = rangeEnds(content);
  write(low, edge, y, 18, "#fff7e9");
  pen.textAlign = "right";
  write(high, edge + barWidth, y, 18, "#fff7e9");
  pen.textAlign = "left";
  y -= 34 * size;
  const bar = pen.createLinearGradient(edge, 0, edge + barWidth, 0);
  for (const [i, color] of colors.entries()) bar.addColorStop(i / 2, color);
  pen.fillStyle = bar;
  pen.fillRect(edge, y, barWidth, 12 * size);
  write(title, edge, y - 16 * size, 26, "#fff7e9", 600);
  pen.restore();
}
