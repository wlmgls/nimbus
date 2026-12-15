/**
 * Text — typography primitive for titles, body copy, and captions.
 * @param {"title"|"body"|"caption"} variant
 * @param {"default"|"muted"|"strong"|"subtle"|"attention"|"success"|"danger"} tone
 * @param {"regular"|"medium"|"semibold"} weight
 * @param {React.ElementType} as  defaults to "div" for title, "span" otherwise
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
  const Tag = as || (variant === "title" ? "div" : "span");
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
