import { useState } from "react";

/**
 * Tabs
 * @param {{key:string,label:string,content:React.ReactNode}[]} items
 * @param {string} defaultActive
 */
export default function Tabs({ items = [], defaultActive }) {
  const [active, setActive] = useState(defaultActive ?? items[0]?.key);
  return (
    <div>
      <div className="tabs" role="tablist">
        {items.map((it) => (
          <div key={it.key} role="tab" aria-selected={active === it.key}
            tabIndex={0}
            className={`tab${active === it.key ? " active" : ""}`}
            onClick={() => setActive(it.key)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(it.key); } }}>
            {it.label}
          </div>
        ))}
      </div>
      {items.map((it) => (
        <div key={it.key} className="tab-panel" role="tabpanel" hidden={active !== it.key}>
          {it.content}
        </div>
      ))}
    </div>
  );
}
