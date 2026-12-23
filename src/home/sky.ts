import { mix, rad, smooth, unit } from "./scenes";
import { destination } from "./travel";

type Project = (lon: number, lat: number, elevation?: number) => number[];
const hubs: [string, number, number, number][] = [
  ["São Paulo", -46.63, -23.55, -3],
  ["Accra", -0.19, 5.56, 0],
  ["Tokyo", 139.69, 35.68, 9],
];
export function clock(hours: number) {
  const minutes = Math.round(hours * 60);
  return [Math.floor(minutes / 60) % 24, minutes % 60]
    .map((n) => n.toString().padStart(2, "0"))
    .join(":");
}

export function drawClocks(
  pen: CanvasRenderingContext2D,
  project: Project,
  centerX: number,
  centerY: number,
  width: number,
  alpha: number,
  seconds: number,
) {
  const u = smooth((seconds - 1.6) / 2.5);
  const hours = mix(9, 12, u);
  const scale = Math.max(0.68, Math.min(width / 590, 1.42));
  pen.save();
  pen.globalAlpha = alpha * smooth((seconds - 1.6) / 0.48);
  pen.textAlign = "center";
  pen.lineWidth = 1.3;
  for (const [i, [name, lon, lat, offset]] of hubs.entries()) {
    const [x, y, visible] = project(lon, lat);
    const tx = centerX + (i - 1) * width * 0.326;
    const ty = centerY + width * [0.158, -0.168, 0.1][i];
    const ink = i === 2 ? "#ffc16b" : "#80e5ff";
    pen.save();
    pen.strokeStyle = ink;
    pen.shadowColor = ink;
    pen.shadowBlur = 6;
    pen.fillStyle = "white";
    if (visible > 0) {
      pen.beginPath();
      pen.arc(x, y, 4.2 * scale, 0, Math.PI * 2);
      pen.fill();
      pen.stroke();
      pen.shadowBlur = 0;
      pen.beginPath();
      pen.moveTo(x, y);
      pen.lineTo(tx, ty + (ty > y ? -24 : 28) * scale);
      pen.stroke();
    }
    pen.shadowBlur = 8;
    pen.shadowColor = "#020512";
    pen.font = `570 ${Math.round(17 * scale)}px Geist`;
    pen.fillStyle = ink;
    for (let k = 0; k < 3; k++) pen.fillText(name, tx, ty - 4 * scale);
    pen.fillStyle = "white";
    pen.font = `540 ${Math.round(26 * scale)}px Geist`;
    for (let k = 0; k < 3; k++) pen.fillText(clock(hours + offset), tx, ty + 22 * scale);
    pen.restore();
  }
  pen.restore();
}

// An inclined circular orbit for a short demonstration. Rotate the orbital
// plane about the equator and convert its unit vector to map coordinates.
export function orbitPoint(phase: number): [number, number] {
  const inclination = 51.6 * rad;
  return [
    35 + Math.atan2(Math.sin(phase) * Math.cos(inclination), Math.cos(phase)) / rad,
    Math.asin(Math.sin(phase) * Math.sin(inclination)) / rad,
  ];
}
const path = Array.from({ length: 241 }, (_, j) => orbitPoint((j - 120) * 1.5 * rad));
export function drawOrbit(
  pen: CanvasRenderingContext2D,
  project: Project,
  radius: number,
  alpha: number,
  seconds: number,
) {
  const phase = mix(-76, 61, unit((seconds - 0.4) / 4.92)) * rad;
  const elevation = (50 * 1000) / 6371;
  const s = Math.max(0.64, Math.min(1.62, radius / 210));
  pen.save();
  pen.globalAlpha = alpha;
  pen.lineCap = "round";
  function trace(points: number[][], color: string, size: number) {
    pen.strokeStyle = color;
    pen.lineWidth = size * s;
    pen.beginPath();
    let joined = false,
      previousX = 0;
    for (const [x, y, v] of points) {
      if (v > 0.07) {
        // Break the line across the date line when the map is unfolded.
        if (joined && Math.abs(x - previousX) < radius) pen.lineTo(x, y);
        else pen.moveTo(x, y);
      }
      joined = v > 0.07;
      previousX = x;
    }
    pen.stroke();
  }
  const track = path.map(([lon, lat]) => project(lon > 180 ? lon - 360 : lon, lat, elevation));
  trace(track, "#80deff35", 6);
  trace(track, "#95e0ffd4", 1.3);
  const tail = Array.from({ length: 41 }, (_, j) =>
    project(...orbitPoint(phase - (40 - j) * rad), elevation),
  );
  trace(tail, "#fff9e2", 2.4);
  const [x, y, v] = tail[40];
  if (v > 0.01) {
    const center = orbitPoint(phase);
    const ground = project(...center);
    const ring = Array.from({ length: 73 }, (_, j) => project(...destination(center, j * 5, 920)));
    pen.globalAlpha *= v;
    trace(ring, "#ffc078", 1.36);
    if (ground[2] > 0.45) {
      pen.fillStyle = "#ffac4130";
      pen.fill();
      pen.beginPath();
      pen.moveTo(x, y);
      const farthest = (side: number) =>
        ring.reduce((a, b) => {
          const dist = ([px, py]: number[]) =>
            side * ((px - x) * (ground[1] - y) - (py - y) * (ground[0] - x));
          return dist(a) > dist(b) ? a : b;
        });
      for (const side of [-1, 1]) {
        const [px, py] = farthest(side);
        pen.lineTo(px, py);
      }
      pen.closePath();
      pen.fillStyle = "#ffbd5b59";
      pen.fill();
      pen.strokeStyle = "#ffcf83ab";
      pen.stroke();
    }
    pen.translate(x, y);
    pen.scale(s, s);
    pen.rotate(Math.atan2(y - tail[38][1], x - tail[38][0]));
    pen.lineWidth = 1;
    pen.fillStyle = "#ffdc8a";
    pen.shadowBlur = 10;
    pen.shadowColor = "#ccf0ff";
    pen.fillRect(-6, -6, 12, 12);
    pen.fillStyle = "white";
    pen.fillRect(-4, -7, 8, 11);
    pen.shadowBlur = 0;
    for (const dir of [-1, 1]) {
      pen.save();
      pen.scale(dir, 1);
      pen.fillRect(6, -1, 4, 2);
      pen.fillStyle = "#1d66be";
      pen.strokeStyle = "#adeaff";
      pen.fillRect(10, -5, 18, 10);
      pen.strokeRect(10, -5, 18, 10);
      pen.fillStyle = "#7bc6ff";
      for (let j = 1; j < 4; j++) pen.fillRect(10 + 4.5 * j, -5, 0.8, 10);
      pen.fillRect(10, 0, 18, 0.8);
      pen.restore();
    }
  }
  pen.restore();
}
