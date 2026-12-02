import { useState } from "react";

/**
 * Slider — styled range input.
 * @param {number} value / defaultValue
 * @param {(v:number)=>void} onChange
 * @param {boolean} showValue
 */
export default function Slider({ label, value, defaultValue = 50, onChange, showValue = true, min = 0, max = 100, step = 1, ...props }) {
  const [internal, setInternal] = useState(defaultValue);
  const val = value ?? internal;
  const handle = (e) => { const v = Number(e.target.value); setInternal(v); onChange?.(v); };
  return (
    <div className="slider">
      {label && <label style={{ fontSize: "var(--fs-sm)", fontWeight: "var(--fw-medium)", color: "var(--text-strong)" }}>{label}</label>}
      <div className="slider-row">
        <input type="range" min={min} max={max} step={step} value={val} onChange={handle}
          aria-label={label} aria-valuenow={val} aria-valuemin={min} aria-valuemax={max} {...props} />
        {showValue && <span className="slider-val">{val}</span>}
      </div>
    </div>
  );
}
