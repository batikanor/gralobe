import "./style.css";
import font from "../public/fonts/geist.woff2?url";
import { saveClip } from "./clip";
import { type Country, countries, nameIn, similarCountries } from "./countries";
import { download } from "./download";
import forest from "./forest-2023.json";
import { allNumbers } from "./frame";
import internet from "./internet-1995-2024.json";
import { createMap, type MapContent } from "./map";
import { embedLine, fileName, savedPage } from "./page";
import { type Colors, colorRange, formatNumber, palettes, scaleTo } from "./scale";
import { type DecimalSign, readTable, type Table } from "./table";
import { type Language, preferredLanguage, texts } from "./texts";
import { createTimeline, movesLess } from "./timeline";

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

/** The examples, with the words for their fields. */
const examples = {
  internet: {
    updated: internet.updated,
    years: Array.from({ length: internet.years[1] - internet.years[0] + 1 }, (_, i) =>
      String(internet.years[0] + i),
    ),
    values: internet.values as Record<string, (number | null)[]>,
    title: () => text.internetTitle,
    source: () => text.internetSource,
  },
  forest: {
    updated: forest.updated,
    years: undefined,
    values: forest.values as Record<string, number>,
    title: () => text.forestTitle,
    source: () => text.forestSource,
  },
};
type ExampleName = keyof typeof examples;
let exampleName: ExampleName = "internet";

/** The example with names and numbers in one language, in the order of its alphabet. */
function exampleIn(language: Language): string {
  const { values, years } = examples[exampleName];
  const numbers = new Intl.NumberFormat(language, { maximumSignificantDigits: 3 });
  const rows = countries
    .filter(({ alpha3 }) => alpha3 in values)
    .map((country) => [
      nameIn(language, country),
      ...[values[country.alpha3]]
        .flat()
        .map((value) => (value === null ? "" : numbers.format(value))),
    ])
    .sort(([a], [b]) => a.localeCompare(b, language));
  if (years) rows.unshift([language === "de" ? "Land" : "Country", ...years]);
  return rows.map((row) => row.join("\t")).join("\n");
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
  title.value = examples[exampleName].title();
  unit.value = "%";
  source.value = examples[exampleName].source();
}
function showExample(name: ExampleName) {
  exampleName = name;
  example = exampleIn(language);
  list.value = example;
  nameExample();
  decimal.value = "";
  filledIn = true;
  chosen.clear();
}

/** The numbers of the countries that this map has. */
const shownOnMap = (values: Map<string, number>) =>
  Object.fromEntries([...values].filter(([id]) => onMap.has(id)));

const content = (): MapContent => ({
  language,
  title: title.value.trim() || text.untitled,
  unit: unit.value.trim(),
  source: source.value.trim(),
  colors,
  values: shownOnMap(table.values),
  ...(table.years && {
    years: Object.fromEntries(
      Object.entries(table.years).map(([year, values]) => [year, shownOnMap(values)]),
    ),
  }),
});

const listed = (all: string[], most = 12) => {
  const shown = all.slice(0, most).join(", ");
  return all.length > most ? text.more(shown, all.length - most) : shown;
};
const names = (some: Country[]) => listed(some.map((country) => nameIn(language, country)));
const byId = (id: string) => countries.find((country) => country.id === id)!;

function describe() {
  const all = content();
  const shown = Object.entries(all.values);
  const years = Object.keys(all.years ?? {});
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
        : years.length > 0
          ? text.several(
              new Set(Object.values(all.years!).flatMap((values) => Object.keys(values))).size,
              years[0],
              years[years.length - 1],
              entry(sorted[0]),
              entry(sorted[sorted.length - 1]),
            )
          : text.many(shown.length, entry(sorted[0]), entry(sorted[sorted.length - 1]));
  }

  const range = colorRange(allNumbers(all));
  const listedIds = new Set(
    Object.values(table.years ?? { all: table.values }).flatMap((values) => [...values.keys()]),
  );
  const missing = [...listedIds].filter((id) => !onMap.has(id)).map(byId);
  notes.replaceChildren(
    ...[
      missing.length > 0 && text.tooSmall(names(missing)),
      table.groups.length > 0 && text.groups(listed(table.groups, 3)),
      table.gaps.length > 0 && text.gaps(table.gaps.length),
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
  find<HTMLElement>("#clip").hidden = years.length === 0 || !map.view;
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
      showMap();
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
  find("#updated").textContent = new Date(internet.updated).toLocaleDateString(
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

/** Whether the next list plays by itself: after a paste or an example, not while typing. */
let playNext = true;

function showMap() {
  const all = content();
  timeline.setYears(Object.keys(all.years ?? {}), language);
  map.show(all, timeline.year);
  if (playNext && !movesLess()) map.ready.then(timeline.play, console.error);
  playNext = false;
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
  showMap();
}

translate();
showExample("internet");
read();
const borders = "./assets/countries-50m.json";
const map = createMap(find<HTMLElement>("#map"), borders, content());
const timeline = createTimeline(find<HTMLElement>("#timeline"), map.showYear);
describe();
showMap();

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
list.onpaste = () => {
  playNext = true;
};
list.onfocus = () => {
  // One paste replaces the example, without having to select it first.
  if (list.value === example) list.select();
};
for (const name of ["internet", "forest"] as const)
  find<HTMLButtonElement>(`#${name}`).onclick = () => {
    showExample(name);
    playNext = true;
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
  map.show(content(), timeline.year);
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
view.hidden = !map.turnOver;
view.onclick = () => {
  flat = map.turnOver?.() ?? true;
  nameView();
};

for (const button of document.querySelectorAll<HTMLButtonElement>("#language button"))
  button.onclick = () => {
    finishTyping();
    const showsExample = list.value === example;
    const keepsNames =
      title.value !== examples[exampleName].title() ||
      source.value !== examples[exampleName].source() ||
      !showsExample;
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

find<HTMLButtonElement>("#clip").onclick = async () => {
  finishTyping();
  timeline.pause();
  const shown = content();
  saved.textContent = text.preparing;
  for (const button of buttons) button.disabled = true;
  try {
    await saveClip(borders, shown, map.view!(), fileName(shown.title), (year) => {
      saved.textContent = text.recording(year);
    });
    saved.textContent = text.clipSaved;
  } catch (error) {
    console.error(error);
    saved.textContent = text.clipFailed;
  }
  for (const button of buttons) button.disabled = false;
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
    download(new Blob([html], { type: "text/html" }), name);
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
