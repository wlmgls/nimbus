import { forwardRef } from "react";

/**
 * Textarea — multiline field with hint/error, mirrors Input. Ref lands on the native <textarea>.
 * @param {boolean} required  also set on the native <textarea>
 * @param {string} fieldClassName  extra class on the outer .field; className stays on the <textarea>
 */
const Textarea = forwardRef(function Textarea({ label, required = false, hint, error, className = "", fieldClassName = "", id, ...props }, ref) {
  const tid = id || (label ? `ta-${label}` : undefined);
  return (
    <div className={["field", fieldClassName].filter(Boolean).join(" ")}>
      {label && <label htmlFor={tid}>{label}{required && <> <span className="req">*</span></>}</label>}
      <textarea ref={ref} id={tid}
        className={["textarea", error ? "is-error" : "", className].filter(Boolean).join(" ")}
        required={required} aria-invalid={error ? true : undefined} {...props} />
      {error ? <span className="error-text">{error}</span> : hint ? <span className="hint">{hint}</span> : null}
    </div>
  );
});
Textarea.displayName = "Textarea";
export default Textarea;
