/**
 * Avatar + AvatarGroup
 * @param {string} initials  fallback text when no src
 * @param {string} src       optional image
 * @param {"md"|"lg"} size
 * @param {string} color     background color (for initials)
 */
export function Avatar({ initials = "?", src, size = "md", color = "var(--primary-bg)", className = "", ...props }) {
  const cls = ["avatar", size === "lg" ? "avatar-lg" : "", className].filter(Boolean).join(" ");
  if (src) return <img className={cls} src={src} alt={initials} {...props} />;
  return <div className={cls} style={{ background: color }} {...props}>{initials}</div>;
}

export function AvatarGroup({ children, className = "", ...props }) {
  return <div className={["avatar-group", className].filter(Boolean).join(" ")} {...props}>{children}</div>;
}

export default Avatar;
