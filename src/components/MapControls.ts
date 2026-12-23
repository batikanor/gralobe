import { isMapFullscreen, Toolbar, toggleMapFullscreen } from "./Toolbar";

// Single-map pages have one keyboard target, even before a visitor clicks the map.
export const toolbarEnabled = new URLSearchParams(location.search).get("toolbar") !== "0";
export const controlPrompt = toolbarEnabled
  ? "Keep Gralobe’s bottom-right toolbar visible by default. G switches between flat map and globe. F toggles fullscreen with the controls still available. Preserve selections and playback when switching. Only remove these controls if explicitly requested."
  : "Hide the bottom-right toolbar for this map.";

export function mountMapControls(
  host: HTMLElement,
  viewer: HTMLElement,
  toggleProjection: () => void,
) {
  if (!toolbarEnabled) return { update(_globe: boolean) {}, dispose() {} };
  const toolbar = new Toolbar(host, {
    onToggleProjection: toggleProjection,
    onToggleFullscreen: toggleFullscreen,
  });
  toolbar.setShortcutsEnabled(true);
  let current: boolean | undefined;
  const sync = () => toolbar.updateFullscreenIcon(isMapFullscreen(viewer));
  async function toggleFullscreen() {
    await toggleMapFullscreen(viewer);
    sync();
  }
  function keydown(event: KeyboardEvent) {
    if (
      event.defaultPrevented ||
      event.repeat ||
      event.isComposing ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return;
    if (event.key === "Escape" && isMapFullscreen(viewer)) {
      event.preventDefault();
      void toggleFullscreen();
      return;
    }
    if (document.querySelector("dialog[open]")) return;
    const target = event.target;
    if (
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        target.closest("input:not([type=range]), textarea, select, [role=textbox]"))
    )
      return;
    switch (event.key.toLowerCase()) {
      case "g":
        event.preventDefault();
        toggleProjection();
        break;
      case "f":
        event.preventDefault();
        void toggleFullscreen();
        break;
    }
  }
  document.addEventListener("fullscreenchange", sync);
  window.addEventListener("keydown", keydown);
  return {
    update(globe: boolean) {
      if (current === globe) return;
      current = globe;
      toolbar.updateProjectionIcon(globe);
    },
    dispose() {
      viewer.removeAttribute("data-gralobe-expanded");
      document.removeEventListener("fullscreenchange", sync);
      window.removeEventListener("keydown", keydown);
      toolbar.dispose();
    },
  };
}
