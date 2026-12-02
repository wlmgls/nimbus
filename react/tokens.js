// Nimbus tokens for JS consumption (mirrors tokens.json / tokens.css).
// Use for inline styles, charts, canvas, or anywhere CSS vars aren't available.
import tokens from "../tokens/tokens.json";

export const setTheme = (mode) =>
  document.documentElement.setAttribute("data-theme", mode === "dark" ? "dark" : "light");

export const getTheme = () =>
  document.documentElement.getAttribute("data-theme") || "light";

export const toggleTheme = () => {
  const next = getTheme() === "dark" ? "light" : "dark";
  setTheme(next);
  return next;
};

export default tokens;
