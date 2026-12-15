/**
 * Divider — 1px hairline separator, horizontal or vertical.
 * @param {"horizontal"|"vertical"} orientation
 */
export default function Divider({ orientation = "horizontal", className = "", ...props }) {
  const isVertical = orientation === "vertical";
  const cls = ["divider", isVertical ? "divider-vertical" : "divider-horizontal", className].filter(Boolean).join(" ");
  if (isVertical) {
    return <div role="separator" aria-orientation="vertical" className={cls} {...props} />;
  }
  return <hr role="separator" aria-orientation="horizontal" className={cls} {...props} />;
}
