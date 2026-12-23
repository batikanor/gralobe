// Store only the validated choices supplied by a story. Keep playback frames
// out of browser history and never pass through unrelated URL parameters.
export const settings = new URLSearchParams();
export let scenario = "";
let timer: number;
export function saveSettings(
  state: Record<string, string | number>,
  description: string,
  updateLink = true,
) {
  scenario = description;
  const initial = settings.size === 0;
  for (const [key, value] of Object.entries(state)) settings.set(key, String(value));
  if (initial || !updateLink) return;
  if (document.body.classList.contains("embed")) return;
  window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    const url = new URL(location.href);
    for (const [key, value] of settings) url.searchParams.set(key, value);
    if (url.href !== location.href) history.replaceState(history.state, "", url);
  }, 100);
}
