import { type Country, findCountry, isGroup } from "./countries";

export type DecimalSign = "." | ",";

export interface Table {
  /** The numbers of the list, or those of the last year. */
  values: Map<string, number>;
  /** The numbers of each year, when the list has several. */
  years?: Record<string, Map<string, number>>;
  /** Countries that have no number in some of the years. */
  gaps: Country[];
  /** The names of the two columns, when the first row has some. */
  heading?: { country: string; number: string };
  /** Names that match no country by themselves, picked by hand or not. */
  unknown: string[];
  /** Names of several countries together, such as "Euro area". They are left out. */
  groups: string[];
  /** Countries in the list that have no readable number. */
  withoutNumber: Country[];
  /** Countries that are in the list more than once. The last number counts. */
  repeated: Country[];
  decimal: DecimalSign;
  /** Different words after the numbers, such as "million" and "billion". They are not read. */
  endings: string[];
  /** True when the numbers could also be read the other way, such as 1.234. */
  unsure: boolean;
}

function splitLine(line: string, separator: string): string[] {
  if (separator === "\t") return line.split("\t").map(unquote);
  const cells: string[] = [];
  let cell = "";
  let quoted = false;
  for (const letter of line) {
    if (letter === '"') quoted = !quoted;
    if (letter === separator && !quoted) {
      cells.push(unquote(cell));
      cell = "";
    } else cell += letter;
  }
  return [...cells, unquote(cell)];
}
const unquote = (cell: string) =>
  cell
    .trim()
    .replace(/^"(.*)"$/s, "$1")
    .replaceAll('""', '"')
    .trim();

/** The digits and signs of a cell without currency, unit and spaces, or null. */
function digits(cell: string): string | null {
  const text = cell
    .replace(/[\s\u00a0\u202f'’]/g, "")
    .replace(/[−–]/g, "-")
    .replace(/^\((.+)\)$/, "-$1");
  const match = text.match(/^([^\d.,-]*)(-?)([^\d.,-]*)(\d[\d.,]*|[.,]\d+)(e[+-]?\d+)?([^\d]*)$/i);
  return match ? match[2] + match[4].replace(/[.,]$/, "") + (match[5] ?? "") : null;
}

/** Tell 1,234.5 from 1.234,5 by looking at all numbers of the list together. */
function decimalSign(numbers: string[]): { decimal: DecimalSign; unsure: boolean } {
  let unsure = false;
  let guess: DecimalSign = ".";
  const hasWholeNumbers = numbers.some((number) => /^-?[1-9]\d*$/.test(number));
  for (const number of numbers) {
    const last = Math.max(number.lastIndexOf("."), number.lastIndexOf(","));
    if (last < 0) continue;
    const sign = number[last] as DecimalSign;
    const other = sign === "." ? "," : ".";
    if (number.includes(other)) return { decimal: sign, unsure: false };
    if (number.indexOf(sign) !== last) return { decimal: other, unsure: false };
    if (!/^-?[1-9]\d{0,2}[.,]\d{3}$/.test(number)) return { decimal: sign, unsure: false };
    // One sign and three digits after it. A comma more often separates
    // thousands, and so does a point in a list with whole numbers.
    unsure = true;
    if (sign === "." && hasWholeNumbers) guess = ",";
  }
  return { decimal: guess, unsure };
}

function toNumber(number: string, decimal: DecimalSign): number {
  const grouping = decimal === "." ? "," : ".";
  return Number(number.replaceAll(grouping, "").replace(decimal, "."));
}

const countryWord =
  /^(country|countries|economy|entity|nations?|name|code|iso|land|länder|laender|staat|staaten|region|gebiet)\b/iu;

/** The year in the first cell of a column: 1995, or "1995 [YR1995]" from the World Bank. */
const yearIn = (cell = "") => cell.match(/^((?:1[5-9]|20)\d\d)(?:\s*\[YR\d{4}\])?$/)?.[1];

/** Find the row with a year above each column. Downloaded tables have some lines before it. */
function findYears(rows: string[][]) {
  for (const [row, cells] of rows.slice(0, 15).entries()) {
    const columns = cells.flatMap((cell, column) => {
      const year = yearIn(cell);
      return year ? [{ column, year }] : [];
    });
    const different = new Set(columns.map(({ year }) => year)).size === columns.length;
    if (columns.length > 1 && different && !cells.some((cell) => findCountry(cell)))
      return { row, columns };
  }
}

/** Leave out the years before the first and after the last number. */
function trimYears(years: Record<string, Map<string, number>>) {
  const all = Object.keys(years).sort();
  const filled = all.filter((year) => years[year].size > 0);
  return Object.fromEntries(
    all
      .filter((year) => year >= filled[0] && year <= filled[filled.length - 1])
      .map((year) => [year, years[year]]),
  );
}

/** The text that is the same in every row, such as the name of the indicator. */
function sharedText(rows: string[][], columns: number[]): string {
  const shared = columns
    .map((i) => rows[0]?.[i] ?? "")
    .map((text, i) => (rows.every((row) => (row[columns[i]] ?? text) === text) ? text : ""))
    .filter((text) => text.includes(" "));
  return shared.sort((a, b) => b.length - a.length)[0] ?? "";
}

/** The first row holds the names of the columns, also when they contain a year. */
function isHeading([first, ...others]: string[][], nameColumn: number, numberColumn: number) {
  const name = first[nameColumn] ?? "";
  const number = first[numberColumn] ?? "";
  if (others.length === 0 || findCountry(name)) return false;
  if (countryWord.test(name)) return true;
  if (!/\p{L}/u.test(number)) return false;
  if (digits(number) === null) return true;
  // "People 2025" is a heading, unless other numbers start with a word too.
  const word = /^\p{L}{2}/u;
  return word.test(number) && !others.some((row) => word.test(row[numberColumn] ?? ""));
}

/**
 * Read a list that was copied from a spreadsheet: a country and a number in
 * each line, separated by a tab, a semicolon or a comma. A table with several
 * years has one column for each, or one line for each country and year.
 * @param chosen Countries that were picked by hand for unknown names. Null leaves the name out.
 */
export function readTable(
  text: string,
  chosen: ReadonlyMap<string, Country | null> = new Map(),
  decimal?: DecimalSign,
): Table {
  const lines = text.split(/\r?\n/).filter((line) => line.trim());
  const separator =
    ["\t", ";"].find((sign) => lines.some((line) => line.includes(sign))) ??
    (lines.some((line) => line.includes(",")) ? "," : "\t");
  let rows = lines.map((line) => {
    const cells = splitLine(line, separator);
    if (cells.length > 1) return cells;
    // Typed by hand: "Germany 12" or "Germany: 12".
    const typed = line.trim().match(/^(.*?\p{L}[^\d]*?)[\s:=]+([-−]?[\d.,\s]+%?)$/u);
    return typed ? [typed[1].replace(/[:=]$/, "").trim(), typed[2]] : cells;
  });
  const wide = findYears(rows);
  const header = wide && rows[wide.row];
  if (wide && header) {
    // Eurostat writes "GEO (Labels)" in a row of its own.
    rows = rows.slice(wide.row + 1).filter((row) => !/^geo\b/i.test(row[0]));
    // Its files also put all codes into one cell: "A,PC_IND,DE".
    if (/[\\/]TIME/i.test(header[0]))
      rows = rows.map(([codes, ...cells]) => [codes.split(",").at(-1)!.trim(), ...cells]);
  }

  // Take the column with the most countries, then the first one with numbers.
  const width = Math.max(0, ...rows.map((row) => row.length));
  const columns = Array.from({ length: width }, (_, i) => i);
  const count = (i: number, test: (cell: string) => boolean) =>
    rows.filter((row) => row[i] && test(row[i])).length;
  const named = columns.filter((i) => !wide?.columns.some(({ column }) => column === i));
  let nameColumn = 0;
  let mostCountries = 0;
  for (const i of named) {
    // Different ones only: a code such as "IT" can stand in every row.
    const found = new Set(
      rows.map((row) => findCountry(row[i] ?? "") ?? chosen.get(row[i])).filter(Boolean),
    ).size;
    if (found > mostCountries) {
      mostCountries = found;
      nameColumn = i;
    }
  }
  const others = named.filter((i) => i !== nameColumn);

  const table: Table = {
    values: new Map(),
    gaps: [],
    unknown: [],
    groups: [],
    withoutNumber: [],
    repeated: [],
    decimal: ".",
    endings: [],
    unsure: false,
  };

  /** Where the numbers are: one column, or one for each year. */
  let numberColumns = wide?.columns ?? [];
  let yearColumn: number | undefined;
  if (header) {
    table.heading = { country: header[nameColumn] ?? "", number: sharedText(rows, others) };
  } else {
    const numeric = others.map((i) => ({
      i,
      found: count(i, (cell) => digits(cell) !== null),
      years: count(i, (cell) => /^(19|20)\d\d$/.test(cell)),
    }));
    // A column of years next to the numbers is not what the map should show.
    const numbers = numeric.filter(
      ({ found, years }, _, all) => all.length === 1 || found === 0 || years < found,
    );
    const best = Math.max(0, ...numbers.map(({ found }) => found));
    const numberColumn = numbers.find(({ found }) => found > 0 && found >= best / 2)?.i ?? 1;
    numberColumns = [{ column: numberColumn, year: "" }];
    const [first] = rows;
    if (first && !chosen.has(first[nameColumn]) && isHeading(rows, nameColumn, numberColumn)) {
      table.heading = { country: first[nameColumn] ?? "", number: first[numberColumn] ?? "" };
      rows.shift();
    }
    // One line for each country and year, as Our World in Data writes them.
    const candidate = numeric.find(({ i, years }) => i !== numberColumn && years >= rows.length)?.i;
    if (candidate !== undefined) {
      const names = new Set(rows.map((row) => row[nameColumn]));
      const years = new Set(rows.map((row) => row[candidate]));
      if (years.size > 1 && names.size < rows.length) yearColumn = candidate;
    }
  }

  const cells = rows.flatMap((row) =>
    numberColumns.map(({ column, year }) => ({
      name: row[nameColumn],
      year: yearColumn === undefined ? year : row[yearColumn],
      text: row[column] ?? "",
      number: digits(row[column] ?? ""),
    })),
  );
  const detected = decimalSign(cells.map(({ number }) => number).filter((n) => n !== null));
  table.decimal = decimal ?? detected.decimal;
  table.unsure = detected.unsure;

  const endings = new Set(
    cells
      .filter(({ number }) => number !== null || !wide)
      .map(({ text }) => text.match(/\d[\s.,]*(\p{L}.*)$/u)?.[1].trim() ?? "")
      // Eurostat marks estimates and breaks with single letters.
      .map((ending) => (wide && /^[a-z]{1,2}$/.test(ending) ? "" : ending)),
  );
  if (endings.size > 1) table.endings = [...endings].filter(Boolean).slice(0, 5);

  const years: Record<string, Map<string, number>> = {};
  const listed = new Set<Country>();
  const withNumber = new Set<Country>();
  const repeated = new Set<Country>();
  for (const { name, year, number } of cells) {
    years[year] ??= new Map();
    if (!name) continue;
    const known = findCountry(name);
    if (!known && !chosen.has(name) && isGroup(name)) {
      if (!table.groups.includes(name)) table.groups.push(name);
      continue;
    }
    if (!known && !table.unknown.includes(name)) table.unknown.push(name);
    const country = known ?? chosen.get(name);
    if (!country) continue;
    listed.add(country);
    const value = number === null ? Number.NaN : toNumber(number, table.decimal);
    if (!Number.isFinite(value)) continue;
    withNumber.add(country);
    if (years[year].has(country.id)) repeated.add(country);
    years[year].set(country.id, value);
  }
  table.withoutNumber = [...listed].filter((country) => !withNumber.has(country));
  table.repeated = [...repeated];

  const filled = trimYears(years);
  const steps = Object.keys(filled);
  table.values = filled[steps[steps.length - 1]] ?? table.values;
  if (steps.length > 1) {
    table.years = filled;
    table.gaps = [...withNumber].filter(({ id }) => steps.some((year) => !filled[year].has(id)));
  }
  return table;
}
