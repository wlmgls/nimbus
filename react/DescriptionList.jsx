import { Fragment } from "react";

/**
 * DescriptionList — two-column key/value list using semantic <dl><dt><dd>.
 * @param {{term:React.ReactNode,description:React.ReactNode}[]} items
 * @param {"sm"|"md"} size
 */
export default function DescriptionList({ items = [], size = "md", className = "", ...props }) {
  const cls = ["desc-list", size !== "md" ? `desc-list-${size}` : "", className].filter(Boolean).join(" ");
  return (
    <dl className={cls} {...props}>
      {items.map((item, i) => (
        <Fragment key={i}>
          <dt>{item.term}</dt>
          <dd>{item.description}</dd>
        </Fragment>
      ))}
    </dl>
  );
}
