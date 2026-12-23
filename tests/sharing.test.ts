import { expect, test } from "@playwright/test";
import { stories } from "../src/demo/stories/catalog";

test("shared pages include a unique, full-size preview before JavaScript runs", async ({
  request,
  page,
}) => {
  const paths = ["/", "/examples/", ...stories.map(({ id }) => `/examples/${id}/`)];
  const cards = new Set<string>();
  for (const path of paths) {
    const res = await request.get(path);
    expect(res.ok(), path).toBe(true);
    const html = await res.text();
    const card = await page.evaluate((source) => {
      const doc = new DOMParser().parseFromString(source, "text/html");
      const meta = (key: string) =>
        doc.querySelector<HTMLMetaElement>(`meta[property="${key}"],meta[name="${key}"]`)?.content;
      return {
        canonical: meta("og:url"),
        title: meta("og:title"),
        original: doc.title,
        description: meta("og:description"),
        image: meta("og:image"),
        twitter: meta("twitter:card"),
      };
    }, html);
    expect(card.canonical, path).toBe("https://gralobe.maptheory.org" + path);
    expect(card.title, path).toBe(card.original);
    expect(card.description, path).toBeTruthy();
    expect(card.twitter, path).toBe("summary_large_image");
    expect(card.image, path).toMatch(/^https:\/\/gralobe\.maptheory\.org\/share\/[a-z]+\.jpg$/);
    const jpg = new URL(card.image!).pathname;
    cards.add(jpg);
    const image = await request.get(jpg);
    expect(image.headers()["content-type"], path).toContain("image/jpeg");
    const dimensions = await page.evaluate(
      async (src) => {
        const img = new Image();
        img.src = "data:image/jpeg;base64," + src;
        await img.decode();
        return [img.naturalWidth, img.naturalHeight];
      },
      (await image.body()).toString("base64"),
    );
    expect(dimensions, path).toEqual([1200, 630]);
  }
  expect(cards.size).toEqual(paths.length);
});
