const ICONS = { info: "ℹ", success: "✓", warning: "⚠", danger: "✕" };

/**
 * Alert — inline contextual message.
 * @param {"info"|"success"|"warning"|"danger"} tone
 * @param {string} title
 * @param {"md"|"sm"} size
 * @param {React.ReactNode|false} icon  omitted: tone glyph · false: no icon · node: replaces the glyph
 * @param {React.ReactNode} action  trailing slot, pushed to the right
 */
export default function Alert({ tone = "info", title, size = "md", icon, action, children, className = "", ...props }) {
  return (
    <div className={["alert", `alert-${tone}`, size !== "md" ? `alert-${size}` : "", className].filter(Boolean).join(" ")} role="status" {...props}>
      {icon !== false && <span className="ico" aria-hidden="true">{icon ?? ICONS[tone]}</span>}
      <div>
        {title && <b>{title}</b>}
        {children}
      </div>
      {action && <div className="alert-action">{action}</div>}
    </div>
  );
}
