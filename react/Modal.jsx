import { useEffect, useRef } from "react";

/**
 * Modal — accessible dialog: focus trap, focus restore on close, Esc + scrim close.
 * @param {boolean} open
 * @param {()=>void} onClose
 * @param {React.ReactNode} title
 * @param {React.ReactNode} description  one muted line under the title
 * @param {React.ReactNode} footer
 * @param {"sm"|"md"|"lg"} size  sm: confirm one thing; md: fill in or choose; lg: long content to read
 */
export default function Modal({ open, onClose, title, description, footer, size = "md", children }) {
  const dialog = useRef(null);
  const prev = useRef(null);
  useEffect(() => {
    if (!open) return;
    prev.current = document.activeElement;
    const node = dialog.current;
    const focusables = () => node.querySelectorAll('a[href],button:not([disabled]),textarea,input:not([disabled]),select,[tabindex]:not([tabindex="-1"])');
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
    return () => { document.removeEventListener("keydown", onKey); prev.current && prev.current.focus && prev.current.focus(); };
  }, [open, onClose]);

  return (
    <div className={`overlay${open ? " open" : ""}`} onClick={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div className={size !== "md" ? `modal modal-${size}` : "modal"} role="dialog" aria-modal="true"
        aria-label={typeof title === "string" ? title : undefined} ref={dialog} tabIndex={-1}>
        {title && <div className="modal-head"><h3>{title}</h3>{description && <p>{description}</p>}</div>}
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}
