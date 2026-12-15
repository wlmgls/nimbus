import { useState, useId } from "react";

/**
 * Slider — styled range input.
 * @param {number} value / defaultValue
 * @param {(v:number)=>void} onChange
 * @param {boolean} showValue
 * @param {React.ReactNode} error
 */
export default function Slider({ label, value, defaultValue = 50, onChange, showValue = true, min = 0, max = 100, step = 1, error, id, ...props }) {
  const [internal, setInternal] = useState(defaultValue);
  const val = value ?? internal;
  const autoId = useId();
  const inputId = id || autoId;
  const errId = `${inputId}-err`;
  const handle = (e) => { const v = Number(e.target.value); setInternal(v); onChange?.(v); };
  return (
    <div className="slider">
      {label && <label htmlFor={inputId}>{label}</label>}
      <div className="slider-row">
        <input id={inputId} type="range" min={min} max={max} step={step} value={val} onChange={handle}
          aria-label={typeof label === "string" ? label : undefined} aria-valuenow={val} aria-valuemin={min} aria-valuemax={max}
          aria-invalid={error ? true : undefined} aria-describedby={error ? errId : undefined} {...props} />
        {showValue && <span className="slider-val">{val}</span>}
      </div>
      {error && <span id={errId} className="error-text">{error}</span>}
    </div>
  );
}
