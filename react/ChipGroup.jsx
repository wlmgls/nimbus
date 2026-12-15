import { forwardRef, useState, useId } from "react";
import Chip from "./Chip.jsx";

/**
 * ChipGroup — controlled (`value`) or uncontrolled (`defaultValue`) set of selectable Chips.
 * Ref and extra props land on the `role="group"` container.
 * @param {React.ReactNode} label
 * @param {(string|{value:any,label:React.ReactNode,disabled?:boolean})[]} options
 * @param {any[]} value
 * @param {any[]} defaultValue
 * @param {(v:any[])=>void} onChange
 * @param {boolean} multiple  when false, single-select and clicking an active chip keeps it selected
 * @param {React.ReactNode} error
 * @param {boolean} disabled
 * @param {"sm"|"md"} size
 */
const ChipGroup = forwardRef(function ChipGroup({
  label,
  options = [],
  value,
  defaultValue = [],
  onChange,
  multiple = true,
  error,
  disabled = false,
  size = "md",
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

  const select = (val) => {
    if (multiple) {
      const exists = current.includes(val);
      const next = exists ? current.filter((v) => v !== val) : [...current, val];
      setInternal(next);
      onChange?.(next);
    } else {
      if (current.includes(val)) return;
      const next = [val];
      setInternal(next);
      onChange?.(next);
    }
  };

  const group = (
    <div
      ref={ref}
      role="group"
      aria-labelledby={label ? labelId : undefined}
      className={["chip-group", error ? "is-error" : "", className].filter(Boolean).join(" ")}
      {...props}
      aria-invalid={error ? true : ariaInvalid}
      aria-describedby={describedBy}
    >
      {options.map((o) => {
        const opt = typeof o === "string" ? { value: o, label: o } : o;
        return (
          <Chip
            key={String(opt.value)}
            size={size}
            selected={current.includes(opt.value)}
            disabled={disabled || opt.disabled}
            onClick={() => select(opt.value)}
          >
            {opt.label}
          </Chip>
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
ChipGroup.displayName = "ChipGroup";
export default ChipGroup;
