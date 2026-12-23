import { mix, smooth, unit } from "../../home/scenes";
import { course, destination } from "../../home/travel";
import {
  actions,
  button,
  type MapView,
  reading,
  reduced,
  stage,
  storyControls,
} from "./interactions";
import { bestHub, candidates, type Market, markets, origin, plan, total } from "./network-model";
import { saveSettings } from "./settings";
import "./network.css";

const gold = "#ffbf70",
  mint = "#81f6ce";
const format = (n: number) => n.toLocaleString("en-US");

export function network(map: MapView) {
  map.uni.uOrbit.value = 1;
  const { pen, position } = map;
  const params = new URLSearchParams(location.search);
  const km = Number(params.get("radius"));
  let reach = km >= 500 && km <= 2000 && km % 100 === 0 ? km : 1600;
  let hub =
    candidates.find((city) => city.name === params.get("hub")) ??
    candidates.find((city) => city.name === "San Francisco")!;
  let result = plan(hub, reach);
  let target = params.get("view") === "flat" ? 0 : 1,
    view = target,
    bloom = 1;
  const dashboard = document.createElement("div");
  reading.setAttribute("aria-live", "polite");
  dashboard.className = "hub-dashboard";
  dashboard.innerHTML = `
    <div class="hub-bar" aria-hidden="true"><i></i><i></i></div>
    <div class="hub-key"><span></span><span></span><span></span></div>
    <label>Delivery radius<input type="range" min="500" max="2000" step="100"><output></output></label>`;
  actions.before(dashboard);
  const [baseBar, addBar] = dashboard.querySelectorAll("i");
  const [current, added, missed] = dashboard.querySelectorAll("span");
  const range = dashboard.querySelector("input")!;
  range.setAttribute("aria-label", "Delivery radius");
  range.value = String(reach);
  const value = dashboard.querySelector("output")!;
  const select = document.createElement("select");
  select.setAttribute("aria-label", "Second hub");
  for (const city of [...candidates].sort((a, b) => a.name.localeCompare(b.name, "en")))
    select.add(new Option(city.name));
  actions.append(select);
  const find = button("Find best hub", () => choose(bestHub(reach).hub));
  find.className = "primary";
  const controls = storyControls(!!target, () => {
    target = 1 - target;
    controls.update(!!target);
    update();
    start();
  });

  function update() {
    result = plan(hub, reach);
    const count = result.covered + result.extra;
    select.value = hub.name;
    value.textContent = `${format(reach)} km`;
    range.setAttribute("aria-valuetext", value.textContent);
    baseBar.style.width = `${(100 * result.covered) / total}%`;
    addBar.style.width = `${(100 * result.extra) / total}%`;
    current.textContent = `New York ${result.covered}`;
    added.textContent = `Added +${result.extra}`;
    missed.textContent = `Outside ${total - count}`;
    reading.textContent = `${count} of ${total} orders · ${Math.round((100 * count) / total)}% coverage`;
    const best = bestHub(reach);
    find.disabled = hub === best.hub;
    find.textContent = find.disabled ? "✓ Best hub" : "Find best hub";
    stage.setAttribute(
      "aria-label",
      `New York covers ${result.covered} orders. ${hub.name} adds ${result.extra}. ${total - count} are outside both hubs.`,
    );
    saveSettings(
      { hub: hub.name, radius: reach, view: target ? "globe" : "flat" },
      `Start on the ${target ? "globe" : "flat map"} with a second hub in ${hub.name} and a ${format(reach)} km radius for both hubs. Let me tap a city or pick from a menu, set a radius from 500 to 2,000 km in 100 km steps and press Find best hub. Trace gold routes to the orders New York covers and mint routes to newly covered orders. Show a stacked bar and coverage percentage. Use great-circle distances. If two cities add the same order count, prefer the lower sum of new order distances. Use these sample orders by city (name, longitude, latitude, orders): ${JSON.stringify(markets.map((c) => [c.name, ...c.point, c.orders]))}`,
    );
  }
  function choose(city: Market) {
    if (city === origin || city === hub) return;
    hub = city;
    update();
    bloom = 0;
    start();
  }
  range.oninput = () => {
    reach = range.valueAsNumber;
    update();
    bloom = 1;
    draw();
  };
  select.onchange = () => choose(candidates.find((c) => c.name === select.value)!);
  map.pen.canvas.onclick = (event) => {
    const rect = stage.getBoundingClientRect();
    let closest = 18;
    let pick: Market | undefined;
    for (const city of markets) {
      const [x, y, v] = position(...city.point);
      const d = Math.hypot(event.clientX - rect.left - x, event.clientY - rect.top - y);
      if (v > 0.1 && d < closest) {
        closest = d;
        pick = city;
      }
    }
    if (pick) choose(pick);
  };

  function zone(city: Market, served: Market[], color: string, t: number) {
    if (t === 0) return;
    pen.save();
    pen.strokeStyle = color;
    pen.lineWidth = 1.5;
    pen.shadowBlur = 6;
    pen.shadowColor = color;
    pen.beginPath();
    let complete = true,
      joined = false;
    // The sample's service areas stay in North America, clear of the date line.
    for (let i = 0; i <= 100; i++) {
      const point = destination(city.point, i * 3.6, reach * t);
      const [x, y, v] = position(...point);
      if (v <= 0.01) {
        complete = joined = false;
        continue;
      }
      if (joined) pen.lineTo(x, y);
      else pen.moveTo(x, y);
      joined = true;
    }
    if (complete) {
      pen.fillStyle = `${color}22`;
      pen.fill();
    }
    pen.stroke();
    pen.shadowBlur = 3;
    pen.lineWidth = 1.6;
    for (const order of served) {
      if (order === city) continue;
      const path = course([city.point, order.point]);
      pen.beginPath();
      joined = false;
      for (let i = 0; i <= 24; i++) {
        const f = (t * i) / 24;
        const [x, y, v] = position(...path.at(path.total * f), Math.sin(f * Math.PI) * 0.45);
        if (v <= 0.01) {
          joined = false;
          continue;
        }
        if (joined) pen.lineTo(x, y);
        else pen.moveTo(x, y);
        joined = true;
      }
      pen.stroke();
    }
    pen.restore();
  }

  function draw() {
    const w = stage.clientWidth,
      h = stage.clientHeight;
    if (!w || !h) return;
    // Pull back before folding so the western edge never turns through the lens.
    const m = smooth((view - 0.2) / 0.6);
    const zoom = smooth(view / 0.2);
    const width = mix(Math.min(w * 4.1, h * 5.7), Math.min(w * 0.95, h * 1.8), zoom);
    const turn = smooth((m - 0.45) / 0.55);
    const close = smooth((view - 0.8) / 0.2);
    const radius = mix(Math.min(w, h) * 0.43, Math.min(w * 0.62, h * 0.69), close);
    map.render({
      x: -98 * turn,
      y: (38 - 7 * close) * turn,
      morph: m,
      radius,
      flatWidth: width,
      centerX: w / 2 + ((1 - zoom) * 98 * width) / 360,
      centerY: h / 2 + ((1 - zoom) * 38 * width) / 360 + close * h * 0.12,
    });
    const alpha = close + 1 - zoom;
    if (alpha <= 0) return;
    const scale = Math.max(0.69, Math.min(1.35, w / 585, h / 340));
    pen.save();
    pen.globalAlpha = alpha;
    zone(origin, result.current, gold, 1);
    zone(hub, result.added, mint, smooth(bloom));
    const occupied: { x: number; y: number; rx: number; ry: number }[] = [];
    for (const city of markets) {
      const [x, y, v] = position(...city.point);
      if (v <= 0.05) continue;
      const r = scale * Math.sqrt(city.orders) * 0.72;
      const pin = city === origin || city === hub;
      const extent = pin ? 10 * scale : r + 1;
      occupied.push({ x, y, rx: extent, ry: extent });
      if (pin) continue;
      const color = result.current.includes(city)
        ? gold
        : result.added.includes(city)
          ? mint
          : "#eee2d8";
      pen.beginPath();
      pen.arc(x, y, r, 0, Math.PI * 2);
      pen.strokeStyle = "#17110d";
      pen.lineWidth = 1.5;
      pen.fillStyle = color;
      pen.fill();
      pen.stroke();
    }
    for (const [city, color] of [
      [origin, gold],
      [hub, mint],
    ] as const) {
      const [x, y, v] = position(...city.point);
      if (v <= 0.05) continue;
      pen.beginPath();
      pen.arc(x, y, 9 * scale, 0, Math.PI * 2);
      pen.lineWidth = 2;
      pen.strokeStyle = "#fff6ec";
      pen.fillStyle = color;
      pen.shadowBlur = 10;
      pen.shadowColor = color;
      pen.fill();
      pen.stroke();
      pen.shadowBlur = 0;
      pen.fillStyle = "#15120f";
      pen.fillRect(x - 3 * scale, y - 3 * scale, 6 * scale, 6 * scale);
      const fontSize = Math.max(11, 14 * scale);
      pen.font = `600 ${fontSize}px Geist`;
      pen.textAlign = "center";
      pen.textBaseline = "middle";
      const margin = pen.measureText(city.name).width / 2 + 6;
      const center = Math.max(margin, Math.min(w - margin, x));
      // Move the label clear of other selectable cities, especially along the coasts.
      const offset = city === origin ? -1 : 1;
      const right = x + margin + 12 * scale;
      const spots = [24, -24, 42, -42, 60, -60].map((d) => [center, y + d * scale * offset]);
      if (city === origin && right + margin <= w) spots.unshift([right, y]);
      const spot = spots.find(
        ([tx, line]) =>
          line > fontSize &&
          line < h - fontSize &&
          !occupied.some(
            (box) =>
              Math.abs(box.x - tx) < margin + box.rx &&
              Math.abs(line - box.y) < fontSize * 0.7 + box.ry,
          ),
      );
      if (!spot) continue;
      const [tx, ty] = spot;
      occupied.push({ x: tx, y: ty, rx: margin, ry: fontSize * 0.7 });
      pen.lineWidth = 4;
      pen.lineJoin = "round";
      pen.strokeStyle = "#100e0cd9";
      pen.strokeText(city.name, tx, ty);
      pen.fillStyle = color;
      pen.fillText(city.name, tx, ty);
    }
    pen.restore();
  }
  let frame = 0,
    last = 0;
  function tick(now: number) {
    const dt = Math.max(0, now - last);
    last = now;
    view = unit(view + ((target ? 1 : -1) * dt) / 1650);
    bloom = unit(bloom + dt / 620);
    draw();
    frame = view !== target || bloom !== 1 ? requestAnimationFrame(tick) : 0;
  }
  function start() {
    if (reduced.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
      view = target;
      bloom = 1;
      draw();
    } else if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  update();
  return draw;
}
