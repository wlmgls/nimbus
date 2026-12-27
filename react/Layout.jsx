import { createContext, useContext } from "react";
import { IconSizeContext } from "./Icon.jsx";
import StatusDot from "./StatusDot.jsx";

/** True inside AppShell railLabels: rail items show their label under the icon. */
export const RailLabelsContext = createContext(false);

/**
 * Stack — vertical flex layout consuming spacing tokens.
 * @param {"1"|"2"|"3"|"4"|"5"|"6"|"8"|"10"|"12"} gap
 * @param {"start"|"center"|"end"|"stretch"|"baseline"} align
 * @param {"start"|"center"|"end"|"between"|"around"|"evenly"} justify
 * @param {React.ElementType} as
 */
export function Stack({ gap, align, justify, as: Tag = "div", className = "", children, ...props }) {
  const cls = [
    "stack",
    gap && `gap-${gap}`,
    align && `align-${align}`,
    justify && `justify-${justify}`,
    className,
  ].filter(Boolean).join(" ");
  return <Tag className={cls} {...props}>{children}</Tag>;
}

/**
 * Cluster — horizontal flex layout that wraps by default, consuming spacing tokens.
 * @param {"1"|"2"|"3"|"4"|"5"|"6"|"8"|"10"|"12"} gap
 * @param {"start"|"center"|"end"|"stretch"|"baseline"} align
 * @param {"start"|"center"|"end"|"between"|"around"|"evenly"} justify
 * @param {boolean} wrap
 * @param {React.ElementType} as
 */
export function Cluster({ gap, align, justify, wrap = true, as: Tag = "div", className = "", children, ...props }) {
  const cls = [
    "cluster",
    !wrap && "cluster-nowrap",
    gap && `gap-${gap}`,
    align && `align-${align}`,
    justify && `justify-${justify}`,
    className,
  ].filter(Boolean).join(" ");
  return <Tag className={cls} {...props}>{children}</Tag>;
}

const cx = (...c) => c.filter(Boolean).join(" ");

/**
 * AppShell — window layout: icon rail on the page background; sidebar and main share one white panel.
 * @param {"panel"|"split"} layout  panel (default): sidebar + main in one framed panel with a hairline
 *                                  between them; split: sidebar on the page background, main alone is a card
 * @param {React.ReactNode} rail     icon column on the far left (use AppRailItem)
 * @param {React.ReactNode} sidebar  list column between the rail and the main card
 * @param {React.ReactNode} header   optional title bar at the top of the main card
 * @param {"md"|"lg"} railSize       "lg" = big rail: fixed 80px wide, 52px buttons, 32px icons (24-grid art), sized for the macOS 26 window buttons (60px)
 * @param {boolean} railLabels      big rail only: every AppRailItem shows its label under the icon (72 × 56 buttons 8px apart, 26px icons, 12px text)
 */
export function AppShell({ rail, sidebar, header, layout = "panel", railSize = "md", railLabels = false, className = "", children, ...props }) {
  const labels = railSize === "lg" && railLabels;
  return (
    <div className={cx("app-shell", layout === "split" && "app-shell-split", className)} {...props}>
      {rail != null && (
        <nav className={cx("app-rail", railSize === "lg" && "app-rail-lg", labels && "app-rail-labels")}>
          <RailLabelsContext.Provider value={labels}>
            {railSize === "lg" ? <IconSizeContext.Provider value="xl">{rail}</IconSizeContext.Provider> : rail}
          </RailLabelsContext.Provider>
        </nav>
      )}
      {sidebar != null && <aside className="app-sidebar">{sidebar}</aside>}
      <main className="app-main">
        {header != null && <header className="app-head">{header}</header>}
        <div className="app-body">{children}</div>
      </main>
    </div>
  );
}

/**
 * AppRailItem — square icon button for the AppShell rail.
 * @param {boolean} active  current section (primary-soft fill, primary icon)
 * @param {string} label    accessible name and tooltip; also the text under the icon when labels are on
 * @param {boolean} showLabel  show the label under the icon (big rail only); defaults to AppShell railLabels
 * @param {React.ReactNode} badge  count badge on the icon's top right corner (e.g. unread count); hidden when null, false or 0
 * @param {"unread"|"running"|"attention"|"error"|"paused"|"done"} badgeTone  badge colour, default unread
 * @param {boolean} busy  spinner in the badge's place while something behind this entry is running; a shown badge wins
 */
export function AppRailItem({ active = false, label, showLabel, badge, badgeTone = "unread", busy = false, as: Tag = "button", className = "", children, ...props }) {
  const railLabels = useContext(RailLabelsContext);
  const withLabel = showLabel ?? railLabels;
  const hasBadge = badge != null && badge !== false && badge !== 0;
  const extra = Tag === "button" ? { type: "button" } : {};
  const showBusy = busy && !hasBadge;
  const wrap = withLabel || hasBadge || showBusy;
  return (
    <Tag className={cx("app-rail-item", active && "is-active", withLabel && "has-label", className)} aria-label={label} title={label}
      aria-current={active ? "page" : undefined} {...extra} {...props}>
      {wrap ? (
        <span className={cx("app-rail-icon", showBusy && "is-busy")}>
          {children}
          {hasBadge && <span className={cx("count-badge", badgeTone !== "unread" && `count-badge-${badgeTone}`)} aria-hidden="true">{badge}</span>}
          {showBusy && <span className="app-rail-busy" aria-hidden="true"><StatusDot status="running" variant="spin" /></span>}
        </span>
      ) : children}
      {withLabel && <span className="app-rail-label" aria-hidden="true">{label}</span>}
    </Tag>
  );
}

/** AppRailSpacer — pushes the rail items after it to the bottom (e.g. settings, avatar). */
export function AppRailSpacer() {
  return <div className="app-rail-spacer" aria-hidden="true" />;
}
