const ICONS = { info: "ℹ", success: "✓", warning: "⚠", danger: "✕" };

/**
 * Alert — inline contextual message.
 * @param {"info"|"success"|"warning"|"danger"|"neutral"} tone  neutral has no default glyph
 * @param {string} title
 * @param {"md"|"sm"} size
 * @param {React.ReactNode|false} icon  omitted: tone glyph · false: no icon · node: replaces the glyph
 * @param {React.ReactNode} action  trailing slot, pushed to the right
 * @param {boolean} elevated  adds the popover shadow (.alert-elevated), for alerts floating over content
 */
export default function Alert({ tone = "info", title, size = "md", icon, action, elevated = false, children, className = "", ...props }) {
  const glyph = icon ?? ICONS[tone];
  return (
    <div className={["alert", `alert-${tone}`, size !== "md" ? `alert-${size}` : "", elevated && "alert-elevated", className].filter(Boolean).join(" ")} role="status" {...props}>
      {icon !== false && glyph != null && <span className="ico" aria-hidden="true">{glyph}</span>}
      <div className="alert-body">
        {title && <b>{title}</b>}
        {children}
      </div>
      {action && <div className="alert-action">{action}</div>}
    </div>
  );
}
