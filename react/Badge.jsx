/**
 * Badge — status / category label.
 * @param {"neutral"|"primary"|"success"|"warning"|"danger"} tone
 * @param {boolean} dot  show a leading status dot
 */
export default function Badge({ tone = "neutral", dot = false, children, className = "", ...props }) {
  return (
    <span className={["badge", `badge-${tone}`, className].filter(Boolean).join(" ")} {...props}>
      {dot && <span className="dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
