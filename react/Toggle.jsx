import { useState, useRef } from "react";

const checkClass = (variant) => ["check", variant !== "default" ? `check-${variant}` : ""].filter(Boolean).join(" ");

const checkText = (label, description) =>
  description
    ? <span className="check-text"><span className="check-label">{label}</span><span className="check-desc">{description}</span></span>
    : label;

/**
 * Checkbox
 * @param {"default"|"button"|"card"} variant  button / card: bordered, highlighted when checked
 * @param {React.ReactNode} description  secondary line under the label
 */
export function Checkbox({ label, variant = "default", description, ...props }) {
  return (
    <label className={checkClass(variant)}>
      <input type="checkbox" {...props} />
      {checkText(label, description)}
    </label>
  );
}

/**
 * Radio
 * @param {"default"|"button"|"card"} variant  button / card: bordered, highlighted when checked
 * @param {React.ReactNode} description  secondary line under the label
 */
export function Radio({ label, name, variant = "default", description, ...props }) {
  return (
    <label className={checkClass(variant)}>
      <input type="radio" name={name} {...props} />
      {checkText(label, description)}
    </label>
  );
}

let radioGroupSeq = 0;

/**
 * RadioGroup — controlled (`value`) or uncontrolled (`defaultValue`) set of Radios.
 * @param {(string|{value:any,label:React.ReactNode,description?:React.ReactNode,disabled?:boolean})[]} options
 * @param {any} value  compared with option values by ===
 * @param {(v:any)=>void} onChange  receives the option's original value
 * @param {"default"|"button"|"card"} variant
 */
export function RadioGroup({ name, options = [], value, defaultValue, onChange, variant = "default", className = "", ...props }) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  // Not useId (React peer is >=17): with SSR + hydration the server and client counters can disagree, so pass `name` there.
  const autoName = useRef(null);
  if (autoName.current === null) autoName.current = `nb-radio-${++radioGroupSeq}`;
  const groupName = name ?? autoName.current;
  return (
    <div role="radiogroup" className={["radio-group", `radio-group-${variant}`, className].filter(Boolean).join(" ")} {...props}>
      {options.map((o) => {
        const opt = typeof o === "string" ? { value: o, label: o } : o;
        return (
          <Radio key={opt.value} name={groupName} value={String(opt.value)} label={opt.label}
            checked={current === opt.value}
            onChange={() => { setInternal(opt.value); onChange?.(opt.value); }}
            variant={variant} description={opt.description} disabled={opt.disabled} />
        );
      })}
    </div>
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
