import { cloneElement, isValidElement, useId } from "react";

/** Progress bar. @param {number} value 0-100 */
export function Progress({ value = 0, color }) {
  return (
    <div className="progress">
      <div className="bar" style={{ width: `${Math.max(0, Math.min(100, value))}%`, ...(color ? { background: color } : {}) }} />
    </div>
  );
}

/** Skeleton placeholder. */
export function Skeleton({ width = "100%", height = 12, radius, style, ...props }) {
  return <div className="skeleton" style={{ width, height, ...(radius ? { borderRadius: radius } : {}), ...style }} {...props} />;
}

/**
 * Empty state.
 * @param {React.ReactNode} glyph  defaults to 📭; null or false renders no .glyph
 * @param {string} className  appended to .empty; other props go on the root element
 */
export function Empty({ glyph = "📭", title, description, action, className = "", ...props }) {
  return (
    <div className={["empty", className].filter(Boolean).join(" ")} {...props}>
      {glyph != null && glyph !== false && <div className="glyph">{glyph}</div>}
      {title && <h4>{title}</h4>}
      {description && <p>{description}</p>}
      {action}
    </div>
  );
}

/** Tooltip. @param {string} content */
export function Tooltip({ content, children }) {
  const id = useId();
  // Link the bubble to a single element child so screen readers announce it; it also opens on keyboard focus.
  const trigger = isValidElement(children)
    ? cloneElement(children, { "aria-describedby": [children.props["aria-describedby"], id].filter(Boolean).join(" ") })
    : children;
  return (
    <span className="tooltip">
      {trigger}
      <span className="bubble" role="tooltip" id={id}>{content}</span>
    </span>
  );
}

/**
 * Spinner — standalone loading indicator.
 * @param {"xs"|"sm"|"md"} size  uses --icon-{xs|sm|md} tokens (defaults to "md")
 * @param {string} label  accessible name, same as aria-label (default "加载中")
 */
export function Spinner({ size = "md", className = "", label, "aria-label": ariaLabel, ...props }) {
  return (
    <span
      role="status"
      aria-label={ariaLabel ?? label ?? "加载中"}
      className={["spinner", size !== "md" ? `spinner-${size}` : "", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
