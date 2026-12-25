import { type Language, texts } from "./texts";

const wait = (milliseconds: number) => new Promise((done) => setTimeout(done, milliseconds));

/** Milliseconds for each year. Many years pass in about ten seconds. */
export const stepTime = (years: number) => Math.min(1000, Math.max(150, 7300 / (years - 1)));

/** Show one year after the other, the first and the last a bit longer. */
export async function eachYear(
  years: string[],
  show: (year: string) => void,
  stopped: () => boolean = () => false,
) {
  for (const [i, year] of years.entries()) {
    show(year);
    const last = i === years.length - 1;
    await wait(i === 0 ? 900 : last ? 1800 : stepTime(years.length));
    if (stopped()) return;
  }
}

/**
 * The year, a slider and a button that plays through all years.
 * @param repeat Start again after the last year.
 */
export function createTimeline(
  root: HTMLElement,
  showYear: (year: string) => void,
  repeat = false,
) {
  const button = document.createElement("button");
  button.type = "button";
  const slider = document.createElement("input");
  slider.type = "range";
  slider.min = "0";
  const label = document.createElement("strong");
  root.replaceChildren(button, slider, label);

  let years: string[] = [];
  let index = 0;
  let text = texts.en;
  let playing = false;
  /** Counts the starts and stops, so that an earlier playback ends. */
  let run = 0;

  function describe() {
    button.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="${playing ? "M6 5h4v14H6zM14 5h4v14h-4z" : "M8 5v14l11-7z"}"/></svg>`;
    button.setAttribute("aria-label", playing ? text.pause : text.play);
    slider.setAttribute("aria-label", text.year);
    slider.max = String(years.length - 1);
    slider.value = String(index);
    slider.setAttribute("aria-valuetext", years[index] ?? "");
    label.textContent = years[index] ?? "";
  }
  function pause() {
    run++;
    playing = false;
    describe();
  }
  async function play() {
    if (years.length < 2) return;
    const current = ++run;
    if (index === years.length - 1) index = 0;
    playing = true;
    do {
      const offset = index;
      await eachYear(
        years.slice(offset),
        (year) => {
          index = years.indexOf(year);
          describe();
          showYear(year);
        },
        () => run !== current,
      );
      if (run !== current) return;
      if (repeat) index = 0;
    } while (repeat);
    pause();
  }

  button.onclick = () => (playing ? pause() : void play());
  slider.oninput = () => {
    index = Number(slider.value);
    pause();
    showYear(years[index]);
  };
  return {
    get year(): string | undefined {
      return years[index];
    },
    /** Take over the years of a list. It starts with the last one. Returns whether they changed. */
    setYears(next: string[], language: Language): boolean {
      text = texts[language];
      const changed = next.join() !== years.join();
      if (changed) {
        years = next;
        index = Math.max(0, next.length - 1);
        pause();
      }
      root.hidden = next.length < 2;
      describe();
      return changed;
    },
    play,
    pause,
  };
}

export const movesLess = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
