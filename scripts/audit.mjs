#!/usr/bin/env node
/**
 * Nimbus self-check — the "reference audit script" CONTRIBUTING.md asks for.
 *
 *   node scripts/audit.mjs            # run all checks, exit 1 on failure
 *   node scripts/audit.mjs --report   # also print the pairs below AA as a Markdown table
 *
 * Checks
 *   1. coverage  every var(--x) used in css/nimbus.css resolves in all four themes
 *   2. sync      every theme token in tokens.css has the same value in tokens.json
 *   3. contrast  WCAG 2.1 AA for the text/background pairs the components actually render
 *   4. units     sizes in css/nimbus.css are rem or tokens, so the font scale reaches them
 *                (px only for 1–2px lines and nudges, borders, outlines and shadows)
 *
 * No dependencies: plain Node ≥ 18.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const THEMES = ["light", "dark", "pink", "neutral", "oat", "clay", "mint"];
const report = process.argv.includes("--report");
let failures = 0;
const fail = (msg) => { failures++; console.log("  ✗ " + msg); };

/* ---------- parse tokens.css into { root: {}, light: {}, … } ---------- */
const css = read("tokens/tokens.css").replace(/\/\*[\s\S]*?\*\//g, "");
const blocks = { root: {} };
for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const sel = m[1].trim();
  const decls = {};
  for (const d of m[2].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) decls[d[1]] = d[2].trim();
  // ":root, [data-theme=light]" holds the light values as the default; only a bare ":root" is global.
  if (sel === ":root") Object.assign(blocks.root, decls);
  for (const t of THEMES) {
    if (sel.split(",").some((s) => s.trim() === `[data-theme="${t}"]`)) {
      blocks[t] = Object.assign(blocks[t] || {}, decls);
    }
  }
}
// :root carries the light defaults too, so read light = root ∪ light; other themes = root ∪ theme.
const themeVars = Object.fromEntries(THEMES.map((t) => [t, { ...blocks.root, ...blocks[t] }]));

const resolve = (vars, value, depth = 0) =>
  depth > 10 ? value : value.replace(/var\((--[\w-]+)(?:\s*,\s*([^)]+))?\)/g, (_, name, fb) =>
    name in vars ? resolve(vars, vars[name], depth + 1) : fb ?? `var(${name})`);

/* ---------- 1. coverage ---------- */
console.log("1. coverage — var(--x) used in css/nimbus.css");
const compCss = read("css/nimbus.css");
const used = new Set();
for (const m of compCss.matchAll(/var\((--[\w-]+)(\s*,)?/g)) if (!m[2]) used.add(m[1]);
const localOnly = new Set(["--gap", "--grid-min"]); // per-instance knobs, always used with a fallback
for (const t of THEMES) {
  const missing = [...used].filter((v) => !localOnly.has(v) && !(v in themeVars[t]));
  missing.length ? fail(`${t}: undefined ${missing.join(", ")}`) : console.log(`  ✓ ${t}`);
}
const themeKeys = THEMES.map((t) => new Set(Object.keys(blocks[t] || {})));
const allThemeKeys = new Set(themeKeys.flatMap((s) => [...s]));
for (const k of allThemeKeys) {
  const where = THEMES.filter((t, i) => !themeKeys[i].has(k) && !(k in blocks.root));
  if (where.length) fail(`${k} is themed but missing in: ${where.join(", ")}`);
}

/* ---------- 2. sync with tokens.json ---------- */
console.log("2. sync — tokens.css ↔ tokens.json");
const json = JSON.parse(read("tokens/tokens.json"));
const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const norm = (v) => String(v).toLowerCase().replace(/\s+/g, "").replace(/#([0-9a-f])([0-9a-f])([0-9a-f])\b/g, "#$1$1$2$2$3$3").replace(/(^|[(,])0\./g, "$1.");
const jsonPathFor = (name) => {
  const n = name.slice(2);
  if (n === "color-scheme") return ["colorScheme"];
  if (n === "radius") return ["radius", "sm"];
  if (n.startsWith("radius-")) return ["radius", n.slice(7)];
  if (n.startsWith("shadow-")) return ["shadow", camel(n.slice(7))];
  if (n === "bg-elev") return ["color", "bgElevated"];
  if (n === "primary-bg") return ["color", "primaryGradient"];
  return ["color", camel(n)];
};
let syncOk = true;
for (const t of THEMES) {
  const jt = json.themes?.[t];
  if (!jt) { fail(`tokens.json has no theme "${t}"`); syncOk = false; continue; }
  for (const [name, value] of Object.entries(blocks[t] || {})) {
    const path = jsonPathFor(name);
    const jv = path.reduce((o, k) => (o == null ? o : o[k]), jt);
    if (jv === undefined) { fail(`${t}: ${name} missing in tokens.json (${path.join(".")})`); syncOk = false; }
    else if (norm(jv) !== norm(value)) { fail(`${t}: ${name} css=${value} json=${jv}`); syncOk = false; }
  }
}
const pkg = JSON.parse(read("package.json"));
if (json.version !== pkg.version) { fail(`tokens.json version ${json.version} ≠ package.json ${pkg.version}`); syncOk = false; }
if (syncOk) console.log("  ✓ all theme tokens match");

/* ---------- 3. contrast ---------- */
console.log("3. contrast — WCAG 2.1 AA (4.5:1 text, 3:1 large text & UI)");
const parseColor = (s) => {
  s = s.trim();
  let m = s.match(/^#([0-9a-f]{3,8})$/i);
  if (m) {
    let h = m[1];
    if (h.length <= 4) h = [...h].map((c) => c + c).join("");
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1 };
  }
  m = s.match(/^rgba?\(([^)]+)\)$/i);
  if (m) { const [r, g, b, a = 1] = m[1].split(",").map(Number); return { r, g, b, a }; }
  return null;
};
const over = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
const lum = ({ r, g, b }) => {
  const c = [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
// A gradient is only as legible as its weakest stop.
const stops = (v) => (v.startsWith("linear-gradient") ? [...v.matchAll(/#[0-9a-f]{3,8}|rgba?\([^)]+\)/gi)].map((m) => m[0]) : [v]);

// [label, fg, bg, min, what uses it]
const T = 4.5, UI = 3;
const PAIRS = [
  ...["--bg", "--bg-subtle", "--bg-elev", "--bg-muted"].flatMap((bg) => [
    ["--text-strong", bg, T], ["--text", bg, T], ["--muted", bg, T],
  ]),
  ["--text-prose", "--bg-elev", T],
  ["--text", "--bg-overlay", T], ["--muted", "--bg-overlay", T], // menus, popovers, dialogs
  ["--primary-soft-text", "--bg", T], ["--primary-soft-text", "--bg-elev", T],
  ["--primary-soft-text", "--bg-subtle", T], ["--primary-soft-text", "--primary-soft", T],
  ["--on-primary", "--primary-bg", T], ["--on-primary", "--primary-hover", T], ["--on-primary", "--primary-active", T],
  ["--btn-fg", "--btn-bg", T], ["--btn-fg", "--btn-bg-hover", T], ["--btn-fg", "--btn-bg-active", T], // buttons
  ["--btn-soft-text", "--btn-soft", T], ["--btn-soft-text", "--bg-elev", T], ["--btn-soft-text", "--bg", T],
  ["--on-danger", "--danger-bg", T],
  ...["running", "unread", "attention", "error", "paused", "done"].map((k) => [`--on-status-${k}`, `--status-${k}`, T]), // count badges, step marks
  ...["success", "warning", "danger", "info"].flatMap((k) => [[`--${k}-text`, `--${k}-soft`, T], [`--${k}-text`, "--bg-elev", T]]),
  ["--bg-elev", "--text-strong", T], // toast / tooltip
  ["--primary", "--bg-elev", UI], // focus border, switch-on, checked borders
  ["--muted", "--table-head-bg", T], ["--text-strong", "--table-head-bg", T], // table header
  ["--primary", "--primary-soft", UI], // app rail active icon
  ["--text-strong", "--bg-selected", T], ["--text", "--bg-selected", T], // selected row in the sidebar
];
// Known gaps that wait on a design decision. They print as warnings instead of failing the run;
// remove an entry once the decision lands, so a regression there fails again.
const PENDING = {
  // e.g. "dark:--on-primary:--primary-bg": "why it is accepted for now",
};
const rows = [];
for (const t of THEMES) {
  const v = themeVars[t];
  const pageBg = parseColor(resolve(v, "var(--bg)"));
  for (const [fgName, bgName, min] of PAIRS) {
    const fgRaw = resolve(v, `var(${fgName})`);
    const bgRaw = resolve(v, `var(${bgName})`);
    if (fgRaw.startsWith("var(") || bgRaw.startsWith("var(")) { fail(`${t}: cannot resolve ${fgName} on ${bgName}`); continue; }
    let worst = Infinity;
    for (const b of stops(bgRaw)) for (const f of stops(fgRaw)) {
      const bc = parseColor(b), fc = parseColor(f);
      if (!bc || !fc) continue;
      const solidBg = bc.a < 1 ? over(bc, pageBg) : bc; // translucent soft fills sit on the page
      worst = Math.min(worst, ratio(fc.a < 1 ? over(fc, solidBg) : fc, solidBg));
    }
    const ok = worst >= min;
    const pending = !ok && PENDING[`${t}:${fgName}:${bgName}`];
    rows.push({ t, fgName, bgName, worst, min, ok, pending });
    if (pending) console.log(`  ⚠ ${t}: ${fgName} on ${bgName} = ${worst.toFixed(2)} (needs ${min}) — pending: ${pending}`);
    else if (!ok) fail(`${t}: ${fgName} on ${bgName} = ${worst.toFixed(2)} (needs ${min})`);
  }
}
console.log(`  ✓ ${rows.filter((r) => r.ok).length} of ${rows.length} pairs pass`);

/* ---------- 4. units ---------- */
console.log("4. units — sizes follow the font scale (rem / tokens, not px)");
{
  const SKIP = /^(border|outline|box-shadow|text-shadow|filter|backdrop-filter|letter-spacing|text-decoration|text-underline)/;
  let bad = 0;
  const body = compCss.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@media[^{]*/g, "");
  for (const m of body.matchAll(/([a-z-]+)\s*:\s*([^;{}]+)/g)) {
    const [, prop, value] = m;
    if (prop.startsWith("--") || SKIP.test(prop)) continue;
    for (const px of value.matchAll(/(?<![\w.])(\d+(?:\.\d+)?)px/g)) {
      if (parseFloat(px[1]) > 2) { fail(`${prop}: ${value.trim()} — use rem or a token`); bad++; }
    }
  }
  if (!bad) console.log("  ✓ no px sizes above 2px outside lines and shadows");
}

if (report) {
  console.log("\n| 主题 | 前景 | 背景 | 对比度 | 要求 | 状态 |\n|---|---|---|---|---|---|");
  for (const r of rows.filter((x) => !x.ok)) console.log(`| \`${r.t}\` | \`${r.fgName}\` | \`${r.bgName}\` | ${r.worst.toFixed(2)} | ${r.min} | ${r.pending ? "待定" : "✗"} |`);
}

console.log(failures ? `\n${failures} problem(s) found.` : "\nAll checks passed.");
process.exit(failures ? 1 : 0);
