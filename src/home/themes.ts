export const defaultTheme = "ember";
export const palettes = {
  ember: {
    sky: "#100e0c",
    text: "#fff7e9",
    accent: "#ff9457",
    ink: "#271202",
    sea: "#151414",
    land: "#3d3027",
    halo: "#fa7431",
    route: "#ff8954",
    secondary: "#ffdc86",
  },
  paper: {
    sky: "#f6f2e9",
    text: "#29261f",
    accent: "#be4226",
    ink: "#fffcf6",
    sea: "#e9e1d1",
    land: "#988979",
    halo: "#775139",
    route: "#bf3714",
    secondary: "#3d362b",
  },
  moss: {
    sky: "#0c110e",
    text: "#f1f3df",
    accent: "#cbeb7e",
    ink: "#152213",
    sea: "#101e19",
    land: "#294334",
    halo: "#83d38e",
    route: "#d8f780",
    secondary: "#fdb880",
  },
  plum: {
    sky: "#180e19",
    text: "#fff0f2",
    accent: "#f7a4be",
    ink: "#330f22",
    sea: "#241427",
    land: "#4b2845",
    halo: "#ef6996",
    route: "#ff9bbd",
    secondary: "#ffce95",
  },
  blue: {
    sky: "#05080e",
    text: "#f5f8ff",
    accent: "#62baff",
    ink: "#021629",
    sea: "#040813",
    land: "#0d1c34",
    halo: "#338cfa",
    route: "#73dcff",
    secondary: "#ffbc5f",
  },
};
export type Theme = keyof typeof palettes;
export type Palette = (typeof palettes)[Theme];
export function getTheme(name: string | null): Theme {
  return name && Object.hasOwn(palettes, name) ? (name as Theme) : defaultTheme;
}

export function setThemeParam(url: URL, name: Theme) {
  if (name === defaultTheme) url.searchParams.delete("theme");
  else url.searchParams.set("theme", name);
}

export function setupThemes(initial: Theme, change: (name: Theme) => void) {
  const panel = document.querySelector<HTMLElement>("#themes")!;
  function apply(name: Theme) {
    const root = document.documentElement;
    const p = palettes[name];
    root.dataset.theme = name;
    root.style.setProperty("--sky", p.sky);
    root.style.setProperty("--text", p.text);
    root.style.setProperty("--accent", p.accent);
    root.style.setProperty("--ink", p.ink);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", p.sky);
    for (const button of panel.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(name === button.dataset.palette));
    }
  }
  for (const name of Object.keys(palettes) as Theme[]) {
    const button = document.createElement("button");
    button.textContent = name;
    button.dataset.palette = name;
    button.style.setProperty("--sample", palettes[name].accent);
    button.onclick = () => {
      apply(name);
      change(name);
    };
    panel.append(button);
  }
  apply(initial);
  panel.hidden = false;
}
