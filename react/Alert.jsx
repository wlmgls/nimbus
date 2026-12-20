const ICONS = { info: "ℹ", success: "✓", warning: "⚠", danger: "✕" };

/**
 * Alert — inline contextual message.
 * @param {"info"|"success"|"warning"|"danger"|"neutral"} tone  neutral has no default glyph
 * @param {string} title
 * @param {"md"|"sm"} size
 * @param {React.ReactNode|false} icon  omitted: tone glyph · false: no icon · node: replaces the glyph
 * @param {React.ReactNode} action  trailing slot, pushed to the right
 * @param {boolean} elevated  adds the popover shadow (.alert-elevated), for alerts floating over content; the surface is always solid
 * @param {"rect"|"pill"} shape  pill (.alert-pill): one line, chip height, sizes to its content, body ends in an ellipsis; size is ignored
 * @param {string} bodyTitle  native tooltip on the body (pill: defaults to the text when children is a string)
 */
export default function Alert({ tone = "info", title, size = "md", shape = "rect", icon, action, elevated = false, bodyTitle, children, className = "", ...props }) {
  const glyph = icon ?? ICONS[tone];
  const pill = shape === "pill";
  const tip = bodyTitle ?? (pill && typeof children === "string" ? children : undefined);
  return (
    <div className={["alert", `alert-${tone}`, pill ? "alert-pill" : size !== "md" ? `alert-${size}` : "", elevated && "alert-elevated", className].filter(Boolean).join(" ")} role="status" {...props}>
      {icon !== false && glyph != null && <span className="ico" aria-hidden="true">{glyph}</span>}
      <div className="alert-body" title={tip}>
        {title && <b>{title}</b>}
        {children}
      </div>
      {action && <div className="alert-action">{action}</div>}
    </div>
  );
}
