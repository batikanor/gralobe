import ts from "typescript";
import { describe, expect, it } from "vitest";
import { recipe } from "./recipes";
import { scenes } from "./scenes";

describe("copyable scene starters", () => {
  it("provides a different example and prompt for every scene", () => {
    const all = scenes.map(({ key }) => recipe(key));
    expect(new Set(all.map(({ snippet }) => snippet)).size).toBe(scenes.length);
    expect(new Set(all.map(({ prompt }) => prompt)).size).toBe(scenes.length);
  });

  it.each(scenes)("shows real lines from a valid JavaScript module for $key", ({ key }) => {
    const { caption, snippet } = recipe(key);
    expect(caption.length).toBeLessThanOrEqual(34);
    expect(snippet).toContain(caption);
    expect(snippet).toContain('from "gralobe"');
    expect(snippet).toContain("await globe.ready");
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
});
