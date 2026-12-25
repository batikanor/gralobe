import "./style.css";
import font from "../public/fonts/geist.woff2?url";
import { type Country, countries, similarCountries } from "./countries";
import { createMap, type MapContent } from "./map";
import { savedPage } from "./page";
import { type Colors, colorRange, formatNumber, palettes, scaleTo } from "./scale";
import { type DecimalSign, readTable, type Table } from "./table";

const find = <T extends Element>(selector: string) => document.querySelector<T>(selector)!;
const list = find<HTMLTextAreaElement>("#list");
const title = find<HTMLInputElement>("#title");
const unit = find<HTMLInputElement>("#unit");
const source = find<HTMLInputElement>("#source");
const summary = find<HTMLElement>("#summary");
const notes = find<HTMLUListElement>("#notes");
const unknown = find<HTMLElement>("#unknown");
const decimal = find<HTMLSelectElement>("#decimal");
const ownColor = find<HTMLInputElement>("#own-color");
const saved = find<HTMLElement>("#saved");
const buttons = [...document.querySelectorAll<HTMLButtonElement>("#take button")];

const example = {
  list: __EXAMPLE__,
  title: "Forest area, 2023",
  unit: "%",
  source: "FAO via World Bank",
};
const onMap = new Set(__ON_MAP__);
const chosen = new Map<string, Country | null>();
let colors: Colors = palettes.Orange;
let table: Table;
/** The fields still hold the example's words, or words from the list's first row. */
let filledIn = true;

function showExample() {
  list.value = example.list;
  title.value = example.title;
  unit.value = example.unit;
  source.value = example.source;
  decimal.value = "";
  filledIn = true;
  chosen.clear();
}

const content = (): MapContent => ({
  title: title.value.trim() || "My numbers",
  unit: unit.value.trim(),
  source: source.value.trim(),
  colors,
  values: Object.fromEntries([...table.values].filter(([id]) => onMap.has(id))),
});

const names = (all: string[]) => {
  const shown = all.slice(0, 12).join(", ");
  return all.length > 12 ? `${shown} and ${all.length - 12} more` : shown;
};
const nameOf = (id: string) => countries.find((country) => country.id === id)!.english;

function describe() {
  const shown = Object.entries(content().values);
  const pending = table.unknown.filter((name) => !chosen.has(name));
  if (shown.length === 0) {
    summary.textContent = list.value.trim()
      ? "No countries with numbers found yet. Each line needs a country and a number."
      : "Paste your list to see it on the globe.";
  } else {
    const sorted = shown.sort((a, b) => a[1] - b[1]);
    const entry = ([id, value]: [string, number]) =>
      `${nameOf(id)} (${formatNumber(value, unit.value.trim())})`;
    summary.textContent =
      shown.length === 1
        ? `1 country on the map: ${entry(sorted[0])}.`
        : `${shown.length} countries on the map, from ${entry(sorted[0])} to ${entry(sorted[sorted.length - 1])}.`;
  }

  const range = colorRange(shown.map(([, value]) => value));
  const missing = [...table.values.keys()].filter((id) => !onMap.has(id)).map(nameOf);
  notes.replaceChildren(
    ...[
      missing.length > 0 && `Too small for this map, so not shown: ${names(missing)}.`,
      table.withoutNumber.length > 0 && `Without a number: ${names(table.withoutNumber)}.`,
      table.repeated.length > 0 &&
        `More than once in your list, the last number counts: ${names(table.repeated)}.`,
      table.endings.length > 0 &&
        `Your numbers have different endings, which are not read: ${names(table.endings)}. Please write all numbers in the same unit.`,
      range.capped &&
        `A few numbers are far above the others. The strongest color starts at ${formatNumber(range.high, unit.value.trim())}.`,
    ]
      .filter((note) => note !== false)
      .map((note) => Object.assign(document.createElement("li"), { textContent: note })),
  );
  find<HTMLElement>("#decimal-row").hidden = !table.unsure && !decimal.value;
  find("#read-as").textContent =
    table.decimal === "." ? "point for decimals" : "comma for decimals";

  unknown.hidden = table.unknown.length === 0;
  find("#unknown h2").textContent =
    pending.length === 0
      ? "You sorted these names"
      : pending.length === 1
        ? "1 name is not a country I know"
        : `${pending.length} names are not countries I know`;
  for (const button of buttons) button.disabled = shown.length === 0;
}

function listUnknown() {
  const rows = table.unknown.map((name) => {
    const label = document.createElement("label");
    label.append(Object.assign(document.createElement("span"), { textContent: name }));
    const select = document.createElement("select");
    const group = (text: string, some: Country[]) => {
      const options = Object.assign(document.createElement("optgroup"), { label: text });
      options.append(...some.map(({ id, english }) => new Option(english, id)));
      return options;
    };
    select.append(new Option("Choose a country…", ""), new Option("Leave it out", "none"));
    const similar = similarCountries(name);
    if (similar.length > 0) select.append(group("Similar names", similar));
    const sorted = [...countries].sort((a, b) => a.english.localeCompare(b.english));
    select.append(group("All countries", sorted));
    const pick = chosen.get(name);
    select.value = pick === null ? "none" : (pick?.id ?? "");
    select.onchange = () => {
      if (select.value === "") chosen.delete(name);
      else chosen.set(name, countries.find(({ id }) => id === select.value) ?? null);
      read();
      describe();
      map.show(content());
    };
    label.append(select);
    return label;
  });
  find("#names").replaceChildren(...rows);
}

function read() {
  table = readTable(list.value, chosen, (decimal.value || undefined) as DecimalSign | undefined);
}

function update() {
  read();
  if (filledIn && list.value !== example.list) {
    title.value = table.heading?.number ?? "";
    unit.value = "";
    source.value = "";
  }
  describe();
  listUnknown();
  map.show(content());
}

showExample();
read();
const map = createMap("#map", "./assets/countries-50m.json", content());
describe();

let waiting = 0;
const updateSoon = () => {
  clearTimeout(waiting);
  waiting = window.setTimeout(update, 250);
};
list.oninput = () => {
  decimal.value = "";
  updateSoon();
};
for (const field of [title, unit, source])
  field.oninput = () => {
    filledIn = false;
    updateSoon();
  };
decimal.onchange = update;
list.onfocus = () => {
  // One paste replaces the example, without having to select it first.
  if (list.value === example.list) list.select();
};
find<HTMLButtonElement>("#example").onclick = () => {
  showExample();
  update();
};
find<HTMLButtonElement>("#empty").onclick = () => {
  list.value = "";
  chosen.clear();
  filledIn = true;
  update();
  list.focus();
};

function choose(next: Colors, name: string) {
  colors = next;
  for (const swatch of document.querySelectorAll("#colors [data-name]"))
    swatch.setAttribute("aria-pressed", String(swatch.getAttribute("data-name") === name));
  find("#own").classList.toggle("chosen", name === "own");
  map.show(content());
}
for (const [name, scale] of Object.entries(palettes)) {
  const swatch = document.createElement("button");
  swatch.type = "button";
  swatch.dataset.name = name;
  swatch.title = name;
  swatch.setAttribute("aria-label", name);
  swatch.setAttribute("aria-pressed", String(scale === colors));
  swatch.style.background = `linear-gradient(90deg, ${scale.join()})`;
  swatch.onclick = () => choose(scale, name);
  find("#colors").insertBefore(swatch, find("#own"));
}
ownColor.oninput = () => choose(scaleTo(ownColor.value), "own");

const view = find<HTMLButtonElement>("#view");
view.onclick = () => {
  view.textContent = map.turnOver() ? "Globe" : "Flat map";
};

const filename = () =>
  content()
    .title.toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "") || "map";

find<HTMLButtonElement>("#picture").onclick = () => {
  map.savePicture(`${filename()}.png`);
  saved.textContent = "The picture is in your downloads. It shows the map as you see it now.";
};

const asDataUrl = (file: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
find<HTMLButtonElement>("#page").onclick = async () => {
  saved.textContent = "Preparing the web page…";
  try {
    const [player, letters] = await Promise.all(
      ["./assets/player.js", font].map(async (path) => {
        const answer = await fetch(path);
        if (!answer.ok) throw Error(`${path}: ${answer.status}`);
        return answer.blob();
      }),
    );
    const html = savedPage(content(), await player.text(), await asDataUrl(letters));
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    link.download = `${filename()}.html`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
    saved.textContent =
      "The web page is in your downloads. Upload this one file to your website. It works without any other file.";
  } catch (error) {
    console.error(error);
    saved.textContent =
      "The web page could not be prepared. Please reload this page and try again.";
  }
};
