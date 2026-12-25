/**
 * CountryTrendPanel Component
 *
 * A panel docked to the top of the map that shows, for a clicked country,
 * the current statistic's value and whether it went up, down, or stayed flat
 * compared to a prior period &mdash; when real prior-period data is available.
 * It never fabricates a trend: if no previous value was supplied for the
 * active statistic, it says so plainly instead of guessing.
 *
 * Also offers a "Share" button that downloads a shareable image summarizing
 * the currently displayed country/statistic (see StatCard.ts).
 */

import { ember, uiFont } from "../lib/ember";
import { downloadStatCard, renderStatCard, type StatCardTrend } from "./StatCard";

// Inject global styles once
let stylesInjected = false;

function injectGlobalStyles(): void {
  if (stylesInjected) return;
  stylesInjected = true;

  const style = document.createElement("style");
  style.setAttribute("data-gralobe-trend", "true");
  style.textContent = `
    .gralobe-trend {
      text-rendering: geometricPrecision;
      position: absolute;
      top: 60px;
      left: 50%;
      transform: translate(-50%, -12px);
      max-width: min(340px, calc(100% - 24px));
      width: 100%;
      box-sizing: border-box;
      background: ${ember.panel};
      border: 1px solid ${ember.line};
      border-radius: 8px;
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
      color: ${ember.text};
      overflow-wrap: anywhere;
      font-family: ${uiFont};
      z-index: 58;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity 0.2s ease, transform 0.2s ease;
      padding: 12px 14px;
    }

    .gralobe-trend.visible {
      opacity: 1;
      visibility: visible;
      transform: translate(-50%, 0);
      pointer-events: auto;
    }

    .gralobe-trend-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 6px;
    }

    .gralobe-trend-title {
      font-size: 13px;
      font-weight: 600;
      color: ${ember.text};
      overflow-wrap: anywhere;
    }

    .gralobe-trend-close {
      background: none;
      border: none;
      color: ${ember.muted};
      font-size: 16px;
      line-height: 1;
      cursor: pointer;
      padding: 0 0 0 12px;
    }

    .gralobe-trend-close:hover {
      color: ${ember.text};
    }

    .gralobe-trend-actions {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }

    .gralobe-trend-share {
      background: none;
      border: none;
      color: ${ember.muted};
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
    }

    .gralobe-trend-share:hover {
      color: ${ember.accent};
    }

    .gralobe-trend-share svg {
      width: 15px;
      height: 15px;
    }

    .gralobe-trend-pin {
      background: none;
      border: none;
      color: ${ember.muted};
      cursor: pointer;
      padding: 0;
      margin-left: 6px;
      display: flex;
      align-items: center;
    }

    .gralobe-trend-pin:hover {
      color: ${ember.accent};
    }

    .gralobe-trend-pin.pinned {
      color: #f5b942;
    }

    .gralobe-trend-pin svg {
      width: 15px;
      height: 15px;
    }

    .gralobe-trend-stat {
      font-size: 11px;
      color: ${ember.muted};
      margin-bottom: 8px;
    }

    .gralobe-trend-value {
      font-size: 20px;
      font-weight: 700;
      color: ${ember.text};
      font-variant-numeric: tabular-nums;
      overflow-wrap: anywhere;
    }

    .gralobe-trend-badge {
      display: inline-flex;
      max-width: 100%;
      box-sizing: border-box;
      align-items: center;
      gap: 4px;
      margin-top: 6px;
      padding: 3px 8px;
      border-radius: 10px;
      font-size: 11.5px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }

    .gralobe-trend-badge.up {
      background: rgba(46, 125, 70, 0.25);
      color: #6fcf8e;
    }

    .gralobe-trend-badge.down {
      background: rgba(168, 31, 29, 0.25);
      color: #f28b8b;
    }

    .gralobe-trend-badge.flat {
      background: rgba(150, 150, 150, 0.2);
      color: ${ember.text};
    }

    .gralobe-trend-nodata {
      margin-top: 6px;
      font-size: 11px;
      color: ${ember.muted};
      font-style: italic;
    }
  `;
  document.head.appendChild(style);
}

const SHARE_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"></path><polyline points="16 6 12 2 8 6"></polyline><line x1="12" y1="2" x2="12" y2="15"></line></svg>`;
const PIN_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="17" x2="12" y2="22"></line><path d="M5 10a7 7 0 0 1 14 0c0 4-3 5-3 8H8c0-3-3-4-3-8z"></path></svg>`;

export class CountryTrendPanel {
  private element: HTMLElement;
  private latestCard: {
    countryName: string;
    statLabel: string;
    formattedValue: string;
    trend: StatCardTrend | null;
    colorScale: [string, string, string];
  } | null = null;
  private currentFeatureId: string | null = null;
  private onPin?: (featureId: string) => void;

  constructor(parentContainer: HTMLElement, onPin?: (featureId: string) => void) {
    injectGlobalStyles();
    this.onPin = onPin;

    const parentPosition = getComputedStyle(parentContainer).position;
    if (parentPosition === "static") {
      parentContainer.style.position = "relative";
    }

    this.element = document.createElement("div");
    this.element.className = "gralobe-trend";
    this.element.inert = true;
    this.element.setAttribute("aria-hidden", "true");
    this.element.setAttribute("role", "region");
    this.element.setAttribute("aria-label", "Country statistic");
    this.element.innerHTML = `
      <div class="gralobe-trend-header">
        <span class="gralobe-trend-title"></span>
        <div class="gralobe-trend-actions">
          <button type="button" class="gralobe-trend-pin" aria-label="Pin to watchlist" title="Pin to watchlist" aria-pressed="false">${PIN_ICON}</button>
          <button type="button" class="gralobe-trend-share" aria-label="Download shareable card" title="Download shareable card">${SHARE_ICON}</button>
          <button type="button" class="gralobe-trend-close" aria-label="Close">&times;</button>
        </div>
      </div>
      <div class="gralobe-trend-stat"></div>
      <div class="gralobe-trend-value"></div>
      <div class="gralobe-trend-badge-slot"></div>
    `;

    this.element
      .querySelector(".gralobe-trend-close")
      ?.addEventListener("click", () => this.hide());

    this.element.querySelector(".gralobe-trend-share")?.addEventListener("click", () => {
      if (!this.latestCard) return;
      const canvas = renderStatCard(this.latestCard);
      const filename = `gralobe-${this.latestCard.countryName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
      downloadStatCard(canvas, filename);
    });

    this.element.querySelector(".gralobe-trend-pin")?.addEventListener("click", () => {
      if (this.currentFeatureId) this.onPin?.(this.currentFeatureId);
    });

    parentContainer.appendChild(this.element);
  }

  /**
   * @param featureId Feature id, used for pinning to the watchlist
   * @param featureName Display name for the header
   * @param statLabel Name of the active statistic
   * @param currentValue Current value, formatted for display
   * @param previousValue Prior-period value, if any real data was supplied
   * @param format Formatter used to render both values consistently
   * @param colorScale The active statistic's color scale, used for the shareable card background
   * @param isPinned Whether this country is already on the watchlist
   */
  show(
    featureId: string,
    featureName: string,
    statLabel: string,
    currentValue: number | undefined,
    previousValue: number | undefined,
    format: (v: number) => string,
    colorScale: [string, string, string],
    isPinned = false,
    unit = "",
  ): void {
    const titleEl = this.element.querySelector(".gralobe-trend-title") as HTMLElement;
    const statEl = this.element.querySelector(".gralobe-trend-stat") as HTMLElement;
    const valueEl = this.element.querySelector(".gralobe-trend-value") as HTMLElement;
    const badgeSlot = this.element.querySelector(".gralobe-trend-badge-slot") as HTMLElement;
    const shareBtn = this.element.querySelector(".gralobe-trend-share") as HTMLElement;
    const pinBtn = this.element.querySelector(".gralobe-trend-pin") as HTMLElement;

    this.currentFeatureId = featureId;
    this.setPinned(featureId, isPinned);
    const hasValue = currentValue !== undefined && Number.isFinite(currentValue);
    const hasPreviousValue = previousValue !== undefined && Number.isFinite(previousValue);
    pinBtn.style.display = hasValue ? "flex" : "none";

    titleEl.textContent = featureName;
    statEl.textContent = statLabel;
    const formattedValue = hasValue ? format(currentValue!) : "No data";
    valueEl.textContent = formattedValue;

    let trend: StatCardTrend | null = null;

    if (!hasValue) {
      badgeSlot.replaceChildren();
    } else if (!hasPreviousValue) {
      badgeSlot.innerHTML = `<div class="gralobe-trend-nodata">No prior-period data available to compare.</div>`;
    } else {
      const diff = currentValue! - previousValue!;
      const sign = diff > 0 ? "+" : "";
      const direction = diff > 0 ? "up" : diff < 0 ? "down" : "flat";
      const arrow = direction === "up" ? "▲" : direction === "down" ? "▼" : "●";
      const pct = (diff / Math.abs(previousValue!)) * 100;
      let label = "No change vs last period";
      if (direction !== "flat") {
        if (unit.trim().startsWith("%") && Number.isFinite(diff)) {
          const amount =
            Math.abs(diff) < 0.1 ? `${diff > 0 ? "+" : "−"}<0.1` : `${sign}${diff.toFixed(1)}`;
          label = `${amount} percentage points vs last period`;
        } else if (previousValue === 0 || !Number.isFinite(pct)) {
          label = `${direction === "up" ? "Increased" : "Decreased"} from ${format(previousValue!)} vs last period`;
        } else {
          const amount =
            Math.abs(pct) < 0.1 ? `${diff > 0 ? "+" : "−"}<0.1` : `${sign}${pct.toFixed(1)}`;
          label = `${amount}% vs last period`;
        }
      }
      const badge = document.createElement("span");
      badge.className = `gralobe-trend-badge ${direction}`;
      badge.textContent = `${arrow} ${label}`;
      badgeSlot.replaceChildren(badge);
      trend = { direction, label: label === "No change vs last period" ? "No change" : label };
    }

    shareBtn.style.display = hasValue ? "flex" : "none";
    this.latestCard = hasValue
      ? {
          countryName: featureName,
          statLabel,
          formattedValue,
          trend,
          colorScale,
        }
      : null;

    this.element.classList.add("visible");
    this.element.inert = false;
    this.element.setAttribute("aria-hidden", "false");
  }

  hide(): void {
    this.element.classList.remove("visible");
    this.element.inert = true;
    this.element.setAttribute("aria-hidden", "true");
  }

  isVisible(): boolean {
    return this.element.classList.contains("visible");
  }

  getFeatureId(): string | null {
    return this.currentFeatureId;
  }

  /** Update the pin icon's state without re-showing the whole panel (e.g. unpinned via the watchlist strip). */
  setPinned(featureId: string, isPinned: boolean): void {
    if (this.currentFeatureId !== featureId) return;
    const pinBtn = this.element.querySelector(".gralobe-trend-pin") as HTMLElement;
    pinBtn.classList.toggle("pinned", isPinned);
    pinBtn.title = isPinned ? "Unpin from watchlist" : "Pin to watchlist";
    pinBtn.setAttribute("aria-label", pinBtn.title);
    pinBtn.setAttribute("aria-pressed", String(isPinned));
  }

  dispose(): void {
    this.element.remove();
  }
}
