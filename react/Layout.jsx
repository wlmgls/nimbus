import { IconSizeContext } from "./Icon.jsx";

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
 */
export function AppShell({ rail, sidebar, header, layout = "panel", railSize = "md", className = "", children, ...props }) {
  return (
    <div className={cx("app-shell", layout === "split" && "app-shell-split", className)} {...props}>
      {rail != null && (
        <nav className={cx("app-rail", railSize === "lg" && "app-rail-lg")}>
          {railSize === "lg" ? <IconSizeContext.Provider value="xl">{rail}</IconSizeContext.Provider> : rail}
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
 * @param {string} label    accessible name and tooltip
 */
export function AppRailItem({ active = false, label, as: Tag = "button", className = "", children, ...props }) {
  const extra = Tag === "button" ? { type: "button" } : {};
  return (
    <Tag className={cx("app-rail-item", active && "is-active", className)} aria-label={label} title={label}
      aria-current={active ? "page" : undefined} {...extra} {...props}>
      {children}
    </Tag>
  );
}

/** AppRailSpacer — pushes the rail items after it to the bottom (e.g. settings, avatar). */
export function AppRailSpacer() {
  return <div className="app-rail-spacer" aria-hidden="true" />;
}
