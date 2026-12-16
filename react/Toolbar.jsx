import { forwardRef } from "react";

const FOCUSABLE = 'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])';

// Left / Right (and Up / Down), Home and End move focus between the toolbar's controls.
// Every control stays in the Tab order, so Tab still reaches each one.
function onArrowKeys(e) {
  const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
  if (!keys.includes(e.key)) return;
  const items = Array.from(e.currentTarget.querySelectorAll(FOCUSABLE));
  const i = items.indexOf(document.activeElement);
  if (i < 0 || items.length < 2) return;
  const last = items.length - 1;
  const next =
    e.key === "Home" ? 0 :
    e.key === "End" ? last :
    e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i === 0 ? last : i - 1) :
    (i === last ? 0 : i + 1);
  e.preventDefault();
  items[next].focus();
}

/**
 * Toolbar — a row of controls with role="toolbar".
 * @param {string} label  accessible name (aria-label)
 * @param {"start"|"end"} align  where the controls sit
 * @param {"1"|"2"|"3"} gap  space between controls (--sp-*), default 1
 */
export const Toolbar = forwardRef(function Toolbar({ label, align = "start", gap, className = "", onKeyDown, children, ...props }, ref) {
  const cls = ["toolbar", align === "end" && "toolbar-end", gap && `gap-${gap}`, className].filter(Boolean).join(" ");
  return (
    <div ref={ref} role="toolbar" aria-label={label} className={cls}
      onKeyDown={(e) => { onKeyDown?.(e); if (!e.defaultPrevented) onArrowKeys(e); }} {...props}>
      {children}
    </div>
  );
});
Toolbar.displayName = "Toolbar";

/**
 * CardActions — a toolbar that floats over the top edge of a card, table or figure and fades in on hover or keyboard focus.
 * Put it as the first child of .card, .table-wrap or any element with .card-actions-host.
 * @param {string} label  accessible name (aria-label), default "Card actions"
 * @param {"auto"|"elev"|"page"|"table"} surface  background it fades from: auto follows the host
 *        (.card → --bg-elev, .table-wrap → --table-head-bg), page → --bg for content with no frame
 * @param {string} bg  any CSS colour for the fade, e.g. "#fff" for a white SVG; wins over surface
 * @param {string} radius  outer radius of the host, default var(--radius-lg); the bar uses radius − 1px
 * @param {string} theme  a nimbus theme for the bar alone, e.g. "light" over a white SVG in any app theme:
 *        the fade comes from that theme's --bg-elev and the buttons take its colours
 * @param {"card"|"corner"|"none"} reveal  what shows it: "card" (default) hovering anywhere on the host;
 *        "corner" only hovering the buttons' top right corner, with a small rounded fill behind the buttons;
 *        "none" never on hover, only with visible or keyboard focus
 * @param {boolean} visible  keep it shown (e.g. while a menu opened from it is open)
 */
export const CardActions = forwardRef(function CardActions({ label = "Card actions", surface = "auto", reveal = "card", bg, radius, theme, visible, className = "", style, children, ...props }, ref) {
  const cls = [
    "card-actions",
    surface !== "auto" && `card-actions-${surface}`,
    (reveal === "corner" || reveal === "none") && `card-actions-${reveal}`,
    visible && "is-visible",
    className,
  ].filter(Boolean).join(" ");
  const vars = { ...(bg && { "--card-actions-bg": bg }), ...(radius && { "--card-actions-radius": radius }), ...style };
  return (
    <Toolbar ref={ref} label={label} align="end" className={cls} style={vars} data-theme={theme} {...props}>
      {children}
    </Toolbar>
  );
});
CardActions.displayName = "CardActions";

export default Toolbar;
