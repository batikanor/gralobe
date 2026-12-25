import "./style.css";
import font from "../public/fonts/geist.woff2?url";
import { type Country, countries, nameIn, similarCountries } from "./countries";
import forest from "./forest-2023.json";
import { createMap, type MapContent } from "./map";
import { embedLine, fileName, savedPage } from "./page";
import { type Colors, colorRange, formatNumber, palettes, scaleTo } from "./scale";
import { type DecimalSign, readTable, type Table } from "./table";
import { type Language, preferredLanguage, texts } from "./texts";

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

let language = preferredLanguage(location.search, navigator.languages);
let text = texts[language];

/** The example with names and numbers in one language, in the order of its alphabet. */
function exampleIn(language: Language): string {
  return countries
    .filter(({ alpha3 }) => alpha3 in forest.values)
    .map((country) => {
      const value = forest.values[country.alpha3 as keyof typeof forest.values];
      return [nameIn(language, country), value.toLocaleString(language)];
    })
    .sort(([a], [b]) => a.localeCompare(b, language))
    .map((row) => row.join("\t"))
    .join("\n");
}
let example = exampleIn(language);
const onMap = new Set(__ON_MAP__);
const chosen = new Map<string, Country | null>();
let colors: Colors = palettes.Orange;
let table: Table;
let waiting = 0;
/** The fields still hold the example's words, or words from the list's first row. */
let filledIn = true;

function nameExample() {
  title.value = text.exampleTitle;
  unit.value = "%";
  source.value = text.exampleSource;
}
function showExample() {
  list.value = example;
  nameExample();
  decimal.value = "";
  filledIn = true;
  chosen.clear();
}

const content = (): MapContent => ({
  language,
  title: title.value.trim() || text.untitled,
  unit: unit.value.trim(),
  source: source.value.trim(),
  colors,
  values: Object.fromEntries([...table.values].filter(([id]) => onMap.has(id))),
});

const listed = (all: string[]) => {
  const shown = all.slice(0, 12).join(", ");
  return all.length > 12 ? text.more(shown, all.length - 12) : shown;
};
const names = (some: Country[]) => listed(some.map((country) => nameIn(language, country)));
const byId = (id: string) => countries.find((country) => country.id === id)!;

function describe() {
  const shown = Object.entries(content().values);
  const pending = table.unknown.filter((name) => !chosen.has(name));
  if (shown.length === 0) {
    summary.textContent = list.value.trim() ? text.nothingFound : text.empty;
  } else {
    const sorted = shown.sort((a, b) => a[1] - b[1]);
    const entry = ([id, value]: [string, number]) =>
      `${names([byId(id)])} (${formatNumber(value, unit.value.trim(), language)})`;
    summary.textContent =
      shown.length === 1
        ? text.one(entry(sorted[0]))
        : text.many(shown.length, entry(sorted[0]), entry(sorted[sorted.length - 1]));
  }

  const range = colorRange(shown.map(([, value]) => value));
  const missing = [...table.values.keys()].filter((id) => !onMap.has(id)).map(byId);
  notes.replaceChildren(
    ...[
      missing.length > 0 && text.tooSmall(names(missing)),
      table.withoutNumber.length > 0 && text.withoutNumber(names(table.withoutNumber)),
      table.repeated.length > 0 && text.repeated(names(table.repeated)),
      table.endings.length > 0 && text.endings(listed(table.endings)),
      range.capped && text.capped(formatNumber(range.high, unit.value.trim(), language, true)),
    ]
      .filter((note) => note !== false)
      .map((note) => Object.assign(document.createElement("li"), { textContent: note })),
  );
  find<HTMLElement>("#decimal-row").hidden = !table.unsure && !decimal.value;
  find("#read-as").textContent = table.decimal === "." ? text.point : text.comma;

  unknown.hidden = table.unknown.length === 0;
  find("#unknown h2").textContent =
    pending.length === 0 ? text.sorted : text.unknown(pending.length);
  for (const button of buttons) button.disabled = shown.length === 0;
}

function listUnknown() {
  const rows = table.unknown.map((name) => {
    const label = document.createElement("label");
    label.append(Object.assign(document.createElement("span"), { textContent: name }));
    const select = document.createElement("select");
    const group = (text: string, some: Country[]) => {
      const options = Object.assign(document.createElement("optgroup"), { label: text });
      options.append(...some.map((country) => new Option(nameIn(language, country), country.id)));
      return options;
    };
    select.append(new Option(text.choose, ""), new Option(text.leaveOut, "none"));
    const similar = similarCountries(name);
    if (similar.length > 0) select.append(group(text.similar, similar));
    const sorted = [...countries].sort((a, b) =>
      nameIn(language, a).localeCompare(nameIn(language, b), language),
    );
    select.append(group(text.all, sorted));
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

function translate() {
  document.documentElement.lang = language;
  document.title = text.pageTitle;
  title.placeholder = text.untitled;
  for (const element of document.querySelectorAll<HTMLElement>("[data-de]")) {
    element.dataset.en ??= element.textContent ?? "";
    element.textContent = element.dataset[language]!;
  }
  for (const button of document.querySelectorAll<HTMLButtonElement>("#language button"))
    button.setAttribute("aria-pressed", String(button.value === language));
  find("#updated").textContent = new Date(forest.updated).toLocaleDateString(
    language === "de" ? "de" : "en-GB",
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" },
  );
}

function nameColors() {
  for (const swatch of document.querySelectorAll<HTMLElement>("#colors [data-name]")) {
    const name = text.colors[swatch.dataset.name as keyof typeof text.colors];
    swatch.title = name;
    swatch.setAttribute("aria-label", name);
  }
}

function read() {
  table = readTable(list.value, chosen, (decimal.value || undefined) as DecimalSign | undefined);
}

function update() {
  clearTimeout(waiting);
  waiting = 0;
  read();
  if (filledIn && list.value !== example) {
    title.value = table.heading?.number ?? "";
    unit.value = "";
    source.value = "";
  }
  describe();
  listUnknown();
  map.show(content());
}

translate();
showExample();
read();
const map = createMap("#map", "./assets/countries-50m.json", content());
describe();

/** Take over what was typed in the last moment. */
const finishTyping = () => {
  if (waiting) update();
};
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
  if (list.value === example) list.select();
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
  swatch.setAttribute("aria-pressed", String(scale === colors));
  swatch.style.background = `linear-gradient(90deg, ${scale.join()})`;
  swatch.onclick = () => choose(scale, name);
  find("#colors").insertBefore(swatch, find("#own"));
}
nameColors();
ownColor.oninput = () => choose(scaleTo(ownColor.value), "own");

const view = find<HTMLButtonElement>("#view");
let flat = false;
const nameView = () => {
  view.textContent = flat ? text.globe : text.flatMap;
};
nameView();
view.onclick = () => {
  flat = map.turnOver();
  nameView();
};

for (const button of document.querySelectorAll<HTMLButtonElement>("#language button"))
  button.onclick = () => {
    finishTyping();
    const showsExample = list.value === example;
    const keepsNames =
      title.value !== text.exampleTitle || source.value !== text.exampleSource || !showsExample;
    language = button.value as Language;
    text = texts[language];
    example = exampleIn(language);
    // The address keeps the choice for a reload and for a shared link.
    history.replaceState(null, "", `?lang=${language}`);
    translate();
    nameColors();
    nameView();
    if (showsExample) list.value = example;
    if (!keepsNames) nameExample();
    saved.textContent = "";
    update();
  };

find<HTMLButtonElement>("#picture").onclick = () => {
  finishTyping();
  map.savePicture(`${fileName(content().title)}.png`);
  saved.textContent = text.pictureSaved;
};

const asDataUrl = (file: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
find<HTMLButtonElement>("#page").onclick = async () => {
  finishTyping();
  const shown = content();
  const name = `${fileName(shown.title)}.html`;
  saved.textContent = text.preparing;
  try {
    const [player, letters] = await Promise.all(
      ["./assets/player.js", font].map(async (path) => {
        const answer = await fetch(path);
        if (!answer.ok) throw Error(`${path}: ${answer.status}`);
        return answer.blob();
      }),
    );
    const html = savedPage(shown, await player.text(), await asDataUrl(letters));
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
    saved.textContent = text.pageSaved;
    line.value = embedLine(name, shown.title);
    find<HTMLElement>("#embed").hidden = false;
  } catch (error) {
    console.error(error);
    saved.textContent = text.failed;
  }
};

const line = find<HTMLInputElement>("#line");
find<HTMLButtonElement>("#copy").onclick = async () => {
  line.select();
  try {
    await navigator.clipboard.writeText(line.value);
    saved.textContent = text.copied;
  } catch {
    saved.textContent = document.execCommand("copy") ? text.copied : text.copyByHand;
  }
};
