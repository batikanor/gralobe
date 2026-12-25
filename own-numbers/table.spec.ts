import { describe, expect, test } from "vitest";
import { countries, findCountry, similarCountries } from "./countries";
import { allNumbers, rangeEnds } from "./frame";
import { embedLine, fileName } from "./page";
import { colorAt, colorRange, formatNumber, palettes, scaleTo } from "./scale";
import { type DecimalSign, readTable } from "./table";
import { preferredLanguage, texts } from "./texts";
import { stepTime } from "./timeline";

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
      expect(findCountry(country.alpha3)).toBe(country);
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
      "Naoero",
      "Somalia, Fed. Rep.",
      "St. Martin (French part)",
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
    for (const name of ["Congo", "Kongo", "Korea", "World", "Euro area", "Total", "", "und", "The"])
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

  test("a first row with a year in it is still a first row", () => {
    for (const [first, title] of [
      ["Land\tEinwohner 2025", "Einwohner 2025"],
      ["Country\t2025", "2025"],
      ["\tPeople 2025", "People 2025"],
      ["Welt nach Staaten\tCO2 je Kopf", "CO2 je Kopf"],
    ]) {
      const table = read(`${first}\nGermany\t83.5\nFrance\t68.2`);
      expect(table.heading?.number, first).toBe(title);
      expect(table.unknown, first).toEqual([]);
      expect(Object.fromEntries(table.values)).toEqual({ "276": 83.5, "250": 68.2 });
    }
    // An unknown name in the first row is not a heading.
    expect(read("Atlantis\tEUR 5\nFrance\tEUR 3").unknown).toEqual(["Atlantis"]);
    expect(read("Atlantis\t5\nFrance\t3").unknown).toEqual(["Atlantis"]);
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
    expect(table.withoutNumber.map(({ english }) => english)).toEqual(["France", "Italy", "Spain"]);
    expect(table.repeated.map(({ english }) => english)).toEqual(["Germany"]);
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

  test("groups of countries are left out, and typing mistakes are not taken for them", () => {
    const table = read(
      "Euro area\t1\nWorld\t2\nSub-Saharan Africa (IDA & IBRD countries)\t3\nSout Africa\t4\nChad\t5\nEU27_2020\t6",
    );
    expect(table.groups).toEqual([
      "Euro area",
      "World",
      "Sub-Saharan Africa (IDA & IBRD countries)",
      "EU27_2020",
    ]);
    expect(table.unknown).toEqual(["Sout Africa"]);
    expect(table.values.size).toBe(1);
  });

  test("an empty list and plain text are no errors", () => {
    expect(read("").values.size).toBe(0);
    expect(read("hello").unknown).toEqual(["hello"]);
  });
});

describe("tables with several years", () => {
  const years = (text: string) => {
    const table = read(text);
    return Object.fromEntries(
      Object.entries(table.years ?? {}).map(([year, values]) => [year, Object.fromEntries(values)]),
    );
  };

  test("one column for each year", () => {
    const text = "Country\t2000\t2010\t2020\nGermany\t30.2\t82\t89.8\nFrance\t14.3\t\t84.7";
    expect(years(text)).toEqual({
      "2000": { "276": 30.2, "250": 14.3 },
      "2010": { "276": 82 },
      "2020": { "276": 89.8, "250": 84.7 },
    });
    const table = read(text);
    expect(Object.fromEntries(table.values)).toEqual({ "276": 89.8, "250": 84.7 });
    expect(table.gaps.map(({ english }) => english)).toEqual(["France"]);
    expect(table.unknown).toEqual([]);
  });

  test("a file from the World Bank, with lines above the table and empty years", () => {
    const text = `"Data Source","World Development Indicators",
"Last Updated Date","2026-12-16",
"Country Name","Country Code","Indicator Name","Indicator Code","1960","1961","1962","1963",
"Aruba","ABW","Life expectancy at birth, total (years)","SP.DYN.LE00.IN","","64.1","64.5","",
"Africa Eastern and Southern","AFE","Life expectancy at birth, total (years)","SP.DYN.LE00.IN","","44.1","44.4","",
"Korea, Rep.","KOR","Life expectancy at birth, total (years)","SP.DYN.LE00.IN","","54.8","55.4","",`;
    expect(years(text)).toEqual({
      "1961": { "533": 64.1, "410": 54.8 },
      "1962": { "533": 64.5, "410": 55.4 },
    });
    const table = read(text);
    expect(table.heading?.number).toBe("Life expectancy at birth, total (years)");
    expect(table.groups).toEqual(["Africa Eastern and Southern"]);
    expect(table.unknown).toEqual([]);
  });

  test("the World Bank's spreadsheet writes the year twice", () => {
    expect(
      years(
        "Series Name\tSeries Code\tCountry Name\tCountry Code\t1990 [YR1990]\t2000 [YR2000]\nInternet\tIT\tChad\tTCD\t..\t0.04\nInternet\tIT\tPeru\tPER\t0\t3.1",
      ),
    ).toEqual({ "1990": { "604": 0 }, "2000": { "148": 0.04, "604": 3.1 } });
  });

  test("tables from Eurostat, with marks after the numbers", () => {
    const expected = { "2023": { "300": 85, "276": 92.5 }, "2024": { "300": 86.9 } };
    const sheet = read(
      "TIME\t2023\t2024\nGEO (Labels)\t\t\nEuropean Union - 27 countries (from 2020)\t91\t93\nGreece\t85.0\t86.9 b\nGermany\t92.5 e\t:",
    );
    expect(sheet.groups.length).toBe(1);
    expect(sheet.endings).toEqual([]);
    expect(sheet.unknown).toEqual([]);
    expect(
      years("TIME\t2023\t2024\nGEO (Labels)\t\t\nGreece\t85.0\t86.9 b\nGermany\t92.5 e\t:"),
    ).toEqual(expected);
    expect(
      years(
        "freq,unit,geo\\TIME_PERIOD\t2023 \t2024 \nA,PC_IND,EL\t85.0 \t86.9 b\nA,PC_IND,DE\t92.5 e\t: ",
      ),
    ).toEqual(expected);
  });

  test("one line for each country and year", () => {
    expect(
      years(
        "Entity,Code,Year,Share\nGermany,DEU,2000,30.2\nGermany,DEU,2020,89.8\nFrance,FRA,2000,14.3\nFrance,FRA,2020,84.7",
      ),
    ).toEqual({ "2000": { "276": 30.2, "250": 14.3 }, "2020": { "276": 89.8, "250": 84.7 } });
    // The same year in every line is no timeline.
    expect(read("Germany\t2023\t5\nFrance\t2023\t6").years).toBeUndefined();
  });

  test("German numbers and one single year", () => {
    expect(years("Land;2000;2010\nDeutschland;30,2;82,0\nFrankreich;14,3;77,3")).toEqual({
      "2000": { "276": 30.2, "250": 14.3 },
      "2010": { "276": 82, "250": 77.3 },
    });
    const single = read("Country\t2020\nGermany\t1\nFrance\t2");
    expect(single.years).toBeUndefined();
    expect(single.values.size).toBe(2);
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

  test("large and small numbers keep what makes them different", () => {
    for (const [value, english, german] of [
      [1_408_000_000, "1.4B", "1,4 Mrd."],
      [1_000_000_000, "1B", "1 Mrd."],
      [999_960_000, "1B", "1 Mrd."],
      [143_800_000, "143.8M", "143,8 Mio."],
      [1_000_000, "1M", "1 Mio."],
      [999_999, "999,999", "999.999"],
      [1234.5, "1,235", "1.235"],
      [0.00054, "0.00054", "0,00054"],
      [-0, "0", "0"],
      [2.5e12, "2.5T", "2,5 Bio."],
    ] as const) {
      expect(formatNumber(value, "", "en")).toBe(english);
      expect(formatNumber(value, "", "de").replaceAll("\u00a0", " ")).toBe(german);
    }
    // The ends of the legend are round, and must not be rounded once more.
    expect(formatNumber(1_450_000_000, "", "en", true)).toBe("1.45B");
    expect(formatNumber(12.25, "%", "en", true)).toBe("12.25%");
    expect(formatNumber(28.8, "%", "de")).toBe("28,8 %");
    expect(formatNumber(-3, "€", "de")).toBe("-3 €");
  });
});

describe("sentences", () => {
  test("a shortened number brings its own full stop", () => {
    expect(texts.de.capped("160 Mio.")).toMatch(/ 160 Mio\.$/);
    expect(texts.de.several(3, "1990", "2020", "Malta", "2 Mio.")).toMatch(/ 2 Mio\.$/);
    expect(texts.de.capped("160")).toMatch(/ 160\.$/);
    expect(texts.en.capped("160M")).toMatch(/ 160M\.$/);
  });
});

describe("the colors of several years", () => {
  const content = {
    language: "en" as const,
    title: "",
    unit: "%",
    source: "",
    colors: palettes.Blue,
    values: { "276": 90 },
    years: { "2000": { "276": 10, "250": 2 }, "2020": { "276": 90 } },
  };

  test("one scale holds the numbers of all years", () => {
    expect(allNumbers(content)).toEqual([2, 10, 90]);
    expect(rangeEnds(content)).toEqual(["0%", "90%"]);
  });

  test("the flat map mixes colors as the globe does", () => {
    expect(colorAt(["#000000", "#646464", "#ff0000"], 0.25)).toBe("rgb(50, 50, 50)");
    expect(colorAt(["#000000", "#646464", "#ff0000"], 5)).toBe("rgb(255, 0, 0)");
  });

  test("all years pass in about ten seconds", () => {
    for (const years of [30, 45]) {
      const seconds = (900 + 1800 + (years - 2) * stepTime(years)) / 1000;
      expect(seconds).toBeGreaterThan(8);
      expect(seconds).toBeLessThan(11);
    }
  });
});

describe("languages and files", () => {
  test("the address decides first, then the browser", () => {
    expect(preferredLanguage("", ["de-AT", "en"])).toBe("de");
    expect(preferredLanguage("", ["fr", "de", "en"])).toBe("de");
    expect(preferredLanguage("", ["tr"])).toBe("en");
    expect(preferredLanguage("?lang=en", ["de"])).toBe("en");
    expect(preferredLanguage("?lang=xx", ["de"])).toBe("de");
  });

  test("file names work in every address, and the line to embed them is safe", () => {
    expect(fileName("Waldfläche, 2023")).toBe("waldflaeche-2023");
    expect(fileName("Größe <b>")).toBe("groesse-b");
    expect(fileName("人口")).toBe("map");
    expect(embedLine("a.html", 'A "b" <c>')).toContain('title="A &quot;b&quot; &lt;c&gt;"');
  });
});
