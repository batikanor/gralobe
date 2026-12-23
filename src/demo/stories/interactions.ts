import { mountMapControls } from "../../components/MapControls";
import type { createMap } from "../../home/map";
import { mix, rad, smooth, unit } from "../../home/scenes";
import { clock } from "../../home/sky";
import { course } from "../../home/travel";
import { ember } from "../../lib/ember";
import type { stories } from "./catalog";
import { saveSettings } from "./settings";

type MapView = Awaited<ReturnType<typeof createMap>>;
type Point = [longitude: number, latitude: number];
const reading = document.querySelector<HTMLElement>("#reading")!;
const actions = document.querySelector<HTMLElement>("#actions")!;
const stage = document.querySelector<HTMLElement>("#stage")!;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let frame = 0;

// One animation at a time. A new choice or scrub always takes over immediately.
function animate(ms: number, move: (t: number) => void, explicitPlay = false) {
  cancelAnimationFrame(frame);
  if (reduced.matches && !explicitPlay) return move(1);
  const start = performance.now();
  function step(now: number) {
    const t = unit((now - start) / ms);
    move(t);
    if (t < 1) frame = requestAnimationFrame(step);
  }
  step(start);
}
function button(label: string, click: () => void) {
  const b = document.createElement("button");
  b.textContent = label;
  b.onclick = click;
  actions.append(b);
  return b;
}
function radius() {
  return Math.min(stage.clientWidth, stage.clientHeight) * 0.43;
}
function pin(map: MapView, point: Point, label: string, above = false) {
  const [x, y, v] = map.position(...point);
  if (v < 0.1) return;
  const { pen } = map;
  pen.save();
  pen.globalAlpha = Math.min(1, v * 3);
  pen.shadowColor = ember.halo;
  pen.shadowBlur = 10;
  pen.beginPath();
  pen.arc(x, y, 6, 0, Math.PI * 2);
  pen.fillStyle = ember.accent;
  pen.fill();
  pen.fillStyle = "white";
  pen.beginPath();
  pen.arc(x, y, 3, 0, Math.PI * 2);
  pen.fill();
  pen.font = `600 ${Math.round(Math.max(12, radius() * 0.076))}px Geist`;
  pen.textAlign = "center";
  pen.shadowColor = "#100e0c";
  pen.shadowBlur = 3;
  pen.strokeStyle = "#100e0cd9";
  pen.lineWidth = 3;
  const margin = 4 + pen.measureText(label).width / 2;
  const tx = Math.min(stage.clientWidth - margin, Math.max(margin, x));
  const ty = y + (above ? -15 : 26);
  pen.strokeText(label, tx, ty);
  pen.fillText(label, tx, ty);
  pen.restore();
}

export function storyControls(globe: boolean, toggle: () => void) {
  const controls = mountMapControls(stage, document.querySelector<HTMLElement>("#viewer")!, toggle);
  controls.update(globe);
  return controls;
}

// Keep the projection tween independent from the flight, clock or quiz animation.
function projection(draw: () => void, choice: () => [Record<string, string | number>, string]) {
  let globe = new URLSearchParams(location.search).get("view") !== "flat";
  let morph = Number(globe),
    request = 0;
  function save(updateLink = true) {
    const [state, description] = choice();
    saveSettings(
      { ...state, view: globe ? "globe" : "flat" },
      `Start on the ${globe ? "globe" : "flat map"}. ${description}`,
      updateLink,
    );
  }
  const controls = storyControls(globe, () => {
    globe = !globe;
    controls.update(globe);
    save();
    cancelAnimationFrame(request);
    const from = morph,
      start = performance.now();
    function step(now: number) {
      const t = reduced.matches ? 1 : unit((now - start) / 1400);
      morph = mix(from, Number(globe), smooth(t));
      draw();
      if (t < 1) request = requestAnimationFrame(step);
    }
    step(start);
  });
  return {
    get morph() {
      return morph;
    },
    save,
  };
}

const lisbon: Point = [-9.14, 38.72];
const flights: [string, Point][] = [
  ["New York", [-74, 40.71]],
  ["São Paulo", [-46.63, -23.55]],
  ["Nairobi", [36.82, -1.29]],
];

function flight(map: MapView) {
  map.uni.uOrbit.value = 1;
  const { pen } = map;
  const km = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
  let x = -17,
    y = 31,
    progress = 0;
  let city = "",
    end: Point,
    route: ReturnType<typeof course>;
  const view = projection(draw, () => [{ destination: city }, `Fly to ${city} first.`]);
  function draw() {
    const morph = view.morph;
    map.render({ x: x * morph, y: y * morph, morph, radius: radius() });
    const travel = route.total * progress;
    const project = (fraction: number) =>
      map.position(...route.at(route.total * fraction), morph * 4.5 * Math.sin(Math.PI * fraction));
    const [px, py] = project(progress);
    const [dx, dy] = project(Math.max(0, progress - 0.01));
    pen.save();
    pen.lineCap = "round";
    function line(stop: number) {
      pen.beginPath();
      for (let i = 0; i <= 80; i++) {
        const [u, v] = project((stop * i) / 80);
        pen.lineTo(u, v);
      }
      pen.stroke();
    }
    pen.setLineDash([3, 5]);
    pen.strokeStyle = "#fff1c886";
    pen.lineWidth = 1.5;
    line(1);
    pen.setLineDash([]);
    pen.strokeStyle = ember.secondary;
    pen.shadowColor = ember.halo;
    pen.shadowBlur = 10;
    pen.lineWidth = 3;
    line(progress);
    if (progress > 0 && progress < 1) {
      pen.translate(px, py);
      pen.rotate(Math.atan2(py - dy, px - dx));
      const scale = Math.max(0.82, radius() / 175);
      pen.scale(scale, scale);
      pen.fillStyle = "white";
      pen.fill(
        new Path2D(
          "M14 0 Q13 -2 6 -2 L-2 -2 L-9 -12 L-12 -12 L-7 -2 L-14 -1 L-17 -5 L-19 -5 L-17 0 L-19 5 L-17 5 L-14 1 L-7 2 L-12 12 L-9 12 L-2 2 L6 2 Q13 2 14 0",
        ),
      );
    }
    pen.restore();
    pin(map, lisbon, "Lisbon", true);
    pin(map, end, city);
    reading.textContent = `Lisbon → ${city} · ${km.format(travel)} km`;
  }
  const buttons = flights.map(([name, point], i) =>
    button(name, () => {
      city = name;
      view.save();
      end = point;
      route = course([lisbon, point]);
      const [lon, lat] = route.at(route.total / 2);
      const fromX = x,
        fromY = y;
      buttons.forEach((b, j) => {
        b.setAttribute("aria-pressed", String(j === i));
      });
      stage.setAttribute(
        "aria-label",
        `Flight from Lisbon to ${name}, ${km.format(route.total)} kilometres`,
      );
      animate(4000, (t) => {
        const turn = smooth(t * 3);
        x = mix(fromX, lon, turn);
        // Look up at the route so its curvature remains visible from the front.
        y = mix(fromY, lat - 16, turn);
        progress = t;
        draw();
      });
    }),
  );
  const destination = new URLSearchParams(location.search).get("destination");
  const selected = flights.findIndex(([name]) => name === destination);
  (buttons[selected] ?? buttons[0]).click();
  return draw;
}

const cities: [string, number, Point][] = [
  ["Accra", 0, [-0.19, 5.56]],
  ["Mumbai", 5.5, [72.88, 19.08]],
  ["Tokyo", 9, [139.69, 35.68]],
];
function daylight(map: MapView) {
  map.uni.uDaylight.value = 1;
  map.uni.uAfterDark.value = 1;
  const clocks = document.createElement("div");
  clocks.id = "clocks";
  const times = cities.map(([name]) => {
    const span = document.createElement("span");
    const time = document.createElement("b");
    span.append(name, time);
    clocks.append(span);
    return time;
  });
  const slider = document.createElement("input");
  slider.type = "range";
  slider.min = "0";
  slider.max = "1440";
  slider.setAttribute("aria-label", "Time in UTC");
  actions.before(clocks, slider);
  const time = new URLSearchParams(location.search).get("minutes") ?? "";
  let minutes = /^\d{1,4}$/.test(time) && Number(time) <= 1440 ? Number(time) : 720,
    playing = false;
  const view = projection(draw, () => [
    { minutes: Math.round(minutes) },
    `Set the clock to ${clock(minutes / 60)} UTC.`,
  ]);
  view.save();
  function draw() {
    const utc = minutes / 60;
    const morph = view.morph;
    map.uni.uSolarLongitude.value = (12 - utc) * 15 * rad;
    map.render({ x: 67 * morph, y: 17 * morph, morph, radius: radius() });
    reading.textContent = `${clock(utc)} UTC`;
    if (playing && slider.valueAsNumber !== Math.round(minutes)) view.save(false);
    slider.value = String(Math.round(minutes));
    slider.setAttribute("aria-valuetext", reading.textContent);
    stage.setAttribute("aria-label", `Day and night at ${reading.textContent}`);
    cities.forEach(([name, offset, point], i) => {
      times[i].textContent = clock(utc + offset);
      pin(map, point, name, i === 2);
    });
  }
  function stop() {
    cancelAnimationFrame(frame);
    if (playing) view.save();
    playing = false;
    play.textContent = "Play day";
  }
  const play = button("Play day", () => {
    if (playing) return stop();
    stop();
    const start = minutes;
    playing = true;
    play.textContent = "Pause";
    animate(
      12000,
      (t) => {
        minutes = (start + t * 1440) % 1440;
        draw();
        if (t === 1) stop();
      },
      true,
    );
  });
  play.className = "primary";
  slider.oninput = () => {
    stop();
    minutes = slider.valueAsNumber;
    view.save();
    draw();
  };
  return draw;
}

const rounds = [
  {
    country: "India",
    center: [79, 21],
    point: [77.21, 28.61],
    answer: "New Delhi",
    choices: ["Mumbai", "New Delhi", "Kolkata"],
    hint: "Look north to the Yamuna.",
  },
  {
    country: "Thailand",
    center: [101, 14],
    point: [100.5, 13.76],
    answer: "Bangkok",
    choices: ["Bangkok", "Phuket", "Chiang Mai"],
    hint: "The name begins with B.",
  },
  {
    country: "Japan",
    center: [138, 37],
    point: [139.69, 35.68],
    answer: "Tokyo",
    choices: ["Osaka", "Kyoto", "Tokyo"],
    hint: "Look east of Mount Fuji.",
  },
] satisfies {
  country: string;
  center: Point;
  point: Point;
  answer: string;
  choices: string[];
  hint: string;
}[];

function capitals(map: MapView) {
  // Share the starting country only. Each recipient plays all three rounds.
  const country = new URLSearchParams(location.search).get("country");
  const start = Math.max(
    0,
    rounds.findIndex((r) => r.country === country),
  );
  let index = start,
    round = 0,
    score = 0,
    revealed = false,
    x = 30,
    y = 22,
    light = 0;
  const view = projection(draw, () => [
    { country: rounds[index].country },
    `Begin a fresh three-round game with ${rounds[index].country}.`,
  ]);
  reading.setAttribute("role", "status");
  function draw() {
    map.uni.uWeights.value.set(
      index === 0 ? light : 0,
      index === 1 ? light : 0,
      index === 2 ? light : 0,
    );
    const morph = view.morph,
      turn = smooth((morph - 0.42) / 0.58);
    map.render({ x: x * turn, y: y * turn, morph, radius: radius() * 1.04 });
    if (revealed) pin(map, rounds[index].point, rounds[index].answer, true);
  }
  function ask() {
    view.save();
    revealed = false;
    let firstTry = true;
    const { country, center, answer, choices, hint } = rounds[index];
    const last = round === rounds.length - 1;
    reading.textContent = `${round + 1} / 3 · Capital of ${country}?`;
    stage.setAttribute("aria-label", `${country} highlighted`);
    actions.replaceChildren();
    for (const name of choices) {
      const choice = button(name, () => {
        if (name !== answer) {
          firstTry = false;
          choice.disabled = true;
          reading.textContent = `Try again · ${hint}`;
          return;
        }
        if (firstTry) score++;
        revealed = true;
        stage.setAttribute("aria-label", `${answer}, capital of ${country}`);
        reading.textContent = `${answer} · ${last ? `${score} / 3 on the first try` : "Correct!"}`;
        actions.replaceChildren();
        const next = button(last ? "Play again" : "Next country", () => {
          round = last ? 0 : round + 1;
          index = (start + round) % rounds.length;
          if (last) score = 0;
          ask();
          actions.querySelector("button")?.focus({ preventScroll: true });
        });
        next.className = "primary";
        next.focus({ preventScroll: true });
        draw();
      });
    }
    const fromX = x,
      fromY = y;
    animate(1400, (t) => {
      x = mix(fromX, center[0], smooth(t));
      y = mix(fromY, center[1], smooth(t));
      light = smooth(t * 2);
      draw();
    });
  }
  ask();
  return draw;
}

export { type MapView, type Point, reading, actions, stage, reduced, animate, radius, pin, button };

const advanced = import.meta.glob<Record<string, (map: MapView) => () => void>>([
  "./network.ts",
  "./waves.ts",
  "./divide.ts",
  "./carbon.ts",
  "./shipping.ts",
  "./constellation.ts",
]);

export async function createStory(id: (typeof stories)[number]["id"], map: MapView) {
  if (id === "flight" || id === "daylight" || id === "capitals") {
    return { flight, daylight, capitals }[id](map);
  }
  const module = await advanced[`./${id}.ts`]();
  return module[id](map);
}
