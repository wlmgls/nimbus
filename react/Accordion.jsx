import { useState } from "react";

/**
 * Accordion
 * @param {{key:string,title:React.ReactNode,content:React.ReactNode}[]} items
 * @param {string[]} defaultOpen
 * @param {boolean} multiple  allow multiple panels open
 */
export default function Accordion({ items = [], defaultOpen = [], multiple = false }) {
  const [open, setOpen] = useState(new Set(defaultOpen));
  const toggle = (key) => setOpen((prev) => {
    const next = new Set(multiple ? prev : []);
    if (prev.has(key)) next.delete(key); else next.add(key);
    return next;
  });
  return (
    <div className="accordion">
      {items.map((it) => {
        const isOpen = open.has(it.key);
        return (
          <div key={it.key} className={`acc-item${isOpen ? " open" : ""}`}>
            <button className="acc-head" aria-expanded={isOpen} onClick={() => toggle(it.key)}>
              {it.title}
              <svg className="chev" width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M4.5 3L7.5 6L4.5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="acc-body" hidden={!isOpen}>{it.content}</div>
          </div>
        );
      })}
    </div>
  );
}
