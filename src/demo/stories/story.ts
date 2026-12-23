import { controlPrompt, toolbarEnabled } from "../../components/MapControls";
import { createMap } from "../../home/map";
import { palettes } from "../../home/themes";
import { stories } from "./catalog";
import { scenario, settings } from "./settings";

const index = stories.findIndex((s) => s.id === document.body.dataset.story);
const story = stories[index];
const next = stories[(index + 1) % stories.length];
const embedded = new URLSearchParams(location.search).get("embed") === "1";
const url = new URL(`/examples/${story.id}/`, location.origin);
function brief() {
  const link = new URL(url);
  link.search = settings.toString();
  if (!toolbarEnabled) link.searchParams.set("toolbar", "0");
  return [
    document.querySelector("blockquote")!.textContent,
    scenario,
    controlPrompt,
    "Use Gralobe and JavaScript. Match the Ember theme, fit the controls on a phone and respect reduced motion. Provide a complete runnable page, including any custom camera or overlay code.",
    `Use this working reference to match the behaviour and starting view. ${link.href}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

function copy(button: HTMLButtonElement, getValue: () => string) {
  const name = button.textContent;
  let retry: HTMLTextAreaElement | undefined;
  let timer: number;
  button.onclick = async () => {
    const value = getValue();
    try {
      await navigator.clipboard.writeText(value);
      clearTimeout(timer);
      button.textContent = "Copied ✓";
      timer = window.setTimeout(() => {
        button.textContent = name;
      }, 1600);
    } catch {
      if (!retry) {
        retry = document.createElement("textarea");
        retry.readOnly = true;
        retry.setAttribute("aria-label", name ?? "Copy");
        button.parentElement!.after(retry);
      }
      retry.value = value;
      retry.select();
    }
  };
}

document.body.classList.toggle("embed", embedded);
const main = document.querySelector("main")!;
if (embedded) main.replaceChildren();
main.insertAdjacentHTML(
  "beforeend",
  `
    <section id="viewer" aria-label="${story.title}">
      <div id="stage" role="group" aria-label="${story.teaser}">
        <div id="earth"></div><canvas id="overlay"></canvas>
        <div id="loading" role="status">Loading Earth…</div>
      </div>
      <div id="tools">
        <div id="reading"></div>
        <div id="actions"></div>
        <p id="note">${story.note}</p>
      </div>
    </section>`,
);
if (!embedded) {
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<header>
    <nav><a class="logo" href="/" aria-label="Gralobe home">
      <svg width="32" height="32" viewBox="0 0 42 42" stroke="currentColor" stroke-width="2.25" fill="none" aria-hidden="true">
        <g transform="rotate(-32 21 21)"><circle cx="21" cy="21" r="18"/><ellipse cx="21" cy="21" rx="9" ry="18"/>
        <path d="M3 21h36M5.5 12q15.5 7 31 0M5.5 30q15.5-7 31 0"/></g>
      </svg>gralobe</a><span>/</span><a href="/examples/#stories">Examples</a>
    </nav>
    <a href="/examples/${next.id}/">Next example →</a>
  </header>`,
  );
  document
    .querySelector("article")!
    .insertAdjacentHTML(
      "beforeend",
      `<div class="actions"><button id="prompt" class="primary">Copy prompt</button><button id="embed">Copy embed</button></div>`,
    );
  copy(document.querySelector("#prompt")!, brief);
  copy(document.querySelector("#embed")!, () => {
    const params = new URLSearchParams({ embed: "1" });
    for (const [key, value] of settings) params.set(key, value);
    if (!toolbarEnabled) params.set("toolbar", "0");
    return `<iframe title="${story.title}" src="${url.href}?${params.toString().replaceAll("&", "&amp;")}" width="100%" height="${story.height}" loading="lazy" allowfullscreen style="border:0"></iframe>`;
  });
}

async function start() {
  const viewer = document.querySelector<HTMLElement>("#viewer")!;
  const host = document.querySelector<HTMLElement>("#earth")!;
  const loading = document.querySelector<HTMLElement>("#loading")!;
  const fail = () => {
    loading.innerHTML = 'This map needs WebGL and a working connection. <a href="">Retry</a>';
    host.parentElement!.append(loading);
    viewer.dataset.ready = "false";
  };
  try {
    const [map, { createStory }] = await Promise.all([
      createMap(host, document.querySelector("#overlay")!, story.id === "carbon"),
      import("./interactions"),
      document.fonts.ready,
    ]);
    map.palette(palettes.ember);
    host.querySelector("canvas")!.addEventListener("webglcontextlost", fail);
    map.size();
    const draw = await createStory(story.id, map);
    new ResizeObserver(() => {
      if (host.clientWidth && host.clientHeight) {
        map.size();
        draw();
      }
    }).observe(host);
    draw();
    viewer.dataset.ready = "true";
    loading.remove();
  } catch (error) {
    console.error(error);
    fail();
  }
}
void start();
