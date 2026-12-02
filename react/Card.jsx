/** Card — container with optional header/footer. */
export default function Card({ title, headerExtra, footer, children, className = "", ...props }) {
  return (
    <div className={["card", className].filter(Boolean).join(" ")} {...props}>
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
