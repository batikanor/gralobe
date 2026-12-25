import { type Country, findCountry } from "./countries";

export type DecimalSign = "." | ",";

export interface Table {
  values: Map<string, number>;
  /** The names of the two columns, when the first row has some. */
  heading?: { country: string; number: string };
  /** Names that match no country by themselves, picked by hand or not. */
  unknown: string[];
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
 * each line, separated by a tab, a semicolon or a comma.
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
  const rows = lines.map((line) => {
    const cells = splitLine(line, separator);
    if (cells.length > 1) return cells;
    // Typed by hand: "Germany 12" or "Germany: 12".
    const typed = line.trim().match(/^(.*?\p{L}[^\d]*?)[\s:=]+([-−]?[\d.,\s]+%?)$/u);
    return typed ? [typed[1].replace(/[:=]$/, "").trim(), typed[2]] : cells;
  });

  // Take the column with the most countries, then the first one with numbers.
  const width = Math.max(0, ...rows.map((row) => row.length));
  const columns = Array.from({ length: width }, (_, i) => i);
  const count = (i: number, test: (cell: string) => boolean) =>
    rows.filter((row) => row[i] && test(row[i])).length;
  let nameColumn = 0;
  let mostCountries = 0;
  for (const i of columns) {
    const found = count(i, (cell) => !!findCountry(cell) || chosen.has(cell));
    if (found > mostCountries) {
      mostCountries = found;
      nameColumn = i;
    }
  }
  const numeric = columns
    .filter((i) => i !== nameColumn)
    .map((i) => ({
      i,
      found: count(i, (cell) => digits(cell) !== null),
      years: count(i, (cell) => /^(19|20)\d\d$/.test(cell)),
    }))
    // A column of years next to the numbers is not what the map should show.
    .filter(({ found, years }, _, all) => all.length === 1 || found === 0 || years < found);
  const best = Math.max(0, ...numeric.map(({ found }) => found));
  const numberColumn = numeric.find(({ found }) => found > 0 && found >= best / 2)?.i ?? 1;

  const table: Table = {
    values: new Map(),
    unknown: [],
    withoutNumber: [],
    repeated: [],
    decimal: ".",
    endings: [],
    unsure: false,
  };
  const [first] = rows;
  if (first && !chosen.has(first[nameColumn]) && isHeading(rows, nameColumn, numberColumn)) {
    table.heading = { country: first[nameColumn] ?? "", number: first[numberColumn] ?? "" };
    rows.shift();
  }

  const numbers = rows.map((row) => digits(row[numberColumn] ?? ""));
  const detected = decimalSign(numbers.filter((number) => number !== null));
  table.decimal = decimal ?? detected.decimal;
  table.unsure = detected.unsure;

  const endings = new Set(
    rows.map((row) => (row[numberColumn] ?? "").match(/\d[\s.,]*(\p{L}.*)$/u)?.[1].trim() ?? ""),
  );
  if (endings.size > 1) table.endings = [...endings].filter(Boolean).slice(0, 5);

  for (const [i, row] of rows.entries()) {
    const name = row[nameColumn];
    if (!name) continue;
    const known = findCountry(name);
    if (!known && !table.unknown.includes(name)) table.unknown.push(name);
    const picked = known ? undefined : chosen.get(name);
    if (picked === null) continue;
    const country = picked ?? known;
    if (!country) continue;
    const number = numbers[i];
    const value = number === null ? Number.NaN : toNumber(number, table.decimal);
    if (!Number.isFinite(value)) {
      table.withoutNumber.push(country);
      continue;
    }
    if (table.values.has(country.id) && !table.repeated.includes(country))
      table.repeated.push(country);
    table.values.set(country.id, value);
  }
  return table;
}
