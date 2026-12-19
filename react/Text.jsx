/**
 * Text — typography primitive. Each variant is a type role (size + line height + weight).
 * @param {"display"|"page"|"heading"|"title-lg"|"title"|"body"|"label"|"ui"|"caption"} variant
 * @param {"default"|"inherit"|"muted"|"strong"|"subtle"|"attention"|"success"|"danger"} tone  inherit: the parent's colour (default already inherits inside buttons, chips, tabs and other controls)
 * @param {"regular"|"medium"|"semibold"} weight
 * @param {React.ElementType} as  defaults to "div" for display / page / heading / title-lg / title, "span" otherwise
 * @param {boolean} truncate  single-line ellipsis
 */
export default function Text({
  variant = "body",
  tone = "default",
  weight,
  as,
  truncate = false,
  className = "",
  children,
  ...props
}) {
  const block = ["display", "page", "heading", "title-lg", "title"].includes(variant);
  const Tag = as || (block ? "div" : "span");
  const cls = [
    "text",
    `text-${variant}`,
    tone !== "default" ? `text-${tone}` : "",
    weight ? `text-${weight}` : "",
    truncate ? "text-truncate" : "",
    className,
  ].filter(Boolean).join(" ");
  return <Tag className={cls} {...props}>{children}</Tag>;
}
