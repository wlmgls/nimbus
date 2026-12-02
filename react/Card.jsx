/**
 * Card — container with optional header/footer.
 * @param {"default"|"flat"} variant  flat: no shadow, larger radius, compact header/footer
 */
export default function Card({ title, headerExtra, footer, variant = "default", children, className = "", ...props }) {
  return (
    <div className={["card", variant !== "default" ? `card-${variant}` : "", className].filter(Boolean).join(" ")} {...props}>
      {(title || headerExtra) && (
        <div className="card-head">
          <h4>{title}</h4>
          {headerExtra}
        </div>
      )}
      <div className="card-body">{children}</div>
      {footer && <div className="card-foot">{footer}</div>}
    </div>
  );
}
