import Icon from "./Icon.jsx";

/**
 * Chip — compact pill for filters, tags and removable selections.
 * @param {React.ReactNode} icon  leading icon (aria-hidden)
 * @param {React.ReactNode} meta  secondary text after the label (size, count); does not shrink, the label ellipsizes first
 * @param {"primary"|"success"|"warning"|"danger"|"info"} tone
 * @param {boolean} selected  with onClick: aria-pressed, rendered only when passed
 * @param {Function} onClick  makes the chip body a button
 * @param {Function} onRemove  adds a remove button labelled removeLabel
 * @param {string} removeLabel
 * @param {Record<string, unknown>} removeProps  spread onto the remove button first; its type, className, aria-label, disabled and onClick stay the component's
 * @param {boolean} disabled
 * @param {"sm"|"md"} size
 */
export default function Chip({ icon, meta, tone, selected, onClick, onRemove, removeLabel = "移除", removeProps, disabled = false, size = "md", className = "", children, ...props }) {
  const cls = [
    "chip",
    size === "sm" && "chip-sm",
    tone && `chip-${tone}`,
    selected && "is-selected",
    onClick && "is-clickable",
    disabled && "is-disabled",
    className,
  ].filter(Boolean).join(" ");
  const content = (
    <>
      {icon && <span className="chip-ic" aria-hidden="true">{icon}</span>}
      <span className="chip-label">{children}</span>
      {meta != null && <span className="chip-meta">{meta}</span>}
    </>
  );
  return (
    <span className={cls} {...props}>
      {onClick ? (
        <button type="button" className="chip-main" onClick={onClick} disabled={disabled} aria-pressed={selected}>{content}</button>
      ) : (
        <span className="chip-main">{content}</span>
      )}
      {onRemove && (
        <button {...removeProps} type="button" className="chip-remove" aria-label={removeLabel} disabled={disabled} onClick={onRemove}>
          <Icon name="close" className="icon-sm" />
        </button>
      )}
    </span>
  );
}
