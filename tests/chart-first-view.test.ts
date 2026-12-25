import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/tests/fixtures/combined.html");
  await page.evaluate(() => (window as any).integrationReady);
  await page.evaluate(() => {
    const { globe } = window as any;
    // The page starts with several data sets. Leave only the next one.
    const colorScale = ["#ffffff", "#88cc88", "#006600"];
    globe.setTimeSeries({
      definition: { id: "none", name: "None", unit: "", colorScale, domain: [0, 1] },
      frames: {},
    });
    globe.setStatistic({
      definition: {
        id: "forest",
        name: "Forest",
        unit: "%",
        description: "",
        colorScale: ["#ffffff", "#88cc88", "#006600"],
        domain: [0, 100],
        format: (value: number) => `${value.toFixed(1)} %`,
      },
      // Micronesia has no shape on this map.
      values: { 583: 92, 740: 91.992, 266: 91.547, "090": 89.9, 250: 32 },
    });
  });
  await page.getByTestId("toolbar-chart").click();
});

test("a statistic without years opens as bars, with the highest values", async ({ page }) => {
  const chart = page.getByTestId("chart-panel");
  await expect(chart.getByRole("button", { name: "Line" })).toBeHidden();
  await expect(chart.locator(".gralobe-chart-type.active")).toHaveText("Bar");
  await expect(chart.locator("svg[role=img] rect, svg[role=img] path").first()).toBeVisible();
  await expect(chart.getByTestId("chart-title")).toHaveText("Forest");
  await expect(chart.getByTestId("chart-metric")).toBeHidden();
  await expect(chart.getByTestId("chart-legend")).toContainText("Micronesia");
  await expect(chart.getByTestId("chart-legend")).toContainText("Suriname");
  await expect(chart.getByTestId("chart-legend")).not.toContainText("Solomon");
});

test("the table lists all countries, the highest first", async ({ page }) => {
  await page.getByTestId("chart-table").click();
  const rows = page.locator(".gralobe-datagrid-table tbody tr");
  await expect(rows).toHaveCount(5);
  await expect(rows.first()).toHaveText(/Micronesia\s*92\.0 %/);
  await expect(rows.last()).toHaveText(/France\s*32\.0 %/);
  await page.getByRole("button", { name: "Close" }).click();
  await expect(page.locator(".gralobe-datagrid-overlay")).not.toHaveClass(/visible/);
});

test("the chart starts anew when no chosen country has a value", async ({ page }) => {
  await page.getByTestId("chart-back").click();
  await page.evaluate(() => {
    const { globe } = window as any;
    const definition = {
      id: "years",
      name: "Years",
      unit: "",
      description: "",
      colorScale: ["#ffffff", "#88cc88", "#006600"],
      domain: [0, 100],
    };
    globe.setTimeSeries({ definition, frames: { "2000": { DEU: 5 }, "2001": { DEU: 6 } } });
  });
  await page.getByTestId("toolbar-chart").click();
  const chart = page.getByTestId("chart-panel");
  await expect(chart.locator(".gralobe-chart-type.active")).toHaveText("Line");
  await expect(chart.getByTestId("chart-title")).toHaveText("Years · over time");
  await expect(chart.getByTestId("chart-legend")).toHaveText("Germany");
});
