import { describe, expect, test } from "vitest";
import { countries, findCountry, normalizeCountryValues, toNumericCode } from "./countryCodes";

describe("Unit: Country Codes", () => {
  describe("toNumericCode", () => {
    test("returns numeric codes as-is", () => {
      expect(toNumericCode("840")).toBe("840");
      expect(toNumericCode("156")).toBe("156");
      expect(toNumericCode("040")).toBe("040");
    });

    test("pads numeric codes to 3 digits", () => {
      expect(toNumericCode("40")).toBe("040");
      expect(toNumericCode("4")).toBe("004");
    });

    test("converts Alpha-2 codes", () => {
      expect(toNumericCode("US")).toBe("840");
      expect(toNumericCode("CN")).toBe("156");
      expect(toNumericCode("DE")).toBe("276");
    });

    test("converts Alpha-3 codes", () => {
      expect(toNumericCode("USA")).toBe("840");
      expect(toNumericCode("CHN")).toBe("156");
      expect(toNumericCode("DEU")).toBe("276");
    });

    test("converts common names", () => {
      expect(toNumericCode("United States")).toBe("840");
      expect(toNumericCode("China")).toBe("156");
      expect(toNumericCode("Germany")).toBe("276");
    });

    test("returns input if no match found", () => {
      expect(toNumericCode("Atlantis")).toBe("Atlantis");
      expect(toNumericCode("ZZ")).toBe("ZZ");
    });

    test("is case insensitive", () => {
      expect(toNumericCode("us")).toBe("840");
      expect(toNumericCode("china")).toBe("156");
    });
  });

  test("no spelling belongs to two countries", () => {
    for (const country of countries)
      for (const name of [
        country.id,
        country.alpha2,
        country.alpha3,
        country.english,
        country.german,
        country.alpha2.toLowerCase(),
      ])
        expect(findCountry(name), name).toBe(country);
  });

  test("finds the names in common tables", () => {
    for (const [name, alpha2] of Object.entries({
      "Bosnia and Herzegovina": "BA",
      Macedonia: "MK",
      "Slovak Republic": "SK",
      "Korea, Rep.": "KR",
      "Korea, Democratic People's Republic of": "KP",
      "Congo, Dem. Rep.": "CD",
      "Congo, Republic of the": "CG",
      "Tanzania, United Republic of": "TZ",
      "Virgin Islands, British": "VG",
      "Iran (Islamic Republic of)": "IR",
      "Gambia, The": "GM",
      "Cote d'Ivoire": "CI",
      "Ivory Coast": "CI",
      "Viet Nam": "VN",
      "Hong Kong SAR, China": "HK",
      "St. Vincent and the Grenadines": "VC",
      Swaziland: "SZ",
      Burma: "MM",
      Turkey: "TR",
      Türkiye: "TR",
      Palestine: "PS",
      UK: "GB",
    }))
      expect(findCountry(name)?.alpha2, name).toBe(alpha2);
  });

  test("does not guess when a name fits several countries or none", () => {
    for (const name of ["Congo", "World", "Euro area", "Islands", "und", ""])
      expect(toNumericCode(name)).toBe(name);
  });

  describe("normalizeCountryValues", () => {
    test("converts keys in record object", () => {
      const input = {
        US: 100,
        China: 200,
        "276": 300,
      };

      const result = normalizeCountryValues(input);

      expect(result["840"]).toBe(100);
      expect(result["156"]).toBe(200);
      expect(result["276"]).toBe(300);
    });

    test("converts keys in Map", () => {
      const input = new Map([
        ["US", 100],
        ["China", 200],
      ]);

      const result = normalizeCountryValues(input);

      expect(result["840"]).toBe(100);
      expect(result["156"]).toBe(200);
    });
  });
});
