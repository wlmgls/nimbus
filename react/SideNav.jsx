/**
 * SideNav — vertical navigation for an app's left rail.
 * <SideNav aria-label="Main">
 *   <SideNavSection>Workspace</SideNavSection>
 *   <NavItem icon={<InboxIcon />} active count={12}>Inbox</NavItem>
 *   <NavItem href="/runs">Runs</NavItem>
 * </SideNav>
 */
export function SideNav({ children, className = "", ...props }) {
  return <nav className={["sidenav", className].filter(Boolean).join(" ")} {...props}>{children}</nav>;
}

export function SideNavSection({ children, className = "", ...props }) {
  return <div className={["sidenav-section", className].filter(Boolean).join(" ")} {...props}>{children}</div>;
}

/**
 * NavItem — renders an <a> when href is given, otherwise a <button>.
 * @param {React.ReactNode} icon   16px icon on the left
 * @param {boolean} active          current page (sets aria-current="page")
 * @param {number|string} count     right-aligned count
 */
export function NavItem({ icon, active = false, count, href, children, className = "", ...props }) {
  const cls = ["nav-item", active ? "is-active" : "", className].filter(Boolean).join(" ");
  const inner = (
    <>
      {icon}
      <span className="nav-label">{children}</span>
      {count != null && <span className="nav-count">{count}</span>}
    </>
  );
  if (href) return <a className={cls} href={href} aria-current={active ? "page" : undefined} {...props}>{inner}</a>;
  return <button type="button" className={cls} aria-current={active ? "page" : undefined} {...props}>{inner}</button>;
}

export default SideNav;
