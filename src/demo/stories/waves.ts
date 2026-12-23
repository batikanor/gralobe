import { mod, smooth, unit } from "../../home/scenes";
import { destination } from "../../home/travel";
import {
  actions,
  button,
  type MapView,
  type Point,
  reading,
  reduced,
  stage,
  storyControls,
} from "./interactions";
import { saveSettings } from "./settings";
import { arrivals, elapsed, fast, slow, sources } from "./waves-model";
import "./waves.css";

const gold = "#ffcf70",
  mint = "#59f7df";
const turn = Math.PI * 2;

export function waves(map: MapView) {
  map.uni.uOrbit.value = 1;
  const { position } = map;
  const pulses = document.createElement("canvas");
  map.pen.canvas.after(pulses);
  const pen = pulses.getContext("2d")!;
  const params = new URLSearchParams(location.search);
  let source = sources.find((s) => s.name === params.get("source")) ?? sources[0];
  let sites = arrivals(source);
  let selected = sites.findIndex((s) => s.name === params.get("station"));
  if (selected < 0) selected = 1;
  let time = sites[selected].first,
    preview = true,
    playing = false;
  let morph = params.get("view") === "flat" ? 0 : 1,
    target = morph;
  const clock = document.createElement("span");
  clock.id = "wave-clock";
  stage.append(clock);
  const panel = document.createElement("div");
  panel.id = "wave-panel";
  panel.innerHTML = `
    <div id="wave-stations"><div><span>mm:ss</span><b>${fast} km/s</b><em>${slow} km/s</em></div></div>
    <input type="range" min="0" step="any" aria-label="Elapsed time" />
  `;
  actions.before(panel);
  const timeline = panel.querySelector("input")!;
  const stations = sites.map((_, i) => {
    const b = document.createElement("button");
    b.onclick = () => jump(i);
    panel.firstElementChild!.append(b);
    return b;
  });
  const start = button("Play", () => {
    if (preview || time >= duration()) time = 0;
    preview = false;
    playing = !playing;
    overlay();
    schedule();
  });
  start.classList.add("primary");
  const origin = document.createElement("select");
  origin.setAttribute("aria-label", "Pulse origin");
  for (const s of sources) origin.add(new Option(`From ${s.name}`, s.name));
  origin.value = source.name;
  actions.append(origin);
  origin.onchange = () => {
    source = sources[origin.selectedIndex];
    sites = arrivals(source);
    configure();
    jump(1, true);
    draw();
  };
  timeline.oninput = () => {
    time = timeline.valueAsNumber;
    // Range inputs can round their fractional maximum down during a seek.
    if (duration() - time < 0.001) time = duration();
    playing = preview = false;
    overlay();
  };
  const controls = storyControls(!!target, () => {
    target = 1 - target;
    controls.update(!!target);
    if (reduced.matches) {
      morph = target;
      draw();
    } else schedule();
    save();
  });
  function save() {
    const station = sites[selected].name;
    saveSettings(
      { source: source.name, station, view: target ? "globe" : "flat" },
      `Start on the ${target ? "globe" : "flat map"} with both pulses spreading from ${source.name}. Pause as gold reaches ${station}. Calculate arrival times from great-circle distances on a 6,371 km sphere. Include a time slider and the gap between arrivals.`,
    );
  }
  function duration() {
    return sites[sites.length - 1].second;
  }
  function configure() {
    timeline.max = String(duration());
    for (const [i, s] of sites.entries()) {
      const b = stations[i];
      b.innerHTML = `<span>${s.name}</span><b>${elapsed(s.first)}</b><em>${elapsed(s.second)}</em>`;
      b.title = `Jump to the first arrival in ${s.name}`;
      b.setAttribute(
        "aria-label",
        `${s.name}, first arrival ${elapsed(s.first)}, second arrival ${elapsed(s.second)}`,
      );
    }
  }
  function jump(index: number, initial = false) {
    selected = index;
    preview = initial;
    playing = false;
    const site = sites[index];
    time = site.first;
    reading.textContent = `${site.name} · ${elapsed(site.gap)} apart`;
    stations.forEach((b, i) => {
      b.setAttribute("aria-pressed", String(index === i));
    });
    stage.setAttribute(
      "aria-label",
      `Pulses from ${source.name} to ${site.name}, ${Math.round(site.distance)} km. Arrival gap ${elapsed(site.gap)}.`,
    );
    save();
    if (!initial) overlay();
  }

  // Draw only the moving overlay between camera changes.
  function draw() {
    const w = stage.clientWidth,
      h = stage.clientHeight;
    const [lon, lat] = source.point;
    const flatWidth = Math.min(w * 2.35, h * 2.8);
    const u = smooth(morph);
    const bound = Math.max(0, 180 - (180 * w) / flatWidth);
    const center = Math.min(bound, Math.max(-bound, lon));
    map.render({
      morph: u,
      x: lon * smooth((u - 0.39) / 0.61),
      y: lat * u,
      radius: Math.min(w, h) * 0.445,
      centerX: w / 2 - ((center * flatWidth) / 360) * (1 - u),
      centerY: h * 0.48 + (((lat - 4) * flatWidth) / 360) * (1 - u),
      flatWidth,
    });
    if (pulses.width !== map.pen.canvas.width || pulses.height !== map.pen.canvas.height) {
      pulses.width = map.pen.canvas.width;
      pulses.height = map.pen.canvas.height;
    }
    pen.setTransform(map.pen.getTransform());
    overlay();
  }
  function trace(distance: number, ink: string) {
    if (distance <= 0) return;
    const path = new Path2D();
    let joined = false,
      previous = 0;
    for (let i = 0; i <= 180; i++) {
      const [lng, lat] = destination(source.point, i * 2, distance);
      const lon = mod(lng + 180, 360) - 180;
      const [x, y, v] = position(lon, lat);
      if (v > 0.04) {
        if (joined && (morph === 1 || Math.abs(previous - lon) < 180)) path.lineTo(x, y);
        else path.moveTo(x, y);
      }
      joined = v > 0.04;
      previous = lon;
    }
    pen.save();
    pen.strokeStyle = ink;
    pen.lineCap = "round";
    for (const [width, alpha] of [
      [15, 0.06],
      [8, 0.11],
      [4, 0.3],
      [1.8, 1],
    ]) {
      pen.lineWidth = width;
      pen.globalAlpha = alpha;
      pen.stroke(path);
    }
    pen.restore();
  }
  // The keyboard-accessible arrival buttons and the map labels share one action.
  const markers: { index: number; x: number; y: number; tx: number; ty: number; inset: number }[] =
    [];
  function stationAt({ offsetX: x, offsetY: y }: MouseEvent) {
    return markers.find(
      (m) =>
        Math.hypot(x - m.x, y - m.y) < 16 ||
        (Math.abs(x - m.tx) < m.inset && Math.abs(y - m.ty + 4) < 12),
    );
  }
  pulses.onpointermove = (event) => {
    pulses.style.cursor = stationAt(event) ? "pointer" : "";
  };
  pulses.onclick = (event) => {
    const hit = stationAt(event);
    if (hit) jump(hit.index);
  };
  function label(name: string, point: Point, color: string, index = -1) {
    const [x, y, v] = position(...point);
    if (v < 0.05) return;
    const origin = index === -1;
    pen.save();
    pen.globalAlpha = v;
    pen.strokeStyle = color;
    pen.fillStyle = color;
    pen.shadowColor = color;
    pen.shadowBlur = 8;
    if (index === selected || origin) {
      pen.beginPath();
      pen.arc(x, y, origin ? 10 : 8, 0, turn);
      pen.stroke();
    }
    pen.beginPath();
    pen.arc(x, y, origin ? 5 : 3.5, 0, turn);
    pen.fill();
    pen.shadowBlur = 0;
    pen.fillStyle = "white";
    pen.font = `600 ${stage.clientWidth < 410 ? 11 : 13}px Geist`;
    pen.textAlign = "center";
    pen.lineWidth = 3;
    pen.strokeStyle = "#100e0cd9";
    const inset = pen.measureText(name).width / 2 + 4;
    const tx = Math.min(stage.clientWidth - inset, Math.max(inset, x));
    const ty = Math.max(14, y + (origin || point[1] > source.point[1] ? -16 : 22));
    if (!origin) markers.push({ index, x, y, tx, ty, inset });
    pen.strokeText(name, tx, ty);
    pen.fillText(name, tx, ty);
    pen.restore();
  }
  function overlay() {
    pen.clearRect(0, 0, stage.clientWidth, stage.clientHeight);
    trace(fast * time, gold);
    trace(slow * time, mint);
    markers.length = 0;
    label(source.name, source.point, gold);
    sites.forEach((s, i) => {
      const first = time >= s.first,
        second = time >= s.second;
      label(s.name, s.point, second ? mint : first ? gold : "#b8b0ad", i);
      const button = stations[i];
      button.classList.toggle("first", first);
      button.classList.toggle("second", second);
    });
    const text = `T+${elapsed(time)}`;
    if (clock.textContent !== text) {
      clock.textContent = text;
      timeline.setAttribute("aria-valuetext", elapsed(time));
    }
    timeline.valueAsNumber = time;
    const title = playing
      ? "Pause"
      : time >= duration()
        ? "Replay"
        : preview || !time
          ? "Play"
          : "Resume";
    if (start.textContent !== title) start.textContent = title;
  }
  let frame = 0,
    last = 0;
  function tick(now: number) {
    const dt = last ? (now - last) / 1000 : 0;
    last = now;
    if (playing) {
      time = Math.min(duration(), time + (dt * duration()) / 15);
      if (time === duration()) playing = false;
    }
    if (morph !== target) {
      morph = unit(morph + ((target ? 1 : -1) * dt) / 1.5);
      draw();
    } else overlay();
    frame = playing || morph !== target ? requestAnimationFrame(tick) : 0;
  }
  function schedule() {
    if (frame || !(playing || morph !== target)) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  }
  configure();
  jump(selected, true);
  return draw;
}
