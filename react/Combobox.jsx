import { useState, useRef, useEffect } from "react";

/**
 * Combobox — text input with a filterable dropdown (autocomplete).
 * @param {string[]} options
 * @param {string} value / defaultValue
 * @param {(v:string)=>void} onChange
 * @param {string} placeholder
 */
export default function Combobox({ options = [], value, defaultValue = "", onChange, placeholder = "输入以搜索…" }) {
  const [query, setQuery] = useState(value ?? defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const q = value ?? query;

  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  const filtered = q ? options.filter((o) => o.toLowerCase().includes(q.toLowerCase())) : options;

  const commit = (val) => { setQuery(val); onChange?.(val); setOpen(false); };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((i) => Math.min(filtered.length - 1, i + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(0, i - 1)); }
    else if (e.key === "Enter" && open && filtered[active]) { e.preventDefault(); commit(filtered[active]); }
    else if (e.key === "Escape" && open) { e.stopPropagation(); setOpen(false); }
  };

  const highlight = (label) => {
    if (!q) return label;
    const i = label.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return label;
    return (<>{label.slice(0, i)}<span className="match">{label.slice(i, i + q.length)}</span>{label.slice(i + q.length)}</>);
  };

  return (
    <div className={`combobox${open ? " open" : ""}`} ref={ref}>
      <input className="input" role="combobox" aria-expanded={open} aria-autocomplete="list"
        value={q} placeholder={placeholder}
        onChange={(e) => { setQuery(e.target.value); onChange?.(e.target.value); setOpen(true); setActive(0); }}
        onFocus={() => setOpen(true)} onKeyDown={onKeyDown} />
      <ul className="combobox-menu" role="listbox">
        {filtered.length === 0
          ? <li className="combobox-empty">无匹配项</li>
          : filtered.map((opt, i) => (
            <li key={opt} role="option" aria-selected={i === active}
              className={`combobox-option${i === active ? " active" : ""}`}
              onMouseEnter={() => setActive(i)} onMouseDown={(e) => { e.preventDefault(); commit(opt); }}>
              {highlight(opt)}
            </li>
          ))}
      </ul>
    </div>
  );
}
