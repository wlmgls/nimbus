/**
 * Avatar + AvatarGroup
 * @param {string} initials  fallback text when no src
 * @param {string} src       optional image
 * @param {"md"|"lg"} size
 * @param {"primary"|"success"|"warning"|"danger"|"info"|"neutral"} tone  tinted background with matching text (default primary)
 * @param {string} color     optional solid background (white text); overrides tone. Kept for back-compat.
 */
export function Avatar({ initials = "?", src, size = "md", tone = "primary", color, className = "", style, ...props }) {
  const cls = ["avatar", size === "lg" ? "avatar-lg" : "", tone && tone !== "primary" ? `avatar-${tone}` : "", className].filter(Boolean).join(" ");
  if (src) return <img className={cls} src={src} alt={initials} style={style} {...props} />;
  const solid = color ? { background: color, color: "#fff" } : null;
  return <div className={cls} style={solid ? { ...solid, ...style } : style} {...props}>{initials}</div>;
}

export function AvatarGroup({ children, className = "", ...props }) {
  return <div className={["avatar-group", className].filter(Boolean).join(" ")} {...props}>{children}</div>;
}

export default Avatar;
