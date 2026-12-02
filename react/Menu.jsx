import { useState, useRef, useEffect, useLayoutEffect } from "react";

/**
 * Menu — action dropdown, or a context menu opened at a point.
 * @param {React.ReactNode} trigger  omit for a context menu driven by `open` + `anchorPoint`
 * @param {{label?:React.ReactNode,onSelect?:()=>void,danger?:boolean,disabled?:boolean,separator?:boolean,icon?:React.ReactNode,selected?:boolean}[]} items
 * @param {"start"|"end"} align  edge of the trigger the menu lines up with
 * @param {boolean} open  controlled open state
 * @param {(open:boolean)=>void} onOpenChange
 * @param {{x:number,y:number}} anchorPoint  viewport coordinates; the menu is position: fixed and kept inside the viewport
 * @param {string} label  accessible name, rendered as aria-label on the role="menu" element
 */
export default function Menu({ trigger, items = [], align = "start", open, onOpenChange, anchorPoint, label, className = "" }) {
  const [internal, setInternal] = useState(false);
  const [pos, setPos] = useState(anchorPoint ? { left: anchorPoint.x, top: anchorPoint.y } : null);
  const ref = useRef(null);
  const menuRef = useRef(null);
  // The document listeners are attached when the menu opens; reading the ref keeps them on the latest callback.
  const onOpenChangeRef = useRef(onOpenChange);
  onOpenChangeRef.current = onOpenChange;
  const isOpen = open ?? internal;

  const setOpen = (next) => {
    if (next === isOpen) return;
    setInternal(next);
    onOpenChangeRef.current?.(next);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onEsc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onEsc);
    return () => { document.removeEventListener("click", onDoc); document.removeEventListener("keydown", onEsc); };
  }, [isOpen]);

  useLayoutEffect(() => {
    if (!isOpen || !anchorPoint) return;
    const { width, height } = menuRef.current.getBoundingClientRect();
    const left = Math.max(8, Math.min(anchorPoint.x, window.innerWidth - width - 8));
    const top = Math.max(8, Math.min(anchorPoint.y, window.innerHeight - height - 8));
    if (!pos || pos.left !== left || pos.top !== top) setPos({ left, top });
  }, [isOpen, anchorPoint?.x, anchorPoint?.y]);

  return (
    <div className={["menu-wrap", className].filter(Boolean).join(" ")} ref={ref}>
      {trigger && <span onClick={(e) => { e.stopPropagation(); setOpen(!isOpen); }}>{trigger}</span>}
      <div ref={menuRef} role="menu" aria-label={label || undefined}
        className={["menu", align === "end" && !anchorPoint && "menu-end", anchorPoint && "menu-fixed", isOpen && "open"].filter(Boolean).join(" ")}
        style={anchorPoint ? (pos ?? { left: anchorPoint.x, top: anchorPoint.y }) : undefined}>
        {items.map((it, i) =>
          it.separator ? <div key={i} className="menu-sep" /> : (
            <button key={i} type="button" role="menuitem" disabled={it.disabled}
              aria-current={it.selected ? "true" : undefined}
              className={["menu-item", it.danger && "danger", it.selected && "is-selected"].filter(Boolean).join(" ")}
              onClick={() => { it.onSelect?.(); setOpen(false); }}>
              {it.icon && <span className="menu-ic" aria-hidden="true">{it.icon}</span>}
              {it.label}
            </button>
          )
        )}
      </div>
    </div>
  );
}
