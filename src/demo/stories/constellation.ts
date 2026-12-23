import { mix, mod, rad, smooth, unit } from "../../home/scenes";
import { destination } from "../../home/travel";
import { worldCitiesCoordinates } from "../data";
import {
  alignment,
  bestPass,
  earthKm,
  elevation,
  footprint,
  orbit,
  period,
  planes,
  satellites,
} from "./constellation-model";
import {
  actions,
  button,
  type MapView,
  type Point,
  radius,
  reading,
  reduced,
  stage,
} from "./interactions";
import { saveSettings } from "./settings";
import "./constellation.css";

const cities = Object.entries(worldCitiesCoordinates).map(([name, { lon, lat }]) => ({
  name,
  point: [lon, lat] as Point,
}));
const mint = "#8ff1c7";
const turn = Math.PI * 2;

export function constellation(map: MapView) {
  map.uni.uOrbit.value = 1;
  const { pen, position } = map;
  const params = new URLSearchParams(location.search);
  let seconds = 0,
    phase = 12 * rad,
    playing = !reduced.matches,
    morph = params.get("view") === "flat" ? 0 : 1,
    target = morph;
  const pick = document.createElement("select");
  pick.setAttribute("aria-label", "Track city");
  for (const city of cities) pick.add(new Option(city.name));
  pick.value = cities.find((city) => city.name === params.get("city"))?.name ?? "Mumbai";
  const focus = () => cities[pick.selectedIndex];
  let [lon, lat] = focus().point;
  let pan = 1,
    startLon = lon,
    startLat = lat;
  const clock = document.createElement("div");
  const signal = document.createElement("div");
  clock.className = "orbit-clock";
  signal.className = "orbit-signal";
  stage.append(clock, signal);
  let pass = false;
  const sliders = document.createElement("div");
  sliders.className = "orbit-sliders";
  actions.before(sliders);
  function range(
    key: string,
    name: string,
    min: number,
    max: number,
    step: number,
    fallback: number,
    suffix = "",
  ) {
    const raw = params.get(key) ?? "";
    const n = Number(raw);
    const value =
      /^\d+$/.test(raw) && n >= min && n <= max && (n - min) % step === 0 ? n : fallback;
    const label = document.createElement("label");
    label.innerHTML = `${name} <b>${value}${suffix}</b><input type="range" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${name}">`;
    const input = label.querySelector("input")!;
    input.oninput = () => {
      label.querySelector("b")!.textContent = input.value + suffix;
      save();
      pass = false;
      overlay();
    };
    sliders.append(label);
    return input;
  }
  const altitude = range("altitude", "Altitude", 400, 1600, 50, 1100, " km");
  const fleet = range("fleet", "Satellites", 3, 24, 3, 12);
  function save() {
    saveSettings(
      {
        city: pick.value,
        altitude: altitude.valueAsNumber,
        fleet: fleet.valueAsNumber,
        view: target ? "globe" : "flat",
      },
      `Start on the ${target ? "globe" : "flat map"} with ${pick.value} selected. Simulate ${fleet.value} satellites at ${altitude.value} km in three circular orbital planes inclined at 53°. Mark cities in view above 10° elevation. Search the next two hours in one-minute steps for the highest pass.`,
    );
  }
  save();
  const playback = button(playing ? "Pause" : "Play", () => {
    playing = !playing;
    playback.textContent = playing ? "Pause" : "Play";
    if (playing) {
      pass = false;
      start();
    }
  });
  playback.classList.add("primary");
  const projection = button(target ? "Unfold" : "To globe", () => {
    target = 1 - target;
    save();
    projection.textContent = target ? "Unfold" : "To globe";
    if (reduced.matches) {
      morph = target;
      draw();
    } else start();
  });
  actions.append(pick);
  pick.onchange = () => {
    save();
    pass = false;
    const [x, y] = focus().point;
    if (reduced.matches || morph < 1) {
      pan = 1;
      lon = x;
      lat = y;
      draw();
      return;
    }
    // Take the short route when the cities straddle the date line.
    startLon = x + mod(lon - x + 180, 360) - 180;
    startLat = lat;
    pan = 0;
    start();
  };
  button("Best pass", () => {
    const delay = bestPass(
      focus().point,
      fleet.valueAsNumber,
      phase,
      seconds,
      altitude.valueAsNumber,
    );
    if (playing) playback.click();
    advance(delay);
    pass = true;
    overlay();
  });

  // Preserve the static Earth and halo between camera changes.
  const halo = document.createElement("canvas");
  function draw() {
    const m = smooth(morph);
    map.render({
      x: (lon - 15) * smooth((m - 0.52) / 0.48),
      y: (lat - 4) * m,
      morph: m,
      radius: radius() * 0.88,
    });
    if (halo.width !== pen.canvas.width || halo.height !== pen.canvas.height) {
      halo.width = pen.canvas.width;
      halo.height = pen.canvas.height;
    }
    const layer = halo.getContext("2d")!;
    layer.globalCompositeOperation = "copy";
    layer.drawImage(pen.canvas, 0, 0);
    overlay();
  }

  // Break paths at the edge of the flat projection and behind the Earth.
  function trace(n: number, point: (i: number) => Point, height = 0, fill = false) {
    pen.beginPath();
    let joined = false,
      cut = false,
      previous = 0;
    for (let i = 0; i <= n; i++) {
      const [u, lat] = point(i);
      const lon = mod(u + 180, 360) - 180;
      const [x, y, v] = position(lon, lat, height);
      const seam = morph < 0.93 && Math.abs(lon - previous) > 180;
      if (v > 0.04) {
        if (joined && !seam) pen.lineTo(x, y);
        else pen.moveTo(x, y);
      }
      if (v <= 0.04 || (i > 0 && seam)) cut = true;
      joined = v > 0.04;
      previous = lon;
    }
    pen.stroke();
    if (!cut && fill) pen.fill();
  }
  function overlay() {
    pen.save();
    pen.resetTransform();
    pen.globalCompositeOperation = "copy";
    pen.drawImage(halo, 0, 0);
    pen.restore();
    const km = altitude.valueAsNumber;
    const sats = satellites(fleet.valueAsNumber, phase, seconds);
    const cap = footprint(km);
    const height = ((50 * km) / earthKm) * smooth(morph);
    const scale = Math.min(1.35, Math.max(0.63, radius() / 180)) * mix(0.76, 1, morph);
    const threshold = Math.cos(cap);
    const visible = (city: Point, subpoint: Point) => alignment(city, subpoint) >= threshold;
    const active = cities.filter((city) => sats.some((s) => visible(city.point, s.point)));
    const city = focus();
    const highest = elevation(Math.max(...sats.map((s) => alignment(city.point, s.point))), km);
    const status = active.includes(city) ? "In view" : "Out of view";
    const link = `${city.name} · ${status} · ${Math.floor(highest)}°`;
    if (signal.textContent !== link) {
      signal.textContent = link;
      signal.style.color = active.includes(city) ? mint : "#eee2d5";
      stage.setAttribute("aria-label", link);
    }
    const readout = `${active.length} / ${cities.length} cities in view`;
    if (reading.textContent !== readout) reading.textContent = readout;
    const min = Math.floor(seconds / 60);
    const time = `${pass ? "Best pass · " : ""}T+${Math.floor(min / 60)}h ${String(min % 60).padStart(2, "0")}m · ${Math.round(period(km) / 60)} min orbit`;
    if (clock.textContent !== time) clock.textContent = time;
    pen.save();
    // Suppress far-side paths while the sphere closes around the seam.
    pen.globalAlpha = 1 - smooth((morph - 0.28) / 0.2) * smooth((0.86 - morph) / 0.2);
    pen.lineCap = "round";
    for (const s of sats) {
      const connected = visible(city.point, s.point);
      pen.strokeStyle = connected ? mint : "#ffd18f90";
      pen.fillStyle = connected ? "#8ff1c72e" : "#ffaf471c";
      pen.lineWidth = connected ? 1.5 : 1;
      trace(56, (i) => destination(s.point, (i * 360) / 56, cap * earthKm), 0, true);
    }
    for (let plane = 0; plane < planes; plane++) {
      pen.strokeStyle = "#ffa34fc9";
      pen.lineWidth = 1.3;
      trace(180, (i) => orbit(plane, (i * turn) / 180, seconds), height);
      pen.strokeStyle = "#ff912529";
      pen.lineWidth = 5;
      pen.stroke();
    }
    for (const s of sats) {
      const [x, y, v] = position(...s.point, height);
      if (v < 0.04) continue;
      const connected = visible(city.point, s.point);
      pen.save();
      pen.globalAlpha *= v;
      pen.strokeStyle = connected ? mint : "#ffedbc";
      pen.lineWidth = 2 * scale;
      trace(12, (i) => orbit(s.plane, s.angle + (i - 12) * rad, seconds), height);
      const [px, py] = position(...orbit(s.plane, s.angle - 0.01, seconds), height);
      pen.translate(x, y);
      pen.rotate(Math.atan2(y - py, x - px));
      pen.scale(scale, scale);
      pen.fillStyle = "#fff6de";
      pen.shadowColor = connected ? mint : "#ff8d24";
      pen.shadowBlur = 10;
      pen.fillRect(-3, -4, 6, 8);
      pen.shadowBlur = 0;
      pen.lineWidth = 1;
      pen.fillStyle = connected ? "#236957" : "#aa501a";
      for (const wing of [-11, 5]) {
        pen.fillRect(-3, wing, 6, 6);
        pen.strokeRect(-3, wing, 6, 6);
      }
      pen.restore();
    }
    for (const c of cities) {
      const [x, y, v] = position(...c.point);
      if (v < 0.12) continue;
      pen.beginPath();
      pen.fillStyle = active.includes(c) ? mint : "#e1d5ca";
      pen.strokeStyle = "#1d1610";
      pen.lineWidth = 1.4;
      pen.arc(x, y, c === city ? 5 : 3, 0, turn);
      pen.fill();
      pen.stroke();
      if (c === city) {
        pen.font = "600 13px Geist";
        pen.lineWidth = 3;
        const margin = pen.measureText(c.name).width / 2 + 4;
        const tx = Math.max(margin, Math.min(x, stage.clientWidth - margin));
        pen.textAlign = "center";
        pen.strokeText(c.name, tx, y + 20);
        pen.fillText(c.name, tx, y + 20);
      }
    }
    pen.restore();
  }

  function advance(dt: number) {
    seconds += dt;
    phase += (turn * dt) / period(altitude.valueAsNumber);
  }
  let frame = 0,
    last = 0;
  function tick(now: number) {
    frame = 0;
    const dt = Math.max(0, Math.min((now - last) / 1000, 0.2));
    last = now;
    if (playing) advance(120 * dt);
    if (morph !== target || pan < 1) {
      const [x, y] = focus().point;
      pan = unit(pan + dt);
      lon = mix(startLon, x, smooth(pan));
      lat = mix(startLat, y, smooth(pan));
      morph = unit(morph + ((target ? 1 : -1) * dt) / 1.35);
      draw();
    } else overlay();
    if (playing || morph !== target || pan < 1) frame = requestAnimationFrame(tick);
  }
  function start() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  if (playing) start();
  return draw;
}
