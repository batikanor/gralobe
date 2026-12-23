import { controlPrompt, mountMapControls, toolbarEnabled } from "../components/MapControls";
import type { makePlayer } from "./player";
import { recipe } from "./recipes";
import { duration, sceneAt, scenes, unit } from "./scenes";
import { getTheme, palettes, setThemeParam, setupThemes } from "./themes";

const get = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const orb = get("#orb"),
  wait = get("#wait"),
  play = get<HTMLButtonElement>("#play"),
  answer = get("#answer");
const dialog = get<HTMLDialogElement>("#dialog"),
  inside = get("#inside");
const params = new URLSearchParams(location.search);
const embedded = params.get("embed") === "1";
let theme = getTheme(params.get("theme"));
const preference = matchMedia("(prefers-reduced-motion: reduce)");
const strip = get("#scenes");
const previous = get<HTMLButtonElement>("#previous");
const next = get<HTMLButtonElement>("#next");
let centered = params.get("layout") === "centered";
let player: Awaited<ReturnType<typeof makePlayer>> | undefined;
let controls: ReturnType<typeof mountMapControls> | undefined;
let projection: { value: number; target: 0 | 1 } | undefined;
let current = -1,
  frame = 0,
  last = 0,
  playing = false,
  solo = false,
  dirty = true,
  raf = 0;
let turn = 0,
  tilt = 0,
  drag: number[] | null = null;
const buttons = scenes.map((scene, i) => {
  const b = document.createElement("button");
  const num = document.createElement("b");
  num.textContent = String(i + 1).padStart(2, "0");
  b.append(num, scene.label);
  b.dataset.scene = scene.key;
  b.title = scene.alt;
  b.onclick = () => jump(i);
  strip.append(b);
  return b;
});
function jump(i: number) {
  history.replaceState(null, "", `#${scenes[i].key}`);
  select(i);
}
// Move just the strip. Scrolling the whole page would pull the map out of view.
function revealScene(i: number, animate = false) {
  if (embedded || strip.scrollWidth <= strip.clientWidth) return;
  const b = buttons[i];
  const x = b.offsetLeft - strip.scrollLeft;
  if (x >= -1 && x + b.offsetWidth <= strip.clientWidth + 1) return;
  strip.scrollTo({
    left: b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2,
    behavior: animate && !preference.matches ? "smooth" : "instant",
  });
}
function updateArrows() {
  previous.disabled = strip.scrollLeft <= 1;
  next.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1;
}
function pauseForBrowsing() {
  if (playing && !solo) playback(false);
}
function browse(direction: number) {
  pauseForBrowsing();
  strip.scrollBy({
    left: direction * strip.clientWidth,
    behavior: preference.matches ? "instant" : "smooth",
  });
}
previous.onclick = () => browse(-1);
next.onclick = () => browse(1);
strip.onscroll = updateArrows;
strip.onpointerdown = pauseForBrowsing;
strip.addEventListener(
  "wheel",
  (e) => {
    if (e.deltaX) pauseForBrowsing();
  },
  { passive: true },
);
strip.onkeydown = (e) => {
  const index = buttons.indexOf(e.target as HTMLButtonElement);
  if (index < 0 || e.altKey || e.ctrlKey || e.metaKey) return;
  const target = new Map([
    ["Home", 0],
    ["End", buttons.length - 1],
    ["ArrowLeft", index - 1],
    ["ArrowRight", index + 1],
  ]).get(e.key);
  if (target === undefined) return;
  e.preventDefault();
  if (!buttons[target]) return;
  pauseForBrowsing();
  buttons[target].focus({ preventScroll: true });
  revealScene(target);
};
setupThemes(theme, (name) => {
  theme = name;
  const url = new URL(location.href);
  setThemeParam(url, name);
  history.replaceState(null, "", url);
  player?.palette(palettes[name]);
  feedback();
  invalidate();
});
function sceneLink(embed = false) {
  const url = new URL("/", location.origin);
  if (centered && !embed) url.searchParams.set("layout", "centered");
  if (embed) url.searchParams.set("embed", "1");
  if (!toolbarEnabled) url.searchParams.set("toolbar", "0");
  setThemeParam(url, theme);
  url.hash = scenes[current].key;
  return url.href;
}
function feedback() {
  const name = scenes[current].label;
  const body = encodeURIComponent(
    `${sceneLink()}\n${name} · ${centered ? "Centered" : "Split"}\nFeedback\n`,
  );
  get<HTMLAnchorElement>("#mail").href =
    "mailto:themaptheory@gmail.com?subject=" +
    encodeURIComponent(`Gralobe · ${name}`) +
    "&body=" +
    body;
}
function update() {
  const i = sceneAt(frame);
  const scene = scenes[i];
  if (current !== i) {
    current = i;
    buttons.forEach((b, j) => {
      b.setAttribute("aria-pressed", String(i === j));
      b.style.removeProperty("--pct");
    });
    revealScene(i, playing && !solo);
    const line = get("#line");
    line.replaceChildren();
    for (const token of recipe(scene.key).caption.split(/("[^"]*"|[a-zA-Z]+(?=\())/)) {
      const el = document.createElement(
        token.startsWith('"') ? "em" : /^[a-zA-Z]+$/.test(token) ? "strong" : "span",
      );
      el.textContent = token;
      line.append(el);
    }
    get("#alt").textContent = scene.alt;
    orb.setAttribute("aria-label", scene.alt);
    feedback();
  }
  const finish = solo ? scene.hold : (scenes[i + 1]?.start ?? duration);
  buttons[i].style.setProperty(
    "--pct",
    String(unit((frame - scene.start) / (finish - scene.start))),
  );
  answer.hidden = scene.key !== "quiz" || frame >= 45.45 || frame < 42.1 || embedded;
  if (scene.key === "quiz" && frame >= 45.45 && get("#alt").textContent !== "Australia.")
    get("#alt").textContent = "Australia.";
}
function invalidate() {
  dirty = true;
  if (player && !raf && !document.hidden && !dialog.open) raf = requestAnimationFrame(step);
}
function playback(on: boolean, single = false) {
  playing = on;
  solo = single;
  last = 0;
  document.body.classList.toggle("playing", playing);
  play.setAttribute(
    "aria-label",
    playing ? "Pause animation" : embedded ? "Replay scene" : "Play all scenes",
  );
  invalidate();
}
function toggleProjection() {
  if (!player) return;
  const value = projection?.value ?? player.projection;
  projection = { value, target: (projection?.target ?? value) < 0.5 ? 1 : 0 };
  playback(false, true);
}
function step(ms: number) {
  raf = 0;
  if (!player || document.hidden || dialog.open) return;
  const dt = last ? Math.min(0.16, (ms - last) / 1000) : 0;
  last = ms;
  if (playing) {
    const scene = scenes[sceneAt(frame)];
    frame += dt;
    if (solo && frame >= scene.hold) {
      frame = scene.hold;
      playback(false, true);
    } else if (frame >= duration) frame %= duration;
    turn *= Math.exp(-dt * 5);
    tilt *= Math.exp(-dt * 5);
    dirty = true;
  }
  if (projection && projection.value !== projection.target) {
    const direction = projection.target ? 1 : -1;
    projection.value = preference.matches
      ? projection.target
      : unit(projection.value + (direction * dt) / 1.4);
    dirty = true;
  }
  if (dirty) {
    player.draw(frame, turn, tilt, projection?.value);
    controls?.update((projection?.target ?? player.projection) >= 0.5);
    update();
    dirty = false;
  }
  if ((playing || projection?.value !== projection?.target) && !raf)
    raf = requestAnimationFrame(step);
}
function select(i: number) {
  const scene = scenes[i];
  projection = undefined;
  turn = tilt = 0;
  frame = preference.matches ? scene.still : scene.start;
  playback(!preference.matches, true);
  update();
}
function readUrl() {
  const key = location.hash.slice(1);
  if (
    /^(country-level|state-level|city-level|point-level|features|layout|hover-info|tiny-widgets|stories|motion|globe-.+)$/.test(
      key,
    )
  ) {
    location.replace(`/examples/${location.search}${location.hash}`);
    return false;
  }
  const i = scenes.findIndex((s) => s.key === key);
  if (i >= 0 || embedded) select(Math.max(0, i));
  else {
    frame = preference.matches ? scenes[0].still : 0;
    playback(!preference.matches);
    update();
  }
  return true;
}
function toggle() {
  if (playing) playback(false, solo);
  else if (embedded) {
    if (projection || frame >= scenes[current].hold) frame = scenes[current].start;
    projection = undefined;
    playback(true, true);
  } else {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    revealScene(current, true);
    playback(true);
  }
}
function resize() {
  document.body.classList.toggle("cinema", centered && !embedded);
  document.body.classList.toggle("embed", embedded);
  get("#layout").textContent = centered ? "Split layout" : "Centered layout";
  revealScene(current);
  updateArrows();
  player?.size(centered);
  invalidate();
}
function panel(title: string) {
  get("#modal-title").textContent = title;
  inside.replaceChildren();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
async function copy(text: string, target: HTMLElement) {
  try {
    await navigator.clipboard.writeText(text);
    target.dataset.label ??= target.textContent || "Copy";
    target.textContent = "Copied ✓";
    clearTimeout(Number(target.dataset.timer));
    target.dataset.timer = String(
      window.setTimeout(() => {
        target.textContent = target.dataset.label!;
      }, 1800),
    );
  } catch {
    panel("Copy this text");
    const area = document.createElement("textarea");
    area.readOnly = true;
    area.setAttribute("aria-label", "Text to copy");
    area.value = text;
    inside.append(area);
    area.focus();
    area.select();
  }
}
function brief() {
  const { prompt, note, snippet } = recipe(scenes[current].key, theme, toolbarEnabled);
  const p = palettes[theme];
  const colors = `Use the ${theme} palette with ${p.sky} background, ${p.text} text, ${p.accent} accent, ${p.sea} oceans, ${p.land} land, and ${p.route} / ${p.secondary} routes. Keep data scales distinct.`;
  return [prompt, controlPrompt, colors, sceneLink(), note, snippet].join("\n\n");
}
get("#code").onclick = () => {
  const { key, label } = scenes[current];
  const { note, snippet } = recipe(key, theme, toolbarEnabled);
  panel(`${label} · JavaScript`);
  inside.innerHTML = `<p></p><div class="tools"><button class="primary" id="copy-code">Copy code</button><button id="copy-embed">Copy scene embed</button><button id="copy-scene">Copy scene link</button></div>
 <pre><code></code></pre>
 <p>Use a module bundler with <code>gralobe@1.0.73</code> and <code>three@0.182.0</code>. Add a <code>#map</code> element with a height and call <code>globe.destroy()</code> on cleanup.</p>
 <details><summary>AI prompt</summary><pre></pre></details>`;
  get("#inside p").textContent = `${note} The AI prompt includes your selected palette.`;
  get("#inside pre code").textContent = snippet;
  get("#inside details pre").textContent = brief();
  get("#copy-scene").onclick = () => copy(sceneLink(), get("#copy-scene"));
  get("#copy-code").onclick = () => copy(snippet, get("#copy-code"));
  const embed =
    '<iframe src="' +
    sceneLink(true) +
    '" title="Gralobe · ' +
    label +
    '" width="100%" height="480" loading="lazy" allowfullscreen style="border:0"></iframe>';
  get("#copy-embed").onclick = () => copy(embed, get("#copy-embed"));
};
get("#prompt").onclick = () => {
  playback(false, solo);
  copy(brief(), get("#prompt span"));
};
get("#credits").onclick = () => {
  panel("Sources");
  inside.append(get<HTMLTemplateElement>("#notice").content.cloneNode(true));
};
get("#layout").onclick = () => {
  centered = !centered;
  const link = new URL(location.href);
  if (centered) link.searchParams.set("layout", "centered");
  else link.searchParams.delete("layout");
  history.replaceState(null, "", link);
  feedback();
  resize();
  window.scrollTo(0, 0);
};
dialog.onclose = () => {
  last = 0;
  invalidate();
};
dialog.onclick = (e) => {
  if (e.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (
    e.clientX < box.left ||
    e.clientX > box.right ||
    e.clientY < box.top ||
    e.clientY > box.bottom
  )
    dialog.close();
};
answer.onclick = () => {
  frame = 46;
  playback(false, true);
  update();
};
play.onclick = toggle;
get(".brand").onclick = (e) => {
  e.preventDefault();
  history.replaceState(null, "", location.pathname + location.search);
  turn = tilt = 0;
  readUrl();
  window.scrollTo(0, 0);
};
orb.onpointerdown = (e) => {
  if (!player || e.button !== 0 || !player.hit(e.clientX, e.clientY)) return;
  playback(false, solo);
  drag = [e.clientX, e.clientY, turn, tilt];
  orb.setPointerCapture(e.pointerId);
};
orb.onpointermove = (e) => {
  if (!player || !drag || !orb.hasPointerCapture(e.pointerId)) return;
  turn = drag[2] + ((e.clientX - drag[0]) * 60) / player.radius;
  tilt = Math.min(50, Math.max(-76, drag[3] + ((e.clientY - drag[1]) * 60) / player.radius));
  invalidate();
};
orb.onlostpointercapture = () => {
  drag = null;
};
window.addEventListener("keydown", (ev) => {
  if (ev.code === "Space" && ev.target === document.body && !ev.repeat && !dialog.open) {
    ev.preventDefault();
    toggle();
  }
});
document.addEventListener("visibilitychange", () => {
  last = 0;
  invalidate();
});
preference.onchange = () => {
  if (preference.matches) playback(false, solo);
};
window.addEventListener("hashchange", readUrl);
window.addEventListener("resize", resize);
function fallback() {
  playback(false);
  controls?.dispose();
  player = undefined;
  play.disabled = true;
  orb.classList.add("fallback");
  orb.replaceChildren();
  get("#marks").hidden = true;
  wait.hidden = false;
  wait.innerHTML = 'Interactive Earth needs WebGL and the map assets. <a href="">Retry</a>';
}
async function start() {
  if (!readUrl()) return;
  resize();
  try {
    const { makePlayer } = await import("./player");
    player = await makePlayer(orb, get<HTMLCanvasElement>("#marks"), embedded);
    player.palette(palettes[theme]);
    if (embedded)
      controls = mountMapControls(get("#hero"), document.documentElement, toggleProjection);
    orb.querySelector("canvas")!.addEventListener("webglcontextlost", fallback);
    resize();
    wait.hidden = true;
    await document.fonts.ready;
    invalidate();
  } catch (error) {
    console.error(error);
    fallback();
  }
}
void start();
