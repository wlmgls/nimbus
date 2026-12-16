/**
 * Card — container with optional header/footer.
 * @param {"default"|"flat"} variant  flat: no shadow, compact header/footer
 * @param {"default"|"attention"|"danger"} tone  border accent only, keeps card background
 * @param {React.ReactNode} actions  rendered as the card's first child, outside .card-body; pass a <CardActions>
 */
export default function Card({ title, headerExtra, footer, actions, variant = "default", tone = "default", children, className = "", ...props }) {
  return (
    <div className={["card", variant !== "default" ? `card-${variant}` : "", tone !== "default" ? `card-${tone}` : "", className].filter(Boolean).join(" ")} {...props}>
      {actions}
      {(title || headerExtra) && (
        <div className="card-head">
          {title ? <h4>{title}</h4> : <span />}
          {headerExtra}
        </div>
      )}
      <div className="card-body">{children}</div>
      {footer && <div className="card-foot">{footer}</div>}
    </div>
  );
}
