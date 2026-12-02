import { useState, useRef, useEffect } from "react";

/**
 * Select — custom dropdown, keyboard-navigable, replaces native <select>.
 * Keys: Enter/Space/ArrowDown open · Arrow keys move · Enter select · Esc/Tab close · Home/End jump.
 * @param {string[]} options
 * @param {string} value
 * @param {(v:string)=>void} onChange
 */
export default function Select({ options = [], value, defaultValue, onChange, placeholder = "请选择" }) {
  const [open, setOpen] = useState(false);
  const [internal, setInternal] = useState(defaultValue ?? options[0]);
  const [active, setActive] = useState(0);
  const current = value ?? internal;
  const ref = useRef(null);

  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  const pick = (opt) => { setInternal(opt); onChange?.(opt); setOpen(false); };

  const onKeyDown = (e) => {
    if (!open && (e.key === "Enter" || e.key === " " || e.key === "ArrowDown")) {
      e.preventDefault(); setOpen(true); setActive(Math.max(0, options.indexOf(current))); return;
    }
    if (!open) return;
    if (e.key === "Escape" || e.key === "Tab") { setOpen(false); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => Math.min(options.length - 1, i + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(0, i - 1)); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(options.length - 1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(options[active]); }
  };

  return (
    <div className={`select${open ? " open" : ""}`} ref={ref}>
      <button type="button" className="select-trigger" aria-haspopup="listbox" aria-expanded={open}
        onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }} onKeyDown={onKeyDown}>
        <span className="select-value">{current ?? placeholder}</span>
        <svg className="select-caret" width="12" height="12" viewBox="0 0 12 12">
          <path d="M3 4.5L6 7.5L9 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <ul className="select-menu" role="listbox">
        {options.map((opt, i) => (
          <li key={opt} role="option" aria-selected={opt === current}
            className={`select-option${opt === current ? " is-selected" : ""}`}
            style={open && i === active ? { background: "var(--bg-muted)" } : undefined}
            onMouseEnter={() => setActive(i)}
            onClick={() => pick(opt)}>
            {opt}
          </li>
        ))}
      </ul>
    </div>
  );
}
