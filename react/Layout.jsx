/**
 * Stack — vertical flex layout consuming spacing tokens.
 * @param {"1"|"2"|"3"|"4"|"5"|"6"|"8"|"10"|"12"} gap
 * @param {"start"|"center"|"end"|"stretch"|"baseline"} align
 * @param {"start"|"center"|"end"|"between"|"around"|"evenly"} justify
 * @param {React.ElementType} as
 */
export function Stack({ gap, align, justify, as: Tag = "div", className = "", children, ...props }) {
  const cls = [
    "stack",
    gap && `gap-${gap}`,
    align && `align-${align}`,
    justify && `justify-${justify}`,
    className,
  ].filter(Boolean).join(" ");
  return <Tag className={cls} {...props}>{children}</Tag>;
}

/**
 * Cluster — horizontal flex layout that wraps by default, consuming spacing tokens.
 * @param {"1"|"2"|"3"|"4"|"5"|"6"|"8"|"10"|"12"} gap
 * @param {"start"|"center"|"end"|"stretch"|"baseline"} align
 * @param {"start"|"center"|"end"|"between"|"around"|"evenly"} justify
 * @param {boolean} wrap
 * @param {React.ElementType} as
 */
export function Cluster({ gap, align, justify, wrap = true, as: Tag = "div", className = "", children, ...props }) {
  const cls = [
    "cluster",
    !wrap && "cluster-nowrap",
    gap && `gap-${gap}`,
    align && `align-${align}`,
    justify && `justify-${justify}`,
    className,
  ].filter(Boolean).join(" ");
  return <Tag className={cls} {...props}>{children}</Tag>;
}
