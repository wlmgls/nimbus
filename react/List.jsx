/**
 * ListItem — one row of a list: leading slot, title + description, trailing slot, hover actions.
 * leading / children / description / trailing must be non-interactive; put buttons in `actions`.
 * @param {React.ReactNode} leading  icon / avatar before the title
 * @param {React.ReactNode} description  secondary line under the title
 * @param {React.ReactNode} trailing  meta on the right (time, count); hidden while actions show
 * @param {React.ReactNode} actions  buttons shown on hover / focus, in the same cell as trailing
 * @param {boolean} selected
 * @param {boolean} disabled  also hides actions
 * @param {Function} onClick  makes the row a button (whole row clickable)
 * @param {"div"|"li"} as  tag of the root element
 * @param {Record<string, unknown>} mainProps  spread onto .list-item-main (button or div) first; the component's own props win
 */
export function ListItem({ as = "div", mainProps, leading, children, description, trailing, actions, selected = false, disabled = false, onClick, className = "", ...props }) {
  const showActions = actions && !disabled;
  const cls = [
    "list-item",
    onClick && "is-clickable",
    selected && "is-selected",
    disabled && "is-disabled",
    showActions && "has-actions",
    className,
  ].filter(Boolean).join(" ");
  const content = (
    <>
      {leading && <span className="list-item-leading">{leading}</span>}
      <span className="list-item-body">
        <span className="list-item-title">{children}</span>
        {description && <span className="list-item-desc">{description}</span>}
      </span>
    </>
  );
  const current = selected ? "true" : undefined;
  const Root = as;
  return (
    <Root className={cls} {...props}>
      {onClick ? (
        <button {...mainProps} type="button" className="list-item-main" onClick={onClick} disabled={disabled} aria-current={current}>{content}</button>
      ) : (
        <div {...mainProps} className="list-item-main" aria-current={current}>{content}</div>
      )}
      {(trailing || showActions) && (
        <span className="list-item-end">
          {trailing && <span className="list-item-trailing">{trailing}</span>}
          {showActions && <span className="list-item-actions">{actions}</span>}
        </span>
      )}
    </Root>
  );
}

/**
 * SectionLabel — small heading above a group of list items.
 * @param {React.ReactNode} count  rendered whenever not null/undefined (0 included)
 * @param {React.ReactNode} actions  shown on hover / focus, right-aligned
 */
export function SectionLabel({ children, count, actions, className = "", ...props }) {
  return (
    <div className={["section-label", className].filter(Boolean).join(" ")} {...props}>
      <span className="section-label-text">{children}</span>
      {count != null && <span className="section-label-count">{count}</span>}
      {actions && <span className="section-label-actions">{actions}</span>}
    </div>
  );
}
