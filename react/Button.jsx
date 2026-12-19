import { forwardRef } from "react";

/**
 * Button — ref lands on the native <button>.
 * @param {"primary"|"accent"|"secondary"|"ghost"|"danger"|"danger-quiet"} variant  primary: theme colour fill (--primary-bg); secondary: theme soft tint; accent: theme colour outline; ghost: theme colour text; danger: solid red (confirm dialogs); danger-quiet: red text and edge (toolbars, rows)
 * @param {"default"|"inverse"} tone  inverse: light foreground for dark scrims/overlays
 * @param {"sm"|"md"|"lg"} size
 * @param {boolean} loading
 * @param {"button"|"submit"|"reset"} type  defaults to "button" so it never submits a form by accident
 */
const Button = forwardRef(function Button({
  variant = "primary",
  tone = "default",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...props
}, ref) {
  const cls = [
    "btn",
    `btn-${variant}`,
    tone !== "default" ? `btn-${tone}` : "",
    size !== "md" ? `btn-${size}` : "",
    className,
  ].filter(Boolean).join(" ");
  return (
    <button ref={ref} type={type} className={cls} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
      {loading && <span className="spinner" aria-hidden="true" />}
      {children}
    </button>
  );
});
Button.displayName = "Button";
export default Button;
