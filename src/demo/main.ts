import { GlobeViz } from "../lib/GlobeViz";
import type { DemoConfig, DemoSection } from "./demo-config";
import { sections } from "./demo-config";
import { mountFinder } from "./find";
import { stories } from "./stories/catalog";
import "./stories/gallery.css";

const globes = new Map<string, GlobeViz>();
const cleanups = new Map<string, () => void>();
const demos = new Map(
  sections.flatMap((section) => section.demos.map((demo) => [demo.id, demo] as const)),
);
const MAX_ACTIVE_GLOBES = 6;

function createSectionHTML(section: DemoSection): string {
  const info = section.infoBox ? `<div class="info-box">${section.infoBox}</div>` : "";
  return `
    <section id="${section.id}">
      <h2>
        <button class="section-header" aria-expanded="false" aria-controls="content-${section.id}">
          <span>
            <span class="section-title">${section.title}</span>
            <span class="section-desc">${section.description}</span>
          </span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
      </h2>
      <div class="section-content collapsed" id="content-${section.id}">
        ${info}
        <div class="grid ${section.gridClass || "grid-2"}" id="grid-${section.id}">
          ${section.demos.map(createDemoHTML).join("")}
        </div>
      </div>
    </section>
  `;
}

function createDemoHTML(demo: DemoConfig): string {
  const meta = demo.scene
    ? `<a href="/#${demo.scene}" aria-label="Watch ${demo.title} on the homepage">Watch scene ↗</a>`
    : `<span class="variant-meta">${demo.subtitle || ""}</span>`;
  return `
    <article class="variant">
      <div class="variant-header">
        <h3 class="variant-title">${demo.title}</h3>
        ${meta}
      </div>
      <div class="variant-container ${demo.heightClass || "height-400"} globe-container" id="${demo.id}">
        <div class="globe-loader">
          <div class="globe-spinner"></div>
          <div class="globe-progress-track"><div class="globe-progress-bar"></div></div>
          <div class="globe-progress-text">0%</div>
          <div class="globe-debug-text">Initializing…</div>
        </div>
        <div class="globe-error" role="alert">This map needs WebGL and a working connection. <button type="button">Retry</button></div>
      </div>
      ${demo.controls ? `<div class="example-controls" role="group" aria-label="${demo.title}"></div>` : ""}
      ${demo.description ? `<p class="variant-description">${demo.description}</p>` : ""}
    </article>
  `;
}

// A row can enter the viewport all at once. Never evict a visible card to
// load its neighbour: it won't receive another intersection event until the
// reader scrolls away. Keep extra maps only while they are actually visible.
function trimInactiveGlobes() {
  if (globes.size <= MAX_ACTIVE_GLOBES) return;
  const offscreen = [];
  for (const id of globes.keys()) {
    const rect = document.getElementById(id)!.getBoundingClientRect();
    const distance = Math.max(-rect.bottom, rect.top - window.innerHeight);
    if (distance >= 0) offscreen.push({ id, distance });
  }
  for (const { id } of offscreen.sort((a, b) => b.distance - a.distance)) {
    if (globes.size <= MAX_ACTIVE_GLOBES) break;
    destroyGlobe(id);
  }
}

function destroyGlobe(id: string) {
  const globe = globes.get(id);
  if (!globe) return;

  cleanups.get(id)?.();
  cleanups.delete(id);
  globe.destroy();
  globes.delete(id);

  const container = document.getElementById(id)!;
  container.querySelector(".globe-loader")?.classList.remove("hidden");
  container.parentElement?.querySelector(".example-controls")?.replaceChildren();
}

async function initGlobe(container: Element) {
  const id = container.id;
  const demo = demos.get(id);
  if (!demo || globes.has(id) || !container.clientWidth) return;

  const loader = container.querySelector(".globe-loader")!;
  const error = container.querySelector(".globe-error")!;
  const progressBar = container.querySelector<HTMLElement>(".globe-progress-bar")!;
  const progressText = container.querySelector(".globe-progress-text")!;
  const debugText = container.querySelector(".globe-debug-text")!;
  error.classList.remove("visible");
  loader.classList.remove("hidden");
  let globe: GlobeViz | undefined;
  try {
    globe = new GlobeViz(container as HTMLElement, {
      ...demo.config,
      pauseOffscreen: true,
      idleFrameRate: 6,
      onLoadProgress: (progress, status) => {
        const pct = `${Math.round(progress * 100)}%`;
        progressBar.style.width = pct;
        progressText.textContent = pct;
        if (status) debugText.textContent = status;
      },
    });
    globes.set(id, globe);
    await globe.ready;
    if (globes.get(id) !== globe) return;
    await demo.setup?.(globe);
    if (globes.get(id) !== globe) return;

    const panel = container.parentElement?.querySelector<HTMLElement>(".example-controls");
    const cleanup = panel && demo.controls?.(globe, panel);
    if (cleanup) cleanups.set(id, cleanup);
    loader.classList.add("hidden");
  } catch (err) {
    if (globes.get(id) !== globe) return;
    console.error(`Failed to init ${id}:`, err);
    destroyGlobe(id);
    loader.classList.add("hidden");
    error.classList.add("visible");
  }
}

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) initGlobe(entry.target);
  }
  trimInactiveGlobes();
});

const picker = document.querySelector<HTMLSelectElement>("#category-picker")!;
const links = document.querySelectorAll<HTMLAnchorElement>(".categories a");
const email = document.querySelector<HTMLAnchorElement>("#email-feedback")!;

function selectSection(id: string, title: string, hash = id) {
  picker.value = id;
  for (const link of links) {
    if (link.hash === `#${id}`) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  const url = new URL(location.pathname, location.origin);
  url.hash = hash;
  const body = `${title}\n${url.href}\n\nFeedback\n`;
  email.href = `mailto:themaptheory@gmail.com?subject=Gralobe%20examples&body=${encodeURIComponent(body)}`;
}

function expand(section: DemoSection, open: boolean) {
  const host = document.getElementById(section.id)!;
  host.querySelector(".section-header")!.setAttribute("aria-expanded", String(open));
  host.querySelector(".section-content")!.classList.toggle("collapsed", !open);
  if (!open) {
    for (const demo of section.demos) destroyGlobe(demo.id);
    if (picker.value === section.id) {
      picker.value = "";
      for (const link of links) link.removeAttribute("aria-current");
    }
    return;
  }
  const target = location.hash.slice(1);
  const hash = section.demos.some((demo) => demo.id === target) ? target : section.id;
  selectSection(section.id, section.title, hash);
}

function navigate() {
  const id = location.hash.slice(1);
  const section = sections.find(
    (item) => item.id === id || item.demos.some((demo) => demo.id === id),
  );
  expand(section || sections[0], true);
  if (!id || id === "stories") {
    selectSection("stories", "From prompt to map");
    if (id) document.getElementById(id)!.scrollIntoView();
    return;
  }
  if (section) {
    const target = document.getElementById(id)!;
    (target.closest(".variant") || target).scrollIntoView();
  }
}

function jump(id: string) {
  if (location.hash === `#${id}`) navigate();
  else location.hash = id;
}

document.querySelector(".story-grid")!.innerHTML = stories
  .map(
    (story, i) => `
  <a class="story-link" href="/examples/${story.id}/">
    <img src="/stories/${story.id}.webp" width="720" height="360" alt="" />
    <span><small>0${i + 1} &nbsp; / &nbsp; ${story.category}</small>
    <strong>${story.title}</strong>${story.teaser}</span>
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
  </a>`,
  )
  .join("");
document.getElementById("demo-container")!.innerHTML = sections.map(createSectionHTML).join("");
for (const section of sections) {
  const button = document.querySelector(`#${section.id} .section-header`)!;
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    if (open) history.replaceState(null, "", `#${section.id}`);
    else if (picker.value === section.id)
      history.replaceState(null, "", location.pathname + location.search);
    expand(section, open);
  });
}
picker.add(new Option("Browse…", ""));
picker.options[0].disabled = true;
for (const link of links) {
  picker.add(new Option(link.textContent!, link.hash.slice(1)));
  link.addEventListener("click", () => {
    if (link.hash === location.hash) navigate();
  });
}
picker.addEventListener("change", () => jump(picker.value));
window.addEventListener("hashchange", navigate);
mountFinder(sections, stories, jump);
navigate();
// On a cold deep link the gallery above the map can change height when Geist
// replaces the fallback font. Re-align the original link once, unless the
// reader has already scrolled or chosen another map.
const linkedCard = document.getElementById(location.hash.slice(1))?.closest(".variant");
if (linkedCard) {
  const hash = location.hash;
  const cancel = new AbortController();
  for (const event of ["pointerdown", "wheel", "keydown", "touchstart"]) {
    window.addEventListener(event, () => cancel.abort(), { signal: cancel.signal, passive: true });
  }
  window.addEventListener(
    "load",
    async () => {
      await document.fonts.ready;
      if (!cancel.signal.aborted && location.hash === hash) linkedCard.scrollIntoView();
      cancel.abort();
    },
    { once: true },
  );
}
for (const el of document.querySelectorAll(".globe-container")) {
  el.querySelector(".globe-error button")!.addEventListener("click", () => initGlobe(el));
  observer.observe(el);
}
