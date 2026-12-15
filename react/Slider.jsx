import { forwardRef, useState, useId } from "react";

/**
 * Slider — styled range input. Ref lands on the native <input type="range">.
 * @param {number} value / defaultValue
 * @param {(v:number)=>void} onChange
 * @param {boolean} showValue
 * @param {React.ReactNode} error
 */
const Slider = forwardRef(function Slider({
  label,
  value,
  defaultValue = 50,
  onChange,
  showValue = true,
  min = 0,
  max = 100,
  step = 1,
  error,
  id,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}, ref) {
  const [internal, setInternal] = useState(defaultValue);
  const val = value ?? internal;
  const autoId = useId();
  const inputId = id || autoId;
  const errId = `${inputId}-err`;
  const describedBy = [error ? errId : null, ariaDescribedBy].filter(Boolean).join(" ") || undefined;
  const pct = max > min ? ((Math.min(Math.max(val, min), max) - min) / (max - min)) * 100 : 0;
  const handle = (e) => { const v = Number(e.target.value); setInternal(v); onChange?.(v); };
  return (
    <div className="slider">
      {label && <label htmlFor={inputId}>{label}</label>}
      <div className="slider-row">
        <input
          ref={ref}
          id={inputId}
          type="range"
          min={min}
          max={max}
          step={step}
          value={val}
          onChange={handle}
          aria-label={typeof label === "string" ? label : undefined}
          aria-valuenow={val}
          aria-valuemin={min}
          aria-valuemax={max}
          {...props}
          style={{ "--val": `${pct}%`, ...props.style }}
          aria-invalid={error ? true : ariaInvalid}
          aria-describedby={describedBy}
        />
        {showValue && <span className="slider-val">{val}</span>}
      </div>
      {error && <span id={errId} className="error-text">{error}</span>}
    </div>
  );
});
Slider.displayName = "Slider";
export default Slider;
