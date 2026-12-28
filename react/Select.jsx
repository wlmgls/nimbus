import { useState, useRef, useEffect } from "react";

/**
 * Select — custom dropdown, keyboard-navigable, replaces native <select>.
 * Keys: Enter/Space/ArrowDown open · Arrow keys move (skipping disabled) · Enter select · Esc/Tab close · Home/End jump.
 * @param {(string|{value:any,label:React.ReactNode,icon?:React.ReactNode,description?:React.ReactNode,disabled?:boolean})[]} options
 * @param {any} value  compared with option values by ===
 * @param {(v:any)=>void} onChange  receives the option's original value
 * @param {"sm"|"md"} size
 */
export default function Select({ options = [], value, defaultValue, onChange, placeholder = "请选择", size = "md", className = "" }) {
  const opts = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));
  const [open, setOpen] = useState(false);
  const [internal, setInternal] = useState(defaultValue ?? opts[0]?.value);
  const [active, setActive] = useState(0);
  const current = value ?? internal;
  const sel = opts.find((o) => o.value === current);
  const ref = useRef(null);

  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  const pick = (o) => {
    if (!o || o.disabled) return;
    setInternal(o.value); onChange?.(o.value); setOpen(false);
  };

  // Nearest enabled index from `from` (exclusive) in direction `dir`; null when there is none.
  const nextEnabled = (from, dir) => {
    for (let i = from + dir; i >= 0 && i < opts.length; i += dir) if (!opts[i].disabled) return i;
    return null;
  };

  const onKeyDown = (e) => {
    if (!open && (e.key === "Enter" || e.key === " " || e.key === "ArrowDown")) {
      e.preventDefault(); setOpen(true); setActive(Math.max(0, opts.findIndex((o) => o.value === current))); return;
    }
    if (!open) return;
    // Only the list closes: a Modal or Drawer around it listens for Escape on document.
    if (e.key === "Escape") { e.stopPropagation(); setOpen(false); return; }
    if (e.key === "Tab") { setOpen(false); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => nextEnabled(i, 1) ?? i); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => nextEnabled(i, -1) ?? i); }
    else if (e.key === "Home") { e.preventDefault(); setActive((i) => nextEnabled(-1, 1) ?? i); }
    else if (e.key === "End") { e.preventDefault(); setActive((i) => nextEnabled(opts.length, -1) ?? i); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(opts[active]); }
  };

  return (
    <div className={["select", size === "sm" && "select-sm", open && "open", className].filter(Boolean).join(" ")} ref={ref}>
      <button type="button" className="select-trigger" aria-haspopup="listbox" aria-expanded={open}
        onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }} onKeyDown={onKeyDown}>
        <span className="select-value">
          {sel
            ? <>{sel.icon && <span className="select-ic" aria-hidden="true">{sel.icon}</span>}{sel.label}</>
            : current ?? placeholder}
        </span>
        <svg className="select-caret" width="12" height="12" viewBox="0 0 12 12">
          <path d="M3 4.5L6 7.5L9 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <ul className="select-menu" role="listbox">
        {opts.map((o, i) => (
          <li key={String(o.value)} role="option" aria-selected={o.value === current}
            aria-disabled={o.disabled ? "true" : undefined}
            className={["select-option", o.value === current && "is-selected", o.disabled && "is-disabled"].filter(Boolean).join(" ")}
            style={open && i === active ? { background: "var(--bg-muted)" } : undefined}
            onMouseEnter={() => { if (!o.disabled) setActive(i); }}
            onClick={() => pick(o)}>
            {o.icon && <span className="select-ic" aria-hidden="true">{o.icon}</span>}
            <span className="select-label">{o.label}</span>
            {o.description && <span className="select-desc">{o.description}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
