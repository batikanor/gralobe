import { rad, smooth, unit } from "./scenes";

type LonLat = [longitude: number, latitude: number];
type Project = (lon: number, lat: number, elevation?: number) => number[];

const earthKm = 6371;
const dubai: LonLat = [55.27, 25.2];
const lisbon: LonLat = [-9.14, 38.72];
const gold = "#ffc066";
const blue = "#76e5ff";
const km = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

// Forward spherical geodesic. Bearings are clockwise from north.
export function destination([lon, lat]: LonLat, bearing: number, distance: number): LonLat {
  const phi = lat * rad,
    theta = bearing * rad,
    delta = distance / earthKm;
  const y = Math.asin(
    Math.sin(phi) * Math.cos(delta) + Math.cos(phi) * Math.sin(delta) * Math.cos(theta),
  );
  const dx = Math.atan2(
    Math.sin(theta) * Math.sin(delta) * Math.cos(phi),
    Math.cos(delta) - Math.sin(phi) * Math.sin(y),
  );
  return [lon + dx / rad, y / rad];
}

// Playback follows distance travelled, even when waypoints are unevenly spaced.
export function course(ports: LonLat[]) {
  let total = 0;
  const legs = ports.slice(1).map(([lon, lat], index) => {
    const start = ports[index];
    const a = start[1] * rad,
      b = lat * rad,
      d = (lon - start[0]) * rad;
    const east = Math.cos(b) * Math.sin(d);
    const north = Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b) * Math.cos(d);
    const dot = Math.sin(a) * Math.sin(b) + Math.cos(a) * Math.cos(b) * Math.cos(d);
    const from = total;
    total += earthKm * Math.atan2(Math.hypot(north, east), dot);
    return { start, bearing: Math.atan2(east, north) / rad, from, to: total };
  });
  function at(kilometres: number) {
    const leg = legs.find((segment) => kilometres <= segment.to);
    return leg
      ? destination(leg.start, leg.bearing, Math.max(0, kilometres - leg.from))
      : ports[ports.length - 1];
  }
  return { legs, total, at };
}

const crossing = course([lisbon, [-74, 40.71]]);
const voyage = course([
  [-80.19, 25.76],
  [-79.6, 27.5],
  [-74, 30],
  [-64, 31],
  [-51, 32],
  [-36, 34],
  [-23, 35.6],
  [-13, 37],
  lisbon,
]);

export function drawTravel(
  pen: CanvasRenderingContext2D,
  position: Project,
  radius: number,
  key: string,
  alpha: number,
  seconds: number,
) {
  if (alpha < 0.005 || !["reach", "distance", "tracking"].includes(key)) return;
  const s = Math.min(1.45, Math.max(0.75, radius / 265));
  const width = pen.canvas.width / pen.getTransform().a;
  pen.save();
  pen.lineCap = pen.lineJoin = "round";
  pen.textBaseline = "middle";
  pen.globalAlpha = alpha;

  function stroke(points: number[][], color: string, thickness: number, dashed = false) {
    pen.beginPath();
    let joined = false;
    for (const [x, y, v] of points) {
      if (v > 0.03) {
        if (joined) pen.lineTo(x, y);
        else pen.moveTo(x, y);
      }
      joined = v > 0.03;
    }
    pen.lineWidth = thickness * s;
    pen.strokeStyle = color;
    pen.setLineDash(dashed ? [3 * s, 6 * s] : []);
    pen.stroke();
  }

  function dot([x, y, v]: number[], r: number, color: string) {
    if (v < 0.01) return;
    pen.save();
    pen.globalAlpha *= v;
    pen.fillStyle = color;
    pen.beginPath();
    pen.arc(x, y, r * s, 0, Math.PI * 2);
    pen.fill();
    pen.restore();
  }

  function text(title: string, x: number, y: number, size: number, ink = "white") {
    pen.save();
    pen.font = `590 ${Math.round(size * s)}px Geist, sans-serif`;
    pen.textAlign = "center";
    const margin = 5 + pen.measureText(title).width / 2;
    const cx = Math.max(margin, Math.min(x, width - margin));
    pen.strokeStyle = "#061321ad";
    pen.lineWidth = 3;
    pen.shadowBlur = 7;
    pen.shadowColor = "#040a14";
    pen.strokeText(title, cx, y);
    pen.fillStyle = ink;
    pen.fillText(title, cx, y);
    pen.restore();
  }

  function pin(
    p: number[],
    title: string,
    color: string,
    side: number,
    direction = -1,
    reach?: number[],
  ) {
    const [x, y, v] = p;
    if (v < 0.01) return;
    pen.save();
    pen.globalAlpha *= v;
    const tx = reach ? reach[0] + radius * 0.34 * side : x + s * 18 * side,
      ty = reach ? reach[1] + radius * 0.34 * direction : y + s * 18 * direction;
    stroke([p, [tx, ty, v], [tx + side * s * 8, ty, v]], color, 1.3);
    dot(p, 8, `${color}42`);
    dot(p, 4, color);
    dot(p, 2, "white");
    text(title, tx + side * s * 49, ty, 16);
    pen.restore();
  }

  function reach() {
    const center = position(...dubai);
    const rings = [
      { distance: 500, color: gold, anchor: 15, side: 1, direction: -1 },
      { distance: 1000, color: "#86ffd9", anchor: 45, side: 1, direction: 1 },
      { distance: 2000, color: blue, anchor: 75, side: -1, direction: 1 },
    ];
    for (const [i, { distance, color, anchor, side, direction }] of rings.entries()) {
      const t = smooth((seconds - 0.58 - i * 0.38) / 1.15);
      if (!t) continue;
      const circle = Array.from({ length: 121 }, (_, j) =>
        position(...destination(dubai, j * 3, t * distance)),
      );
      pen.save();
      pen.globalAlpha *= t;
      stroke(circle, `${color}38`, 6);
      stroke(circle, color, 1.7);
      pen.fillStyle = `${color}15`;
      pen.globalAlpha *= Math.min(...circle.map((p) => p[2]));
      pen.fill();
      if (i === 2) {
        for (let j = 0; j < 120; j += 5) {
          const tick = position(
            ...destination(dubai, j * 3, t * distance + (j % 30 === 0 ? 160 : 85)),
          );
          stroke([circle[j], tick], `${color}bd`, 1.3);
        }
      }
      pen.restore();
      pen.save();
      pen.globalAlpha *= smooth((t - 0.75) * 4);
      pin(circle[anchor], `${km.format(distance)} km`, color, side, direction, center);
      pen.restore();
    }
    pin(center, "Dubai", gold, -1, -1, center);
  }

  function vessel([x, y, v]: number[], [px, py]: number[]) {
    if (v < 0.01) return;
    pen.save();
    pen.globalAlpha *= v;
    pen.translate(x, y);
    pen.rotate(Math.atan2(y - py, x - px));
    pen.scale(1.16 * s, 1.16 * s);
    for (const side of [-1, 1]) {
      stroke(
        [
          [-4, side * 3, 1],
          [-28, side * 10, 1],
        ],
        "#96ebff83",
        1.6,
      );
      stroke(
        [
          [-10, side * 2, 1],
          [-33, side * 6, 1],
        ],
        "#96ebff4a",
        1,
      );
    }
    pen.beginPath();
    pen.moveTo(13, 0);
    pen.quadraticCurveTo(8, -5, 2, -5);
    pen.lineTo(-9, -5);
    pen.lineTo(-9, 5);
    pen.lineTo(2, 5);
    pen.quadraticCurveTo(8, 5, 13, 0);
    pen.closePath();
    pen.fillStyle = "white";
    pen.strokeStyle = "#061a30";
    pen.lineWidth = 1.5;
    pen.fill();
    pen.stroke();
    pen.fillStyle = "#13618a";
    pen.fillRect(-6, -3, 4, 6);
    pen.fillStyle = gold;
    pen.fillRect(0, -2.5, 6, 5);
    pen.restore();
  }

  function transit(tracking: boolean) {
    const route = tracking ? voyage : crossing;
    const color = tracking ? blue : gold;
    const progress = tracking ? unit((seconds - 0.44) / 4.78) : smooth((seconds - 0.72) / 3.08);
    const travelled = route.total * progress;
    const coords = route.at(travelled);
    const head = position(...coords);
    const path = Array.from({ length: 121 }, (_, i) =>
      position(...route.at((route.total * i) / 120)),
    );
    const done = [...path.slice(0, Math.ceil(progress * 120)), head];
    stroke(path, "#d4ebff9e", 1.6, true);
    stroke(done, `${color}36`, 8);
    stroke(done, color, 2.4);
    if (tracking) {
      for (const leg of route.legs.slice(2)) {
        const p = position(...leg.start);
        dot(p, 3.8, leg.from <= travelled ? color : "#c8eeff");
        dot(p, 2, "#061832");
      }
    } else {
      for (let distance = 500; distance < route.total; distance += 500) {
        const [x, y, v] = position(...route.at(distance));
        const length = s * (distance % 1000 === 0 ? 6 : 3);
        stroke(
          [
            [x, y - length, v],
            [x, y + length, v],
          ],
          distance <= travelled ? gold : "#a5c7e4",
          1.5,
        );
      }
    }
    pin(path[0], tracking ? "Miami" : "Lisbon", color, tracking ? -1 : 1);
    pin(path[120], tracking ? "Lisbon" : "New York", color, tracking ? 1 : -1);
    if (tracking) {
      vessel(head, position(...route.at(Math.max(0, travelled - 90))));
    } else {
      const phase = (seconds * 1.26) % 1;
      dot(head, 10 + phase * 10, `rgba(255,192,102,${0.42 * (1 - phase)})`);
      dot(head, 5, "white");
    }
    const [x, y, v] = path[60];
    pen.globalAlpha *= v;
    const base = y + Math.max(radius * 0.4, 48 * s);
    text(tracking ? "Simulated voyage" : "Great-circle distance", x, base, 16, color);
    text(
      tracking
        ? `${coords[1].toFixed(1)}° N   ${Math.abs(coords[0]).toFixed(1)}° W`
        : `${km.format(travelled)} km`,
      x,
      base + s * 31,
      tracking ? 23 : 32,
    );
  }

  if (key === "reach") reach();
  else transit(key === "tracking");
  pen.restore();
}
