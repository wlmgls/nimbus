import { useEffect, useRef } from "react";

/**
 * Drawer — side sheet with scrim, focus trap and focus restore.
 * @param {boolean} open
 * @param {()=>void} onClose
 * @param {"right"|"left"} side
 */
export default function Drawer({ open, onClose, side = "right", title, footer, children }) {
  const panel = useRef(null);
  const prev = useRef(null);
  useEffect(() => {
    if (!open) return;
    prev.current = document.activeElement;
    const node = panel.current;
    const focusables = () => node.querySelectorAll('a[href],button:not([disabled]),textarea,input,select,[tabindex]:not([tabindex="-1"])');
    (focusables()[0] || node).focus();
    const onKey = (e) => {
      if (e.key === "Escape") { onClose?.(); return; }
      if (e.key === "Tab") {
        const els = focusables(); if (!els.length) return;
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); prev.current?.focus?.(); };
  }, [open, onClose]);

  return (
    <>
      <div className={`drawer-scrim${open ? " open" : ""}`} onClick={onClose} />
      <aside className={`drawer ${side}${open ? " open" : ""}`} role="dialog" aria-modal="true"
        aria-label={typeof title === "string" ? title : undefined} ref={panel} tabIndex={-1}>
        {title && <div className="drawer-head"><h3>{title}</h3></div>}
        <div className="drawer-body">{children}</div>
        {footer && <div className="drawer-foot">{footer}</div>}
      </aside>
    </>
  );
}
