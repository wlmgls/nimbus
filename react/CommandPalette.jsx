import { useState, useEffect, useRef } from "react";

/**
 * CommandPalette — ⌘K / Ctrl+K searchable command list.
 * @param {boolean} open
 * @param {()=>void} onClose
 * @param {()=>void} onOpen           if provided, ⌘K/Ctrl+K triggers it globally
 * @param {{id?:string,label:string,shortcut?:string,icon?:React.ReactNode,onRun?:()=>void}[]} commands
 * @param {string} placeholder
 */
export default function CommandPalette({ open, onClose, onOpen, commands = [], placeholder = "输入命令…" }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);

  // Optional global hotkey
  useEffect(() => {
    if (!onOpen) return;
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); onOpen(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onOpen]);

  useEffect(() => {
    if (open) { setQ(""); setActive(0); const t = setTimeout(() => inputRef.current?.focus(), 0); return () => clearTimeout(t); }
  }, [open]);

  const filtered = q ? commands.filter((c) => c.label.toLowerCase().includes(q.toLowerCase())) : commands;

  const run = (c) => { c?.onRun?.(); onClose?.(); };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => Math.min(filtered.length - 1, i + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(0, i - 1)); }
    else if (e.key === "Enter") { e.preventDefault(); run(filtered[active]); }
    else if (e.key === "Escape") { onClose?.(); }
  };

  return (
    <div className={`cmdk-overlay${open ? " open" : ""}`} onClick={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div className="cmdk" role="dialog" aria-modal="true" aria-label="命令面板">
        <input ref={inputRef} className="cmdk-input" placeholder={placeholder} value={q}
          onChange={(e) => { setQ(e.target.value); setActive(0); }} onKeyDown={onKeyDown}
          role="combobox" aria-expanded aria-controls="cmdk-list" />
        <div className="cmdk-list" id="cmdk-list" role="listbox">
          {filtered.length === 0
            ? <div className="cmdk-empty">无匹配命令</div>
            : filtered.map((c, i) => (
              <div key={c.id ?? i} role="option" aria-selected={i === active}
                className={`cmdk-item${i === active ? " active" : ""}`}
                onMouseEnter={() => setActive(i)} onClick={() => run(c)}>
                {c.icon}
                <span>{c.label}</span>
                {c.shortcut && <span className="k">{c.shortcut}</span>}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
