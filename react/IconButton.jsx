import { forwardRef } from "react";

/**
 * IconButton — round (default) or rounded-square button whose only content is an icon. Ref lands on the native <button>.
 * @param {"xs"|"sm"|"md"|"lg"} size
 * @param {"ghost"|"outline"|"primary"} variant
 * @param {"default"|"inverse"} tone  inverse: light foreground for dark scrims/overlays
 * @param {"circle"|"square"} shape  circle (default) matches the pill buttons; square uses --radius
 * @param {boolean} active  pressed state; renders aria-pressed only when passed
 * @param {string} label  accessible name, also shown as the native tooltip (title)
 */
const IconButton = forwardRef(function IconButton({ size = "md", variant = "ghost", tone = "default", shape = "circle", active, label, type = "button", className = "", children, ...props }, ref) {
  const cls = [
    "icon-btn",
    size !== "md" && `icon-btn-${size}`,
    variant !== "ghost" && `icon-btn-${variant}`,
    tone !== "default" && `icon-btn-${tone}`,
    shape === "square" && "icon-btn-square",
    active && "active",
    className,
  ].filter(Boolean).join(" ");
  return (
    <button ref={ref} type={type} className={cls} aria-label={label} title={label} aria-pressed={active} {...props}>{children}</button>
  );
});
IconButton.displayName = "IconButton";
export default IconButton;
