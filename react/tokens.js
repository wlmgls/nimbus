// Nimbus tokens for JS consumption (mirrors tokens.json / tokens.css).
// Use for inline styles, charts, canvas, or anywhere CSS vars aren't available.
import tokens from "../tokens/tokens.json";

const THEMES = ["light", "dark", "pink", "neutral", "oat", "clay", "mint"];
const root = () => document.documentElement;

// "system" follows the OS light/dark preference and keeps following it until another theme is set.
let systemQuery = null;
const applySystem = () => root().setAttribute("data-theme", systemQuery.matches ? "dark" : "light");

export const setTheme = (name) => {
  if (systemQuery) { systemQuery.removeEventListener("change", applySystem); systemQuery = null; }
  if (name === "system" && typeof window !== "undefined" && window.matchMedia) {
    systemQuery = window.matchMedia("(prefers-color-scheme: dark)");
    systemQuery.addEventListener("change", applySystem);
    applySystem();
    return;
  }
  root().setAttribute("data-theme", THEMES.includes(name) ? name : "light");
};

/** The theme in effect now (with "system", the light/dark it resolved to). */
export const getTheme = () => root().getAttribute("data-theme") || "light";

/** True while setTheme("system") is following the OS preference. */
export const isFollowingSystem = () => systemQuery !== null;

export const toggleTheme = () => {
  const next = getTheme() === "dark" ? "light" : "dark";
  setTheme(next);
  return next;
};

// ---- Font scale ----
// All size tokens are rem, so the root font size scales text, controls and spacing together.
export const FONT_SCALES = { sm: 15, md: 16, lg: 18, xl: 20 };

/**
 * Set the UI size. A level ("sm" | "md" | "lg" | "xl") sets data-font-scale on <html>;
 * a number is a multiplier of the 16px base (clamped to 0.75–1.5) set as an inline root font size.
 * Pass null to go back to the browser default. Like setTheme, it does not persist: store the choice yourself.
 */
export const setFontScale = (scale) => {
  const el = root();
  el.style.removeProperty("font-size");
  el.removeAttribute("data-font-scale");
  if (scale == null) return;
  if (typeof scale === "number" && Number.isFinite(scale)) {
    el.style.fontSize = `${16 * Math.min(1.5, Math.max(0.75, scale))}px`;
  } else if (FONT_SCALES[scale]) {
    el.setAttribute("data-font-scale", scale);
  }
};

/** Current root size as a multiplier of 16px (1 at md). Multiply px-based JS sizes by it, e.g. a VirtualList itemHeight. */
export const getFontScale = () => parseFloat(getComputedStyle(root()).fontSize) / 16 || 1;

/** Convert a design px value to on-screen px at the current scale. */
export const remToPx = (px) => px * getFontScale();

export default tokens;
