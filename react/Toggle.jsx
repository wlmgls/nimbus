import { useState } from "react";

/** Checkbox */
export function Checkbox({ label, ...props }) {
  return (
    <label className="check">
      <input type="checkbox" {...props} />
      {label}
    </label>
  );
}

/** Radio */
export function Radio({ label, name, ...props }) {
  return (
    <label className="check">
      <input type="radio" name={name} {...props} />
      {label}
    </label>
  );
}

/**
 * Switch — controlled or uncontrolled toggle.
 * @param {boolean} checked
 * @param {(v:boolean)=>void} onChange
 */
export function Switch({ checked, defaultChecked = false, onChange, label }) {
  const [internal, setInternal] = useState(defaultChecked);
  const on = checked ?? internal;
  const toggle = () => { const next = !on; setInternal(next); onChange?.(next); };
  return (
    <div className={`switch${on ? " on" : ""}`} role="switch" aria-checked={on} tabIndex={0}
      onClick={toggle} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } }}>
      <span className="track"><span className="thumb" /></span>
      {label}
    </div>
  );
}

export default Switch;
