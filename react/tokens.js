// Nimbus tokens for JS consumption (mirrors tokens.json / tokens.css).
// Use for inline styles, charts, canvas, or anywhere CSS vars aren't available.
import tokens from "../tokens/tokens.json";

const THEMES = ["light", "dark", "pink", "neutral"];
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

export default tokens;
