/** Exercise the real site, save full-size screenshots and contact sheets for visual review. */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium, expect } from "@playwright/test";

const base = new URL(process.argv[2] || "http://127.0.0.1:5173/");
const out = process.env.EVIDENCE_DIR || "test-results/review";
const profiles = { desktop: [1366, 850], tablet: [820, 1180], phone: [320, 680] };
const groups = new Set(
  process.argv.slice(3).length ? process.argv.slice(3) : ["gallery", "stories", "scenes"],
);
for (const group of groups)
  if (!["stories", "scenes", "gallery"].includes(group)) throw Error("Unknown group " + group);
const browser = await chromium.launch({
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
const issues = [],
  reviewed = [];

async function sheets(dir, group, shots, cols) {
  const page = await browser.newPage();
  const width = 1200;
  for (let i = 0; i < shots.length; i += cols * 4) {
    const items = shots.slice(i, i + cols * 4);
    const tiles = await Promise.all(
      items.map(async (name) => {
        const data = await readFile(join(dir, name + ".png"));
        return (
          "<figure><figcaption>" +
          name +
          '</figcaption><img alt="" src="data:image/png;base64,' +
          data.toString("base64") +
          '"></figure>'
        );
      }),
    );
    await page.setViewportSize({ width, height: 400 });
    await page.setContent(
      "<style>body{margin:0;background:#312d29;color:white;display:grid;grid-template-columns:repeat(" +
        cols +
        ",1fr);gap:4px}figure{background:#121010;margin:0;text-align:center;font:14px/26px sans-serif}img{width:100%;height:258px;object-fit:contain;display:block}</style>" +
        tiles.join(""),
    );
    await page.screenshot({
      path: join(dir, group + "-" + (i / (cols * 4) + 1) + ".png"),
      fullPage: true,
    });
  }
  await page.close();
}

async function review(profile) {
  const [width, height] = profiles[profile],
    touch = profile !== "desktop";
  const dir = join(out, profile);
  await mkdir(dir, { recursive: true });
  const page = await browser.newPage({
    viewport: { width, height },
    hasTouch: touch,
    isMobile: touch,
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(25000);
  let name = "index";
  function problem(detail) {
    const item = { profile, name, detail };
    console.error(JSON.stringify(item));
    issues.push(item);
  }
  page.on("pageerror", (err) => problem(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") problem(msg.text());
  });
  page.on("response", (res) => {
    if (res.status() >= 400) problem(res.status() + " " + new URL(res.url()).pathname);
  });
  await page.goto(new URL("examples/", base).href);
  await page.locator(".story-link").first().waitFor();
  const gallery = await page
    .locator(".globe-container[id]")
    .evaluateAll((els) => els.map((el) => el.id));
  const stories = await page
    .locator(".story-link")
    .evaluateAll((els) => els.map((el) => el.pathname.split("/").filter(Boolean).pop()));
  for (const group of groups) {
    let names;
    if (group === "scenes") {
      await page.goto(base.href);
      await page.locator("#scenes button").first().waitFor({ state: "attached" });
      names = await page
        .locator("#scenes button")
        .evaluateAll((els) => els.map((el) => el.dataset.scene));
    } else names = group === "stories" ? stories : gallery;
    if (
      !names.length ||
      new Set(names).size !== names.length ||
      names.some((name) => !name || !/^[a-z0-9-]+$/.test(name))
    )
      throw Error("Missing or repeated " + group + " links");
    const shots = [];
    for (name of names) {
      console.log(profile, group, name);
      const item = { profile, group, name };
      try {
        let root;
        if (group === "gallery") {
          await page.goto(new URL("examples/#" + name, base).href);
          root = page.locator("#" + name);
          await root.locator(".globe-loader.hidden").waitFor({ state: "attached", timeout: 20000 });
          await expect(root.locator(".globe-error.visible")).toHaveCount(0);
        } else if (group === "stories") {
          await page.goto(new URL("examples/" + name + "/", base).href);
          root = page.locator("#viewer");
          await expect(root).toHaveAttribute("data-ready", "true", { timeout: 20000 });
        } else {
          await page.goto(new URL("?embed=1#" + name, base).href);
          await page.locator("#wait").waitFor({ state: "hidden", timeout: 20000 });
          await expect(page.locator('[data-scene="' + name + '"]')).toHaveAttribute(
            "aria-pressed",
            "true",
          );
          root = page.locator("#hero");
        }
        await root.locator("canvas").first().waitFor();
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(500);
        const screenshot = async (suffix) => {
          const file = group + "-" + name + suffix;
          await root.screenshot({ path: join(dir, file + ".png"), scale: "css" });
          shots.push(file);
        };
        await screenshot("");
        const layout = await root.evaluate((el) => {
          const bounds = el.getBoundingClientRect();
          const toolbar = el.querySelector(".gralobe-toolbar")?.getBoundingClientRect();
          const legend = el.querySelector(".gralobe-legend.visible")?.getBoundingClientRect();
          const warnings = [];
          if (
            bounds.width < 1 ||
            bounds.height < 1 ||
            ![...el.querySelectorAll("canvas")].some((canvas) => canvas.width && canvas.height)
          )
            warnings.push("empty map");
          if (document.documentElement.scrollWidth > innerWidth + 1)
            warnings.push("horizontal overflow");
          if (
            toolbar &&
            (toolbar.left < bounds.left - 1 ||
              toolbar.right > bounds.right + 1 ||
              toolbar.bottom > bounds.bottom + 1)
          )
            warnings.push("toolbar clipped");
          if (legend && toolbar && legend.right > toolbar.left && legend.bottom > toolbar.top)
            warnings.push("legend overlaps controls");
          return warnings;
        });
        for (const issue of layout) problem(issue);
        const g = root.locator('[data-shortcut="G"]'),
          f = root.locator('[data-shortcut="F"]');
        await expect(f).toBeVisible();
        await f.click({ trial: true });
        await expect(g).toBeVisible();
        const title = await g.getAttribute("title");
        if (touch) await g.tap();
        else await g.click();
        await expect(g).not.toHaveAttribute("title", title);
        if (group === "stories") {
          await page.mouse.move(0, 0);
          await page.waitForTimeout(350);
          await screenshot("-switched");
        }
        reviewed.push(item);
      } catch (err) {
        problem(err.message.split("\n").slice(0, 3).join(" "));
        await page.screenshot({ path: join(dir, name + "-error.png") }).catch(() => {});
      }
    }
    await sheets(dir, group, shots, group === "stories" && touch ? 4 : 3);
  }
  await page.close();
}

try {
  const selected = (process.env.PROFILES || Object.keys(profiles).join(",")).split(",");
  for (let i = 0; i < selected.length; i += 2)
    await Promise.all(selected.slice(i, i + 2).map(review));
  await writeFile(
    join(out, "review.json"),
    JSON.stringify({ site: base.href, at: new Date(), profiles, reviewed, issues }, null, 2),
  );
  console.log(reviewed.length + " reviewed, " + issues.length + " issues");
  if (issues.length) process.exitCode = 1;
} finally {
  await browser.close();
}
