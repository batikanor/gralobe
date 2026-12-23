import { mix, mod, smooth } from "../../home/scenes";
import { ember } from "../../lib/ember";
import { baselines, end, gains, type Measure, type Panel, visible } from "./divide-model";
import {
  actions,
  animate,
  button,
  type MapView,
  radius,
  reading,
  stage,
  storyControls,
} from "./interactions";
import { saveSettings } from "./settings";
import "./divide.css";

declare const __DIVIDE__: Panel;
const panel = __DIVIDE__;
const mint = "#70f9d0";
const leaders = 3;

export function divide(map: MapView) {
  const { pen } = map;
  map.uni.uOrbit.value = 1;
  const query = new URLSearchParams(location.search);
  let measure: Measure = query.get("metric") === "share" ? "share" : "people";
  let index = baselines.indexOf(Number(query.get("from")));
  if (index < 0) index = baselines.indexOf(2015);
  let rows = gains(panel, index, measure).slice(0, visible);
  let rank = Math.max(
    0,
    rows.slice(0, leaders).findIndex((r) => r.id === query.get("country")),
  );
  let globe = query.get("view") !== "flat";
  let x = rows[rank].point[0],
    y = rows[rank].point[1],
    morph = Number(globe);
  let timer = 0,
    sizes = new Map<string, number>();
  const years = document.createElement("span");
  years.className = "divide-years";
  stage.append(years);
  const podium = document.createElement("div");
  podium.className = "podium";
  const choices = Array.from({ length: leaders }, (_, i) => {
    const choice = document.createElement("button");
    const tag = document.createElement("span"),
      value = document.createElement("b");
    choice.append(tag, value);
    podium.append(choice);
    choice.onclick = () => {
      pause();
      rank = i;
      globe = true;
      change();
    };
    return { choice, tag, value };
  });
  const slider = document.createElement("label");
  slider.className = "divide-slider";
  slider.innerHTML =
    '<span>Start year</span><input aria-label="Start year" type="range"><output></output>';
  const input = slider.querySelector("input")!;
  input.min = String(baselines[0]);
  input.max = String(baselines.at(-1));
  input.step = "5";
  input.oninput = () => {
    pause();
    index = baselines.indexOf(input.valueAsNumber);
    rank = 0;
    change();
  };
  actions.before(podium, slider);
  const people = button("People", () => switchTo("people"));
  const share = button("Share online", () => switchTo("share"));
  const play = button("Play", () => {
    if (timer) {
      pause();
      return;
    }
    // At the default 2015 baseline, a single step would already end playback.
    if (index >= baselines.length - 2) index = -1;
    play.textContent = "Pause";
    function next() {
      index++;
      rank = 0;
      change();
      if (index === baselines.length - 1) pause();
    }
    timer = window.setInterval(next, 2400);
    next();
  });
  function pause() {
    window.clearInterval(timer);
    timer = 0;
    play.textContent = "Play";
  }
  function switchTo(next: Measure) {
    measure = next;
    rank = 0;
    change();
  }
  const controls = storyControls(globe, () => {
    globe = !globe;
    change();
  });

  function format(value: number) {
    return measure === "people" ? `${value.toFixed(1)}M` : `${value.toFixed(1)} pp`;
  }

  function change(initial = false) {
    rows = gains(panel, index, measure).slice(0, visible);
    const selected = rows[rank],
      from = baselines[index];
    controls.update(globe);
    years.textContent = `${from} → ${end}`;
    people.setAttribute("aria-pressed", String(measure === "people"));
    share.setAttribute("aria-pressed", String(measure === "share"));
    input.value = String(from);
    slider.querySelector("output")!.value = input.value;
    const points = measure === "share";
    const endpoints = [selected.from[measure], selected.to[measure]].map(
      (n) => n.toFixed(1) + (points ? "%" : "M"),
    );
    reading.textContent = `${selected.name} · ${endpoints.join(" → ")}`;
    const units = points ? "percentage points" : "million users";
    stage.setAttribute(
      "aria-label",
      `Internet use from ${from} to ${end}. ${selected.name} ranks ${rank + 1} with a gain of ${selected.change.toFixed(1)} ${units}.`,
    );
    choices.forEach(({ choice, tag, value }, i) => {
      tag.textContent = `${i + 1}  ${rows[i].id === "840" ? "USA" : rows[i].name}`;
      value.textContent = `+${format(rows[i].change)}`;
      choice.style.setProperty("--amount", `${(100 * rows[i].change) / rows[0].change}%`);
      choice.setAttribute("aria-pressed", String(i === rank));
      choice.setAttribute(
        "aria-label",
        `Focus ${rows[i].name}, rank ${i + 1}, up ${rows[i].change.toFixed(1)} ${units}`,
      );
    });
    saveSettings(
      { from, metric: measure, country: selected.id, view: globe ? "globe" : "flat" },
      `Start on the ${globe ? "globe" : "flat map"} with ${selected.name} selected. Compare ${from} to ${end} by gain in ${units}. Use World Bank IT.NET.USER.ZS and SP.POP.TOTL to estimate users from population and the share online. Include only economies with both series for 2000, 2005, 2010, 2015, 2020 and 2023. Scale bubble area to the ten largest gains.`,
    );
    const old = sizes,
      startX = x,
      startY = y,
      startMorph = morph;
    const [lon, lat] = selected.point;
    const delta = mod(lon - x + 180, 360) - 180;
    // Keep each measure on a fixed scale as the baseline changes.
    const areas = rows.map(({ change }) => change / (points ? 100 : 1250));
    function move(t: number) {
      const a = smooth(t);
      x = t === 1 ? lon : startX + delta * a;
      y = mix(startY, lat, a);
      morph = mix(startMorph, Number(globe), a);
      sizes = new Map(rows.map(({ id }, i) => [id, mix(old.get(id) ?? 0, areas[i], a)]));
      draw();
    }
    if (initial) move(1);
    else animate(morph === Number(globe) ? 820 : 1400, move);
  }

  function draw() {
    const w = stage.clientWidth,
      h = stage.clientHeight,
      r = radius(),
      turn = smooth((morph - 0.42) / 0.58);
    map.render({ x: x * turn, y: y * turn, morph, radius: r });
    const scale = r * mix(0.11, 0.23, morph);
    const chosen = rows[rank];
    const swatch = measure === "people" ? mint : ember.secondary;
    pen.save();
    pen.lineWidth = 1.4;
    for (const row of [...rows.filter((row) => row !== chosen).reverse(), chosen]) {
      const [px, py, v] = map.position(...row.point);
      if (v <= 0.01) continue;
      const focus = row === chosen;
      const color = focus ? swatch : measure === "people" ? ember.secondary : mint;
      const size = Math.sqrt(sizes.get(row.id) ?? 0) * scale;
      if (size < 0.3) continue;
      pen.globalAlpha = v;
      pen.beginPath();
      pen.arc(px, py, size, 0, Math.PI * 2);
      pen.strokeStyle = color;
      pen.fillStyle = color + (focus ? "6e" : "36");
      pen.shadowColor = color;
      pen.shadowBlur = focus ? 12 : 5;
      pen.fill();
      pen.stroke();
      pen.shadowBlur = 0;
      pen.beginPath();
      pen.arc(px, py, focus ? 3 : 1.75, 0, Math.PI * 2);
      pen.fillStyle = focus ? "#fff" : color;
      pen.fill();
      if (focus) {
        const label = `${row.name}  +${format(row.change)}`;
        pen.font = `600 ${Math.max(12, Math.min(18, r * 0.085))}px Geist`;
        const width = pen.measureText(label).width + 18;
        const tx = Math.min(w - width - 6, Math.max(6, px - width * 0.86));
        // Leave the next bubble visible when the leader is due north
        // of another large gain (China and India, for example).
        const above = row.point[1] > 28;
        const ty = above ? Math.max(6, py - size - 43) : Math.min(h - 48, py + size + 14);
        pen.strokeStyle = color;
        pen.beginPath();
        pen.moveTo(px, above ? py - size : py + size);
        pen.lineTo(px, above ? ty + 29 : ty);
        pen.stroke();
        pen.beginPath();
        pen.roundRect(tx, ty, width, 29, 7);
        pen.fillStyle = ember.panel;
        pen.fill();
        pen.stroke();
        pen.fillStyle = color;
        pen.fillText(label, tx + 9, ty + 19);
      }
    }
    pen.restore();
  }
  change(true);
  return draw;
}
