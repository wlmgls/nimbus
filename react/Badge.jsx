/**
 * Badge — status / category label.
 * @param {"neutral"|"primary"|"success"|"warning"|"danger"|"info"} tone
 * @param {boolean} dot  show a leading status dot
 * @param {"pill"|"rect"} shape
 * @param {"md"|"sm"} size
 * @param {React.ReactNode} icon  leading icon, rendered after the dot
 */
export default function Badge({ tone = "neutral", dot = false, shape = "pill", size = "md", icon, children, className = "", ...props }) {
  const cls = [
    "badge",
    `badge-${tone}`,
    shape !== "pill" ? `badge-${shape}` : "",
    size !== "md" ? `badge-${size}` : "",
    className,
  ].filter(Boolean).join(" ");
  return (
    <span className={cls} {...props}>
      {dot && <span className="dot" aria-hidden="true" />}
      {icon && <span className="badge-ic" aria-hidden="true">{icon}</span>}
      {children}
    </span>
  );
}
