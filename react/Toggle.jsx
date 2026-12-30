import { forwardRef, useState, useId } from "react";

const checkClass = (variant, error) => [
  "check",
  variant !== "default" ? `check-${variant}` : "",
  error ? "is-error" : "",
].filter(Boolean).join(" ");

const checkText = (label, description) =>
  description
    ? <span className="check-text"><span className="check-label">{label}</span><span className="check-desc">{description}</span></span>
    : label;

/**
 * Checkbox
 * @param {"default"|"button"|"card"} variant  button / card: bordered, highlighted when checked
 * @param {React.ReactNode} description  secondary line under the label
 * @param {React.ReactNode} error  error message below the control
 */
export const Checkbox = forwardRef(function Checkbox({
  label,
  variant = "default",
  description,
  error,
  id,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}, ref) {
  const autoId = useId();
  const inputId = id || autoId;
  const errId = `${inputId}-err`;
  const describedBy = [error ? errId : null, ariaDescribedBy].filter(Boolean).join(" ") || undefined;
  const control = (
    <label className={checkClass(variant, error)}>
      <input
        ref={ref}
        id={inputId}
        type="checkbox"
        {...props}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={describedBy}
      />
      {checkText(label, description)}
    </label>
  );
  if (!error) return control;
  return (
    <div className="field">
      {control}
      <span id={errId} className="error-text">{error}</span>
    </div>
  );
});
Checkbox.displayName = "Checkbox";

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

/**
 * RadioGroup — controlled (`value`) or uncontrolled (`defaultValue`) set of Radios.
 * @param {React.ReactNode} label  group label
 * @param {(string|{value:any,label:React.ReactNode,description?:React.ReactNode,disabled?:boolean})[]} options
 * @param {any} value  compared with option values by ===
 * @param {(v:any)=>void} onChange  receives the option's original value
 * @param {"default"|"button"|"card"} variant
 * @param {"vertical"|"horizontal"} direction  defaults to "vertical" for default, "horizontal" for button/card
 * @param {React.ReactNode} error
 */
export const RadioGroup = forwardRef(function RadioGroup({
  name,
  label,
  options = [],
  value,
  defaultValue,
  onChange,
  variant = "default",
  direction,
  error,
  disabled = false,
  className = "",
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}, ref) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const autoId = useId();
  const groupName = name ?? `nb-radio-${autoId}`;
  const labelId = `${autoId}-label`;
  const errId = `${autoId}-err`;
  const dir = direction ?? (variant === "default" ? "vertical" : "horizontal");
  const describedBy = [error ? errId : null, ariaDescribedBy].filter(Boolean).join(" ") || undefined;
  const group = (
    <div
      ref={ref}
      role="radiogroup"
      aria-labelledby={label ? labelId : undefined}
      className={[
        "radio-group",
        `radio-group-${dir}`,
        variant !== "default" ? `radio-group-${variant}` : "",
        error ? "is-error" : "",
        className,
      ].filter(Boolean).join(" ")}
      {...props}
      aria-invalid={error ? true : ariaInvalid}
      aria-describedby={describedBy}
    >
      {options.map((o) => {
        const opt = typeof o === "string" ? { value: o, label: o } : o;
        return (
          <Radio key={String(opt.value)} name={groupName} value={String(opt.value)} label={opt.label}
            checked={current === opt.value}
            onChange={() => { setInternal(opt.value); onChange?.(opt.value); }}
            variant={variant} description={opt.description} disabled={disabled || opt.disabled} />
        );
      })}
    </div>
  );
  if (!label && !error) return group;
  return (
    <div className="field">
      {label && <span id={labelId} className="field-label">{label}</span>}
      {group}
      {error && <span id={errId} className="error-text">{error}</span>}
    </div>
  );
});
RadioGroup.displayName = "RadioGroup";

/**
 * CheckboxGroup — controlled (`value`) or uncontrolled (`defaultValue`) set of Checkboxes.
 * @param {React.ReactNode} label
 * @param {(string|{value:any,label:React.ReactNode,description?:React.ReactNode,disabled?:boolean})[]} options
 * @param {any[]} value
 * @param {any[]} defaultValue
 * @param {(v:any[])=>void} onChange
 * @param {React.ReactNode} error
 * @param {boolean} disabled
 * @param {"vertical"|"horizontal"} direction
 * @param {"default"|"button"|"card"} variant
 */
export const CheckboxGroup = forwardRef(function CheckboxGroup({
  label,
  options = [],
  value,
  defaultValue = [],
  onChange,
  error,
  disabled = false,
  direction = "vertical",
  variant = "default",
  className = "",
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}, ref) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const autoId = useId();
  const labelId = `${autoId}-label`;
  const errId = `${autoId}-err`;
  const describedBy = [error ? errId : null, ariaDescribedBy].filter(Boolean).join(" ") || undefined;
  const toggle = (val) => {
    const exists = current.includes(val);
    const next = exists ? current.filter((v) => v !== val) : [...current, val];
    setInternal(next);
    onChange?.(next);
  };
  const group = (
    <div
      ref={ref}
      role="group"
      aria-labelledby={label ? labelId : undefined}
      className={[
        "checkbox-group",
        `checkbox-group-${direction}`,
        variant !== "default" ? `checkbox-group-${variant}` : "",
        error ? "is-error" : "",
        className,
      ].filter(Boolean).join(" ")}
      {...props}
      aria-invalid={error ? true : ariaInvalid}
      aria-describedby={describedBy}
    >
      {options.map((o) => {
        const opt = typeof o === "string" ? { value: o, label: o } : o;
        return (
          <Checkbox
            key={String(opt.value)}
            value={String(opt.value)}
            label={opt.label}
            checked={current.includes(opt.value)}
            onChange={() => toggle(opt.value)}
            variant={variant}
            description={opt.description}
            disabled={disabled || opt.disabled}
          />
        );
      })}
    </div>
  );
  if (!label && !error) return group;
  return (
    <div className="field">
      {label && <span id={labelId} className="field-label">{label}</span>}
      {group}
      {error && <span id={errId} className="error-text">{error}</span>}
    </div>
  );
});
CheckboxGroup.displayName = "CheckboxGroup";

/**
 * Switch — controlled or uncontrolled toggle.
 * @param {boolean} checked
 * @param {(v:boolean)=>void} onChange
 * @param {boolean} disabled  dimmed, not focusable, ignores clicks and keys
 */
export function Switch({ checked, defaultChecked = false, onChange, label, disabled = false }) {
  const [internal, setInternal] = useState(defaultChecked);
  const on = checked ?? internal;
  const toggle = () => { if (disabled) return; const next = !on; setInternal(next); onChange?.(next); };
  return (
    <div className={`switch${on ? " on" : ""}`} role="switch" aria-checked={on} aria-disabled={disabled || undefined} tabIndex={disabled ? undefined : 0}
      onClick={toggle} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } }}>
      <span className="track"><span className="thumb" /></span>
      {label}
    </div>
  );
}

export default Switch;
