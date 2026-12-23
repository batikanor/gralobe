/** Render social link cards with the same fonts and WebGL captures as the gallery. */
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { stories } from "../src/demo/stories/catalog.ts";

const output = process.env.SHARE_DIR || "public/share";
await mkdir(output, { recursive: true });
const asset = async (path, mime) =>
  `data:${mime};base64,${(await readFile("public/" + path)).toString("base64")}`;
const font = await asset("fonts/geist.woff2", "font/woff2");
const mono = await asset("fonts/geist-mono.woff2", "font/woff2");
const logo = (await readFile("index.html", "utf8")).match(/<svg [^>]+>.*?<\/svg>/)[0];
const cards = [
  {
    id: "home",
    art: "network",
    title: "Make maps that move",
    category: "Interactive maps",
    teaser: "Describe a map to your AI. Get a flat map or a 3D globe.",
  },
  {
    id: "examples",
    art: "carbon",
    title: "Explore the gallery",
    category: "Examples",
    teaser: `Try ${stories.length} interactive stories, then make one your own.`,
  },
  ...stories,
];
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const card of cards) {
    const map = await asset(`stories/${card.art || card.id}.webp`, "image/webp");
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>
    @font-face { font-family:Geist;src:url(${font}) }
    @font-face { font-family:Mono;src:url(${mono}) }
    * { margin:0 }
    body { font-family:Geist;color:#fff4e8;background:#100e0c;overflow:hidden }
    header { display:flex;align-items:center;gap:12px;font-size:42px;font-weight:625;letter-spacing:-2.3px;position:absolute;left:62px;top:50px }
    svg { width:52px;height:52px }
    img { position:absolute;width:880px;height:440px;left:440px;top:100px;mask-image:linear-gradient(to right,transparent,#000 22%,#000 85%,transparent), linear-gradient(transparent,#000 13%,#000 87%,transparent);mask-composite:intersect }
    main { position:absolute;left:66px;top:178px;width:505px }
    h1 { font-size:84px;line-height:1.02;letter-spacing:-5.5px;font-weight:570;text-wrap:balance;margin:18px 0 28px }
    span,small { color:#ff9557 }
    small { font:22px Mono;letter-spacing:3px;text-transform:uppercase }
    p { width:460px;font-size:33px;line-height:1.24;letter-spacing:-1px;color:#cebcad;text-wrap:pretty }
    </style>
    <img alt="" src="${map}">
    <header>${logo}gralobe</header>
    <main><small>${card.category}</small><h1>${card.title}<span>.</span></h1><p>${card.teaser}</p></main>`);
    await page.evaluate(() => document.fonts.ready);
    if ((await page.locator("main").boundingBox()).height > 420)
      throw Error("Overflow in " + card.id);
    await page.screenshot({ path: join(output, card.id + ".jpg"), type: "jpeg", quality: 92 });
  }
} finally {
  await browser.close();
}
