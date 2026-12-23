/**
 * Toolbar Component
 *
 * Provides projection and fullscreen controls with optional chart and help buttons.
 * Floating in the bottom right corner of the container.
 */

import { ember } from "../lib/ember";

// Inject global styles once
let stylesInjected = false;

function injectGlobalStyles(): void {
  if (stylesInjected) return;
  stylesInjected = true;

  const style = document.createElement("style");
  style.setAttribute("data-gralobe-toolbar", "true");
  style.textContent = `
    [data-gralobe-expanded] {
      position: fixed !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100dvh !important;
      z-index: 2147483647;
    }
    body:has([data-gralobe-expanded]) { overflow: hidden; }

    .gralobe-toolbar {
      position: absolute;
      bottom: 12px;
      right: 12px;
      display: flex;
      gap: 8px;
      z-index: 100;
      pointer-events: auto;
    }

    .gralobe-toolbar-btn {
      width: 32px;
      height: 32px;
      border-radius: 6px;
      background: ${ember.panel};
      border: 1px solid ${ember.line};
      color: ${ember.text};
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
      font-size: 16px;
      padding: 0;
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
      position: relative; /* Anchor for pseudo-elements */
      overflow: visible;
    }

    .gralobe-toolbar-btn:hover {
      background: ${ember.land};
      border-color: ${ember.accent};
      color: ${ember.text};
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }

    .gralobe-toolbar-btn:active {
      transform: translateY(0);
    }

    .gralobe-toolbar-btn svg {
      width: 18px;
      height: 18px;
    }

    /* Shortcut Badge */
    .gralobe-toolbar-btn[data-shortcut]::after {
      content: attr(data-shortcut);
      position: absolute;
      bottom: -4px;
      right: -2px;
      font-size: 9px;
      font-weight: 800;
      color: rgba(255, 255, 255, 0.4);
      opacity: 0;
      transition: opacity 0.2s ease;
      pointer-events: none;
      text-shadow: 0 1px 2px rgba(0,0,0,0.8);
    }

    .gralobe-toolbar-btn.show-shortcut::after {
      opacity: 1;
    }
  `;
  document.head.appendChild(style);
}

export function isMapFullscreen(viewer: HTMLElement) {
  return document.fullscreenElement === viewer || viewer.hasAttribute("data-gralobe-expanded");
}

export async function toggleMapFullscreen(viewer: HTMLElement) {
  if (viewer.hasAttribute("data-gralobe-expanded")) {
    viewer.removeAttribute("data-gralobe-expanded");
  } else if (document.fullscreenElement === viewer) {
    await document.exitFullscreen();
  } else {
    if (document.fullscreenEnabled) {
      try {
        await viewer.requestFullscreen();
        return;
      } catch {
        // A browser can refuse native fullscreen even when the API is present.
      }
    }
    injectGlobalStyles();
    viewer.setAttribute("data-gralobe-expanded", "");
  }
}

export interface ToolbarConfig {
  /** Retained for API compatibility; the raw-data button was removed from the toolbar. */
  onShowData?: () => void;
  onToggleFullscreen: () => void;
  onToggleProjection: () => void;
  /** Optional: when provided, a chart-view button is added to the toolbar. */
  onShowChart?: () => void;
  onShowHelp?: () => void;
}

export class Toolbar {
  private element: HTMLElement;
  private parentContainer: HTMLElement;
  private projectionBtn: HTMLButtonElement;
  private fsBtn: HTMLButtonElement;
  private shortcutsEnabled: boolean = false;
  private fullscreen = false;
  private isGlobeView: boolean = true; // Track current view state

  // SVG icons for projection button
  private static GLOBE_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
  `;

  private static MAP_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon>
      <line x1="8" y1="2" x2="8" y2="18"></line>
      <line x1="16" y1="6" x2="16" y2="22"></line>
    </svg>
  `;

  constructor(parentContainer: HTMLElement, config: ToolbarConfig) {
    injectGlobalStyles();
    this.parentContainer = parentContainer;

    this.element = document.createElement("div");
    this.element.className = "gralobe-toolbar";
    this.element.setAttribute("role", "group");
    this.element.setAttribute("aria-label", "Map controls");

    // Projection Toggle Button (Globe/Flat Map)
    this.projectionBtn = document.createElement("button");
    this.projectionBtn.type = "button";
    this.projectionBtn.className = "gralobe-toolbar-btn";
    this.projectionBtn.title = "Toggle Projection (G)";
    this.projectionBtn.setAttribute("data-shortcut", "G");
    this.projectionBtn.innerHTML = Toolbar.MAP_ICON; // Default: show Map icon to go to Flat
    this.projectionBtn.onclick = (e) => {
      e.stopPropagation();
      config.onToggleProjection();
    };

    // Fullscreen Button
    this.fsBtn = document.createElement("button");
    this.fsBtn.type = "button";
    this.fsBtn.className = "gralobe-toolbar-btn";
    this.fsBtn.setAttribute("data-shortcut", "F");
    this.updateFullscreenIcon(false);
    this.fsBtn.onclick = (e) => {
      e.stopPropagation();
      config.onToggleFullscreen();
    };

    // Chart View Button (only when the host wires up a handler)
    if (config.onShowChart) {
      const chartBtn = document.createElement("button");
      chartBtn.type = "button";
      chartBtn.className = "gralobe-toolbar-btn";
      chartBtn.title = "Compare countries in a chart";
      chartBtn.setAttribute("data-testid", "toolbar-chart");
      chartBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="21" x2="21" y2="21"></line>
          <rect x="5" y="11" width="3.5" height="8"></rect>
          <rect x="10.25" y="6" width="3.5" height="13"></rect>
          <rect x="15.5" y="14" width="3.5" height="5"></rect>
        </svg>
      `;
      chartBtn.onclick = (e) => {
        e.stopPropagation();
        config.onShowChart?.();
      };
      this.element.appendChild(chartBtn);
    }

    this.element.appendChild(this.projectionBtn);
    this.element.appendChild(this.fsBtn);

    // Help Button (optional)
    if (config.onShowHelp) {
      const helpBtn = document.createElement("button");
      helpBtn.type = "button";
      helpBtn.className = "gralobe-toolbar-btn";
      helpBtn.title = "Help / Manual";
      helpBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
          <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
      `;
      helpBtn.onclick = (e) => {
        e.stopPropagation();
        config.onShowHelp?.();
      };
      this.element.appendChild(helpBtn);
    }

    // Ensure parent has relative/absolute positioning
    const parentPosition = getComputedStyle(parentContainer).position;
    if (parentPosition === "static") {
      parentContainer.style.position = "relative";
    }

    parentContainer.appendChild(this.element);
  }

  /**
   * Update the projection button icon based on current view state
   * @param isGlobe - true if currently in globe view, false if flat
   */
  updateProjectionIcon(isGlobe: boolean): void {
    this.isGlobeView = isGlobe;
    if (isGlobe) {
      // Currently globe, so show Map icon to go to flat
      this.projectionBtn.innerHTML = Toolbar.MAP_ICON;
      this.projectionBtn.title = `View as Flat Map${this.shortcutsEnabled ? " (G)" : ""}`;
    } else {
      // Currently flat, so show Globe icon to go to globe
      this.projectionBtn.innerHTML = Toolbar.GLOBE_ICON;
      this.projectionBtn.title = `View as Globe${this.shortcutsEnabled ? " (G)" : ""}`;
    }
    this.projectionBtn.setAttribute("aria-label", this.projectionBtn.title);
  }

  updateFullscreenIcon(fullscreen: boolean): void {
    this.fullscreen = fullscreen;
    this.fsBtn.title = `${fullscreen ? "Exit" : "Enter"} Fullscreen${this.shortcutsEnabled ? " (F)" : ""}`;
    this.fsBtn.setAttribute("aria-label", this.fsBtn.title);
    const path = fullscreen
      ? "M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6"
      : "M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5";
    this.fsBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  }

  /**
   * Enable or disable shortcut indicators
   */
  setShortcutsEnabled(enabled: boolean): void {
    this.shortcutsEnabled = enabled;
    if (enabled) {
      this.projectionBtn.classList.add("show-shortcut");
      this.fsBtn.classList.add("show-shortcut");
    } else {
      this.projectionBtn.classList.remove("show-shortcut");
      this.fsBtn.classList.remove("show-shortcut");
    }

    // Refresh titles to show/hide shortcut hint using stored state
    this.updateProjectionIcon(this.isGlobeView);
    this.updateFullscreenIcon(this.fullscreen);
    for (const button of [this.projectionBtn, this.fsBtn]) {
      if (enabled) button.setAttribute("aria-keyshortcuts", button.dataset.shortcut!);
      else button.removeAttribute("aria-keyshortcuts");
    }
  }

  /** Hide/show the whole toolbar (used while the chart overlay is open). */
  setVisible(visible: boolean): void {
    this.element.style.display = visible ? "" : "none";
  }

  dispose(): void {
    this.element.remove();
  }
}
