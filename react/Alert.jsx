const ICONS = { info: "ℹ", success: "✓", warning: "⚠", danger: "✕" };

/**
 * Alert — inline contextual message.
 * @param {"info"|"success"|"warning"|"danger"} tone
 * @param {string} title
 */
export default function Alert({ tone = "info", title, children, className = "", ...props }) {
  return (
    <div className={["alert", `alert-${tone}`, className].filter(Boolean).join(" ")} role="status" {...props}>
      <span className="ico" aria-hidden="true">{ICONS[tone]}</span>
      <div>
        {title && <b>{title}</b>}
        {children}
      </div>
    </div>
  );
}
