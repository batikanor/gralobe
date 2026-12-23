import { runInNewContext } from "node:vm";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { demand } from "./journeys";
import { recipe } from "./recipes";
import { scenes } from "./scenes";
import { orbitPoint } from "./sky";
import { course } from "./travel";

// Exercise the exact browser-independent functions copied out of the dialog.
function calculate(key: string, expression: string) {
  const file = ts.createSourceFile(`${key}.js`, recipe(key).snippet, ts.ScriptTarget.ESNext);
  const helpers = file.statements.filter(ts.isFunctionDeclaration).map((fn) => fn.getText(file));
  return runInNewContext([...helpers, expression].join("\n"));
}

describe("copyable scene starters", () => {
  it("uses Ember for default marker colors and honors explicit themes", () => {
    expect(recipe("unfold").snippet).toContain("#ff8954");
    expect(recipe("routes").snippet).toContain("#ffdc86");
    expect(recipe("routes", "blue").snippet).toContain("#73dcff");
    expect(recipe("data", "blue").snippet).toBe(recipe("data").snippet);
  });
  it("provides a different example and prompt for every scene", () => {
    const all = scenes.map(({ key }) => recipe(key));
    expect(new Set(all.map(({ caption }) => caption)).size).toBe(scenes.length);
    expect(new Set(all.map(({ snippet }) => snippet)).size).toBe(scenes.length);
    expect(new Set(all.map(({ prompt }) => prompt)).size).toBe(scenes.length);
  });

  it.each(scenes)("shows real lines from a valid JavaScript module for $key", ({ key }) => {
    const { caption, snippet } = recipe(key);
    expect(caption.length).toBeLessThanOrEqual(34);
    expect(snippet).toContain(caption);
    expect(snippet).toContain('from "gralobe"');
    expect(snippet).toContain("await globe.ready");
    expect(snippet).toContain("showToolbar: true, enableShortcuts: true");
    expect(recipe(key, "ember", false).snippet).toContain(
      "showToolbar: false, enableShortcuts: false",
    );
    expect(snippet).not.toContain("{{");
    const result = ts.transpileModule(snippet, {
      fileName: `${key}.js`,
      compilerOptions: {
        allowJs: true,
        module: ts.ModuleKind.ESNext,
        target: ts.ScriptTarget.ESNext,
      },
      reportDiagnostics: true,
    });
    expect(result.diagnostics).toEqual([]);
  });

  it("keeps local animation helpers distinct from the npm API", () => {
    for (const { key } of scenes) {
      expect(recipe(key).snippet).not.toMatch(/globe\.(tour|highlight|routesFrom|setTimeSeries)\(/);
    }
  });

  it("uses the same sample orders in the column and density examples", () => {
    for (const key of ["columns", "heatmap"]) {
      for (const row of demand) expect(recipe(key).snippet).toContain(JSON.stringify(row));
    }
  });

  it("keeps three local clocks in sync at noon UTC and wraps at midnight", () => {
    expect(calculate("clocks", "[-3, 0, 9].map(offset => localTime(12, offset))")).toEqual([
      "09:00",
      "12:00",
      "21:00",
    ]);
    expect(calculate("clocks", "localTime(15, 9)")).toBe("00:00");
  });

  it("matches the animated route distance and midpoint in the copied example", () => {
    const example = calculate("distance", "greatCircle([-9.14, 38.72], [-74, 40.71])");
    const actual = course([
      [-9.14, 38.72],
      [-74, 40.71],
    ]);
    expect(example.km).toBeCloseTo(actual.total, 6);
    const [lon, lat] = actual.at(actual.total / 2);
    expect(example.points[10].lng).toBeCloseTo(lon, 6);
    expect(example.points[10].lat).toBeCloseTo(lat, 6);
  });

  it("preserves spherical distances on the range and orbit rings", () => {
    for (const key of ["reach", "orbit"]) {
      const points = calculate(key, "ring(55.27, 25.2, 2000, 24)");
      expect(points.length).toBe(24);
      for (const { lng, lat } of points) {
        expect(
          course([
            [55.27, 25.2],
            [lng, lat],
          ]).total,
        ).toBeCloseTo(2000, 6);
      }
    }
  });

  it("uses the same orbital plane as the satellite animation", () => {
    const track = calculate("orbit", "groundTrack(51.6)");
    expect(track).toHaveLength(90);
    for (const [i, point] of track.entries()) {
      const [lon, lat] = orbitPoint((i * 2 * Math.PI) / 90);
      expect(point.lng).toBeCloseTo(((lon + 540) % 360) - 180, 6);
      expect(point.lat).toBeCloseTo(lat, 6);
    }
  });
});
