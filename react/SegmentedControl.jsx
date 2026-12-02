import { useState } from "react";

/**
 * SegmentedControl — single choice among a few options, shown as joined buttons.
 * Controlled via `value`, uncontrolled via `defaultValue`; nothing is selected when neither is passed.
 * @param {{value:any,label:string,icon?:React.ReactNode,disabled?:boolean}[]} options  values compared with ===
 * @param {(value:any) => void} onChange  gets the option's original value; not called for the current one
 * @param {"sm"|"md"} size
 * @param {boolean} block  stretch to full width, equal segments
 * @param {boolean} iconOnly  hide labels; each label becomes the button's aria-label and title
 * @param {string} label  accessible name of the group
 */
export default function SegmentedControl({ options = [], value, defaultValue, onChange, size = "md", block = false, iconOnly = false, label, className = "" }) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const cls = [
    "segmented",
    size === "sm" && "segmented-sm",
    block && "segmented-block",
    iconOnly && "segmented-icon-only",
    className,
  ].filter(Boolean).join(" ");
  const pick = (o) => {
    if (o.disabled || o.value === current) return;
    setInternal(o.value);
    onChange?.(o.value);
  };
  return (
    <div className={cls} role="group" aria-label={label}>
      {options.map((o) => {
        const on = o.value === current;
        return (
          <button
            key={String(o.value)}
            type="button"
            className={["segmented-item", on && "active"].filter(Boolean).join(" ")}
            aria-pressed={on}
            disabled={o.disabled}
            aria-label={iconOnly ? o.label : undefined}
            title={iconOnly ? o.label : undefined}
            onClick={() => pick(o)}
          >
            {o.icon && <span className="segmented-ic" aria-hidden="true">{o.icon}</span>}
            {iconOnly ? null : o.label}
          </button>
        );
      })}
    </div>
  );
}
