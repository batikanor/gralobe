import { readFileSync } from "node:fs";
import { feature } from "topojson-client";
import { describe, expect, test } from "vitest";
import { findCountry } from "../lib/countryCodes";
import { ChoroplethRenderer } from "./ChoroplethRenderer";

// Mock DOM for Node environment
if (typeof document === "undefined") {
  (globalThis as any).document = {
    createElement: (tag: string) => {
      if (tag === "canvas") {
        return {
          width: 0,
          height: 0,
          getContext: () => ({
            fillRect: () => {},
            fillStyle: "",
            lineWidth: 0,
            strokeStyle: "",
            beginPath: () => {},
            moveTo: () => {},
            lineTo: () => {},
            stroke: () => {},
            fill: () => {},
            closePath: () => {},
            arc: () => {},
          }),
        };
      }
      return {};
    },
  } as any;

  (globalThis as any).Path2D = class {
    arc() {}
    moveTo() {}
    lineTo() {}
    closePath() {}
  } as any;
}

describe("ChoroplethRenderer Smart Lookup", () => {
  test("getFeatureName finds exact match", async () => {
    // We can't easily instantiate ChoroplethRenderer without canvas context issues potentially
    // unless the test env provides full DOM. Playwright does.

    // We need to inject featureLabels manually since loading is async/complex
    // But getFeatureName relies on this.featureLabels OR this.countries.

    // We can use "setFeatures" to populate it easily.
    const renderer = new ChoroplethRenderer({ url: "" });

    const mockFeatures: any[] = [
      {
        type: "Feature",
        id: "1001",
        properties: { name: "Autauga County" },
        geometry: { type: "Point", coordinates: [0, 0] },
      },
    ];

    renderer.setFeatures(mockFeatures); // This populates countries AND updateFeatureLabels()

    expect(renderer.getFeatureName("1001")).toBe("Autauga County");
  });

  test("getFeatureName performs smart lookup for padded zeros", async () => {
    const renderer = new ChoroplethRenderer({ url: "" });

    const mockFeatures: any[] = [
      {
        type: "Feature",
        id: "1001", // Stored as number-like string
        properties: { name: "Autauga County" },
        geometry: { type: "Point", coordinates: [0, 0] },
      },
    ];

    renderer.setFeatures(mockFeatures);

    // Query with padded zero (simulating 'sId' from main.ts if it was used)
    // "01001" -> should match "1001"
    expect(renderer.getFeatureName("01001")).toBe("Autauga County");
  });

  test("getFeatureName returns undefined for no match", async () => {
    const renderer = new ChoroplethRenderer({ url: "" });
    renderer.setFeatures([]);
    expect(renderer.getFeatureName("99999")).toBeUndefined();
  });
});

/** A renderer with the given features, as if it had loaded them from a file. */
function rendererWith(features: any[], disableNormalization = false) {
  const renderer = new ChoroplethRenderer({ url: "", disableNormalization });
  (renderer as any).countries = features;
  (renderer as any).updateFeatureLabels();
  return renderer;
}

describe.each(["110m", "50m"])("Data on the world map %s", (detail) => {
  const topology = JSON.parse(
    readFileSync(`node_modules/world-atlas/countries-${detail}.json`, "utf8"),
  );
  const world = (feature(topology, topology.objects.countries) as any).features as any[];
  const renderer = rendererWith(world);
  // Uninhabited reefs that have Australia's id. They take its color.
  const places = world.filter(({ properties }) => properties.name !== "Ashmore and Cartier Is.");

  test("every place is found by its codes, number and names", () => {
    const missed: string[] = [];
    for (const { id, properties } of places) {
      const country = findCountry(properties.name === "Congo" ? "CG" : properties.name);
      const keys = [properties.name];
      if (country) {
        const { alpha2, alpha3, english, german } = country;
        keys.push(country.id, alpha2, alpha3, alpha2.toLowerCase(), english, german);
      }
      for (const key of keys) {
        const { values, unmatched } = renderer.resolveValues({ [key]: 1 });
        if (values[id] !== 1 || unmatched.length > 0) missed.push(`${key} (${properties.name})`);
      }
    }
    expect(missed).toEqual([]);
    // Only disputed or shared areas have no code of their own.
    const withoutCode = places.map(({ properties }) => properties.name as string);
    expect(withoutCode.filter((name) => name !== "Congo" && !findCountry(name)).sort()).toEqual(
      detail === "110m"
        ? ["N. Cyprus", "Somaliland"]
        : ["Indian Ocean Ter.", "N. Cyprus", "Siachen Glacier", "Somaliland"],
    );
  });

  test("one list with every place colors every place", () => {
    const list = Object.fromEntries(
      places.map(({ properties }, i) => [
        findCountry(properties.name)?.alpha2 ?? properties.name,
        i,
      ]),
    );
    const { values, unmatched } = renderer.resolveValues(list);
    expect(unmatched).toEqual([]);
    expect(places.map(({ id }) => values[id])).toEqual(places.map((_, i) => i));
  });

  test("Kosovo is found by the codes that are in use for it", () => {
    for (const key of ["XK", "XKX", "XKK", "383", "983", "Kosovo"])
      expect(renderer.resolveValues({ [key]: 1 }).values, key).toEqual({ Kosovo: 1 });
  });

  test("names without a place are listed and kept", () => {
    const { values, unmatched } = renderer.resolveValues(
      new Map([
        ["Atlantis", 1],
        ["RS", 2],
      ]),
    );
    expect(unmatched).toEqual(["Atlantis"]);
    expect(values).toEqual({ Atlantis: 1, "688": 2 });
  });
});

describe("Data on a map of regions", () => {
  const region = (id: string | undefined, name: string) => ({
    type: "Feature",
    id,
    properties: { name },
    geometry: { type: "Point", coordinates: [0, 0] },
  });

  test("the ids and names of the map win over countries", () => {
    const states = rendererWith([region("DE", "Delaware"), region("GA", "Georgia")]);
    expect(states.resolveValues({ DE: 1, Georgia: 2 })).toEqual({
      values: { DE: 1, GA: 2 },
      unmatched: [],
    });
  });

  test("a region without an id is found by its name", () => {
    const states = rendererWith([region(undefined, "Bavaria")], true);
    expect(states.resolveValues({ Bavaria: 1 })).toEqual({ values: { Bavaria: 1 }, unmatched: [] });
  });

  test("without normalization only the ids of the map count", () => {
    const states = rendererWith([region("840", "Somewhere")], true);
    expect(states.resolveValues({ US: 1, "840": 2 })).toEqual({
      values: { US: 1, "840": 2 },
      unmatched: ["US"],
    });
  });
});
