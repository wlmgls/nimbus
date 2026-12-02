import { forwardRef } from "react";

/** Textarea — multiline field with hint/error, mirrors Input. Ref lands on the native <textarea>. */
const Textarea = forwardRef(function Textarea({ label, required = false, hint, error, className = "", id, ...props }, ref) {
  const tid = id || (label ? `ta-${label}` : undefined);
  return (
    <div className="field">
      {label && <label htmlFor={tid}>{label} {required && <span className="req">*</span>}</label>}
      <textarea ref={ref} id={tid}
        className={["textarea", error ? "is-error" : "", className].filter(Boolean).join(" ")}
        aria-invalid={!!error} {...props} />
      {error ? <span className="error-text">{error}</span> : hint ? <span className="hint">{hint}</span> : null}
    </div>
  );
});
Textarea.displayName = "Textarea";
export default Textarea;
