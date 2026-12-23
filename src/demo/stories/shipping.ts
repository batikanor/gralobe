import { smooth } from "../../home/scenes";
import { ember } from "../../lib/ember";
import { actions, button, type MapView, pin, reading, reduced, stage } from "./interactions";
import { saveSettings } from "./settings";
import { canal, cape, nauticalMile, race, rotterdam, routes, singapore } from "./shipping-model";
import "./shipping.css";

const colors = [ember.secondary, "#6aead7"];
// Sample each segment separately to keep the narrow straits in the trace.
const tracks = routes.map((route) =>
  route.legs.flatMap((leg) => {
    const count = Math.ceil((leg.to - leg.from) / 110);
    return Array.from({ length: count }, (_, i) => {
      const km = leg.from + ((leg.to - leg.from) * i) / count;
      return { km, point: route.at(km) };
    });
  }),
);
const ship = new Path2D("M10 0 Q7 -3 3 -3 H-8 V3 H3 Q7 3 10 0");

function trace(map: MapView, index: number, distance: number, holding: boolean) {
  const { pen: p, position } = map;
  const route = routes[index],
    ink = colors[index];
  const [x, y] = position(...route.at(distance));
  const [bx, by] = position(...route.at(Math.max(0, distance - 90)));
  const sailed = new Path2D(),
    ahead = new Path2D();
  ahead.moveTo(x, y);
  for (const sample of tracks[index]) {
    const [u, v] = position(...sample.point);
    (sample.km < distance ? sailed : ahead).lineTo(u, v);
  }
  sailed.lineTo(x, y);
  const end = position(...rotterdam);
  ahead.lineTo(end[0], end[1]);
  p.save();
  p.strokeStyle = ink;
  p.lineCap = "round";
  p.lineJoin = "round";
  p.lineWidth = 1.6;
  p.globalAlpha = 0.85;
  p.setLineDash([2, 4]);
  p.stroke(ahead);
  p.setLineDash([]);
  p.shadowColor = ink;
  p.shadowBlur = 8;
  p.globalAlpha = 1;
  p.lineWidth = 2.6;
  p.stroke(sailed);
  if (distance > 0 && distance < route.total - 0.01) {
    p.translate(x, y);
    p.rotate(Math.atan2(y - by, x - bx));
    p.fillStyle = ink;
    p.beginPath();
    p.arc(0, 0, holding ? 14 : 11, 0, Math.PI * 2);
    p.globalAlpha = 0.28;
    p.fill();
    p.globalAlpha = 1;
    p.lineWidth = 1;
    if (holding) p.stroke();
    else {
      p.beginPath();
      p.moveTo(-23, -7);
      p.lineTo(-5, 0);
      p.lineTo(-23, 7);
      p.stroke();
    }
    p.fillStyle = "white";
    p.fill(ship);
    p.shadowBlur = 0;
    p.strokeStyle = ember.sky;
    p.stroke(ship);
    p.fillStyle = ember.ink;
    p.fillRect(-6, -2, 3, 4);
  }
  p.restore();
}

export function shipping(map: MapView) {
  map.uni.uOrbit.value = 1;
  const dashboard = document.createElement("div");
  dashboard.id = "passage";
  dashboard.innerHTML = `
    <div class="voyage-times">
      <span>Via Suez <b></b></span><span>Via Cape <b></b></span>
    </div>
    <div class="voyage-settings">
      <label>Speed <output></output><input type="range" min="10" max="24" value="16" aria-label="Ship speed in knots"></label>
      <label>Canal wait <output></output><input type="range" min="0" max="16" step="any" value="4" aria-label="Canal wait in days"></label>
    </div>`;
  actions.before(dashboard);
  const [speed, wait] = dashboard.querySelectorAll("input");
  const [speedText, waitText] = dashboard.querySelectorAll("output");
  const stats = dashboard.querySelectorAll("b");
  const day = document.createElement("span");
  day.id = "race-day";
  stage.append(day);
  const params = new URLSearchParams(location.search);
  const knots = params.get("speed") ?? "";
  const delay = params.get("delay") ?? "";
  if (/^\d+$/.test(knots) && +knots >= 10 && +knots <= 24) speed.value = knots;
  if (/^\d+(?:\.\d+)?$/.test(delay) && +delay <= 16) wait.value = delay;

  let result: ReturnType<typeof race>;
  let playing = false,
    preview = true,
    fraction = 0,
    morph = params.get("view") === "flat" ? 0 : 1,
    target = morph;
  let frame = 0,
    last = 0;

  function remember() {
    saveSettings(
      {
        speed: speed.valueAsNumber,
        delay: wait.valueAsNumber,
        view: target ? "globe" : "flat",
      },
      `Start on the ${target ? "globe" : "flat map"} at ${speed.value} knots with a ${+wait.valueAsNumber.toFixed(2)}-day wait at Suez. Use illustrative sea lanes, show the crossing times and let me solve for the exact delay that ties the race.`,
    );
  }

  function recalculate() {
    const knots = speed.valueAsNumber,
      delay = wait.valueAsNumber;
    result = race(knots, delay);
    // Preview the same point on the Cape route regardless of the canal wait.
    if (preview) fraction = (0.48 * result.arrivals[1]) / result.duration;
    const gap = result.tie - delay;
    tie.textContent = `Find tie · ${result.tie.toFixed(2)} d`;
    speedText.value = `${knots} kn`;
    waitText.value = `${+delay.toFixed(2)} d`;
    speed.setAttribute("aria-valuetext", `${knots} knots`);
    wait.setAttribute("aria-valuetext", `${+delay.toFixed(2)} days`);
    reading.textContent =
      Math.abs(gap) < 0.005
        ? `Tie at ${result.tie.toFixed(2)} days of waiting`
        : `${gap > 0 ? "Suez" : "Cape"} wins by ${Math.abs(gap).toFixed(2)} days`;
    stats.forEach((stat, i) => {
      stat.parentElement!.style.setProperty("--lane", colors[i]);
      const nm = Math.round(routes[i].total / nauticalMile).toLocaleString("en-US");
      stat.textContent = `${nm} nm · ${result.arrivals[i].toFixed(2)} d`;
    });
    stage.setAttribute(
      "aria-label",
      `Singapore to Rotterdam. ${reading.textContent}. Canal wait ${waitText.value}.`,
    );
    draw();
  }

  function draw() {
    const w = stage.clientWidth,
      h = stage.clientHeight;
    const flatWidth = Math.min(w * 2.35, h * 3.1);
    const u = smooth(morph);
    map.render({
      x: 42 * u,
      y: 10 * u,
      morph: u,
      radius: Math.min(w, h) * 0.445,
      flatWidth,
      centerX: w / 2 - (((1 - u) * 42) / 360) * flatWidth,
      centerY: h / 2 + (((1 - u) * 8) / 360) * flatWidth,
    });
    const elapsed = fraction * result.duration;
    const stopped = elapsed >= result.stop && elapsed < result.stop + wait.valueAsNumber;
    let status = "At sea";
    if (stopped) status = "Suez wait";
    else if (fraction === 1) status = "Finished";
    else if (elapsed >= result.arrivals[0]) status = "Suez in port";
    else if (elapsed >= result.arrivals[1]) status = "Cape in port";
    day.textContent = `Day ${elapsed.toFixed(1)} · ${status}`;
    const distance = result.distances(elapsed);
    stats.forEach((stat, i) => {
      stat.style.setProperty("--progress", `${(100 * distance[i]) / routes[i].total}%`);
    });
    trace(map, 1, distance[1], false);
    trace(map, 0, distance[0], stopped);
    pin(map, rotterdam, "Rotterdam", true);
    pin(map, singapore, "Singapore");
    const { pen } = map;
    pen.save();
    pen.font = "600 12px Geist";
    pen.shadowBlur = 4;
    pen.shadowColor = ember.sky;
    const [sx, sy] = map.position(...canal);
    const [cx, cy] = map.position(...cape);
    pen.fillStyle = colors[0];
    pen.fillText("Suez", sx + 17, sy + 3);
    pen.fillStyle = colors[1];
    pen.fillText("Cape", cx + 13, cy + 22);
    pen.restore();
  }

  function step(now: number) {
    const dt = last ? (now - last) / 1000 : 0;
    last = now;
    fraction = Math.min(1, fraction + (playing ? dt / 16 : 0));
    if (fraction === 1) {
      playing = false;
      play.textContent = "Replay";
    }
    morph = target === 1 ? Math.min(1, morph + dt / 1.5) : Math.max(0, morph - dt / 1.5);
    draw();
    frame = playing || morph !== target ? requestAnimationFrame(step) : 0;
  }
  function schedule() {
    if (frame) return;
    last = 0;
    frame = requestAnimationFrame(step);
  }
  const play = button("Race", () => {
    if (preview || fraction === 1) fraction = 0;
    preview = false;
    playing = !playing;
    play.textContent = playing ? "Pause" : "Resume";
    schedule();
  });
  play.className = "primary";
  const unfold = button(target ? "Unfold" : "To globe", () => {
    target = 1 - target;
    if (reduced.matches) morph = target;
    unfold.textContent = target === 0 ? "To globe" : "Unfold";
    remember();
    schedule();
  });
  const tie = button("Find tie", () => {
    wait.value = String(result.tie);
    recalculate();
    remember();
  });
  speed.onchange = wait.onchange = remember;
  speed.oninput = recalculate;
  wait.oninput = () => {
    // Snap manual changes to six hours. Find tie can still set an exact delay.
    wait.valueAsNumber = Math.round(wait.valueAsNumber * 4) / 4;
    recalculate();
  };
  recalculate();
  remember();
  return draw;
}
