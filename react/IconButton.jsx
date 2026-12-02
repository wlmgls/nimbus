/**
 * IconButton — square or round button whose only content is an icon.
 * @param {"xs"|"sm"|"md"|"lg"} size
 * @param {"ghost"|"outline"|"primary"} variant
 * @param {"square"|"circle"} shape
 * @param {boolean} active  pressed state; renders aria-pressed only when passed
 * @param {string} label  accessible name, also shown as the native tooltip (title)
 */
export default function IconButton({ size = "md", variant = "ghost", shape = "square", active, label, type = "button", className = "", children, ...props }) {
  const cls = [
    "icon-btn",
    size !== "md" && `icon-btn-${size}`,
    variant !== "ghost" && `icon-btn-${variant}`,
    shape === "circle" && "icon-btn-circle",
    active && "active",
    className,
  ].filter(Boolean).join(" ");
  return (
    <button type={type} className={cls} aria-label={label} title={label} aria-pressed={active} {...props}>{children}</button>
  );
}
