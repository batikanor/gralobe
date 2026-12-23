import { mix, mod, smooth } from "../../home/scenes";
import { type Economy, firstYear, lastYear, ranking, years } from "./carbon-data";
import {
  actions,
  animate,
  button,
  type MapView,
  pin,
  radius,
  reading,
  stage,
  storyControls,
} from "./interactions";
import { saveSettings } from "./settings";
import "./carbon.css";

declare const __CARBON__: Economy[];
const economies = __CARBON__;
// Fixed breaks across years keep colours comparable throughout playback.
const palette = [0x275953, 0x369387, 0x88c8a9, 0xf5c265, 0xff8148, 0xe7412e];
const byPerson = [0, 1, 3, 6, 10, 20];
const byTotal = [0, 10, 100, 500, 1000, 5000];

export function carbon(map: MapView) {
  const query = new URLSearchParams(location.search);
  let country =
    economies.find((c) => c.id === query.get("country")) ?? economies.find((c) => c.id === "356")!;
  let perPerson = query.get("metric") === "person";
  let year = years.find((y) => String(y) === query.get("year")) ?? lastYear;
  let globe = query.get("view") === "globe";
  let morph = Number(globe),
    x = country.center[0],
    y = country.center[1];
  let timer = 0;

  const yearLabel = document.createElement("span");
  yearLabel.className = "carbon-year";
  const key = document.createElement("div");
  key.className = "carbon-key";
  const trend = document.createElement("div");
  trend.className = "carbon-trend";
  const chart = document.createElement("canvas");
  chart.width = 180;
  chart.height = 52;
  const change = document.createElement("span");
  trend.append(chart, change);
  stage.append(yearLabel, trend, key);

  function updateTrend() {
    const values = country.values.map((pair) => pair[perPerson ? 0 : 1]);
    const now = year - firstYear;
    const percent = Math.round(100 * (values[now] / values[0] - 1));
    change.textContent = values[0]
      ? `${percent > 0 ? "+" : ""}${percent}% since 1990`
      : "Since 1990";
    // Keep a fixed zero baseline and the same vertical range as the year moves.
    const ctx = chart.getContext("2d")!;
    const peak = Math.max(...values) || 1;
    const xAt = (i: number) => 6 + (i * (chart.width - 12)) / (values.length - 1);
    const yAt = (i: number) => chart.height - 6 - (values[i] / peak) * (chart.height - 12);
    ctx.clearRect(0, 0, chart.width, chart.height);
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    function trace(end: number, ink: string) {
      ctx.strokeStyle = ink;
      ctx.beginPath();
      for (let i = 0; i <= end; i++) ctx.lineTo(xAt(i), yAt(i));
      ctx.stroke();
    }
    trace(values.length - 1, "#685344");
    trace(now, "#ff9457");
    ctx.fillStyle = "#ffdc86";
    ctx.beginPath();
    ctx.arc(xAt(now), yAt(now), 5, 0, 2 * Math.PI);
    ctx.fill();
  }
  const choice = document.createElement("select");
  choice.setAttribute("aria-label", "Follow country");
  for (const c of economies) choice.add(new Option(c.name, c.id));
  const amount = document.createElement("strong");
  const rank = document.createElement("span");
  reading.append(choice, amount, rank);

  const leaders = document.createElement("div");
  leaders.className = "leaders";
  leaders.setAttribute("role", "group");
  leaders.setAttribute("aria-label", "Three highest emitters for this measure");
  const top = Array.from({ length: 3 }, () => document.createElement("button"));
  leaders.append(...top);
  const timeline = document.createElement("div");
  timeline.className = "carbon-timeline";
  const yearBar = document.createElement("input");
  yearBar.type = "range";
  yearBar.min = String(firstYear);
  yearBar.max = String(lastYear);
  yearBar.setAttribute("aria-label", "Emissions year");
  const play = button("Play years", () => {
    if (timer) {
      stop();
      save();
      return;
    }
    if (year === lastYear) updateYear(firstYear);
    play.textContent = "Pause";
    timer = window.setInterval(() => {
      updateYear(year + 1);
      if (year === lastYear) {
        stop();
        save();
      }
    }, 340);
  });
  timeline.append(play, String(firstYear), yearBar, String(lastYear));
  actions.before(timeline);
  actions.after(leaders);
  function stop() {
    window.clearInterval(timer);
    timer = 0;
    play.textContent = "Play years";
  }
  const total = button("Total", () => setMetric(false));
  const person = button("Per person", () => setMetric(true));
  const view = storyControls(globe, () => focus(country, !globe));
  yearBar.oninput = () => {
    stop();
    updateYear(yearBar.valueAsNumber);
    save();
  };
  choice.onchange = () => focus(economies[choice.selectedIndex], true);
  stage.onclick = (event) => {
    if (event.target !== map.pen.canvas) return;
    const rect = stage.getBoundingClientRect();
    const id = map.pick(event.clientX - rect.left, event.clientY - rect.top);
    const selected = economies.find((c) => c.id === id);
    if (selected) focus(selected, true);
  };

  function save(updateLink = true) {
    saveSettings(
      {
        country: country.id,
        year,
        metric: perPerson ? "person" : "total",
        view: globe ? "globe" : "flat",
      },
      `Start on the ${globe ? "globe" : "flat map"} with ${country.name} selected in ${year}. Rank by ${perPerson ? "tonnes per person" : "total million tonnes"}. Use World Bank CO₂ excluding land use (EN.GHG.CO2.PC.CE.AR5) and population (SP.POP.TOTL) for 1990–2024. Rank only mapped economies with complete series. Show the top three and a trend line for the selection.`,
      updateLink,
    );
  }
  function draw() {
    const h = stage.clientHeight;
    if (!h || !stage.clientWidth) return;
    // During a resize the stage may momentarily be smaller than its labels.
    const inset = Math.min(1, h / 180);
    // Let the edges curl before turning toward countries near the date line.
    const turn = smooth((morph - 0.42) / 0.58);
    map.render({
      x: x * turn,
      y: y * turn,
      morph,
      radius: Math.min(radius(), (h - 86 * inset) * 0.5),
      flatWidth: Math.min(stage.clientWidth * 0.97, (h - 90 * inset) * 2),
      centerY: h * 0.5,
    });
    pin(map, country.center, country.name);
  }
  function focus(selected: Economy, round: boolean) {
    globe = round;
    country = selected;
    const startX = x,
      startY = y,
      startMorph = morph;
    const [lon, lat] = selected.center;
    const endX = x + mod(lon - x + 180, 360) - 180;
    view.update(globe);
    refresh();
    save();
    animate(startMorph === Number(globe) ? 950 : 1550, (t) => {
      const s = smooth(t);
      morph = mix(startMorph, Number(globe), s);
      x = startMorph === 0 || t === 1 ? lon : mix(startX, endX, s);
      y = startMorph === 0 ? lat : mix(startY, lat, s);
      draw();
    });
  }
  function refresh() {
    updateTrend();
    choice.value = country.id;
    yearLabel.textContent = String(year);
    yearBar.value = String(year);
    const scale = perPerson ? byPerson : byTotal;
    const rows = ranking(economies, year, perPerson);
    for (const [i, row] of rows.entries()) {
      const selected = row.country === country;
      const bin = scale.filter((min) => row.value >= min).length - 1;
      map.paint!(row.country.id, palette[Math.max(0, bin)], selected);
      if (selected) {
        const decimals = perPerson || row.value < 10 ? 2 : 0;
        amount.textContent =
          row.value.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          }) + (perPerson ? " t/person" : " Mt");
        rank.textContent = `#${i + 1} of ${rows.length}`;
      }
      if (i < top.length) {
        top[i].textContent = `${i + 1}  ${row.country.name}`;
        top[i].onclick = () => focus(row.country, true);
        top[i].classList.toggle("tracked", selected);
      }
    }
    stage.setAttribute(
      "aria-label",
      `CO₂ in ${year}. ${country.name}, ${amount.textContent}, rank ${rank.textContent}, ${change.textContent}. Choose a country to focus the globe.`,
    );
  }
  function updateYear(next: number) {
    year = next;
    save(false);
    refresh();
    draw();
  }
  function setMetric(personal: boolean) {
    perPerson = personal;
    total.setAttribute("aria-pressed", String(!perPerson));
    person.setAttribute("aria-pressed", String(perPerson));
    key.replaceChildren(perPerson ? "t/person" : "Mt CO₂");
    for (const [i, min] of (perPerson ? byPerson : byTotal).entries()) {
      const span = document.createElement("span");
      span.style.borderColor = `#${palette[i].toString(16)}`;
      span.textContent =
        (min >= 1000 ? `${min / 1000}k` : String(min)) + (i === palette.length - 1 ? "+" : "");
      key.append(span);
    }
    refresh();
    draw();
    save();
  }
  setMetric(perPerson);
  return draw;
}
