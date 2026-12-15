/**
 * SettingRow — title + description on the left, a control on the right.
 * Stack several inside a Card (or any container); rows divide themselves.
 * <SettingRow title="自动合并" description="检查通过后自动合并 PR"><Toggle /></SettingRow>
 */
export default function SettingRow({ title, description, children, className = "", ...props }) {
  return (
    <div className={["setting-row", className].filter(Boolean).join(" ")} {...props}>
      <div className="setting-row-main">
        <div className="setting-row-title">{title}</div>
        {description && <div className="setting-row-desc">{description}</div>}
      </div>
      {children != null && <div className="setting-row-control">{children}</div>}
    </div>
  );
}
