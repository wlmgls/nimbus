import { useState, useRef, useEffect } from "react";

/**
 * Menu — action dropdown.
 * @param {React.ReactNode} trigger
 * @param {{label:React.ReactNode,onSelect?:()=>void,danger?:boolean,disabled?:boolean}[]} items
 */
export default function Menu({ trigger, items = [] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onEsc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onEsc);
    return () => { document.removeEventListener("click", onDoc); document.removeEventListener("keydown", onEsc); };
  }, []);
  return (
    <div className="menu-wrap" ref={ref}>
      <span onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}>{trigger}</span>
      <div className={`menu${open ? " open" : ""}`} role="menu">
        {items.map((it, i) =>
          it.separator ? <div key={i} className="menu-sep" /> : (
            <button key={i} role="menuitem" disabled={it.disabled}
              className={`menu-item${it.danger ? " danger" : ""}`}
              onClick={() => { it.onSelect?.(); setOpen(false); }}>
              {it.label}
            </button>
          )
        )}
      </div>
    </div>
  );
}
