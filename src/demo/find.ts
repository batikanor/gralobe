import type { DemoSection } from "./demo-config";
import type { stories } from "./stories/catalog";

const keywords: Record<string, string> = {
  network: "delivery radius distribution warehouse",
  waves: "wavefronts arrival time Dubai",
  divide: "internet access growth",
  carbon: "emissions per person India",
  constellation: "satellites",
  capitals: "quiz geography",
  "globe-tour": "India Thailand Japan",
  "globe-internet-history": "India time series",
  "globe-labels-data": "carbon",
  "globe-tiny-co2": "carbon emissions",
  "globe-us-election": "votes USA",
};

// NFKD makes CO₂ and CO2 equivalent. Ignore markup in demo descriptions.
function normalize(text: string) {
  return text
    .replace(/<[^>]*>/g, "")
    .normalize("NFKD")
    .toLowerCase()
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function entry(id: string, title: string, category: string, description: string, story: boolean) {
  const searchable = normalize(
    [id, title, category, description, keywords[id], story ? "story" : "map"].join(" "),
  );
  return { id, title, category, story, searchable };
}

export function mountFinder(
  sections: DemoSection[],
  catalog: typeof stories,
  jump: (id: string) => void,
) {
  const entries = [
    ...catalog.map((s) => entry(s.id, s.title, s.category, `${s.note} ${s.teaser}`, true)),
    ...sections.flatMap((section) =>
      section.demos.map((d) =>
        entry(
          d.id,
          d.title,
          section.title,
          [d.subtitle, d.description, d.scene, section.description].join(" "),
          false,
        ),
      ),
    ),
  ];
  const input = document.querySelector<HTMLInputElement>("#find-example")!;
  const popup = document.querySelector<HTMLElement>(".finder-popup")!;
  const status = popup.querySelector('[role="status"]')!;
  const list = document.querySelector<HTMLElement>("#find-results")!;
  let selected = -1;
  let matches = entries;

  function close() {
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
    popup.hidden = true;
  }

  function show() {
    const terms = normalize(input.value).split(" ");
    matches = entries.filter((item) => terms.every((term) => item.searchable.includes(term)));
    selected = -1;
    input.removeAttribute("aria-activedescendant");
    list.replaceChildren(
      ...matches.map((item, index) => {
        const row = document.createElement("div");
        row.id = `result-${item.id}`;
        row.setAttribute("role", "option");
        row.setAttribute("aria-selected", "false");
        row.textContent = item.title;
        const label = document.createElement("small");
        label.textContent = item.story ? `Story · ${item.category}` : item.category;
        row.append(label);
        row.onclick = () => choose(index);
        return row;
      }),
    );
    list.scrollTop = 0;
    input.setAttribute("aria-expanded", "true");
    popup.hidden = false;
    status.textContent = matches.length
      ? `${matches.length} example${matches.length === 1 ? "" : "s"}`
      : "No matches. Try “election” or “carbon”.";
  }

  function choose(index: number) {
    const item = matches[index];
    if (!item) return;
    close();
    input.blur();
    input.value = "";
    if (item.story) location.assign(`/examples/${item.id}/`);
    else jump(item.id);
  }

  // Keep the text field focused through a click without blocking touch scroll.
  popup.addEventListener("mousedown", (event) => event.preventDefault());
  input.addEventListener("blur", close);
  input.addEventListener("input", show);
  input.addEventListener("focus", show);
  input.addEventListener("click", () => {
    if (popup.hidden) show();
  });
  input.addEventListener("keydown", (event) => {
    if (event.isComposing) return;
    if (event.key === "Escape" && !popup.hidden) {
      event.preventDefault();
      close();
      input.select();
    } else if (event.key === "Enter" && !popup.hidden) {
      event.preventDefault();
      choose(Math.max(0, selected));
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (popup.hidden) show();
      if (!matches.length) return;
      list.children[selected]?.setAttribute("aria-selected", "false");
      const next = event.key === "ArrowDown" ? selected + 1 : selected - 1;
      selected = next < 0 ? matches.length - 1 : next % matches.length;
      const row = list.children[selected];
      row.setAttribute("aria-selected", "true");
      input.setAttribute("aria-activedescendant", row.id);
      row.scrollIntoView({ block: "nearest" });
    }
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key !== "/" ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.isComposing ||
      event.defaultPrevented ||
      document.fullscreenElement ||
      document.querySelector("[data-gralobe-expanded], :modal, .gralobe-help-overlay.visible") ||
      (event.target instanceof HTMLElement &&
        (event.target.isContentEditable || event.target.closest("input,textarea,select")))
    )
      return;
    event.preventDefault();
    input.scrollIntoView({ block: "start" });
    input.focus({ preventScroll: true });
    input.select();
  });
}
