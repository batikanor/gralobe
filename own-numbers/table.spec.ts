import { describe, expect, test } from "vitest";
import { countries, findCountry, similarCountries } from "./countries";
import { colorRange, formatNumber, scaleTo } from "./scale";
import { type DecimalSign, readTable } from "./table";

const read = (text: string, decimal?: DecimalSign) => readTable(text, undefined, decimal);
const values = (text: string) => Object.fromEntries(read(text).values);

describe("country names", () => {
  test("English, German and both codes find the same country", () => {
    for (const [id, names] of Object.entries({
      "276": "Germany Deutschland DE DEU germany de",
      "792": "Türkiye Turkey Türkei Tuerkei TR TUR",
      "040": "Austria Österreich Oesterreich AT AUT",
      "384": "Elfenbeinküste CIV",
      "724": "Spain Spanien ES ESP",
    }))
      for (const name of names.split(" ")) expect(findCountry(name)?.id, name).toBe(id);
  });

  test("every name and code in the table leads to its own country", () => {
    for (const country of countries) {
      expect(findCountry(country.english)).toBe(country);
      expect(findCountry(country.german)).toBe(country);
    }
  });

  test("names from World Bank and United Nations tables are known", () => {
    for (const name of [
      "Congo, Dem. Rep.",
      "Congo, Rep.",
      "Egypt, Arab Rep.",
      "Gambia, The",
      "Bahamas, The",
      "Iran, Islamic Rep.",
      "Korea, Rep.",
      "Korea, Dem. People's Rep.",
      "Lao PDR",
      "St. Lucia",
      "St. Vincent and the Grenadines",
      "Slovak Republic",
      "Cote d'Ivoire",
      "Venezuela, RB",
      "Viet Nam",
      "Yemen, Rep.",
      "Micronesia, Fed. Sts.",
      "Hong Kong SAR, China",
      "Macao SAR, China",
      "Sao Tome and Principe",
      "West Bank and Gaza",
      "Kosovo",
      "United Republic of Tanzania",
      "Bolivia (Plurinational State of)",
      "Vereinigte Staaten",
      "Vereinigtes Königreich",
      "Bosnia and Herzegovina",
    ])
      expect(findCountry(name), name).toBeDefined();
  });

  test("names that fit several countries are not guessed", () => {
    for (const name of ["Congo", "Kongo", "Korea", "World", "Euro area", "Total"])
      expect(findCountry(name), name).toBeUndefined();
    expect(
      similarCountries("Korea")
        .map(({ id }) => id)
        .sort(),
    ).toEqual(["408", "410"]);
    expect(similarCountries("Germny")[0].id).toBe("276");
    expect(similarCountries("Congo").length).toBe(2);
    expect(similarCountries("Euro area")).toEqual([]);
  });
});

describe("copied lists", () => {
  test("two columns with a first row", () => {
    const table = read("Country\tPeople\r\nGermany\t83.5\r\nFrance\t68.2\r\n");
    expect(table.heading).toEqual({ country: "Country", number: "People" });
    expect(Object.fromEntries(table.values)).toEqual({ "276": 83.5, "250": 68.2 });
  });

  test("English and German numbers", () => {
    expect(values("DE\t1,234.5\nFR\t2")).toEqual({ "276": 1234.5, "250": 2 });
    expect(values("DE\t1.234,5\nFR\t2")).toEqual({ "276": 1234.5, "250": 2 });
    expect(values("DE\t83,5\nFR\t1.068")).toEqual({ "276": 83.5, "250": 1068 });
    expect(values("DE\t83.456.000\nFR\t2")).toEqual({ "276": 83456000, "250": 2 });
    expect(values("DE\t83,456,000\nFR\t2")).toEqual({ "276": 83456000, "250": 2 });
    expect(values("DE\t83 456 000\nFR\t2")).toEqual({ "276": 83456000, "250": 2 });
    expect(values("DE\t0.123\nFR\t0.456")).toEqual({ "276": 0.123, "250": 0.456 });
  });

  test("numbers that can be read in two ways ask, and follow the answer", () => {
    const text = "DE\t83.456\nFR\t68.123";
    expect(read(text).unsure).toBe(true);
    expect(read(text).values.get("276")).toBe(83.456);
    expect(read(text, ",").values.get("276")).toBe(83456);
    // Whole numbers next to them make thousands more likely.
    expect(read("DE\t83.456\nMT\t520").values.get("276")).toBe(83456);
    expect(read("DE\t83,456\nFR\t68,123").values.get("276")).toBe(83456);
    expect(read("DE\t83.5\nFR\t68").unsure).toBe(false);
  });

  test("signs, currencies and units", () => {
    expect(values("DE\t45 %\nFR\t−5 %\nIT\t(12)")).toEqual({ "276": 45, "250": -5, "380": -12 });
    expect(values("DE\t€ 3,000.50\nFR\t$20")).toEqual({ "276": 3000.5, "250": 20 });
    expect(values("DE\t1.5e3\nFR\t2")).toEqual({ "276": 1500, "250": 2 });
    expect(read("DE\t1.2 billion\nMT\t520 million").endings).toEqual(["billion", "million"]);
    expect(read("DE\t45 %\nFR\t5 %").endings).toEqual([]);
  });

  test("commas, semicolons and typed lines", () => {
    expect(values("Germany,83.5\nFrance,68")).toEqual({ "276": 83.5, "250": 68 });
    expect(values('"Korea, Rep.","51,784"\nFrance,"68,100"')).toEqual({
      "410": 51784,
      "250": 68100,
    });
    expect(values("Deutschland;83,5\nFrankreich;68")).toEqual({ "276": 83.5, "250": 68 });
    expect(values("Germany 83.5\nNew Zealand: 5")).toEqual({ "276": 83.5, "554": 5 });
  });

  test("more columns than needed", () => {
    const table = read("Name\tCode\tYear\tShare\nGermany\tDEU\t2023\t32.7\nFrance\tFRA\t2023\t32");
    expect(Object.fromEntries(table.values)).toEqual({ "276": 32.7, "250": 32 });
    expect(table.heading?.number).toBe("Share");
  });

  test("nothing is dropped in silence", () => {
    const table = read("Germany\t1\nAtlantis\t2\nFrance\t..\nItaly\t\nGermany\t3\nSpain\tn/a");
    expect(table.unknown).toEqual(["Atlantis"]);
    expect(table.withoutNumber).toEqual(["France", "Italy", "Spain"]);
    expect(table.repeated).toEqual(["Germany"]);
    expect(Object.fromEntries(table.values)).toEqual({ "276": 3 });
  });

  test("names picked by hand count, and left out names stay out", () => {
    const text = "Atlantis\t2\nTotal\t9\nFrance\t1";
    const table = readTable(
      text,
      new Map([
        ["Atlantis", findCountry("Malta")!],
        ["Total", null],
      ]),
    );
    expect(Object.fromEntries(table.values)).toEqual({ "470": 2, "250": 1 });
    expect(table.unknown).toEqual(["Atlantis", "Total"]);
  });

  test("an empty list and plain text are no errors", () => {
    expect(read("").values.size).toBe(0);
    expect(read("hello").unknown).toEqual(["hello"]);
  });
});

describe("colors", () => {
  test("round ends include all values", () => {
    expect(colorRange([0.4, 98.3])).toEqual({ low: 0, high: 100, capped: false });
    expect(colorRange([54.2, 84.6])).toEqual({ low: 50, high: 85, capped: false });
    expect(colorRange([-20, 30])).toEqual({ low: -20, high: 30, capped: false });
    for (const same of [5, 0, -5]) {
      const { low, high } = colorRange([same]);
      expect(low).toBeLessThan(high);
    }
  });

  test("a few very large numbers don't hide the differences between the others", () => {
    const { high, capped } = colorRange([...Array.from({ length: 30 }, (_, i) => i + 1), 1400]);
    expect(capped).toBe(true);
    expect(high).toBeLessThan(40);
  });

  test("numbers are short and keep their unit", () => {
    expect(formatNumber(1234.56, "€")).toBe("€1,235");
    expect(formatNumber(-3, "$")).toBe("-$3");
    expect(formatNumber(32.68, "%")).toBe("32.7%");
    expect(formatNumber(83456789, "people")).toBe("83.5M people");
    expect(scaleTo("#e0457b")[2]).toBe("#e0457b");
  });
});
