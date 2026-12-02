/**
 * Hint — small explanatory line, optionally with an icon.
 * @param {React.ReactNode} icon  rendered aria-hidden before the text
 * @param {"default"|"warning"|"danger"|"success"} tone
 */
export default function Hint({ icon, tone = "default", children, className = "", ...props }) {
  const cls = ["hint", tone !== "default" && `hint-${tone}`, className].filter(Boolean).join(" ");
  return (
    <p className={cls} {...props}>
      {icon && <span className="hint-ic" aria-hidden="true">{icon}</span>}
      {/* .hint is flex: wrapping keeps inline children (and the spaces between them) in one item */}
      <span className="hint-text">{children}</span>
    </p>
  );
}
